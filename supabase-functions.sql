-- ============================================
-- FUNKCJE POMOCNICZE - SUPABASE
-- ============================================

-- Funkcja do inkrementacji liczby uczestników wydarzenia
CREATE OR REPLACE FUNCTION increment_event_attendees(event_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE public.events
  SET current_attendees = current_attendees + 1
  WHERE id = event_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Funkcja do dekrementacji liczby uczestników wydarzenia
CREATE OR REPLACE FUNCTION decrement_event_attendees(event_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE public.events
  SET current_attendees = GREATEST(current_attendees - 1, 0)
  WHERE id = event_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger do automatycznego inkrementacji liczby uczestników
CREATE OR REPLACE FUNCTION on_event_attendee_added()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.events
  SET current_attendees = current_attendees + 1
  WHERE id = NEW.event_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS event_attendee_added ON public.event_attendees;
CREATE TRIGGER event_attendee_added
  AFTER INSERT ON public.event_attendees
  FOR EACH ROW
  EXECUTE FUNCTION on_event_attendee_added();

-- Trigger do automatycznego dekrementacji liczby uczestników
CREATE OR REPLACE FUNCTION on_event_attendee_removed()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.events
  SET current_attendees = GREATEST(current_attendees - 1, 0)
  WHERE id = OLD.event_id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS event_attendee_removed ON public.event_attendees;
CREATE TRIGGER event_attendee_removed
  AFTER DELETE ON public.event_attendees
  FOR EACH ROW
  EXECUTE FUNCTION on_event_attendee_removed();

-- Funkcja do aktualizacji liczby członków sfery
CREATE OR REPLACE FUNCTION update_sphere_member_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.spheres
    SET member_count = member_count + 1
    WHERE id = NEW.sphere_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.spheres
    SET member_count = GREATEST(member_count - 1, 0)
    WHERE id = OLD.sphere_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS sphere_member_count_trigger ON public.user_spheres;
CREATE TRIGGER sphere_member_count_trigger
  AFTER INSERT OR DELETE ON public.user_spheres
  FOR EACH ROW
  EXECUTE FUNCTION update_sphere_member_count();

-- Funkcja do automatycznego tworzenia profilu po rejestracji
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, energy, points)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', 'Nowy użytkownik'),
    NEW.email,
    25,
    0
  );
  
  INSERT INTO public.activity_streak (user_id, current_streak, longest_streak, total_active_days)
  VALUES (NEW.id, 0, 0, 0);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Funkcja do wyszukiwania użytkowników
CREATE OR REPLACE FUNCTION search_users(
  search_query TEXT,
  limit_count INTEGER DEFAULT 20
)
RETURNS TABLE (
  id UUID,
  name TEXT,
  location TEXT,
  energy INTEGER,
  avatar_url TEXT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.name,
    p.location,
    p.energy,
    p.avatar_url
  FROM public.profiles p
  WHERE 
    p.name ILIKE '%' || search_query || '%' OR
    p.location ILIKE '%' || search_query || '%' OR
    p.bio ILIKE '%' || search_query || '%'
  ORDER BY p.energy DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql;

-- Funkcja do pobierania postów ze sfery z paginacją
CREATE OR REPLACE FUNCTION get_sphere_posts(
  sphere_id_param TEXT,
  page_offset INTEGER DEFAULT 0,
  page_limit INTEGER DEFAULT 20
)
RETURNS TABLE (
  post_id UUID,
  content TEXT,
  created_at TIMESTAMPTZ,
  author_name TEXT,
  author_avatar TEXT,
  reaction_count BIGINT,
  comment_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id as post_id,
    p.content,
    p.created_at,
    prof.name as author_name,
    prof.avatar_url as author_avatar,
    COUNT(DISTINCT pr.id) as reaction_count,
    COUNT(DISTINCT c.id) as comment_count
  FROM public.posts p
  LEFT JOIN public.profiles prof ON p.author_id = prof.id
  LEFT JOIN public.post_reactions pr ON p.id = pr.post_id
  LEFT JOIN public.comments c ON p.id = c.post_id
  WHERE p.sphere_id = sphere_id_param OR sphere_id_param IS NULL
  GROUP BY p.id, prof.name, prof.avatar_url
  ORDER BY p.created_at DESC
  LIMIT page_limit
  OFFSET page_offset;
END;
$$ LANGUAGE plpgsql;

-- Funkcja do pobierania rangi użytkownika
CREATE OR REPLACE FUNCTION get_user_rank(user_id_param UUID)
RETURNS INTEGER AS $$
DECLARE
  user_rank INTEGER;
BEGIN
  SELECT rank INTO user_rank
  FROM (
    SELECT 
      id,
      RANK() OVER (ORDER BY points DESC) as rank
    FROM public.profiles
  ) ranked
  WHERE id = user_id_param;
  
  RETURN COALESCE(user_rank, 0);
END;
$$ LANGUAGE plpgsql;

-- Funkcja do pobierania top użytkowników (leaderboard)
CREATE OR REPLACE FUNCTION get_leaderboard(
  limit_count INTEGER DEFAULT 10,
  sphere_id_param TEXT DEFAULT NULL
)
RETURNS TABLE (
  user_id UUID,
  user_name TEXT,
  points INTEGER,
  energy INTEGER,
  avatar_url TEXT,
  rank BIGINT
) AS $$
BEGIN
  IF sphere_id_param IS NOT NULL THEN
    RETURN QUERY
    SELECT 
      p.id as user_id,
      p.name as user_name,
      p.points,
      p.energy,
      p.avatar_url,
      RANK() OVER (ORDER BY p.points DESC) as rank
    FROM public.profiles p
    WHERE EXISTS (
      SELECT 1 FROM public.user_spheres us
      WHERE us.user_id = p.id AND us.sphere_id = sphere_id_param
    )
    ORDER BY p.points DESC
    LIMIT limit_count;
  ELSE
    RETURN QUERY
    SELECT 
      p.id as user_id,
      p.name as user_name,
      p.points,
      p.energy,
      p.avatar_url,
      RANK() OVER (ORDER BY p.points DESC) as rank
    FROM public.profiles p
    ORDER BY p.points DESC
    LIMIT limit_count;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Funkcja do aktualizacji serii aktywności
CREATE OR REPLACE FUNCTION update_activity_streak(user_id_param UUID)
RETURNS VOID AS $$
DECLARE
  last_activity DATE;
  current_date DATE := CURRENT_DATE;
BEGIN
  SELECT last_activity_date INTO last_activity
  FROM public.activity_streak
  WHERE user_id = user_id_param;
  
  IF last_activity IS NULL THEN
    INSERT INTO public.activity_streak (user_id, current_streak, total_active_days, last_activity_date)
    VALUES (user_id_param, 1, 1, current_date);
  ELSIF last_activity = current_date - INTERVAL '1 day' THEN
    UPDATE public.activity_streak
    SET 
      current_streak = current_streak + 1,
      longest_streak = GREATEST(longest_streak, current_streak + 1),
      total_active_days = total_active_days + 1,
      last_activity_date = current_date
    WHERE user_id = user_id_param;
  ELSIF last_activity < current_date - INTERVAL '1 day' THEN
    UPDATE public.activity_streak
    SET 
      current_streak = 1,
      total_active_days = total_active_days + 1,
      last_activity_date = current_date
    WHERE user_id = user_id_param;
  ELSIF last_activity = current_date THEN
    RETURN;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- Funkcja do dodawania powiadomienia
CREATE OR REPLACE FUNCTION create_notification(
  user_id_param UUID,
  type_param TEXT,
  title_param TEXT,
  description_param TEXT DEFAULT NULL,
  action_url_param TEXT DEFAULT NULL
)
RETURNS UUID AS $$
DECLARE
  notification_id UUID;
BEGIN
  INSERT INTO public.notifications (user_id, notification_type, title, description, action_url)
  VALUES (user_id_param, type_param, title_param, description_param, action_url_param)
  RETURNING id INTO notification_id;
  
  RETURN notification_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- ZAKOŃCZONO KONFIGURACJĘ FUNKCJI
-- ============================================
