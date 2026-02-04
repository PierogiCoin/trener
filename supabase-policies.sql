-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Włącz RLS dla wszystkich tabel
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_spheres ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_attendees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_streak ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trainer_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PROFILES - każdy może czytać, edytować tylko swój
-- ============================================

CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================
-- SPHERES - publiczne, tylko do odczytu
-- ============================================

ALTER TABLE public.spheres ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Spheres are viewable by everyone"
  ON public.spheres FOR SELECT
  USING (true);

-- ============================================
-- USER_SPHERES - użytkownik zarządza swoimi sferami
-- ============================================

CREATE POLICY "User spheres are viewable by everyone"
  ON public.user_spheres FOR SELECT
  USING (true);

CREATE POLICY "Users can manage own spheres"
  ON public.user_spheres FOR ALL
  USING (auth.uid() = user_id);

-- ============================================
-- EVENTS - każdy może czytać, twórca może edytować
-- ============================================

CREATE POLICY "Events are viewable by everyone"
  ON public.events FOR SELECT
  USING (true);

CREATE POLICY "Users can create events"
  ON public.events FOR INSERT
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Event creators can update their events"
  ON public.events FOR UPDATE
  USING (auth.uid() = creator_id);

CREATE POLICY "Event creators can delete their events"
  ON public.events FOR DELETE
  USING (auth.uid() = creator_id);

-- ============================================
-- EVENT_ATTENDEES - użytkownicy mogą dołączać
-- ============================================

CREATE POLICY "Event attendees are viewable by everyone"
  ON public.event_attendees FOR SELECT
  USING (true);

CREATE POLICY "Users can join events"
  ON public.event_attendees FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can leave events"
  ON public.event_attendees FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- POSTS - każdy może czytać, autor może edytować
-- ============================================

CREATE POLICY "Posts are viewable by everyone"
  ON public.posts FOR SELECT
  USING (true);

CREATE POLICY "Users can create posts"
  ON public.posts FOR INSERT
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Post authors can update their posts"
  ON public.posts FOR UPDATE
  USING (auth.uid() = author_id);

CREATE POLICY "Post authors can delete their posts"
  ON public.posts FOR DELETE
  USING (auth.uid() = author_id);

-- ============================================
-- POST_REACTIONS - użytkownicy mogą reagować
-- ============================================

CREATE POLICY "Post reactions are viewable by everyone"
  ON public.post_reactions FOR SELECT
  USING (true);

CREATE POLICY "Users can add reactions"
  ON public.post_reactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own reactions"
  ON public.post_reactions FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- COMMENTS - każdy może czytać, autor może edytować
-- ============================================

CREATE POLICY "Comments are viewable by everyone"
  ON public.comments FOR SELECT
  USING (true);

CREATE POLICY "Users can create comments"
  ON public.comments FOR INSERT
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Comment authors can update their comments"
  ON public.comments FOR UPDATE
  USING (auth.uid() = author_id);

CREATE POLICY "Comment authors can delete their comments"
  ON public.comments FOR DELETE
  USING (auth.uid() = author_id);

-- ============================================
-- FRIENDSHIPS - użytkownicy zarządzają swoimi znajomościami
-- ============================================

CREATE POLICY "Friendships are viewable by involved users"
  ON public.friendships FOR SELECT
  USING (auth.uid() IN (user_id_1, user_id_2));

CREATE POLICY "Users can create friend requests"
  ON public.friendships FOR INSERT
  WITH CHECK (auth.uid() IN (user_id_1, user_id_2));

CREATE POLICY "Users can update friendships"
  ON public.friendships FOR UPDATE
  USING (auth.uid() IN (user_id_1, user_id_2));

CREATE POLICY "Users can delete friendships"
  ON public.friendships FOR DELETE
  USING (auth.uid() IN (user_id_1, user_id_2));

-- ============================================
-- MESSAGES - tylko nadawca i odbiorca
-- ============================================

CREATE POLICY "Messages viewable by sender and receiver"
  ON public.messages FOR SELECT
  USING (auth.uid() IN (sender_id, receiver_id));

CREATE POLICY "Users can send messages"
  ON public.messages FOR INSERT
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update own messages"
  ON public.messages FOR UPDATE
  USING (auth.uid() = sender_id);

CREATE POLICY "Users can delete own messages"
  ON public.messages FOR DELETE
  USING (auth.uid() = sender_id);

-- ============================================
-- CHALLENGES - użytkownik zarządza swoimi wyzwaniami
-- ============================================

CREATE POLICY "Users can view own challenges"
  ON public.challenges FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own challenges"
  ON public.challenges FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own challenges"
  ON public.challenges FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own challenges"
  ON public.challenges FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- ACHIEVEMENTS - użytkownik zarządza swoimi osiągnięciami
-- ============================================

CREATE POLICY "Achievements are viewable by everyone"
  ON public.achievements FOR SELECT
  USING (true);

CREATE POLICY "Users can unlock own achievements"
  ON public.achievements FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- ACTIVITY_STREAK - użytkownik zarządza swoją serią
-- ============================================

CREATE POLICY "Users can view own streak"
  ON public.activity_streak FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own streak"
  ON public.activity_streak FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own streak"
  ON public.activity_streak FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================
-- TRAINER_SESSIONS - każdy może czytać, trener zarządza
-- ============================================

CREATE POLICY "Trainer sessions are viewable by everyone"
  ON public.trainer_sessions FOR SELECT
  USING (true);

CREATE POLICY "Trainers can create sessions"
  ON public.trainer_sessions FOR INSERT
  WITH CHECK (auth.uid() = trainer_id);

CREATE POLICY "Trainers can update own sessions"
  ON public.trainer_sessions FOR UPDATE
  USING (auth.uid() = trainer_id);

CREATE POLICY "Trainers can delete own sessions"
  ON public.trainer_sessions FOR DELETE
  USING (auth.uid() = trainer_id);

-- ============================================
-- BOOKINGS - użytkownik i trener mają dostęp
-- ============================================

CREATE POLICY "Bookings viewable by user and trainer"
  ON public.bookings FOR SELECT
  USING (
    auth.uid() = user_id OR
    auth.uid() IN (
      SELECT trainer_id FROM public.trainer_sessions WHERE id = session_id
    )
  );

CREATE POLICY "Users can create bookings"
  ON public.bookings FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users and trainers can update bookings"
  ON public.bookings FOR UPDATE
  USING (
    auth.uid() = user_id OR
    auth.uid() IN (
      SELECT trainer_id FROM public.trainer_sessions WHERE id = session_id
    )
  );

CREATE POLICY "Users can delete own bookings"
  ON public.bookings FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- NOTIFICATIONS - użytkownik widzi swoje powiadomienia
-- ============================================

CREATE POLICY "Users can view own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own notifications"
  ON public.notifications FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- FUNKCJE RLS pomocnicze
-- ============================================

-- Funkcja sprawdzająca czy użytkownik jest znajomym
CREATE OR REPLACE FUNCTION is_friend(user_a UUID, user_b UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.friendships
    WHERE status = 'accepted'
    AND (
      (user_id_1 = user_a AND user_id_2 = user_b) OR
      (user_id_1 = user_b AND user_id_2 = user_a)
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- ZAKOŃCZONO KONFIGURACJĘ RLS
-- ============================================
