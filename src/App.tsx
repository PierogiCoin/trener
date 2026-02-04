import { useState, useMemo, useEffect, lazy, Suspense } from 'react'
import { useKV } from '@github/spark/hooks'
import { useNotifications } from '@/hooks/use-notifications'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'

// Critical - always load
import { LandingPage } from '@/components/LandingPage'
import { SphereCard } from '@/components/SphereCard'
import { UserCard } from '@/components/UserCard'
import { EnhancedEventCard } from '@/components/EnhancedEventCard'
import { ProfileCard } from '@/components/ProfileCard'
import { EditProfileDialog } from '@/components/EditProfileDialog'
import { FilterBar } from '@/components/FilterBar'
import { SphereStats } from '@/components/SphereStats'
import { NotificationCenter } from '@/components/NotificationCenter'
import { QuickActions } from '@/components/QuickActions'
import { QuickActionsMenu } from '@/components/QuickActionsMenu'
import { ActivityInsights } from '@/components/ActivityInsights'
import { ActivityStreak } from '@/components/ActivityStreak'
import { SocialFeed } from '@/components/SocialFeed'
import { ThemeToggle } from '@/components/ThemeToggle'
import { EmptyState } from '@/components/EmptyState'
import { MobileNav } from '@/components/MobileNav'
import { Footer } from '@/components/Footer'
import { AuthDialog } from '@/components/AuthDialog'
import { WelcomeBanner } from '@/components/WelcomeBanner'
import { ActiveChallengesWidget } from '@/components/ActiveChallengesWidget'
import { LoadingFallback } from '@/components/LoadingFallback'
import { EventsListSkeleton, TrainersListSkeleton, TrainerDashboardSkeleton, MarketplaceSkeleton } from '@/components/LoadingSkeletons'

// Import secondary features
import { FollowingList } from '@/components/FollowingList'
import { ChallengesHub } from '@/components/ChallengesHub'
import { UserProfileDialog } from '@/components/UserProfileDialog'
import { Leaderboard } from '@/components/Leaderboard'
import { AchievementsGallery } from '@/components/AchievementsGallery'
import { SphereGallery } from '@/components/SphereGallery'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CommandPalette } from '@/components/CommandPalette'
import { GoalManager } from '@/components/GoalManager'
import { EventDetails } from '@/components/EventDetails'
import { PersonalizedRecommendations } from '@/components/PersonalizedRecommendations'
import { FriendRequests } from '@/components/FriendRequests'
import { FriendsManagement } from '@/components/FriendsManagement'

// Lazy load - trainer features (with default exports)

// Trainer features - small, keep eager
import { TrainerCard } from '@/components/TrainerCard'
import { SessionCard } from '@/components/SessionCard'
import { TrainerProfile } from '@/components/TrainerProfile'
import { BookingDialog } from '@/components/BookingDialog'
import { MyBookings } from '@/components/MyBookings'
import { TrainingHistory } from '@/components/TrainingHistory'
import { ReviewDialog } from '@/components/ReviewDialog'
import { TrainerSessionsManager } from '@/components/TrainerSessionsManager'
import { StreamsBrowser } from '@/components/StreamsBrowser'
import { LiveTrainingSession } from '@/components/LiveTrainingSession'
import { TrainerLiveStreamView } from '@/components/TrainerLiveStreamView'
import { StartTrainerStreamDialog, TrainerStreamData } from '@/components/StartTrainerStreamDialog'

// Lazy load - large/heavy features (351 LOC)
const Marketplace = lazy(() => import('@/components/Marketplace'))
// Lazy load - trainer dashboard (315 LOC) 
const TrainerDashboard = lazy(() => import('@/components/TrainerDashboard'))

// Other features - keep eager for now
import { MyLibrary } from '@/components/MyLibrary'
import { PrivacySettings } from '@/components/PrivacySettings'
import { AccountSettings } from '@/components/AccountSettings'
import { ProfilePhotoManager } from '@/components/ProfilePhotoManager'
import { LegalDialog } from '@/components/LegalDialog'
import { ReportDialog } from '@/components/ReportDialog'
import { MessagingPanel } from '@/components/MessagingPanel'
const BadgeCollection = lazy(() => import('@/components/BadgeCollection').then(m => ({ default: m.BadgeCollection })))

// Keep these for compatibility (not lazy loaded)
import { AchievementToast } from '@/components/AchievementToast'
import { SuggestedMatches } from '@/components/SuggestedMatches'
import { ChallengesWidget } from '@/components/ChallengesWidget'
import { MapPlaceholder } from '@/components/MapPlaceholder'
import { TrainerReviews } from '@/components/TrainerReviews'
import { QuickNav } from '@/components/QuickNav'
import { ProgressBar } from '@/components/ProgressBar'
import { ScrollToTop } from '@/components/ScrollToTop'
import { HelpWidget } from '@/components/HelpWidget'
import { QuickLinks } from '@/components/QuickLinks'
import { SearchBar } from '@/components/SearchBar'
import { UpcomingEventsWidget } from '@/components/UpcomingEventsWidget'
import { StartStreamDialog } from '@/components/StartStreamDialog'
import { LiveStreamView } from '@/components/LiveStreamView'
import { BetaDisclaimer } from '@/components/BetaDisclaimer'
import { SupabaseStatus } from '@/components/SupabaseStatus'
import { ActivityBadge } from '@/components/BadgeCollection'

// Lazy load - heavy admin/monetization features (when needed)
// const MonetizationDashboard = lazy(() => import('@/components/MonetizationDashboard'))
// const PlatformOwnerDashboard = lazy(() => import('@/components/PlatformOwnerDashboard'))

import { SPHERES, BADGES } from '@/lib/data'
import { mockBackend } from '@/lib/mockBackend'
import { setCanonicalUrl } from '@/lib/seo'
import { 
  getDailyChallenge,
  getWeeklyChallenge,
  getSeasonalChallenge,
  createChallengeFromTemplate,
  calculateStreakBonus,
  getStreakBonusMessage,
  getWeekNumber
} from '@/lib/challengeSystem'
import { 
  UserProfile, 
  Event, 
  User, 
  Trainer, 
  TrainingSession, 
  Booking, 
  Conversation, 
  TrainingProgress, 
  TrainerReview, 
  Post, 
  PostReaction, 
  Comment,
  Challenge,
  Achievement,
  UserPublicProfile,
  LeaderboardEntry,
  PersonalGoal,
  DigitalProduct,
  LiveStream,
  Purchase,
  UserStream,
  StreamParticipant,
  StreamMessage,
  StreamSettings,
  TrainerStream,
  FriendRequest,
  Friend
} from '@/types'
import { 
  Sparkle, 
  Users, 
  CalendarPlus, 
  MapTrifold, 
  UserCircle,
  Plus,
  Target,
  Barbell,
  ChatCircleDots,
  UserCircleGear,
  TrendUp,
  Article,
  Trophy,
  RocketLaunch,
  Lock,
  MagnifyingGlass,
  ShoppingBag,
  Archive,
  VideoCamera,
  CurrencyDollar,
  Medal
} from '@phosphor-icons/react'

function App() {
  const [isInitialized, setIsInitialized] = useState(false)
  const [initError, setInitError] = useState<string | null>(null)
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  
  const [selectedSpheres, setSelectedSpheres] = useKV<string[]>('user-spheres', [])
  const [userProfile, setUserProfile] = useKV<UserProfile>('user-profile', {
    name: '',
    location: '',
    spheres: [],
    level: 'intermediate',
    energy: 25,
    badges: ['early_adopter']
  })
  const [joinedEvents, setJoinedEvents] = useKV<string[]>('joined-events', [])
  const [favoriteEvents, setFavoriteEvents] = useKV<string[]>('favorite-events', [])
  const [bookings, setBookings] = useKV<Booking[]>('trainer-bookings', [])
  const [conversations, setConversations] = useKV<Conversation[]>('conversations', [])
  const [trainingProgress, setTrainingProgress] = useKV<TrainingProgress[]>('training-progress', [])
  const [trainerReviews, setTrainerReviews] = useKV<TrainerReview[]>('trainer-reviews', [])
  const [isTrainerMode, setIsTrainerMode] = useKV<boolean>('is-trainer-mode', false)
  const [posts, setPosts] = useKV<Post[]>('social-posts', [])
  const [feedFilter, setFeedFilter] = useKV<'all' | 'spheres' | 'following'>('feed-filter', 'all')
  const [challenges, setChallenges] = useKV<Challenge[]>('user-challenges', [])
  const [unlockedAchievements, setUnlockedAchievements] = useKV<string[]>('unlocked-achievements', [])
  const [followingUsers, setFollowingUsers] = useKV<string[]>('following-users', [])
  const [friends, setFriends] = useKV<Friend[]>('friends-list', [])
  const [friendRequests, setFriendRequests] = useKV<FriendRequest[]>('friend-requests', [])
  const [userPoints, setUserPoints] = useKV<number>('user-points', 0)
  const [leaderboardPeriod, setLeaderboardPeriod] = useKV<'week' | 'month' | 'alltime'>('leaderboard-period', 'week')
  const [activityStreak, setActivityStreak] = useKV<number>('activity-streak', 7)
  const [longestStreak, setLongestStreak] = useKV<number>('longest-streak', 12)
  const [totalActiveDays, setTotalActiveDays] = useKV<number>('total-active-days', 45)
  const [weeklyActivity, setWeeklyActivity] = useKV<boolean[]>('weekly-activity', [true, true, false, true, true, true, true])
  const [personalGoals, setPersonalGoals] = useKV<PersonalGoal[]>('personal-goals', [])
  const [purchases, setPurchases] = useKV<Purchase[]>('marketplace-purchases', [])
  const [profilePhotos, setProfilePhotos] = useKV<Array<{
    id: string
    url: string
    sphereId?: string
    caption?: string
    uploadedAt: string
    isProfilePhoto: boolean
    isFeatured: boolean
  }>>('profile-photos', [])
  const [activityBadges, setActivityBadges] = useKV<string[]>('activity-badges', [])
  const [lastDailyChallengeDate, setLastDailyChallengeDate] = useKV<string>('last-daily-challenge-date', '')
  const [lastWeeklyChallengeWeek, setLastWeeklyChallengeWeek] = useKV<number>('last-weekly-challenge-week', 0)
  const [activeDailyChallenge, setActiveDailyChallenge] = useKV<Challenge | null>('active-daily-challenge', null)
  const [activeWeeklyChallenge, setActiveWeeklyChallenge] = useKV<Challenge | null>('active-weekly-challenge', null)
  const [activeSeasonalChallenge, setActiveSeasonalChallenge] = useKV<Challenge | null>('active-seasonal-challenge', null)
  const [streakBonusHistory, setStreakBonusHistory] = useKV<Array<{date: string, bonus: number, days: number}>>('streak-bonus-history', [])
  const [trainingSessions, setTrainingSessions] = useKV<TrainingSession[]>('training-sessions', [])
  const [weeklyStats, setWeeklyStats] = useKV<{
    posts: number
    postsChange: number
    comments: number
    commentsChange: number
    reactions: number
    reactionsChange: number
    eventsJoined: number
    eventsChange: number
  }>('weekly-stats', {
    posts: 0,
    postsChange: 0,
    comments: 0,
    commentsChange: 0,
    reactions: 0,
    reactionsChange: 0,
    eventsJoined: 0,
    eventsChange: 0
  })
  const [previousWeekStats, setPreviousWeekStats] = useKV<{
    posts: number
    comments: number
    reactions: number
    eventsJoined: number
  }>('previous-week-stats', {
    posts: 0,
    comments: 0,
    reactions: 0,
    eventsJoined: 0
  })
  const [lastWeekReset, setLastWeekReset] = useKV<string>('last-week-reset', new Date().toISOString())
  const [notifications, setNotifications] = useKV<any[]>('notifications', [
    {
      id: '1',
      type: 'event',
      title: 'Nowe wydarzenie w Twojej okolicy',
      description: 'Poranna przejażdżka po Plantach - jutro o 7:00',
      time: '2 godziny temu',
      read: false
    },
    {
      id: '2',
      type: 'match',
      title: 'Nowy użytkownik w Twojej sferze',
      description: 'Anna Kowalska dołączyła do sfery Kolarstwo',
      time: '5 godzin temu',
      read: false
    }
  ])
  
  const [showProfileDialog, setShowProfileDialog] = useState(false)
  const [showEventDialog, setShowEventDialog] = useState(false)
  const [showEventDetailsDialog, setShowEventDetailsDialog] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [showTrainerProfile, setShowTrainerProfile] = useState(false)
  const [showBookingDialog, setShowBookingDialog] = useState(false)
  const [showMessaging, setShowMessaging] = useState(false)
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [showUserProfileDialog, setShowUserProfileDialog] = useState(false)
  const [showGlobalSearch, setShowGlobalSearch] = useState(false)
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const [selectedUserProfile, setSelectedUserProfile] = useState<UserPublicProfile | null>(null)
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null)
  const [selectedSessionForReview, setSelectedSessionForReview] = useState<TrainingSession | null>(null)
  const [activeTab, setActiveTab] = useState('feed')

  const [selectedSphere, setSelectedSphere] = useState<string | null>(null)
  const [activeLiveSession, setActiveLiveSession] = useState<string | null>(null)
  const [showLiveSession, setShowLiveSession] = useState(false)
  
  const [trainerStreams, setTrainerStreams] = useKV<TrainerStream[]>('trainer-streams', [])
  const [showStartTrainerStreamDialog, setShowStartTrainerStreamDialog] = useState(false)
  const [activeTrainerStream, setActiveTrainerStream] = useState<string | null>(null)
  const [showTrainerStreamView, setShowTrainerStreamView] = useState(false)
  const [selectedSessionForStream, setSelectedSessionForStream] = useState<TrainingSession | null>(null)
  
  const [showLegalDialog, setShowLegalDialog] = useState(false)
  const [legalDialogType, setLegalDialogType] = useState<'privacy' | 'terms'>('privacy')
  const [showReportDialog, setShowReportDialog] = useState(false)
  const [reportTarget, setReportTarget] = useState<{
    type: 'post' | 'user' | 'event' | 'comment'
    id: string
    author?: string
  } | null>(null)
  
  const [privacySettings, setPrivacySettings] = useKV<{
    profileVisibility: 'public' | 'friends' | 'private'
    showLocation: boolean
    showActivity: boolean
    showEmail: boolean
    allowMessages: 'everyone' | 'friends' | 'nobody'
    emailNotifications: boolean
    pushNotifications: boolean
    activityNotifications: boolean
    eventReminders: boolean
    weeklyDigest: boolean
  }>('privacy-settings', {
    profileVisibility: 'public',
    showLocation: true,
    showActivity: true,
    showEmail: false,
    allowMessages: 'everyone',
    emailNotifications: true,
    pushNotifications: true,
    activityNotifications: true,
    eventReminders: true,
    weeklyDigest: true
  })
  
  const [searchQuery, setSearchQuery] = useState('')
  const [distanceFilter, setDistanceFilter] = useState('all')
  const [levelFilter, setLevelFilter] = useState('all')
  const [sortBy, setSortBy] = useState('distance')
  const [eventsListLoaded, setEventsListLoaded] = useState(false)
  const [trainersListLoaded, setTrainersListLoaded] = useState(false)

  const notificationSystem = useNotifications()

  useEffect(() => {
    setCanonicalUrl('/')
  }, [])

  useEffect(() => {
    if (activeTab !== 'events') return
    const t = setTimeout(() => setEventsListLoaded(true), 400)
    return () => clearTimeout(t)
  }, [activeTab])

  useEffect(() => {
    if (activeTab !== 'trainers') return
    const t = setTimeout(() => setTrainersListLoaded(true), 400)
    return () => clearTimeout(t)
  }, [activeTab])

  const [eventForm, setEventForm] = useState({
    title: '',
    location: '',
    date: '',
    time: '',
    maxAttendees: '10'
  })

  const mockUsers: User[] = [
    { id: '1', name: 'Anna Kowalska', location: 'Kraków, Krowodrza', sphere: 'cycling', level: 'advanced', distance: 2.3, energy: 85 },
    { id: '2', name: 'Piotr Nowak', location: 'Kraków, Podgórze', sphere: 'cycling', level: 'intermediate', distance: 4.1, energy: 62 },
    { id: '3', name: 'Maria Wiśniewska', location: 'Kraków, Kazimierz', sphere: 'cycling', level: 'beginner', distance: 3.8, energy: 45 },
    { id: '4', name: 'Jan Kowalczyk', location: 'Kraków, Nowa Huta', sphere: 'cycling', level: 'advanced', distance: 7.2, energy: 91 },
    { id: '5', name: 'Katarzyna Lewandowska', location: 'Kraków, Podgórze', sphere: 'running', level: 'advanced', distance: 2.8, energy: 88 },
    { id: '6', name: 'Michał Zieliński', location: 'Kraków, Stare Miasto', sphere: 'running', level: 'intermediate', distance: 1.5, energy: 67 },
    { id: '7', name: 'Agnieszka Kamińska', location: 'Kraków, Krowodrza', sphere: 'running', level: 'beginner', distance: 3.2, energy: 52 },
    { id: '8', name: 'Tomasz Woźniak', location: 'Kraków, Nowa Huta', sphere: 'climbing', level: 'advanced', distance: 6.8, energy: 93 },
    { id: '9', name: 'Magdalena Szymańska', location: 'Kraków, Kazimierz', sphere: 'climbing', level: 'intermediate', distance: 4.5, energy: 71 },
    { id: '10', name: 'Paweł Dąbrowski', location: 'Kraków, Podgórze', sphere: 'yoga', level: 'advanced', distance: 3.1, energy: 79 }
  ]

  const mockEvents: Event[] = [
    {
      id: '1',
      sphereId: 'cycling',
      title: 'Poranna przejażdżka po Plantach',
      location: 'Planty Krakowskie, start: Barbakan',
      date: '15 maja 2024',
      time: '07:00',
      attendees: 4,
      maxAttendees: 8
    },
    {
      id: '2',
      sphereId: 'cycling',
      title: 'Weekend MTB w Kryspinowie',
      location: 'Ścieżki MTB Kryspinów',
      date: '18 maja 2024',
      time: '10:00',
      attendees: 6,
      maxAttendees: 10
    },
    {
      id: '3',
      sphereId: 'running',
      title: 'Trening interwałowy - Bulwary',
      location: 'Bulwary Wiślane',
      date: '16 maja 2024',
      time: '18:30',
      attendees: 8,
      maxAttendees: 12
    },
    {
      id: '4',
      sphereId: 'running',
      title: 'Bieg długodystansowy - Las Wolski',
      location: 'Las Wolski, parking główny',
      date: '20 maja 2024',
      time: '09:00',
      attendees: 5,
      maxAttendees: 15
    },
    {
      id: '5',
      sphereId: 'climbing',
      title: 'Sesja wspinaczkowa - Climbing Base',
      location: 'Climbing Base Kraków',
      date: '17 maja 2024',
      time: '19:00',
      attendees: 7,
      maxAttendees: 10
    },
    {
      id: '6',
      sphereId: 'yoga',
      title: 'Poranna praktyka jogi w parku',
      location: 'Park Jordana',
      date: '19 maja 2024',
      time: '08:00',
      attendees: 10,
      maxAttendees: 20
    }
  ]

  const mockTrainers: Trainer[] = [
    {
      id: 't1',
      name: 'Marcin Kowalski',
      location: 'Kraków, Stare Miasto',
      specializations: ['Trening siłowy', 'CrossFit', 'Rehabilitacja'],
      experience: 8,
      rating: 4.9,
      reviewCount: 127,
      hourlyRate: 150,
      bio: 'Certyfikowany trener personalny z 8-letnim doświadczeniem. Specjalizuję się w treningu siłowym i funkcjonalnym. Pomagam osiągać cele sprawności i budowy mięśni.',
      certifications: ['ACE Certified Personal Trainer', 'CrossFit Level 2', 'Rehabilitacja sportowa'],
      availability: [
        { day: 'Poniedziałek', slots: ['06:00', '07:00', '17:00', '18:00', '19:00'] },
        { day: 'Środa', slots: ['06:00', '07:00', '17:00', '18:00'] },
        { day: 'Piątek', slots: ['06:00', '07:00', '17:00', '18:00', '19:00'] }
      ],
      distance: 1.2,
      verified: true
    },
    {
      id: 't2',
      name: 'Anna Nowak',
      location: 'Kraków, Kazimierz',
      specializations: ['Yoga', 'Pilates', 'Stretching'],
      experience: 5,
      rating: 4.8,
      reviewCount: 89,
      hourlyRate: 120,
      bio: 'Instruktorka jogi i pilatsu. Prowadzę zajęcia zarówno indywidualne jak i grupowe. Specjalizuję się w pracy z początkującymi i osobami z problemami pleców.',
      certifications: ['RYT 200 Yoga Alliance', 'Pilates Mat Certification', 'Anatomia w ruchu'],
      availability: [
        { day: 'Wtorek', slots: ['08:00', '09:00', '10:00', '18:00'] },
        { day: 'Czwartek', slots: ['08:00', '09:00', '10:00', '18:00'] },
        { day: 'Sobota', slots: ['09:00', '10:00', '11:00'] }
      ],
      distance: 2.3,
      verified: true
    },
    {
      id: 't3',
      name: 'Piotr Wiśniewski',
      location: 'Kraków, Podgórze',
      specializations: ['Boks', 'Kickboxing', 'Kondycja'],
      experience: 10,
      rating: 4.9,
      reviewCount: 156,
      hourlyRate: 180,
      bio: 'Były zawodnik kickboxingu, obecnie trener personalny i instruktor sportów walki. Trenuję zawodników i amatorów na wszystkich poziomach zaawansowania.',
      certifications: ['Trener boksu PZB', 'Kickboxing Black Belt', 'First Aid & CPR'],
      availability: [
        { day: 'Poniedziałek', slots: ['16:00', '17:00', '18:00', '19:00'] },
        { day: 'Środa', slots: ['16:00', '17:00', '18:00', '19:00'] },
        { day: 'Piątek', slots: ['16:00', '17:00', '18:00'] }
      ],
      distance: 3.5,
      verified: true
    },
    {
      id: 't4',
      name: 'Katarzyna Lewandowska',
      location: 'Kraków, Krowodrza',
      specializations: ['Trening biegowy', 'Przygotowanie do maratonów', 'Analiza techniki'],
      experience: 6,
      rating: 4.7,
      reviewCount: 64,
      hourlyRate: 130,
      bio: 'Trenerka biegowa i wielokrotna uczestniczka maratonów. Pomagam biegaczom na każdym poziomie poprawiać wyniki i unikać kontuzji. Analiza techniki i plany treningowe.',
      certifications: ['RRCA Running Coach', 'Sports Nutrition Specialist'],
      availability: [
        { day: 'Wtorek', slots: ['06:00', '07:00', '17:00', '18:00'] },
        { day: 'Czwartek', slots: ['06:00', '07:00', '17:00'] },
        { day: 'Sobota', slots: ['07:00', '08:00', '09:00'] }
      ],
      distance: 2.8,
      verified: true
    }
  ]

  const mockSessions: TrainingSession[] = [
    {
      id: 's1',
      trainerId: 't1',
      trainerName: 'Marcin Kowalski',
      title: 'Trening siłowy - Full Body',
      type: 'individual',
      date: '20 maja 2024',
      time: '18:00',
      duration: 60,
      location: 'Fitness Club Energy, Kraków',
      price: 150,
      currentParticipants: 0,
      description: 'Kompleksowy trening siłowy angażujący wszystkie partie mięśniowe. Idealne dla osób chcących zbudować siłę i masę mięśniową.',
      level: 'all'
    },
    {
      id: 's2',
      trainerId: 't2',
      trainerName: 'Anna Nowak',
      title: 'Yoga dla Początkujących',
      type: 'group',
      date: '21 maja 2024',
      time: '09:00',
      duration: 90,
      location: 'Park Jordana',
      price: 60,
      maxParticipants: 8,
      currentParticipants: 5,
      description: 'Poranna praktyka jogi w parku. Skupiamy się na podstawowych pozycjach i technikach oddechowych. Odpowiednie dla wszystkich poziomów.',
      level: 'beginner'
    },
    {
      id: 's3',
      trainerId: 't3',
      trainerName: 'Piotr Wiśniewski',
      title: 'Kickboxing - Technika i Kondycja',
      type: 'individual',
      date: '22 maja 2024',
      time: '17:00',
      duration: 60,
      location: 'Fight Club Kraków',
      price: 180,
      currentParticipants: 0,
      description: 'Sesja kickboxingu łącząca naukę techniki z treningiem kondycyjnym. Dla osób na średnim i zaawansowanym poziomie.',
      level: 'intermediate'
    },
    {
      id: 's4',
      trainerId: 't4',
      trainerName: 'Katarzyna Lewandowska',
      title: 'Trening biegowy - Interwały',
      type: 'group',
      date: '23 maja 2024',
      time: '07:00',
      duration: 75,
      location: 'Bulwary Wiślane - start przy Moście Grunwaldzkim',
      price: 70,
      maxParticipants: 10,
      currentParticipants: 7,
      description: 'Trening interwałowy dla biegaczy chcących poprawić swoją prędkość. Analiza techniki biegu i indywidualne wskazówki.',
      level: 'intermediate'
    },
    {
      id: 's5',
      trainerId: 't1',
      trainerName: 'Marcin Kowalski',
      title: 'CrossFit WOD',
      type: 'group',
      date: '24 maja 2024',
      time: '19:00',
      duration: 60,
      location: 'CrossFit Box Kraków',
      price: 80,
      maxParticipants: 12,
      currentParticipants: 9,
      description: 'Intensywny trening CrossFit. Workout of the Day łączący elementy siłowe i kardio. Skalowanie dla różnych poziomów.',
      level: 'all'
    },
    {
      id: 's6',
      trainerId: 't2',
      trainerName: 'Anna Nowak',
      title: 'Pilates - Praca z kręgosłupem',
      type: 'individual',
      date: '25 maja 2024',
      time: '10:00',
      duration: 60,
      location: 'Studio Wellness, Kazimierz',
      price: 120,
      currentParticipants: 0,
      description: 'Indywidualna sesja pilatsu skupiona na wzmocnieniu mięśni głębokich i poprawie postawy. Idealne dla osób z bólami pleców.',
      level: 'all'
    }
  ]

  const mockPosts: Post[] = [
    {
      id: 'p1',
      authorId: '1',
      authorName: 'Anna Kowalska',
      authorLocation: 'Kraków, Krowodrza',
      authorSphere: 'cycling',
      content: 'Dziś rano świetna przejażdżka dookoła Plantów! 🚴‍♀️ 25km w 1h15min - nowy rekord! Ktoś chce dołączyć jutro o 7:00?',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      reactions: [
        { userId: '2', userName: 'Piotr Nowak', type: 'like' },
        { userId: '3', userName: 'Maria Wiśniewska', type: 'celebrate' }
      ],
      comments: [
        {
          id: 'c1',
          userId: '2',
          userName: 'Piotr Nowak',
          text: 'Gratulacje! Może w weekend razem?',
          timestamp: '1h temu',
          likes: 1
        }
      ],
      sphereId: 'cycling'
    },
    {
      id: 'p2',
      authorId: '5',
      authorName: 'Katarzyna Lewandowska',
      authorLocation: 'Kraków, Podgórze',
      authorSphere: 'running',
      content: 'Wczoraj ukończyłam swój pierwszy półmaraton! 🏃‍♀️ Czas 2:05:32. Ogromne podziękowania dla mojej grupy biegowej za wsparcie podczas przygotowań!',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      reactions: [
        { userId: '6', userName: 'Michał Zieliński', type: 'celebrate' },
        { userId: '7', userName: 'Agnieszka Kamińska', type: 'love' },
        { userId: '1', userName: 'Anna Kowalska', type: 'celebrate' }
      ],
      comments: [
        {
          id: 'c2',
          userId: '6',
          userName: 'Michał Zieliński',
          text: 'Niesamowite! Gratulacje!',
          timestamp: '4h temu',
          likes: 2
        },
        {
          id: 'c3',
          userId: '7',
          userName: 'Agnieszka Kamińska',
          text: 'Jesteś inspiracją! 💪',
          timestamp: '3h temu',
          likes: 1
        }
      ],
      sphereId: 'running'
    },
    {
      id: 'p3',
      authorId: '8',
      authorName: 'Tomasz Woźniak',
      authorLocation: 'Kraków, Nowa Huta',
      content: 'Szukam partnera do wspinaczki na weekend. Planuje Zakrzówek lub Ojcowski Park Narodowy. Poziom: średnio zaawansowany. Kto chętny?',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      reactions: [
        { userId: '9', userName: 'Magdalena Szymańska', type: 'like' }
      ],
      comments: [],
      sphereId: 'climbing'
    },
    {
      id: 'p4',
      authorId: '10',
      authorName: 'Paweł Dąbrowski',
      authorLocation: 'Kraków, Podgórze',
      content: 'Poranna sesja jogi w Parku Jordana była piękna! 🧘 Sunrise yoga to najlepsza rzecz, jaką możesz zrobić dla siebie rano. Join us następny wtorek!',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      reactions: [
        { userId: '2', userName: 'Piotr Nowak', type: 'love' }
      ],
      comments: [
        {
          id: 'c4',
          userId: '2',
          userName: 'Piotr Nowak',
          text: 'O której godzinie?',
          timestamp: '10h temu',
          likes: 0
        }
      ],
      sphereId: 'yoga'
    }
  ]

  const mockDigitalProducts: DigitalProduct[] = [
    {
      id: 'dp1',
      creatorId: 't1',
      creatorName: 'Marcin Kowalski',
      type: 'guide',
      title: 'Kompletny przewodnik po treningu siłowym',
      description: 'Szczegółowy e-book o budowaniu masy mięśniowej i siły. Plany treningowe, techniki, wskazówki żywieniowe i wszystko czego potrzebujesz aby osiągnąć swoje cele.',
      price: 79,
      currency: 'PLN',
      rating: 4.8,
      reviewCount: 156,
      purchaseCount: 342,
      tags: ['trening siłowy', 'budowa masy', 'fitness'],
      sphereIds: ['gym', 'fitness'],
      level: 'intermediate',
      pages: 120,
      fileSize: '15 MB',
      createdAt: '2024-01-15',
      updatedAt: '2024-03-20',
      featured: true
    },
    {
      id: 'dp2',
      creatorId: 't2',
      creatorName: 'Anna Nowak',
      type: 'video',
      title: 'Yoga dla początkujących - Kurs wideo',
      description: '10 pełnych sesji jogi dla osób zaczynających swoją przygodę. Każda sesja to 30-45 minut ćwiczeń z dokładnymi instrukcjami.',
      price: 149,
      currency: 'PLN',
      rating: 4.9,
      reviewCount: 89,
      purchaseCount: 218,
      tags: ['yoga', 'początkujący', 'elastyczność'],
      sphereIds: ['yoga', 'mindfulness'],
      level: 'beginner',
      fileSize: '2.3 GB',
      createdAt: '2024-02-10',
      updatedAt: '2024-02-10',
      featured: true
    },
    {
      id: 'dp3',
      creatorId: 't3',
      creatorName: 'Piotr Wiśniewski',
      type: 'guide',
      title: 'Techniki bokserskie - od podstaw',
      description: 'Poznaj fundamentalne techniki boksu: praca nóg, ciosy, kombinacje i strategie obronne. Idealny dla początkujących i średnio zaawansowanych.',
      price: 59,
      currency: 'PLN',
      rating: 4.7,
      reviewCount: 64,
      purchaseCount: 127,
      tags: ['boks', 'technika', 'samoobrona'],
      sphereIds: ['boxing', 'fitness'],
      level: 'beginner',
      pages: 85,
      fileSize: '12 MB',
      createdAt: '2024-03-05',
      updatedAt: '2024-03-05',
      featured: false
    },
    {
      id: 'dp4',
      creatorId: 't4',
      creatorName: 'Katarzyna Lewandowska',
      type: 'ebook',
      title: 'Plan treningowy do maratonu',
      description: 'Kompletny 16-tygodniowy plan treningowy przygotowujący do ukończenia maratonu. Zawiera analizę techniki, wskazówki żywieniowe i mentalne.',
      price: 99,
      currency: 'PLN',
      rating: 4.9,
      reviewCount: 142,
      purchaseCount: 289,
      tags: ['bieganie', 'maraton', 'plan treningowy'],
      sphereIds: ['running'],
      level: 'intermediate',
      pages: 98,
      fileSize: '8 MB',
      createdAt: '2024-01-20',
      updatedAt: '2024-04-10',
      featured: true
    },
    {
      id: 'dp5',
      creatorId: 't1',
      creatorName: 'Marcin Kowalski',
      type: 'course',
      title: 'CrossFit - Kompleksowy kurs online',
      description: 'Pełny kurs CrossFit z 50+ lekcjami wideo, planami treningowymi i wsparciem online. Od podstaw do zaawansowanych technik.',
      price: 299,
      currency: 'PLN',
      rating: 4.8,
      reviewCount: 93,
      purchaseCount: 156,
      tags: ['crossfit', 'kondycja', 'siła'],
      sphereIds: ['gym', 'fitness'],
      level: 'all',
      fileSize: '5.2 GB',
      createdAt: '2024-02-01',
      updatedAt: '2024-04-15',
      featured: true
    },
    {
      id: 'dp6',
      creatorId: 't2',
      creatorName: 'Anna Nowak',
      type: 'guide',
      title: 'Pilates dla zdrowego kręgosłupa',
      description: 'E-book z seriami ćwiczeń pilatsu skupionymi na zdrowiu kręgosłupa. Idealne dla osób pracujących przy biurku.',
      price: 49,
      currency: 'PLN',
      rating: 4.6,
      reviewCount: 78,
      purchaseCount: 201,
      tags: ['pilates', 'kręgosłup', 'zdrowie'],
      sphereIds: ['yoga', 'mindfulness'],
      level: 'beginner',
      pages: 65,
      fileSize: '9 MB',
      createdAt: '2024-03-12',
      updatedAt: '2024-03-12',
      featured: false
    }
  ]

  const mockLiveStreams: LiveStream[] = [
    {
      id: 'ls1',
      hostId: 't1',
      hostName: 'Marcin Kowalski',
      title: 'Trening Full Body - Live Session',
      description: 'Intensywny 60-minutowy trening angażujący wszystkie partie mięśniowe. Będziemy pracować z ciężarami i masą własną ciała. Dla wszystkich poziomów!',
      type: 'group',
      category: 'workout',
      scheduledDate: '22 maja 2024',
      scheduledTime: '18:00',
      duration: 60,
      price: 29,
      currency: 'PLN',
      maxParticipants: 30,
      currentParticipants: 18,
      chatEnabled: true,
      recordingAvailable: true,
      recordingPrice: 19,
      sphereIds: ['gym', 'fitness'],
      level: 'all',
      requirements: ['Hantle lub butelki z wodą', 'Mata do ćwiczeń', 'Woda'],
      whatYouWillLearn: [
        'Technika prawidłowego wykonania ćwiczeń',
        'Jak trenować bezpiecznie i efektywnie',
        'Jak dostosować intensywność do swojego poziomu'
      ],
      status: 'scheduled',
      createdAt: '2024-04-10'
    },
    {
      id: 'ls2',
      hostId: 't2',
      hostName: 'Anna Nowak',
      title: 'Poranna Yoga - Powitanie Słońca',
      description: 'Relaksująca 45-minutowa sesja jogi idealnie rozpoczynająca dzień. Skupimy się na rozciąganiu, oddechu i mindfulness.',
      type: 'group',
      category: 'workout',
      scheduledDate: '23 maja 2024',
      scheduledTime: '07:00',
      duration: 45,
      price: 19,
      currency: 'PLN',
      maxParticipants: 50,
      currentParticipants: 42,
      chatEnabled: true,
      recordingAvailable: true,
      recordingPrice: 15,
      sphereIds: ['yoga', 'mindfulness'],
      level: 'beginner',
      requirements: ['Mata do jogi', 'Wygodny strój', 'Koc lub poduszka'],
      whatYouWillLearn: [
        'Podstawowe pozycje jogi',
        'Techniki oddychania',
        'Jak budować poranną praktykę'
      ],
      status: 'scheduled',
      createdAt: '2024-04-15'
    },
    {
      id: 'ls3',
      hostId: 't3',
      hostName: 'Piotr Wiśniewski',
      title: 'Kickboxing - Technika uderzeń',
      description: 'Sesja warsztatowa poświ��cona technice uderzeń w kickboxingu. Nauczysz się prawidłowego wykonania ciosów, kombinacji i pracy nóg.',
      type: 'group',
      category: 'tutorial',
      scheduledDate: '21 maja 2024',
      scheduledTime: '19:00',
      duration: 90,
      price: 39,
      currency: 'PLN',
      maxParticipants: 20,
      currentParticipants: 20,
      chatEnabled: true,
      recordingAvailable: true,
      recordingPrice: 29,
      sphereIds: ['boxing', 'fitness'],
      level: 'intermediate',
      requirements: ['Rękawice bokserskie lub bandaże', 'Worek treningowy (opcjonalnie)'],
      whatYouWillLearn: [
        'Technika ciosów prostych i sierpowych',
        'Kombinacje uderzeń',
        'Praca nóg i dystans',
        'Techniki defensywne'
      ],
      status: 'live',
      createdAt: '2024-04-08'
    },
    {
      id: 'ls4',
      hostId: 't4',
      hostName: 'Katarzyna Lewandowska',
      title: 'Q&A: Przygotowanie do półmaratonu',
      description: 'Sesja pytań i odpowiedzi dla osób przygotowujących się do swojego pierwszego półmaratonu. Porady treningowe, żywieniowe i mentalne.',
      type: 'group',
      category: 'qa',
      scheduledDate: '24 maja 2024',
      scheduledTime: '20:00',
      duration: 60,
      price: 0,
      currency: 'PLN',
      currentParticipants: 67,
      chatEnabled: true,
      recordingAvailable: true,
      recordingPrice: 0,
      sphereIds: ['running'],
      level: 'all',
      whatYouWillLearn: [
        'Jak zaplanować trening',
        'Co jeść przed i po bieganiu',
        'Jak radzić sobie z kontuzjami',
        'Przygotowanie mentalne'
      ],
      status: 'scheduled',
      createdAt: '2024-04-12'
    },
    {
      id: 'ls5',
      hostId: 't1',
      hostName: 'Marcin Kowalski',
      title: 'Indywidualna konsultacja treningowa',
      description: 'Prywatna 30-minutowa konsultacja 1-na-1. Omówimy Twoje cele, stworzę spersonalizowany plan i odpowiem na wszystkie pytania.',
      type: 'private',
      category: 'workshop',
      scheduledDate: '25 maja 2024',
      scheduledTime: '16:00',
      duration: 30,
      price: 99,
      currency: 'PLN',
      maxParticipants: 1,
      currentParticipants: 0,
      chatEnabled: true,
      recordingAvailable: false,
      sphereIds: ['gym', 'fitness'],
      level: 'all',
      status: 'scheduled',
      createdAt: '2024-04-18'
    },
    {
      id: 'ls6',
      hostId: 't2',
      hostName: 'Anna Nowak',
      title: 'Medytacja prowadzona dla początkujących',
      description: 'Spokojna 30-minutowa sesja medytacji prowadzonej. Idealna dla osób zaczynających swoją przygodę z mindfulness.',
      type: 'group',
      category: 'workshop',
      scheduledDate: '20 maja 2024',
      scheduledTime: '21:00',
      duration: 30,
      price: 15,
      currency: 'PLN',
      maxParticipants: 100,
      currentParticipants: 85,
      chatEnabled: false,
      recordingAvailable: true,
      recordingPrice: 10,
      sphereIds: ['yoga', 'mindfulness'],
      level: 'beginner',
      requirements: ['Cicha przestrzeń', 'Słuchawki', 'Wygodne miejsce do siedzenia'],
      whatYouWillLearn: [
        'Podstawy medytacji',
        'Techniki koncentracji',
        'Jak budować codzienną praktykę'
      ],
      status: 'ended',
      createdAt: '2024-04-05'
    }
  ]

  const handleAuthSuccess = async () => {
    const user = await mockBackend.auth.getCurrentUser()
    if (user) {
      setIsAuthenticated(true)
      setUserProfile(user)
      mockBackend.setCurrentUserId(localStorage.getItem('user_id'))
      
      if (user.isTrainer) {
        setIsTrainerMode(true)
      }
    }
  }

  const handleLogout = async () => {
    await mockBackend.auth.logout()
    setIsAuthenticated(false)
    setUserProfile({
      name: '',
      location: '',
      spheres: [],
      level: 'intermediate',
      energy: 25,
      badges: ['early_adopter']
    })
    setSelectedSpheres([])
    toast.info('Wylogowano pomyślnie')
  }

  const handleCreatePost = async (content: string, sphereId?: string, imageUrl?: string) => {
    try {
      if (!content?.trim()) {
        toast.error('Treść posta nie może być pusta')
        return
      }

      if (content.trim().length < 3) {
        toast.error('Post musi mieć minimum 3 znaki')
        return
      }

      if (content.trim().length > 5000) {
        toast.error('Post może mieć maksymalnie 5000 znaków')
        return
      }

      const newPost = await mockBackend.posts.create(content.trim(), sphereId, imageUrl)
      
      if (newPost) {
        setPosts((current) => [newPost, ...(current || [])])
        
        setWeeklyStats((current) => ({
          posts: (current?.posts || 0) + 1,
          postsChange: (current?.postsChange || 0) + 1,
          comments: current?.comments || 0,
          commentsChange: current?.commentsChange || 0,
          reactions: current?.reactions || 0,
          reactionsChange: current?.reactionsChange || 0,
          eventsJoined: current?.eventsJoined || 0,
          eventsChange: current?.eventsChange || 0
        }))
        
        setUserProfile((current) => {
          if (!current) {
            return {
              name: '',
              location: '',
              spheres: [],
              level: 'intermediate' as const,
              energy: 30,
              badges: ['early_adopter']
            }
          }
          return {
            ...current,
            energy: Math.min(current.energy + 5, 100)
          }
        })

        updateDailyActivity()

        toast.success('Post opublikowany!', {
          description: '+5 energii profilu'
        })
      }
    } catch (error) {
      console.error('Błąd tworzenia posta:', error)
      toast.error('Nie udało się opublikować posta', {
        description: 'Spróbuj ponownie'
      })
    }
  }

  const handleAddReaction = (postId: string, type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful') => {
    let wasAdded = false
    
    setPosts((current) => {
      return (current || []).map(post => {
        if (post.id === postId) {
          const existingReactionIndex = post.reactions.findIndex(
            r => r.userName === userProfile?.name
          )

          let newReactions = [...post.reactions]
          
          if (existingReactionIndex >= 0) {
            if (post.reactions[existingReactionIndex].type === type) {
              newReactions.splice(existingReactionIndex, 1)
              wasAdded = false
            } else {
              newReactions[existingReactionIndex] = {
                userId: userProfile?.name || 'user',
                userName: userProfile?.name || 'Użytkownik',
                type
              }
              wasAdded = false
            }
          } else {
            newReactions.push({
              userId: userProfile?.name || 'user',
              userName: userProfile?.name || 'Użytkownik',
              type
            })
            wasAdded = true
          }

          return { ...post, reactions: newReactions }
        }
        return post
      })
    })
    
    if (wasAdded) {
      setWeeklyStats((current) => ({
        posts: current?.posts || 0,
        postsChange: current?.postsChange || 0,
        comments: current?.comments || 0,
        commentsChange: current?.commentsChange || 0,
        reactions: (current?.reactions || 0) + 1,
        reactionsChange: (current?.reactionsChange || 0) + 1,
        eventsJoined: current?.eventsJoined || 0,
        eventsChange: current?.eventsChange || 0
      }))
    }
  }

  const handleAddComment = (postId: string, text: string) => {
    if (!text?.trim()) {
      toast.error('Komentarz nie może być pusty')
      return
    }

    if (text.trim().length < 2) {
      toast.error('Komentarz musi mieć minimum 2 znaki')
      return
    }

    if (text.trim().length > 1000) {
      toast.error('Komentarz mo��e mieć maksymalnie 1000 znaków')
      return
    }

    setPosts((current) => {
      return (current || []).map(post => {
        if (post.id === postId) {
          const newComment: Comment = {
            id: `comment-${Date.now()}`,
            userId: userProfile?.name || 'user',
            userName: userProfile?.name || 'Użytkownik',
            text: text.trim(),
            timestamp: 'Teraz',
            likes: 0
          }

          return {
            ...post,
            comments: [...post.comments, newComment]
          }
        }
        return post
      })
    })

    setWeeklyStats((current) => ({
      posts: current?.posts || 0,
      postsChange: current?.postsChange || 0,
      comments: (current?.comments || 0) + 1,
      commentsChange: (current?.commentsChange || 0) + 1,
      reactions: current?.reactions || 0,
      reactionsChange: current?.reactionsChange || 0,
      eventsJoined: current?.eventsJoined || 0,
      eventsChange: current?.eventsChange || 0
    }))

    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          spheres: [],
          level: 'intermediate' as const,
          energy: 27,
          badges: ['early_adopter']
        }
      }
      return {
        ...current,
        energy: Math.min(current.energy + 2, 100)
      }
    })

    toast.success('Komentarz dodany!', {
      description: '+2 energii',
      action: { label: 'Zobacz wpis', onClick: () => handleTabChange('feed') }
    })
  }

  const handleLikeComment = (postId: string, commentId: string) => {
    setPosts((current) => {
      return (current || []).map(post => {
        if (post.id === postId) {
          return {
            ...post,
            comments: post.comments.map(comment => 
              comment.id === commentId 
                ? { ...comment, likes: comment.likes + 1 }
                : comment
            )
          }
        }
        return post
      })
    })
  }

  const handleSphereToggle = (sphereId: string) => {
    setSelectedSpheres((current = []) => {
      const newSpheres = current.includes(sphereId)
        ? current.filter(id => id !== sphereId)
        : [...current, sphereId]
      
      if (newSpheres.length > 0) {
        if (!selectedSphere || !newSpheres.includes(selectedSphere)) {
          setSelectedSphere(newSpheres[0])
        }
      } else {
        setSelectedSphere(null)
        if (activeTab === 'people' || activeTab === 'events') {
          setActiveTab('spheres')
        }
      }
      
      return newSpheres
    })
  }

  const handleSaveProfile = (updatedProfile: UserProfile) => {
    try {
      const isNewProfile = !userProfile?.name
      
      setUserProfile({
        ...updatedProfile,
        spheres: selectedSpheres || updatedProfile.spheres,
        energy: isNewProfile ? 25 : Math.min((userProfile?.energy || 25) + 10, 100),
        badges: userProfile?.badges || ['early_adopter']
      })

      if (!isNewProfile && userProfile) {
        toast.success('Profil zaktualizowany!', {
          description: 'Twoja energia wzrosła o 10 punktów'
        })
      }
    } catch (error) {
      console.error('Błąd zapisu profilu:', error)
      toast.error('Nie udało się zapisać profilu', {
        description: 'Spróbuj ponownie'
      })
    }
  }

  const handleCreateEvent = () => {
    if (!eventForm.title?.trim()) {
      toast.error('Tytuł wydarzenia jest wymagany')
      return
    }

    if (eventForm.title.trim().length < 5) {
      toast.error('Tytuł wydarzenia musi mieć minimum 5 znaków')
      return
    }

    if (!eventForm.location?.trim()) {
      toast.error('Lokalizacja jest wymagana')
      return
    }

    if (!eventForm.date) {
      toast.error('Data wydarzenia jest wymagana')
      return
    }

    const eventDate = new Date(eventForm.date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    if (eventDate < today) {
      toast.error('Data wydarzenia nie może być w przeszłości')
      return
    }

    if (!eventForm.time) {
      toast.error('Godzina wydarzenia jest wymagana')
      return
    }

    const maxAttendees = parseInt(eventForm.maxAttendees)
    if (isNaN(maxAttendees) || maxAttendees < 2) {
      toast.error('Minimalna liczba uczestników to 2')
      return
    }

    if (maxAttendees > 100) {
      toast.error('Maksymalna liczba uczestników to 100')
      return
    }

    if (!selectedSpheres || selectedSpheres.length === 0) {
      toast.error('Wybierz przynajmniej jedną sferę przed utworzeniem wydarzenia')
      return
    }

    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          level: 'intermediate' as const,
          spheres: [],
          energy: 40,
          badges: ['early_adopter', 'event_organizer']
        }
      }
      const currentBadges = current.badges || ['early_adopter']
      const hasOrganizerBadge = currentBadges.includes('event_organizer')
      
      return {
        ...current,
        energy: Math.min(current.energy + 15, 100),
        badges: hasOrganizerBadge 
          ? currentBadges 
          : [...currentBadges, 'event_organizer']
      }
    })

    const badge = BADGES['event_organizer' as keyof typeof BADGES]
    if (!userProfile?.badges?.includes('event_organizer')) {
      toast.custom((t) => (
        <div className="bg-gradient-to-r from-primary to-secondary p-4 rounded-lg text-white shadow-lg">
          <div className="flex items-center gap-3">
            <Sparkle size={32} weight="fill" />
            <div>
              <p className="font-bold">Nowa odznaka!</p>
              <p className="text-sm opacity-90">{badge.name}</p>
            </div>
          </div>
        </div>
      ))
    }
    
    setEventForm({ title: '', location: '', date: '', time: '', maxAttendees: '10' })
    setShowEventDialog(false)
    
    toast.success('Wydarzenie utworzone!', {
      description: `${eventForm.title.trim()} - ${eventForm.date} o ${eventForm.time}`
    })
  }

  const handleJoinEvent = (eventId: string) => {
    const event = mockEvents.find(e => e.id === eventId)
    
    setJoinedEvents((current) => [...(current || []), eventId])
    
    setWeeklyStats((current) => ({
      posts: current?.posts || 0,
      postsChange: current?.postsChange || 0,
      comments: current?.comments || 0,
      commentsChange: current?.commentsChange || 0,
      reactions: current?.reactions || 0,
      reactionsChange: current?.reactionsChange || 0,
      eventsJoined: (current?.eventsJoined || 0) + 1,
      eventsChange: (current?.eventsChange || 0) + 1
    }))
    
    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          level: 'intermediate' as const,
          spheres: [],
          energy: 30,
          badges: ['early_adopter']
        }
      }
      return {
        ...current,
        energy: Math.min(current.energy + 5, 100)
      }
    })
    
    if (event) {
      notificationSystem.notifyEventReminder(
        event.title,
        `${event.date} o ${event.time}`,
        () => handleTabChange('events')
      )
    }
    
    updateDailyActivity()
    toast.success('Dołączono do wydarzenia!', {
      description: event ? `${event.title} – ${event.date} o ${event.time}` : '+5 energii profilu',
      action: event
        ? { label: 'Szczegóły', onClick: () => { setSelectedEvent(event); setShowEventDetailsDialog(true) } }
        : undefined
    })
  }

  const handleToggleFavoriteEvent = (eventId: string) => {
    setFavoriteEvents((current) => {
      const isFavorite = (current || []).includes(eventId)
      if (isFavorite) {
        toast.info('Usunięto z ulubionych')
        return (current || []).filter(id => id !== eventId)
      } else {
        toast.success('Dodano do ulubionych')
        return [...(current || []), eventId]
      }
    })
  }

  const handleShareEvent = (event: Event) => {
    const shareText = `${event.title}\n${event.date} o ${event.time}\n${event.location}`
    
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: shareText,
      }).catch(() => {})
    } else {
      navigator.clipboard.writeText(shareText)
      toast.success('Skopiowano do schowka')
    }
  }

  const handleMessageUser = (userId?: string) => {
    if (!userId) {
      toast.info('Otwieranie centrum wiadomości')
    }
    setShowMessaging(true)
  }

  const handleSendMessage = (conversationId: string, message: string) => {
    setConversations((current) => {
      const updated = (current || []).map(conv => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: [
              ...conv.messages,
              {
                id: `msg-${Date.now()}`,
                senderId: userProfile?.name || 'user',
                text: message,
                timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
              }
            ],
            lastMessage: message,
            lastMessageTime: 'Teraz'
          }
        }
        return conv
      })
      return updated
    })
    toast.success('Wiadomość wysłana!')
  }

  const handleCompleteSession = (sessionId: string) => {
    const session = mockSessions.find(s => s.id === sessionId)
    if (!session) return

    setBookings((current) =>
      (current || []).map(b =>
        b.sessionId === sessionId ? { ...b, status: 'completed' as const } : b
      )
    )

    setSelectedSessionForReview(session)
    setShowReviewDialog(true)
  }

  const handleSubmitReview = (rating: number, comment: string) => {
    if (!selectedSessionForReview) return

    const newReview: TrainerReview = {
      id: `review-${Date.now()}`,
      trainerId: selectedSessionForReview.trainerId,
      userId: userProfile?.name || 'user',
      userName: userProfile?.name || 'Użytkownik',
      rating,
      comment,
      date: new Date().toLocaleDateString('pl-PL'),
      sessionType: selectedSessionForReview.type === 'individual' ? 'Indywidualna' : 'Grupowa'
    }

    setTrainerReviews((current) => [...(current || []), newReview])

    const newProgress: TrainingProgress = {
      id: `progress-${Date.now()}`,
      sessionId: selectedSessionForReview.id,
      userId: userProfile?.name || 'user',
      trainerId: selectedSessionForReview.trainerId,
      date: selectedSessionForReview.date,
      duration: selectedSessionForReview.duration,
      notes: comment,
      rating,
      review: comment
    }

    setTrainingProgress((current) => [...(current || []), newProgress])

    toast.success('Dziękujemy za opinię!', {
      description: 'Twoja ocena pomoże innym w wyborze trenera'
    })
  }

  const handleApproveBooking = (bookingId: string) => {
    setBookings((current) =>
      (current || []).map(b =>
        b.id === bookingId ? { ...b, status: 'confirmed' as const } : b
      )
    )
    toast.success('Rezerwacja zatwierdzona!')
  }

  const handleRejectBooking = (bookingId: string) => {
    setBookings((current) =>
      (current || []).map(b =>
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      )
    )
    toast.info('Rezerwacja odrzucona')
  }

  const handleMarkNotificationAsRead = (id: string) => {
    setNotifications((current) => 
      (current || []).map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const handleMarkAllNotificationsAsRead = () => {
    setNotifications((current) => 
      (current || []).map(n => ({ ...n, read: true }))
    )
  }

  const handleInviteFriend = () => {
    toast.success('Link zaproszenia skopiowany!', {
      description: 'Udostępnij go znajomym zainteresowanym tą sferą'
    })
  }

  const handleSetGoal = () => {
    handleTabChange('goals')
  }

  const handleAddGoal = (goal: Omit<PersonalGoal, 'id' | 'createdAt' | 'current' | 'completedAt'>) => {
    const newGoal: PersonalGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
      createdAt: new Date().toISOString(),
      current: 0
    }
    
    setPersonalGoals((current) => [...(current || []), newGoal])
    
    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          spheres: [],
          level: 'intermediate' as const,
          energy: 30,
          badges: ['early_adopter']
        }
      }
      return {
        ...current,
        energy: Math.min(current.energy + 5, 100)
      }
    })
    
    setUserPoints((current) => (current || 0) + 5)
    
    toast.success('Cel dodany!', {
      description: 'Śledź swój postęp w zakładce Cele. +5 energii i punktów'
    })
  }

  const handleDeleteGoal = (goalId: string) => {
    setPersonalGoals((current) => (current || []).filter(g => g.id !== goalId))
    toast.info('Cel usunięty')
  }

  const handleCompleteGoal = (goalId: string) => {
    const goal = personalGoals?.find(g => g.id === goalId)
    if (!goal) return
    
    setPersonalGoals((current) =>
      (current || []).map(g =>
        g.id === goalId
          ? { ...g, completedAt: new Date().toISOString(), current: g.target }
          : g
      )
    )
    
    const rewardEnergy = goal.reward.includes('energia') 
      ? parseInt(goal.reward.match(/\d+/)?.[0] || '50')
      : 50
    
    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          spheres: [],
          level: 'intermediate' as const,
          energy: rewardEnergy,
          badges: ['early_adopter']
        }
      }
      return {
        ...current,
        energy: Math.min(current.energy + rewardEnergy, 100)
      }
    })
    
    setUserPoints((current) => (current || 0) + rewardEnergy)
    
    toast.success('Gratulacje! 🎉', {
      description: `Cel ukończony! ${goal.reward || `+${rewardEnergy} energii i punktów`}`
    })
  }

  const handlePurchaseProduct = (productId: string) => {
    const product = mockDigitalProducts.find(p => p.id === productId)
    if (!product) return

    const newPurchase: Purchase = {
      id: `purchase-${Date.now()}`,
      userId: userProfile?.name || 'user',
      productId,
      type: 'digital_product',
      amount: product.price,
      currency: product.currency,
      status: 'completed',
      purchasedAt: new Date().toISOString(),
      accessGrantedAt: new Date().toISOString()
    }

    setPurchases((current) => [...(current || []), newPurchase])
    
    toast.success('Produkt zakupiony!', {
      description: `${product.title} jest teraz dostępny w Twojej bibliotece`
    })
  }

  const handlePurchaseStream = (streamId: string) => {
    const stream = mockLiveStreams.find(s => s.id === streamId)
    if (!stream) return

    const newPurchase: Purchase = {
      id: `purchase-${Date.now()}`,
      userId: userProfile?.name || 'user',
      streamId,
      type: 'live_stream',
      amount: stream.price,
      currency: stream.currency,
      status: 'completed',
      purchasedAt: new Date().toISOString(),
      accessGrantedAt: new Date().toISOString()
    }

    setPurchases((current) => [...(current || []), newPurchase])
    
    if (stream.status === 'live') {
      toast.success('Miejsce zarezerwowane!', {
        description: 'Możesz teraz dołączyć do transmisji'
      })
    } else {
      toast.success('Miejsce zarezerwowane!', {
        description: `Dostęp do transmisji: ${stream.scheduledDate} o ${stream.scheduledTime}`
      })
    }
  }

  const handlePreviewProduct = (productId: string) => {
    const product = mockDigitalProducts.find(p => p.id === productId)
    if (!product) return
    
    toast.info('Podgląd produktu', {
      description: 'Funkcjonalność podglądu będzie dostępna wkrótce'
    })
  }

  const handleDownloadProduct = (productId: string) => {
    const product = mockDigitalProducts.find(p => p.id === productId)
    if (!product) return
    
    const isPurchased = purchases?.some(p => p.productId === productId && p.status === 'completed')
    
    if (!isPurchased) {
      toast.error('Najpierw musisz kupić ten produkt')
      return
    }
    
    toast.success('Pobieranie rozpoczęte', {
      description: `${product.title} jest pobierany...`
    })
  }

  const handleJoinStream = (streamId: string) => {
    const stream = mockLiveStreams.find(s => s.id === streamId)
    if (!stream) return
    
    const isPurchased = purchases?.some(p => p.streamId === streamId && p.status === 'completed')
    
    if (!isPurchased) {
      toast.error('Najpierw musisz zakupić dostęp do tej transmisji')
      return
    }
    
    if (stream.status !== 'live') {
      toast.info('Transmisja jeszcze się nie rozpoczęła', {
        description: `Zaplanowana na ${stream.scheduledDate} o ${stream.scheduledTime}`
      })
      return
    }
    
    toast.success('Łączenie z transmisją...', {
      description: 'Za chwilę zostaniesz przekierowany'
    })
  }

  const handleWatchRecording = (streamId: string) => {
    const stream = mockLiveStreams.find(s => s.id === streamId)
    if (!stream) return
    
    const isPurchased = purchases?.some(p => p.streamId === streamId && p.status === 'completed')
    
    if (!isPurchased) {
      toast.error('Najpierw musisz zakupić dostęp do tego nagrania')
      return
    }
    
    toast.success('Uruchamianie nagrania...', {
      description: stream.title
    })
  }

  const handleViewStreamDetails = (streamId: string) => {
    const stream = mockLiveStreams.find(s => s.id === streamId)
    if (!stream) return
    
    toast.info('Szczegóły transmisji', {
      description: 'Szczegółowy widok będzie dostępny wkrótce'
    })
  }


  const handleConnectWithUser = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId)
    
    setFollowingUsers((current) => [...(current || []), userId])
    setUserPoints((current) => (current || 0) + 5)
    
    if (user) {
      notificationSystem.notifyNewFollower(
        user.name,
        () => handleTabChange('following')
      )
    }
    
    toast.success('Wysłano zaproszenie!', {
      description: 'Poczekaj na odpowiedź użytkownika. +5 punktów'
    })
  }

  const handleViewUserProfile = (userId: string) => {
    const user = mockUsers.find(u => u.id === userId)
    if (!user) return

    const isFriend = friends?.some(f => f.userId === userId)
    const hasSentRequest = friendRequests?.some(
      r => r.senderId === (userProfile?.name || 'current') && r.receiverId === userId && r.status === 'pending'
    )
    const hasReceivedRequest = friendRequests?.some(
      r => r.receiverId === (userProfile?.name || 'current') && r.senderId === userId && r.status === 'pending'
    )

    const publicProfile: UserPublicProfile = {
      id: user.id,
      name: user.name,
      location: user.location,
      spheres: [user.sphere],
      level: user.level,
      energy: user.energy,
      badges: ['early_adopter'],
      bio: 'Pasjonat aktywnego trybu życia. Zawsze otwarty na nowe wyzwania!',
      joinedDate: '3 miesiące temu',
      totalEvents: Math.floor(Math.random() * 20) + 5,
      totalTrainingSessions: Math.floor(Math.random() * 15) + 2,
      achievements: ['ach1', 'ach2', 'ach3'],
      currentStreak: Math.floor(Math.random() * 30) + 1,
      followers: Math.floor(Math.random() * 50) + 10,
      following: Math.floor(Math.random() * 40) + 5,
      isFollowing: followingUsers?.includes(userId),
      isFriend,
      friendRequestSent: hasSentRequest,
      friendRequestReceived: hasReceivedRequest
    }

    setSelectedUserProfile(publicProfile)
    setShowUserProfileDialog(true)
  }

  const handleFollowUser = (userId: string) => {
    setFollowingUsers((current) => [...(current || []), userId])
    setUserPoints((current) => (current || 0) + 5)
    
    if (selectedUserProfile) {
      setSelectedUserProfile({
        ...selectedUserProfile,
        isFollowing: true,
        followers: (selectedUserProfile.followers || 0) + 1
      })
    }
    
    toast.success('Obserwujesz użytkownika!', {
      description: '+5 punktów',
      action: { label: 'Zobacz profil', onClick: () => handleViewUserProfile(userId) }
    })
  }

  const handleUnfollowUser = (userId: string) => {
    setFollowingUsers((current) => (current || []).filter(id => id !== userId))
    
    if (selectedUserProfile) {
      setSelectedUserProfile({
        ...selectedUserProfile,
        isFollowing: false,
        followers: Math.max((selectedUserProfile.followers || 0) - 1, 0)
      })
    }
    
    toast.info('Przestałeś obserwować użytkownika')
  }

  const handleSendFriendRequest = (userId: string, message?: string) => {
    const user = mockUsers.find(u => u.id === userId)
    if (!user) return

    const alreadySent = friendRequests?.some(
      r => r.receiverId === userId && r.senderId === (userProfile?.name || 'current')
    )
    if (alreadySent) {
      toast.info('Zaproszenie już wysłane', {
        description: 'Poczekaj na odpowiedź użytkownika'
      })
      return
    }

    const alreadyFriends = friends?.some(f => f.userId === userId)
    if (alreadyFriends) {
      toast.info('Jesteście już znajomymi!')
      return
    }

    const newRequest: FriendRequest = {
      id: `fr-${Date.now()}`,
      senderId: userProfile?.name || 'current',
      senderName: userProfile?.name || 'Użytkownik',
      senderLocation: userProfile?.location,
      senderSpheres: selectedSpheres || [],
      senderLevel: userProfile?.level || 'intermediate',
      senderEnergy: userProfile?.energy || 0,
      receiverId: userId,
      status: 'pending',
      message,
      sentAt: new Date().toISOString()
    }

    setFriendRequests((current) => [...(current || []), newRequest])
    setUserPoints((current) => (current || 0) + 3)

    toast.success('Zaproszenie wysłane!', {
      description: `Wysłano zaproszenie do ${user.name}. +3 punkty`
    })
  }

  const handleAcceptFriendRequest = (requestId: string) => {
    const request = friendRequests?.find(r => r.id === requestId)
    if (!request) return

    const newFriend: Friend = {
      id: `friend-${Date.now()}`,
      userId: request.senderId,
      name: request.senderName,
      avatar: request.senderAvatar,
      location: request.senderLocation,
      spheres: request.senderSpheres,
      level: request.senderLevel,
      energy: request.senderEnergy,
      friendSince: new Date().toISOString(),
      mutualSpheres: selectedSpheres?.filter(s => request.senderSpheres?.includes(s))
    }

    setFriends((current) => [...(current || []), newFriend])
    setFriendRequests((current) => 
      (current || []).filter(r => r.id !== requestId)
    )
    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          spheres: [],
          level: 'intermediate' as const,
          energy: 10,
          badges: ['early_adopter']
        }
      }
      return {
        ...current,
        energy: Math.min(current.energy + 10, 100)
      }
    })
    setUserPoints((current) => (current || 0) + 10)

    toast.success('Nowy znajomy!', {
      description: `${request.senderName} jest teraz Twoim znajomym. +10 energii i punktów`
    })
  }

  const handleRejectFriendRequest = (requestId: string) => {
    const request = friendRequests?.find(r => r.id === requestId)
    
    setFriendRequests((current) => 
      (current || []).map(r => 
        r.id === requestId 
          ? { ...r, status: 'rejected' as const, respondedAt: new Date().toISOString() }
          : r
      )
    )

    setTimeout(() => {
      setFriendRequests((current) => 
        (current || []).filter(r => r.id !== requestId)
      )
    }, 2000)

    toast.info('Zaproszenie odrzucone', {
      description: request ? `Odrzucono zaproszenie od ${request.senderName}` : undefined
    })
  }

  const handleCancelFriendRequest = (requestId: string) => {
    setFriendRequests((current) => 
      (current || []).filter(r => r.id !== requestId)
    )

    toast.info('Zaproszenie anulowane')
  }

  const handleRemoveFriend = (friendId: string) => {
    const friend = friends?.find(f => f.userId === friendId)
    
    setFriends((current) => 
      (current || []).filter(f => f.userId !== friendId)
    )

    toast.info('Usunięto ze znajomych', {
      description: friend ? `${friend.name} nie jest już Twoim znajomym` : undefined
    })
  }

  const handleCreatePrivateEvent = (friendIds: string[]) => {
    setShowEventDialog(true)
    toast.info('Tworzenie prywatnego wydarzenia', {
      description: 'To wydarzenie będzie widoczne tylko dla znajomych'
    })
  }

  const handleSearchSelectUser = (userId: string) => {
    handleViewUserProfile(userId)
  }

  const handleSearchSelectEvent = (eventId: string) => {
    const event = mockEvents.find(e => e.id === eventId)
    if (event) {
      const sphere = SPHERES.find(s => s.id === event.sphereId)
      if (sphere && selectedSpheres?.includes(sphere.id)) {
        setSelectedSphere(sphere.id)
        handleTabChange('events')
      } else {
        toast.info('To wydarzenie należy do sfery, do której nie należysz', {
          description: 'Dołącz do tej sfery, aby zobaczyć szczegóły'
        })
      }
    }
  }

  const handleViewEvent = (eventId: string) => {
    const event = mockEvents.find(e => e.id === eventId)
    if (event) {
      setSelectedEvent(event)
      setShowEventDetailsDialog(true)
    }
  }

  const handleViewEventDetails = (event: Event) => {
    setSelectedEvent(event)
    setShowEventDetailsDialog(true)
  }

  const handleSearchSelectTrainer = (trainerId: string) => {
    handleViewTrainerProfile(trainerId)
  }

  const handleSearchSelectPost = (postId: string) => {
    handleTabChange('feed')
    setTimeout(() => {
      requestAnimationFrame(() => {
        const postElement = document.getElementById(`post-${postId}`)
        if (postElement) {
          postElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
          postElement.classList.add('ring-2', 'ring-primary', 'ring-offset-2')
          setTimeout(() => {
            postElement.classList.remove('ring-2', 'ring-primary', 'ring-offset-2')
          }, 2000)
        }
      })
    }, 500)
  }

  const handleStartChallenge = (challengeId: string) => {
    setChallenges((current) => {
      const existing = (current || []).find(c => c.id === challengeId)
      if (existing) return current || []
      
      const challenge = mockChallenges.find(c => c.id === challengeId)
      if (!challenge) return current || []
      
      return [...(current || []), { ...challenge, current: 1 }]
    })
    
    const badgeId = `badge-challenge-${challengeId}`
    if (!activityBadges?.includes(badgeId)) {
      setActivityBadges((current) => [...(current || []), badgeId])
      
      setUserProfile((current) => {
        if (!current) {
          return {
            name: '',
            location: '',
            spheres: [],
            level: 'intermediate' as const,
            energy: 30,
            badges: ['early_adopter', 'challenge_starter']
          }
        }
        return {
          ...current,
          energy: Math.min(current.energy + 5, 100)
        }
      })
      
      setUserPoints((current) => (current || 0) + 5)
      
      toast.custom((t) => (
        <div className="bg-gradient-to-r from-primary to-secondary p-4 rounded-lg text-white shadow-lg">
          <div className="flex items-center gap-3">
            <Trophy size={32} weight="fill" />
            <div>
              <p className="font-bold">Nowa odznaka!</p>
              <p className="text-sm opacity-90">Zdobyto: Rozpoczynający Wyzwania</p>
              <p className="text-xs opacity-75 mt-1">+5 energii i punktów</p>
            </div>
          </div>
        </div>
      ), { duration: 4000 })
    }
    
    toast.success('Wyzwanie rozpoczęte!', {
      description: 'Śledź swój postęp w zakładce Wyzwania. +5 energii'
    })
  }

  const handleClaimReward = (challengeId: string) => {
    const challenge = allChallenges.find(c => c.id === challengeId)
    if (!challenge || !challenge.completed) return
    const bonusReward = challenge.bonusMultiplier 
      ? challenge.rewardEnergy * challenge.bonusMultiplier 
      : challenge.rewardEnergy
    
    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          spheres: [],
          level: 'intermediate' as const,
          energy: bonusReward,
          badges: ['early_adopter']
        }
      }
      return {
        ...current,
        energy: Math.min(current.energy + bonusReward, 100)
      }
    })
    setUserPoints((current) => (current || 0) + bonusReward)
    
    setChallenges((current) =>
      (current || []).filter(c => c.id !== challengeId)
    )
    if (challenge.isDaily) {
      setActiveDailyChallenge(null)
    } else if (challenge.isWeekly) {
      setActiveWeeklyChallenge(null)
    } else if (challenge.isSeasonal) {
      setActiveSeasonalChallenge(null)
    }
    
    const completeBadgeId = `badge-challenge-complete-${challengeId}`
    if (!activityBadges?.includes(completeBadgeId)) {
      setActivityBadges((current) => [...(current || []), completeBadgeId])
      
      toast.custom((t) => (
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 p-4 rounded-lg text-white shadow-lg">
          <div className="flex items-center gap-3">
            <Medal size={32} weight="fill" />
            <div>
              <p className="font-bold">Odznaka za ukończenie!</p>
              <p className="text-sm opacity-90">{challenge.title}</p>
              <p className="text-xs opacity-75 mt-1">Sprawdź swoją kolekcję odznak</p>
            </div>
          </div>
        </div>
      ), { duration: 4000 })
    }
    
    const bonusMessage = challenge.bonusMultiplier 
      ? ` (x${challenge.bonusMultiplier} bonus sezonowy!)` 
      : ''
    
    toast.success('🎉 Nagroda odebrana!', {
      description: `+${bonusReward} energii i punktów${bonusMessage}`
    })
  }

  const handleViewTrainerProfile = (trainerId: string) => {
    const trainer = mockTrainers.find(t => t.id === trainerId)
    if (trainer) {
      setSelectedTrainer(trainer)
      setShowTrainerProfile(true)
    }
  }

  const handleBookTrainerSession = (trainerId: string) => {
    const trainer = mockTrainers.find(t => t.id === trainerId)
    if (trainer) {
      setSelectedTrainer(trainer)
      setShowBookingDialog(true)
    }
  }

  const handleBookSession = (sessionId: string) => {
    try {
      const session = mockSessions.find(s => s.id === sessionId)
      if (!session) {
        toast.error('Nie znaleziono sesji')
        return
      }

      const newBooking: Booking = {
        id: `b-${Date.now()}`,
        sessionId: session.id,
        userId: userProfile?.name || 'user',
        status: 'confirmed',
        bookedAt: new Date().toISOString()
      }

      setBookings((current) => [...(current || []), newBooking])
      setUserProfile((current) => {
        if (!current) {
          return {
            name: '',
            location: '',
            level: 'intermediate' as const,
            spheres: [],
            energy: 35,
            badges: ['early_adopter']
          }
        }
        return {
          ...current,
          energy: Math.min(current.energy + 10, 100)
        }
      })

      updateDailyActivity()

      toast.success('Sesja zarezerwowana!', {
        description: `${session.title} - ${session.date} o ${session.time}. +10 energii`
      })
    } catch (error) {
      console.error('Błąd rezerwacji sesji:', error)
      toast.error('Nie udało się zarezerwować sesji', {
        description: 'Spróbuj ponownie'
      })
    }
  }

  const handleConfirmBooking = (bookingData: {
    trainerId: string
    date: string
    time: string
    duration: number
    notes: string
  }) => {
    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      sessionId: `custom-${Date.now()}`,
      userId: userProfile?.name || 'user',
      status: 'pending',
      bookedAt: new Date().toISOString()
    }

    setBookings((current) => [...(current || []), newBooking])
    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          level: 'intermediate' as const,
          spheres: [],
          energy: 35,
          badges: ['early_adopter']
        }
      }
      return {
        ...current,
        energy: Math.min(current.energy + 10, 100)
      }
    })

    toast.success('Zapytanie o sesję wysłane!', {
      description: 'Trener potwierdzi dostępność w ciągu 24h. +10 energii'
    })
  }

  const handleCreateTrainingSession = (sessionData: any) => {
    const currentTrainerId = userProfile?.name || 'current-trainer'
    const newSession: TrainingSession = {
      id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      trainerId: currentTrainerId,
      trainerName: userProfile?.name || 'Trener',
      title: sessionData.title,
      type: sessionData.type,
      date: sessionData.date,
      time: sessionData.time,
      duration: sessionData.duration,
      location: sessionData.location,
      price: sessionData.price,
      maxParticipants: sessionData.maxParticipants,
      currentParticipants: 0,
      description: sessionData.description,
      level: sessionData.level
    }

    console.log('Creating new session:', newSession)
    setTrainingSessions((current) => {
      const updated = [...(current || []), newSession]
      console.log('Updated sessions:', updated)
      return updated
    })

    toast.success('Sesja treningowa utworzona!', {
      description: `${newSession.title} - ${newSession.date} o ${newSession.time}`
    })
  }

  const handleStartLiveSession = (sessionId: string) => {
    setActiveLiveSession(sessionId)
    setShowLiveSession(true)
    
    setTrainingSessions((current) =>
      (current || []).map(s =>
        s.id === sessionId ? { ...s, isLive: true, liveSessionId: `live-${Date.now()}` } : s
      )
    )

    toast.success('Sesja live rozpoczęta!', {
      description: 'Uczestnicy mogą teraz dołączyć do treningu'
    })
  }

  const handleEndLiveSession = () => {
    if (activeLiveSession) {
      setTrainingSessions((current) =>
        (current || []).map(s =>
          s.id === activeLiveSession ? { ...s, isLive: false } : s
        )
      )
    }
    
    setActiveLiveSession(null)
    setShowLiveSession(false)
    
    toast.success('Sesja live zakończona', {
      description: 'Dziękujemy za wspaniały trening!'
    })
  }

  const handleJoinLiveSession = (sessionId: string) => {
    setActiveLiveSession(sessionId)
    setShowLiveSession(true)
    
    toast.success('Dołączono do sesji live!', {
      description: 'Udanego treningu!'
    })
  }

  const handleLeaveLiveSession = () => {
    setActiveLiveSession(null)
    setShowLiveSession(false)
    
    toast.info('Opuszczono sesję live')
  }



  const handleStartTrainerStream = (streamData: TrainerStreamData) => {
    const newStream: TrainerStream = {
      id: `trainer-stream-${Date.now()}`,
      trainerId: userProfile?.name || 'trainer',
      trainerName: userProfile?.name || 'Trener',
      sessionId: streamData.sessionId,
      title: streamData.title,
      description: streamData.description,
      type: streamData.type,
      level: streamData.level,
      price: streamData.price,
      maxParticipants: streamData.maxParticipants,
      currentParticipants: 0,
      duration: streamData.duration,
      isLive: true,
      startedAt: new Date().toISOString(),
      participants: [],
      chatMessages: [{
        id: `msg-${Date.now()}`,
        userId: 'system',
        userName: 'System',
        text: `${userProfile?.name || 'Trener'} rozpoczął transmisję`,
        timestamp: new Date().toISOString(),
        isSystemMessage: true
      }],
      chatEnabled: streamData.chatEnabled,
      recordingEnabled: streamData.recordingEnabled,
      viewCount: 0,
      peakViewers: 0,
      status: 'live'
    }

    setTrainerStreams((current) => [...(current || []), newStream])
    setActiveTrainerStream(newStream.id)
    setShowTrainerStreamView(true)
    setShowStartTrainerStreamDialog(false)

    toast.success('Transmisja treningowa rozpoczęta!', {
      description: 'Jesteś już na żywo. Klienci mogą teraz dołączyć.'
    })
  }

  const handleJoinTrainerStream = (streamId: string) => {
    const stream = trainerStreams?.find(s => s.id === streamId)
    if (!stream) {
      toast.error('Nie znaleziono transmisji')
      return
    }

    if (stream.maxParticipants && stream.currentParticipants >= stream.maxParticipants) {
      toast.error('Transmisja jest pełna', {
        description: 'Osiągnięto maksymalną liczbę uczestników'
      })
      return
    }

    const isAlreadyParticipant = stream.participants.some(p => p.id === userProfile?.name)
    
    if (!isAlreadyParticipant) {
      setTrainerStreams((current) => 
        (current || []).map(s => {
          if (s.id === streamId) {
            const newParticipant: StreamParticipant = {
              id: userProfile?.name || 'user',
              name: userProfile?.name || 'Użytkownik',
              joinedAt: new Date().toISOString(),
              role: 'participant'
            }
            
            const systemMessage: StreamMessage = {
              id: `msg-${Date.now()}`,
              userId: 'system',
              userName: 'System',
              text: `${userProfile?.name || 'Uczestnik'} dołączył do transmisji`,
              timestamp: new Date().toISOString(),
              isSystemMessage: true
            }
            
            return {
              ...s,
              participants: [...s.participants, newParticipant],
              chatMessages: [...s.chatMessages, systemMessage],
              currentParticipants: s.currentParticipants + 1,
              viewCount: s.viewCount + 1,
              peakViewers: Math.max(s.peakViewers, s.participants.length + 1)
            }
          }
          return s
        })
      )
    }

    setActiveTrainerStream(streamId)
    setShowTrainerStreamView(true)
    
    toast.success('Dołączono do transmisji treningowej!', {
      description: stream.title
    })
  }

  const handleEndTrainerStream = () => {
    if (!activeTrainerStream) return
    
    setTrainerStreams((current) =>
      (current || []).map(s =>
        s.id === activeTrainerStream
          ? { ...s, isLive: false, endedAt: new Date().toISOString(), status: 'ended' as const }
          : s
      )
    )
    
    setActiveTrainerStream(null)
    setShowTrainerStreamView(false)
    
    toast.success('Transmisja zakończona', {
      description: 'Dziękujemy za wspaniały trening!'
    })
  }

  const handleLeaveTrainerStream = () => {
    if (!activeTrainerStream) return
    
    const stream = trainerStreams?.find(s => s.id === activeTrainerStream)
    const isHost = stream?.trainerId === userProfile?.name
    
    if (isHost) {
      handleEndTrainerStream()
    } else {
      setTrainerStreams((current) =>
        (current || []).map(s => {
          if (s.id === activeTrainerStream) {
            const systemMessage: StreamMessage = {
              id: `msg-${Date.now()}`,
              userId: 'system',
              userName: 'System',
              text: `${userProfile?.name || 'Uczestnik'} opuścił transmisję`,
              timestamp: new Date().toISOString(),
              isSystemMessage: true
            }
            
            return {
              ...s,
              participants: s.participants.filter(p => p.id !== userProfile?.name),
              chatMessages: [...s.chatMessages, systemMessage],
              currentParticipants: Math.max(0, s.currentParticipants - 1)
            }
          }
          return s
        })
      )
      
      setActiveTrainerStream(null)
      setShowTrainerStreamView(false)
      
      toast.info('Opuszczono transmisję')
    }
  }

  const handleStartStreamForSession = (session: TrainingSession) => {
    setSelectedSessionForStream(session)
    setShowStartTrainerStreamDialog(true)
  }

  const handleReportContent = (type: 'post' | 'user' | 'event' | 'comment', id: string, author?: string) => {
    setReportTarget({ type, id, author })
    setShowReportDialog(true)
  }

  const handleUpdateEmail = (email: string) => {
    setUserProfile((current) => {
      if (!current) {
        return {
          name: '',
          location: '',
          spheres: [],
          level: 'intermediate' as const,
          energy: 25,
          badges: ['early_adopter'],
          email
        }
      }
      return { ...current, email }
    })
  }

  const handleUpdatePassword = (oldPassword: string, newPassword: string) => {
    console.log('Password update requested')
  }

  const handleDeleteAccount = () => {
    toast.error('Konto zostanie usunięte', {
      description: 'Wszystkie Twoje dane zostaną trwale usunięte'
    })
    setTimeout(() => {
      handleLogout()
    }, 2000)
  }

  const handleExportData = () => {
    console.log('Data export requested')
  }

  const handleUploadPhoto = (file: File, sphereId?: string, caption?: string) => {
    const reader = new FileReader()
    reader.onloadend = () => {
      const newPhoto = {
        id: `photo-${Date.now()}`,
        url: reader.result as string,
        sphereId,
        caption,
        uploadedAt: new Date().toISOString(),
        isProfilePhoto: profilePhotos?.length === 0,
        isFeatured: false
      }
      
      setProfilePhotos((current) => [...(current || []), newPhoto])
      
      setUserProfile((current) => {
        if (!current) {
          return {
            name: '',
            location: '',
            spheres: [],
            level: 'intermediate' as const,
            energy: 30,
            badges: ['early_adopter']
          }
        }
        return {
          ...current,
          energy: Math.min(current.energy + 3, 100)
        }
      })
      
      setUserPoints((current) => (current || 0) + 3)
      
      const photoBadgeId = 'badge-photo-upload'
      if (!activityBadges?.includes(photoBadgeId) && (profilePhotos?.length || 0) + 1 >= 3) {
        setActivityBadges((current) => [...(current || []), photoBadgeId])
        
        toast.custom((t) => (
          <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-4 rounded-lg text-white shadow-lg">
            <div className="flex items-center gap-3">
              <Sparkle size={32} weight="fill" />
              <div>
                <p className="font-bold">Nowa odznaka!</p>
                <p className="text-sm opacity-90">Fotograf - dodano 3+ zdjęcia</p>
              </div>
            </div>
          </div>
        ), { duration: 4000 })
      }
      
      toast.success('Zdjęcie dodane!', {
        description: '+3 energii i punktów'
      })
    }
    reader.readAsDataURL(file)
  }

  const handleDeletePhoto = (photoId: string) => {
    setProfilePhotos((current) => (current || []).filter(p => p.id !== photoId))
    toast.info('Zdjęcie usunięte')
  }

  const handleSetProfilePhoto = (photoId: string) => {
    setProfilePhotos((current) => 
      (current || []).map(p => ({
        ...p,
        isProfilePhoto: p.id === photoId
      }))
    )
    toast.success('Zdjęcie profilowe zaktualizowane')
  }

  const handleToggleFeatured = (photoId: string) => {
    setProfilePhotos((current) =>
      (current || []).map(p =>
        p.id === photoId ? { ...p, isFeatured: !p.isFeatured } : p
      )
    )
    const photo = profilePhotos?.find(p => p.id === photoId)
    toast.success(photo?.isFeatured ? 'Usunięto z wyróżnionych' : 'Dodano do wyróżnionych')
  }

  const handleTabChange = (tab: string) => {
    if (isTrainerMode && !tab.startsWith('trainer-')) {
      if (tab === 'feed') {
        setIsTrainerMode(false)
      } else {
        return
      }
    }
    
    if (tab === 'people' || tab === 'events') {
      if (!selectedSpheres || selectedSpheres.length === 0) {
        toast.info('Najpierw wybierz swoje sfery', {
          description: 'Przejdź do zakładki Sfery i wybierz tematy, które Cię interesują'
        })
        setActiveTab('spheres')
        return
      }
      if (!selectedSphere) {
        setSelectedSphere(selectedSpheres[0])
      }
    }
    
    setActiveTab(tab)
    
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const filteredPosts = useMemo(() => {
    const allPosts = (posts && posts.length > 0) ? posts : mockPosts
    
    if (feedFilter === 'all') {
      return allPosts
    } else if (feedFilter === 'spheres') {
      return allPosts.filter(post => 
        !post.sphereId || (selectedSpheres && selectedSpheres.includes(post.sphereId))
      )
    } else {
      return allPosts
    }
  }, [posts, feedFilter, selectedSpheres, mockPosts])

  const mockChallenges: Challenge[] = [
    {
      id: 'ch1',
      title: 'Społecznikowiec',
      description: 'Weź udział w 5 wydarzeniach',
      type: 'event',
      target: 5,
      current: joinedEvents?.length || 0,
      reward: '+50 energii',
      rewardEnergy: 50,
      icon: 'CalendarPlus',
      color: 'oklch(0.60 0.15 200)',
      completed: (joinedEvents?.length || 0) >= 5,
      expiresAt: '30 dni'
    },
    {
      id: 'ch2',
      title: 'Organizator',
      description: 'Stwórz 3 wydarzenia',
      type: 'event',
      target: 3,
      current: 1,
      reward: 'Odznaka Lidera',
      rewardEnergy: 75,
      icon: 'Crown',
      color: 'oklch(0.55 0.22 290)',
      completed: false,
      expiresAt: '14 dni'
    },
    {
      id: 'ch3',
      title: 'Networker',
      description: 'Połącz się z 10 osobami',
      type: 'social',
      target: 10,
      current: followingUsers?.length || 0,
      reward: '+30 energii',
      rewardEnergy: 30,
      icon: 'Users',
      color: 'oklch(0.70 0.20 50)',
      completed: (followingUsers?.length || 0) >= 10,
      expiresAt: '7 dni'
    },
    {
      id: 'ch4',
      title: 'Wojownik Treningów',
      description: 'Ukończ 10 sesji treningowych',
      type: 'training',
      target: 10,
      current: trainingProgress?.length || 0,
      reward: '+100 energii',
      rewardEnergy: 100,
      icon: 'Barbell',
      color: 'oklch(0.62 0.24 25)',
      completed: (trainingProgress?.length || 0) >= 10
    },
    {
      id: 'ch5',
      title: 'Płomienny Dzień',
      description: 'Utrzymaj serię 7 dni aktywności',
      type: 'streak',
      target: 7,
      current: 4,
      reward: 'Odznaka Płomienia',
      rewardEnergy: 40,
      icon: 'Fire',
      color: 'oklch(0.68 0.20 80)',
      completed: false
    },
    {
      id: 'ch6',
      title: 'Społeczny Motyl',
      description: 'Stwórz 20 postów',
      type: 'social',
      target: 20,
      current: posts?.length || 0,
      reward: '+60 energii',
      rewardEnergy: 60,
      icon: 'Article',
      color: 'oklch(0.65 0.18 130)',
      completed: (posts?.length || 0) >= 20
    }
  ]

  const mockAchievements: Achievement[] = [
    {
      id: 'ach1',
      title: 'Pierwszy Krok',
      description: 'Stwórz swój profil',
      icon: 'UserCircle',
      color: 'oklch(0.55 0.22 290)',
      rarity: 'common',
      unlockedAt: userProfile?.name ? 'Dzisiaj' : undefined,
      progress: userProfile?.name ? 1 : 0,
      maxProgress: 1
    },
    {
      id: 'ach2',
      title: 'Dołącz do Sfery',
      description: 'Wybierz pierwszą sferę zainteresowań',
      icon: 'Sparkle',
      color: 'oklch(0.60 0.15 200)',
      rarity: 'common',
      unlockedAt: selectedSpheres && selectedSpheres.length > 0 ? 'Dzisiaj' : undefined,
      progress: selectedSpheres?.length || 0,
      maxProgress: 1
    },
    {
      id: 'ach3',
      title: 'Społeczniak',
      description: 'Weź udział w 10 wydarzeniach',
      icon: 'Users',
      color: 'oklch(0.70 0.20 50)',
      rarity: 'rare',
      progress: joinedEvents?.length || 0,
      maxProgress: 10
    },
    {
      id: 'ach4',
      title: 'Maraton Treningowy',
      description: 'Ukończ 25 sesji treningowych',
      icon: 'Barbell',
      color: 'oklch(0.62 0.24 25)',
      rarity: 'epic',
      progress: trainingProgress?.length || 0,
      maxProgress: 25
    },
    {
      id: 'ach5',
      title: 'Legenda Społeczności',
      description: 'Osiągnij 1000 punktów energii',
      icon: 'Trophy',
      color: 'oklch(0.68 0.20 80)',
      rarity: 'legendary',
      progress: userProfile?.energy || 0,
      maxProgress: 1000
    },
    {
      id: 'ach6',
      title: 'Organizator Wydarzeń',
      description: 'Stwórz 5 wydarzeń',
      icon: 'CalendarPlus',
      color: 'oklch(0.65 0.18 130)',
      rarity: 'rare',
      progress: 1,
      maxProgress: 5
    },
    {
      id: 'ach7',
      title: 'Mistrz Komunikacji',
      description: 'Napisz 100 wiadomości',
      icon: 'ChatCircle',
      color: 'oklch(0.72 0.15 340)',
      rarity: 'epic',
      progress: 12,
      maxProgress: 100
    },
    {
      id: 'ach8',
      title: 'Multisfera',
      description: 'Dołącz do 5 różnych sfer',
      icon: 'Sparkle',
      color: 'oklch(0.50 0.20 15)',
      rarity: 'rare',
      unlockedAt: selectedSpheres && selectedSpheres.length >= 5 ? 'Dzisiaj' : undefined,
      progress: selectedSpheres?.length || 0,
      maxProgress: 5
    }
  ]

  const mockActivityBadges: ActivityBadge[] = [
    {
      id: 'badge-challenge-starter',
      name: 'Rozpoczynający Wyzwania',
      description: 'Rozpocznij pierwsze wyzwanie',
      icon: 'Target',
      rarity: 'common',
      category: 'challenge',
      requirement: 'Rozpocznij dowolne wyzwanie',
      reward: '+5 energii',
      progress: challenges?.length || 0,
      maxProgress: 1
    },
    {
      id: 'badge-challenge-master',
      name: 'Mistrz Wyzwań',
      description: 'Ukończ 10 wyzwań',
      icon: 'Trophy',
      rarity: 'epic',
      category: 'challenge',
      requirement: 'Ukończ 10 różnych wyzwań',
      reward: '+50 energii',
      progress: 0,
      maxProgress: 10
    },
    {
      id: 'badge-photo-upload',
      name: 'Fotograf',
      description: 'Dodaj 3 zdjęcia do profilu',
      icon: 'Camera',
      rarity: 'rare',
      category: 'social',
      requirement: 'Prześlij 3 zdjęcia',
      reward: '+20 energii',
      progress: profilePhotos?.length || 0,
      maxProgress: 3
    },
    {
      id: 'badge-social-butterfly',
      name: 'Społeczny Motyl',
      description: 'Obserwuj 20 osób',
      icon: 'Users',
      rarity: 'rare',
      category: 'social',
      requirement: 'Obserwuj 20 użytkowników',
      reward: '+30 energii',
      progress: followingUsers?.length || 0,
      maxProgress: 20
    },
    {
      id: 'badge-streak-week',
      name: 'Tygodniowa Seria',
      description: 'Utrzymaj 7-dniową serię',
      icon: 'Fire',
      rarity: 'common',
      category: 'streak',
      requirement: 'Bądź aktywny 7 dni z rzędu',
      reward: '+15 energii',
      progress: activityStreak || 0,
      maxProgress: 7
    },
    {
      id: 'badge-streak-month',
      name: 'Miesiąc Ognia',
      description: 'Utrzymaj 30-dniową serię',
      icon: 'Fire',
      rarity: 'legendary',
      category: 'streak',
      requirement: 'Bądź aktywny 30 dni z rzędu',
      reward: '+100 energii',
      progress: activityStreak || 0,
      maxProgress: 30
    },
    {
      id: 'badge-trainer-sessions',
      name: 'Trening Guru',
      description: 'Ukończ 15 sesji treningowych',
      icon: 'Barbell',
      rarity: 'epic',
      category: 'training',
      requirement: 'Ukończ 15 sesji z trenerem',
      reward: '+40 energii',
      progress: trainingProgress?.length || 0,
      maxProgress: 15
    },
    {
      id: 'badge-event-organizer',
      name: 'Organizator Wydarzeń',
      description: 'Stwórz 5 wydarzeń',
      icon: 'CalendarPlus',
      rarity: 'rare',
      category: 'special',
      requirement: 'Zorganizuj 5 wydarzeń',
      reward: '+25 energii',
      progress: 1,
      maxProgress: 5
    }
  ]

  const mockLeaderboardEntries: LeaderboardEntry[] = [
    {
      rank: 1,
      userId: '1',
      userName: 'Anna Kowalska',
      score: 1250,
      change: 2,
      badge: 'community_leader'
    },
    {
      rank: 2,
      userId: '5',
      userName: 'Katarzyna Lewandowska',
      score: 1180,
      change: -1
    },
    {
      rank: 3,
      userId: '8',
      userName: 'Tomasz Woźniak',
      score: 1050,
      change: 1
    },
    {
      rank: 4,
      userId: userProfile?.name || 'current',
      userName: userProfile?.name || 'Ty',
      score: userPoints || 850,
      change: 3
    },
    {
      rank: 5,
      userId: '2',
      userName: 'Piotr Nowak',
      score: 820,
      change: -2
    },
    {
      rank: 6,
      userId: '6',
      userName: 'Michał Zieliński',
      score: 750,
      change: 0
    },
    {
      rank: 7,
      userId: '9',
      userName: 'Magdalena Szymańska',
      score: 680,
      change: 1
    },
    {
      rank: 8,
      userId: '3',
      userName: 'Maria Wiśniewska',
      score: 620,
      change: -1
    },
    {
      rank: 9,
      userId: '10',
      userName: 'Paweł Dąbrowski',
      score: 590,
      change: 2
    },
    {
      rank: 10,
      userId: '4',
      userName: 'Jan Kowalczyk',
      score: 550,
      change: -3
    }
  ]

  const allChallenges = useMemo(() => {
    return challenges && challenges.length > 0 ? challenges : mockChallenges
  }, [challenges, mockChallenges])

  const mockChallengesWidget = [
    {
      id: '1',
      title: 'Społecznikowiec',
      description: 'Weź udział w 5 wydarzeniach',
      progress: joinedEvents?.length || 0,
      total: 5,
      reward: '+50 energii',
      completed: false
    },
    {
      id: '2',
      title: 'Organizator',
      description: 'Stwórz 3 wydarzenia',
      progress: 1,
      total: 3,
      reward: 'Odznaka Lidera',
      completed: false
    },
    {
      id: '3',
      title: 'Networker',
      description: 'Połącz się z 10 osobami',
      progress: 3,
      total: 10,
      reward: '+30 energii',
      completed: false
    }
  ]

  const mockServiceLocations = [
    { id: '1', name: 'Bike Shop Kraków', type: 'shop' as const, address: 'ul. Floriańska 15', distance: 1.2, rating: 4.8 },
    { id: '2', name: 'Serwis Rowerowy Pro', type: 'service' as const, address: 'ul. Dietla 22', distance: 2.1, rating: 4.9 },
    { id: '3', name: 'Fitness Club Energy', type: 'gym' as const, address: 'ul. Karmelicka 45', distance: 0.8, rating: 4.7 },
    { id: '4', name: 'Sklep Sportowy Aktywni', type: 'shop' as const, address: 'ul. Krowoderska 10', distance: 1.5, rating: 4.6 }
  ]

  const filteredAndSortedUsers = useMemo(() => {
    let filtered = mockUsers.filter(u => u.sphere === selectedSphere)

    if (searchQuery) {
      filtered = filtered.filter(u => 
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.location.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (distanceFilter !== 'all') {
      const maxDistance = parseInt(distanceFilter)
      filtered = filtered.filter(u => u.distance <= maxDistance)
    }

    if (levelFilter !== 'all') {
      filtered = filtered.filter(u => u.level === levelFilter)
    }

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'distance') return a.distance - b.distance
      if (sortBy === 'energy') return b.energy - a.energy
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return 0
    })

    return sorted
  }, [selectedSphere, searchQuery, distanceFilter, levelFilter, sortBy, mockUsers])

  const activeSphere = selectedSphere ? SPHERES.find(s => s.id === selectedSphere) : null
  const hasProfile = userProfile?.name && userProfile?.location

  const getBreadcrumbs = (): Array<{ label: string; onClick?: () => void; isActive?: boolean }> => {
    const breadcrumbs: Array<{ label: string; onClick?: () => void; isActive?: boolean }> = [
      { label: 'Strona główna', onClick: () => handleTabChange('feed') }
    ]
    
    if (activeTab === 'feed') {
      breadcrumbs.push({ label: 'Tablica', isActive: true })
    } else if (activeTab === 'recommendations') {
      breadcrumbs.push({ label: 'Rekomendacje', isActive: true })
    } else if (activeTab === 'spheres') {
      breadcrumbs.push({ label: 'Sfery', isActive: true })
    } else if (activeTab === 'people') {
      breadcrumbs.push({ label: 'Sfery', onClick: () => handleTabChange('spheres') })
      if (activeSphere) {
        breadcrumbs.push({ label: activeSphere.name, isActive: true })
      }
    } else if (activeTab === 'following') {
      breadcrumbs.push({ label: 'Obserwowani', isActive: true })
    } else if (activeTab === 'events') {
      breadcrumbs.push({ label: 'Sfery', onClick: () => handleTabChange('spheres') })
      if (activeSphere) {
        breadcrumbs.push({ label: activeSphere.name, onClick: () => handleTabChange('people') })
        breadcrumbs.push({ label: 'Wydarzenia', isActive: true })
      }
    } else if (activeTab === 'challenges') {
      breadcrumbs.push({ label: 'Wyzwania', isActive: true })
    } else if (activeTab === 'goals') {
      breadcrumbs.push({ label: 'Cele', isActive: true })
    } else if (activeTab === 'achievements') {
      breadcrumbs.push({ label: 'Osiągnięcia', isActive: true })
    } else if (activeTab === 'leaderboard') {
      breadcrumbs.push({ label: 'Ranking', isActive: true })
    } else if (activeTab === 'streams') {
      breadcrumbs.push({ label: 'Transmisje', isActive: true })
    } else if (activeTab === 'trainers') {
      breadcrumbs.push({ label: 'Trenerzy', isActive: true })
    } else if (activeTab === 'progress') {
      breadcrumbs.push({ label: 'Postępy', isActive: true })
    } else if (activeTab === 'marketplace') {
      breadcrumbs.push({ label: 'Sklep', isActive: true })
    } else if (activeTab === 'library') {
      breadcrumbs.push({ label: 'Biblioteka', isActive: true })
    } else if (activeTab === 'settings') {
      breadcrumbs.push({ label: 'Ustawienia', isActive: true })
    }
    
    return breadcrumbs
  }

  const totalTrainingHours = (trainingProgress?.reduce((acc, p) => acc + p.duration, 0) || 0) / 60
  const trainingStreak = activityStreak || 7

  const updateDailyActivity = () => {
    const today = new Date().getDay()
    const dayIndex = today === 0 ? 6 : today - 1
    
    setWeeklyActivity((current) => {
      const updated = [...(current || [false, false, false, false, false, false, false])]
      if (!updated[dayIndex]) {
        updated[dayIndex] = true
        
        setActivityStreak((currentStreak) => {
          const newStreak = (currentStreak || 0) + 1
          
          setLongestStreak((longest) => Math.max(longest || 0, newStreak))
          
          setTotalActiveDays((total) => (total || 0) + 1)
          
          if (newStreak === 7) {
            toast.success('Płomienna seria! 🔥', {
              description: 'Osiągnąłeś 7-dniową serię aktywności!'
            })
          } else if (newStreak === 14) {
            toast.success('Mistrzowska seria! 🏆', {
              description: 'Niesamowite! 14 dni z rzędu!'
            })
          } else if (newStreak === 21) {
            toast.success('Epicka seria! ⚡', {
              description: 'Wow! 21 dni aktywności!'
            })
          } else if (newStreak === 30) {
            toast.success('Jesteś legendą! ⭐', {
              description: 'Miesiąc nieprzerwanych postępów!'
            })
          }
          
          return newStreak
        })
      }
      return updated
    })
  }

  const mockConversations: Conversation[] = [
    {
      id: 'conv1',
      participantId: '1',
      participantName: 'Anna Kowalska',
      participantSphere: 'Kolarstwo',
      messages: [
        {
          id: 'm1',
          senderId: '1',
          text: 'Cześć! Widziałam, że też lubisz kolarstwo. Może wspólna przejażdżka?',
          timestamp: '10:30'
        },
        {
          id: 'm2',
          senderId: userProfile?.name || 'user',
          text: 'Hej! Super pomysł, jestem na tak!',
          timestamp: '10:35'
        }
      ],
      lastMessage: 'Hej! Super pomysł, jestem na tak!',
      lastMessageTime: '10:35',
      unreadCount: 0
    },
    {
      id: 'conv2',
      participantId: '5',
      participantName: 'Katarzyna Lewandowska',
      participantSphere: 'Bieganie',
      messages: [
        {
          id: 'm3',
          senderId: '5',
          text: 'Masz ochotę dołączyć do naszej grupy biegowej?',
          timestamp: 'Wczoraj'
        }
      ],
      lastMessage: 'Masz ochotę dołączyć do naszej grupy biegowej?',
      lastMessageTime: 'Wczoraj',
      unreadCount: 1
    }
  ]

  useEffect(() => {
    if (isTrainerMode && activeTab && !activeTab.startsWith('trainer-')) {
      setActiveTab('trainer-dashboard')
    } else if (!isTrainerMode && activeTab && activeTab.startsWith('trainer-')) {
      setActiveTab('feed')
    }
  }, [isTrainerMode, activeTab])

  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsInitialized(false)
        setInitError(null)
        
        const user = await mockBackend.auth.getCurrentUser()
        if (user) {
          setIsAuthenticated(true)
          setUserProfile(user)
          mockBackend.setCurrentUserId(localStorage.getItem('user_id'))
          
          if (user.isTrainer) {
            setIsTrainerMode(true)
          }
        }
        
        await new Promise(resolve => setTimeout(resolve, 100))
        
        setIsInitialized(true)
      } catch (error) {
        console.error('Błąd inicjalizacji aplikacji:', error)
        setInitError(error instanceof Error ? error.message : 'Nieznany błąd podczas ładowania danych')
      }
    }
    
    initializeApp()
  }, [])

  useEffect(() => {
    if (!personalGoals || personalGoals.length === 0) return
    
    const updatedGoals = personalGoals.map(goal => {
      if (goal.completedAt) return goal
      
      let newCurrent = goal.current
      
      switch (goal.category) {
        case 'events':
          newCurrent = joinedEvents?.length || 0
          break
        case 'training':
          newCurrent = trainingProgress?.length || 0
          break
        case 'social':
          newCurrent = followingUsers?.length || 0
          break
        case 'streak':
          newCurrent = activityStreak || 0
          break
      }
      
      const wasNotComplete = goal.current < goal.target
      const isNowComplete = newCurrent >= goal.target
      
      if (wasNotComplete && isNowComplete) {
        setTimeout(() => {
          toast.success('🎯 Cel osiągnięty!', {
            description: `Ukończyłeś cel: ${goal.title}. Odbierz nagrodę!`,
            duration: 5000
          })
        }, 100)
      }
      
      return newCurrent !== goal.current ? { ...goal, current: newCurrent } : goal
    })
    
    const hasChanges = updatedGoals.some((g, i) => g.current !== personalGoals[i]?.current)
    if (hasChanges) {
      setPersonalGoals(updatedGoals)
    }
  }, [joinedEvents?.length, trainingProgress?.length, followingUsers?.length, activityStreak])

  useEffect(() => {
    if (!challenges || challenges.length === 0) return
    
    const updatedChallenges = challenges.map(challenge => {
      if (challenge.completed) return challenge
      
      let newCurrent = challenge.current
      
      switch (challenge.type) {
        case 'event':
          newCurrent = joinedEvents?.length || 0
          break
        case 'training':
          newCurrent = trainingProgress?.length || 0
          break
        case 'social':
          if (challenge.description.includes('post')) {
            newCurrent = posts?.length || 0
          } else if (challenge.description.includes('komentarz')) {
            newCurrent = posts?.reduce((acc, p) => acc + p.comments.length, 0) || 0
          } else if (challenge.description.includes('reakcj') || challenge.description.includes('Zareaguj')) {
            newCurrent = posts?.reduce((acc, p) => acc + p.reactions.length, 0) || 0
          } else {
            newCurrent = followingUsers?.length || 0
          }
          break
        case 'streak':
          newCurrent = activityStreak || 0
          break
      }
      
      const wasNotComplete = challenge.current < challenge.target
      const isNowComplete = newCurrent >= challenge.target
      
      if (wasNotComplete && isNowComplete) {
        const bonusReward = challenge.bonusMultiplier 
          ? challenge.rewardEnergy * challenge.bonusMultiplier 
          : challenge.rewardEnergy
        
        setTimeout(() => {
          toast.success('🏆 Wyzwanie ukończone!', {
            description: `${challenge.title}! Nagroda: ${bonusReward} energii`,
            duration: 5000
          })
        }, 100)
      }
      
      return newCurrent !== challenge.current 
        ? { ...challenge, current: newCurrent, completed: newCurrent >= challenge.target }
        : challenge
    })
    
    const hasChanges = updatedChallenges.some((c, i) => 
      c.current !== challenges[i]?.current || c.completed !== challenges[i]?.completed
    )
    
    if (hasChanges) {
      setChallenges(updatedChallenges)
    }
  }, [joinedEvents?.length, trainingProgress?.length, followingUsers?.length, activityStreak, posts?.length])

  useEffect(() => {
    const checkWeekReset = () => {
      const now = new Date()
      const lastReset = new Date(lastWeekReset || now.toISOString())
      const daysSinceReset = Math.floor((now.getTime() - lastReset.getTime()) / (1000 * 60 * 60 * 24))
      
      if (daysSinceReset >= 7) {
        setPreviousWeekStats({
          posts: weeklyStats?.posts || 0,
          comments: weeklyStats?.comments || 0,
          reactions: weeklyStats?.reactions || 0,
          eventsJoined: weeklyStats?.eventsJoined || 0
        })
        
        setWeeklyStats({
          posts: 0,
          postsChange: 0,
          comments: 0,
          commentsChange: 0,
          reactions: 0,
          reactionsChange: 0,
          eventsJoined: 0,
          eventsChange: 0
        })
        
        setLastWeekReset(now.toISOString())
      }
    }
    
    checkWeekReset()
    const interval = setInterval(checkWeekReset, 1000 * 60 * 60)
    return () => clearInterval(interval)
  }, [lastWeekReset, weeklyStats])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setShowCommandPalette((current) => !current)
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault()
        handleTabChange('feed')
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'e') {
        e.preventDefault()
        setShowEventDialog(true)
        return
      }
      if (e.key === 'Escape') {
        setShowCommandPalette(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])
  useEffect(() => {
    const refreshChallenges = () => {
      const today = new Date().toISOString().split('T')[0]
      const currentWeek = getWeekNumber(new Date())
      
      if (lastDailyChallengeDate !== today) {
        const dailyTemplate = getDailyChallenge()
        const newDailyChallenge = createChallengeFromTemplate(dailyTemplate)
        newDailyChallenge.isDaily = true
        setActiveDailyChallenge(newDailyChallenge)
        setLastDailyChallengeDate(today)
        
        if (!challenges?.some(c => c.id === newDailyChallenge.id)) {
          setChallenges((current) => [...(current || []), newDailyChallenge])
        }
        
        toast.success('🎯 Nowe dzienne wyzwanie!', {
          description: dailyTemplate.title
        })
      }
      
      if (lastWeeklyChallengeWeek !== currentWeek) {
        const weeklyTemplate = getWeeklyChallenge()
        const newWeeklyChallenge = createChallengeFromTemplate(weeklyTemplate)
        newWeeklyChallenge.isWeekly = true
        setActiveWeeklyChallenge(newWeeklyChallenge)
        setLastWeeklyChallengeWeek(currentWeek)
        
        if (!challenges?.some(c => c.id === newWeeklyChallenge.id)) {
          setChallenges((current) => [...(current || []), newWeeklyChallenge])
        }
        
        toast.success('📅 Nowe tygodniowe wyzwanie!', {
          description: weeklyTemplate.title
        })
      }
      
      if (!activeSeasonalChallenge) {
        const seasonalTemplate = getSeasonalChallenge()
        if (seasonalTemplate) {
          const newSeasonalChallenge = createChallengeFromTemplate(seasonalTemplate)
          newSeasonalChallenge.isSeasonal = true
          setActiveSeasonalChallenge(newSeasonalChallenge)
          
          if (!challenges?.some(c => c.id === newSeasonalChallenge.id)) {
            setChallenges((current) => [...(current || []), newSeasonalChallenge])
          }
          
          toast.success('🌟 Sezonowe wyzwanie specjalne!', {
            description: seasonalTemplate.title,
            duration: 5000
          })
        }
      }
    }
    
    refreshChallenges()
    
    const interval = setInterval(refreshChallenges, 60000)
    return () => clearInterval(interval)
  }, [lastDailyChallengeDate, lastWeeklyChallengeWeek, challenges, activeSeasonalChallenge])

  useEffect(() => {
    const checkStreakBonus = () => {
      if (!activityStreak) return
      
      const bonusMessage = getStreakBonusMessage(activityStreak)
      const bonus = calculateStreakBonus(activityStreak)
      
      if (bonusMessage && bonus > 0) {
        const today = new Date().toISOString().split('T')[0]
        const alreadyGivenToday = streakBonusHistory?.some(h => h.date === today && h.days === activityStreak)
        
        if (!alreadyGivenToday) {
          setUserProfile((current) => {
            if (!current) {
              return {
                name: '',
                location: '',
                spheres: [],
                level: 'intermediate' as const,
                energy: bonus,
                badges: ['early_adopter']
              }
            }
            return {
              ...current,
              energy: Math.min(current.energy + bonus, 100)
            }
          })
          
          setUserPoints((current) => (current || 0) + bonus)
          
          setStreakBonusHistory((current) => [
            ...(current || []),
            { date: today, bonus, days: activityStreak }
          ])
          
          toast.success(bonusMessage, {
            duration: 5000
          })
        }
      }
    }
    
    checkStreakBonus()
  }, [activityStreak])


  if (initError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
              <Sparkle size={24} weight="fill" />
              Błąd pobierania danych początkowych
            </CardTitle>
            <CardDescription>
              Nie udało się pobrać wymaganych danych aplikacji
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive">{initError}</p>
            </div>
            <Button 
              onClick={() => window.location.reload()} 
              className="w-full"
            >
              Odśwież stronę
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center animate-fade-in space-y-4">
          <div className="flex justify-center">
            <Sparkle size={48} weight="fill" className="text-primary animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <p className="text-muted-foreground">Ładowanie...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <>
        <LandingPage onGetStarted={() => setShowAuthDialog(true)} />
        <AuthDialog
          isOpen={showAuthDialog}
          onClose={() => setShowAuthDialog(false)}
          onSuccess={handleAuthSuccess}
        />
      </>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col body-ambient scrollbar-thin">
      <a href="#main-content" className="skip-link">
        Przejdź do treści
      </a>
      {showLiveSession && activeLiveSession && (
        <div className="fixed inset-0 z-50 bg-background">
          <LiveTrainingSession
            session={{
              id: activeLiveSession,
              title: 'Sesja Live',
              trainerId: userProfile?.name || 'trainer',
              trainerName: userProfile?.name || 'Trener',
              duration: 60,
              participants: [],
              status: 'active',
              exercises: [
                { id: 'ex1', name: 'Rozgrzewka', duration: 300, completed: false },
                { id: 'ex2', name: 'Przysiady', sets: 3, reps: 15, completed: false },
                { id: 'ex3', name: 'Pompki', sets: 3, reps: 12, completed: false },
                { id: 'ex4', name: 'Martwy ciąg', sets: 4, reps: 10, completed: false },
                { id: 'ex5', name: 'Plank', duration: 60, completed: false },
                { id: 'ex6', name: 'Stretching', duration: 300, completed: false }
              ]
            }}
            isTrainer={isTrainerMode || false}
            currentUserId={userProfile?.name || 'user'}
            currentUserName={userProfile?.name || 'Użytkownik'}
            onEndSession={handleEndLiveSession}
            onLeaveSession={handleLeaveLiveSession}
          />
        </div>
      )}

      {showTrainerStreamView && activeTrainerStream && trainerStreams?.find(s => s.id === activeTrainerStream) && (
        <div className="fixed inset-0 z-50 bg-background">
          <TrainerLiveStreamView
            stream={{
              ...(trainerStreams.find(s => s.id === activeTrainerStream)!),
              participants: trainerStreams.find(s => s.id === activeTrainerStream)!.participants.map(p => ({
                id: p.id,
                name: p.name,
                avatar: p.avatar,
                joinedAt: p.joinedAt,
                isActive: true
              }))
            }}
            currentUserId={userProfile?.name || 'user'}
            currentUserName={userProfile?.name || 'Użytkownik'}
            isTrainer={trainerStreams?.find(s => s.id === activeTrainerStream)?.trainerId === userProfile?.name}
            onLeave={handleLeaveTrainerStream}
            onEndStream={handleEndTrainerStream}
          />
        </div>
      )}

      {showMessaging && (
        <div className="fixed right-0 top-0 h-full z-40">
            <MessagingPanel
              conversations={conversations && conversations.length > 0 ? conversations : mockConversations}
              onClose={() => setShowMessaging(false)}
              onSendMessage={handleSendMessage}
              currentUserId={userProfile?.name || 'user'}
            />
        </div>
      )}

      <header className="border-b luxury-card sticky top-0 z-40 depth-2">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3">
              <MobileNav 
                activeTab={activeTab} 
                onTabChange={handleTabChange} 
                hasSpheres={!!(selectedSpheres && selectedSpheres.length > 0)}
                followingCount={followingUsers?.length || 0}
                isTrainerMode={isTrainerMode}
                onToggleTrainerMode={() => {
                  setIsTrainerMode((current) => {
                    const newMode = !current
                    if (newMode) {
                      setActiveTab('trainer-dashboard')
                    } else {
                      setActiveTab('feed')
                    }
                    return newMode
                  })
                }}
                pendingBookings={bookings?.filter(b => b.status === 'pending').length || 0}
              />
              <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group" onClick={() => hasProfile && handleTabChange('feed')}>
                <div className="w-10 h-10 sm:w-12 sm:h-12 smooth-corners premium-gradient glow-on-hover flex items-center justify-center depth-2 group-hover:scale-110 group-active:scale-95 transition-all duration-300">
                  <Sparkle size={24} weight="fill" className="text-white drop-shadow-lg" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-gradient drop-shadow-sm">
                    StyleSphere
                  </h1>
                  <p className="text-xs text-muted-foreground font-medium">Znajdź swoją sferę</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              {hasProfile && (
                <>
                  <QuickActionsMenu
                    onCreateEvent={() => setShowEventDialog(true)}
                    onCreatePost={() => handleTabChange('feed')}
                    onInviteFriend={handleInviteFriend}
                    onSetGoal={() => handleTabChange('goals')}
                    onNavigate={handleTabChange}
                  />
                  <div className="hidden xl:flex items-center gap-3 mr-2 px-4 py-2.5 luxury-card smooth-corners glow-on-hover transition-all duration-300 hover:scale-105 micro-interaction">
                    <div className="flex items-center gap-2">
                      <Trophy size={18} weight="fill" className="text-primary drop-shadow-sm" />
                      <span className="text-sm font-bold text-gradient">{userPoints || 0}</span>
                    </div>
                    <Separator orientation="vertical" className="h-5" />
                    <div className="flex items-center gap-2">
                      <Sparkle size={18} weight="fill" className="text-accent drop-shadow-sm animate-pulse" />
                      <span className="text-sm font-bold">{userProfile?.energy || 0}</span>
                    </div>
                  </div>
                </>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCommandPalette(true)}
                className="relative premium-button hidden md:flex smooth-corners"
              >
                <MagnifyingGlass size={20} weight="duotone" />
                <span className="hidden lg:inline ml-2">Wyszukaj</span>
                <Badge variant="secondary" className="ml-2 text-xs font-mono hidden xl:inline-flex smooth-corners">
                  ⌘K
                </Badge>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCommandPalette(true)}
                className="relative premium-button md:hidden smooth-corners"
              >
                <MagnifyingGlass size={20} weight="duotone" />
              </Button>
              <ThemeToggle />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleMessageUser()}
                className="relative premium-button smooth-corners"
              >
                <ChatCircleDots size={20} weight="duotone" />
                <span className="hidden lg:inline ml-2">Wiadomości</span>
                {mockConversations.filter(c => c.unreadCount > 0).length > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-xs bg-destructive text-destructive-foreground animate-subtle-bounce pulse-glow smooth-corners">
                    {mockConversations.reduce((acc, c) => acc + c.unreadCount, 0)}
                  </Badge>
                )}
              </Button>
              {hasProfile && (
                <Button
                  variant={isTrainerMode ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => {
                    setIsTrainerMode((current) => {
                      const newMode = !current
                      if (newMode) {
                        setActiveTab('trainer-dashboard')
                      } else {
                        setActiveTab('feed')
                      }
                      return newMode
                    })
                  }}
                  className="hidden md:flex premium-button smooth-corners"
                >
                  <UserCircleGear size={20} weight="duotone" />
                  <span className="hidden lg:inline ml-2">
                    {isTrainerMode ? 'Tryb trenera' : 'Tryb użytkownika'}
                  </span>
                </Button>
              )}
              <NotificationCenter 
                notifications={notifications || []}
                onMarkAsRead={handleMarkNotificationAsRead}
                onMarkAllAsRead={handleMarkAllNotificationsAsRead}
                onNavigate={handleTabChange}
              />
              {isAuthenticated ? (
                <>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowProfileDialog(true)}
                    className="premium-button smooth-corners"
                  >
                    <UserCircle size={20} weight="duotone" />
                    <span className="hidden md:inline ml-2">
                      {hasProfile ? userProfile.name : 'Profil'}
                    </span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleLogout}
                    className="premium-button smooth-corners text-destructive hover:text-destructive"
                  >
                    <span className="hidden md:inline">Wyloguj</span>
                    <span className="md:hidden">Exit</span>
                  </Button>
                </>
              ) : (
                <Button 
                  variant="default" 
                  size="sm"
                  onClick={() => setShowAuthDialog(true)}
                  className="premium-button smooth-corners"
                >
                  <UserCircle size={20} weight="duotone" />
                  <span className="hidden md:inline ml-2">Zaloguj się / Zarejestruj</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {hasProfile && !isTrainerMode && (
          <aside className="hidden lg:block w-64 xl:w-72 border-r luxury-card sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto">
            <nav className="p-4 space-y-1 stagger-fade-in">
              <button
                onClick={() => handleTabChange('feed')}
                className={`w-full flex items-center gap-3 px-4 py-3 smooth-corners transition-all duration-200 micro-interaction ${
                  activeTab === 'feed'
                    ? 'premium-gradient text-white shadow-lg depth-3'
                    : 'hover:bg-muted hover-lift'
                }`}
              >
                <Article size={20} weight={activeTab === 'feed' ? 'fill' : 'duotone'} />
                <span className="font-medium">Tablica</span>
              </button>
              
              <button
                onClick={() => handleTabChange('recommendations')}
                className={`w-full flex items-center gap-3 px-4 py-3 smooth-corners transition-all duration-200 micro-interaction ${
                  activeTab === 'recommendations'
                    ? 'premium-gradient text-white shadow-lg depth-3'
                    : 'hover:bg-muted hover-lift'
                }`}
              >
                <Sparkle size={20} weight={activeTab === 'recommendations' ? 'fill' : 'duotone'} />
                <span className="font-medium">Rekomendacje</span>
              </button>

              <button
                onClick={() => handleTabChange('spheres')}
                className={`w-full flex items-center gap-3 px-4 py-3 smooth-corners transition-all duration-200 micro-interaction ${
                  activeTab === 'spheres'
                    ? 'premium-gradient text-white shadow-lg depth-3'
                    : 'hover:bg-muted hover-lift'
                }`}
              >
                <Sparkle size={20} weight={activeTab === 'spheres' ? 'fill' : 'duotone'} />
                <span className="font-medium">Sfery</span>
                {selectedSpheres && selectedSpheres.length > 0 && (
                  <Badge variant="secondary" className="ml-auto smooth-corners">
                    {selectedSpheres.length}
                  </Badge>
                )}
              </button>

              <button
                onClick={() => handleTabChange('people')}
                disabled={!selectedSpheres || selectedSpheres.length === 0}
                className={`w-full flex items-center gap-3 px-4 py-3 smooth-corners transition-all duration-200 micro-interaction ${
                  activeTab === 'people'
                    ? 'premium-gradient text-white shadow-lg depth-3'
                    : !selectedSpheres || selectedSpheres.length === 0
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-muted hover-lift'
                }`}
              >
                <Users size={20} weight={activeTab === 'people' ? 'fill' : 'duotone'} />
                <span className="font-medium">Ludzie</span>
                {(!selectedSpheres || selectedSpheres.length === 0) && (
                  <Lock size={14} className="ml-auto opacity-50" />
                )}
              </button>

              <button
                onClick={() => handleTabChange('friends')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'friends'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Users size={20} weight={activeTab === 'friends' ? 'fill' : 'duotone'} />
                <span className="font-medium">Znajomi</span>
                {friends && friends.length > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {friends.length}
                  </Badge>
                )}
                {friendRequests && friendRequests.filter(r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending').length > 0 && (
                  <Badge variant="destructive" className="ml-auto animate-subtle-bounce">
                    {friendRequests.filter(r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending').length}
                  </Badge>
                )}
              </button>

              <button
                onClick={() => handleTabChange('following')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'following'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <UserCircle size={20} weight={activeTab === 'following' ? 'fill' : 'duotone'} />
                <span className="font-medium">Obserwowani</span>
                {followingUsers && followingUsers.length > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {followingUsers.length}
                  </Badge>
                )}
              </button>

              <button
                onClick={() => handleTabChange('events')}
                disabled={!selectedSpheres || selectedSpheres.length === 0}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'events'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : !selectedSpheres || selectedSpheres.length === 0
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-muted'
                }`}
              >
                <CalendarPlus size={20} weight={activeTab === 'events' ? 'fill' : 'duotone'} />
                <span className="font-medium">Wydarzenia</span>
                {(!selectedSpheres || selectedSpheres.length === 0) && (
                  <Lock size={14} className="ml-auto opacity-50" />
                )}
              </button>

              <Separator className="my-3" />

              <button
                onClick={() => handleTabChange('challenges')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'challenges'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Target size={20} weight={activeTab === 'challenges' ? 'fill' : 'duotone'} />
                <span className="font-medium">Wyzwania</span>
              </button>

              <button
                onClick={() => handleTabChange('goals')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'goals'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Target size={20} weight={activeTab === 'goals' ? 'fill' : 'duotone'} />
                <span className="font-medium">Cele</span>
                {personalGoals && personalGoals.length > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {personalGoals.length}
                  </Badge>
                )}
              </button>

              <button
                onClick={() => handleTabChange('stats')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'stats'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <TrendUp size={20} weight={activeTab === 'stats' ? 'fill' : 'duotone'} />
                <span className="font-medium">Statystyki</span>
              </button>

              <button
                onClick={() => handleTabChange('achievements')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'achievements'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Trophy size={20} weight={activeTab === 'achievements' ? 'fill' : 'duotone'} />
                <span className="font-medium">Osiągnięcia</span>
              </button>

              <button
                onClick={() => handleTabChange('leaderboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'leaderboard'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <RocketLaunch size={20} weight={activeTab === 'leaderboard' ? 'fill' : 'duotone'} />
                <span className="font-medium">Ranking</span>
              </button>

              <Separator className="my-3" />

              <button
                onClick={() => handleTabChange('streams')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'streams'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <VideoCamera size={20} weight={activeTab === 'streams' ? 'fill' : 'duotone'} />
                <span className="font-medium">Transmisje</span>
                {trainerStreams && trainerStreams.filter(s => s.isLive).length > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {trainerStreams.filter(s => s.isLive).length}
                  </Badge>
                )}
              </button>

              <button
                onClick={() => handleTabChange('trainers')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainers'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Barbell size={20} weight={activeTab === 'trainers' ? 'fill' : 'duotone'} />
                <span className="font-medium">Trenerzy</span>
              </button>

              <button
                onClick={() => handleTabChange('progress')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'progress'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <TrendUp size={20} weight={activeTab === 'progress' ? 'fill' : 'duotone'} />
                <span className="font-medium">Postępy</span>
              </button>

              <Separator className="my-3" />

              <button
                onClick={() => handleTabChange('marketplace')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'marketplace'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <ShoppingBag size={20} weight={activeTab === 'marketplace' ? 'fill' : 'duotone'} />
                <span className="font-medium">Sklep</span>
              </button>

              <button
                onClick={() => handleTabChange('library')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'library'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Archive size={20} weight={activeTab === 'library' ? 'fill' : 'duotone'} />
                <span className="font-medium">Biblioteka</span>
                {purchases && purchases.length > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {purchases.length}
                  </Badge>
                )}
              </button>

              <Separator className="my-3" />

              <button
                onClick={() => handleTabChange('settings')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'settings'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <UserCircleGear size={20} weight={activeTab === 'settings' ? 'fill' : 'duotone'} />
                <span className="font-medium">Ustawienia</span>
              </button>
            </nav>
          </aside>
        )}

        {hasProfile && isTrainerMode && (
          <aside className="hidden lg:block w-64 xl:w-72 border-r surface-glass sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto">
            <nav className="p-4 space-y-1">
              <div className="px-4 py-3 mb-2">
                <div className="flex items-center gap-2 text-primary">
                  <UserCircleGear size={20} weight="duotone" />
                  <span className="font-semibold text-sm">Tryb Trenera</span>
                </div>
              </div>

              <button
                onClick={() => handleTabChange('trainer-dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainer-dashboard'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <TrendUp size={20} weight={activeTab === 'trainer-dashboard' ? 'fill' : 'duotone'} />
                <span className="font-medium">Panel główny</span>
              </button>

              <button
                onClick={() => handleTabChange('trainer-sessions')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainer-sessions'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Barbell size={20} weight={activeTab === 'trainer-sessions' ? 'fill' : 'duotone'} />
                <span className="font-medium">Moje sesje</span>
              </button>

              <button
                onClick={() => handleTabChange('trainer-bookings')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainer-bookings'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <CalendarPlus size={20} weight={activeTab === 'trainer-bookings' ? 'fill' : 'duotone'} />
                <span className="font-medium">Rezerwacje</span>
                {bookings && bookings.filter(b => b.status === 'pending').length > 0 && (
                  <Badge variant="destructive" className="ml-auto">
                    {bookings.filter(b => b.status === 'pending').length}
                  </Badge>
                )}
              </button>

              <button
                onClick={() => handleTabChange('trainer-clients')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainer-clients'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Users size={20} weight={activeTab === 'trainer-clients' ? 'fill' : 'duotone'} />
                <span className="font-medium">Klienci</span>
              </button>

              <button
                onClick={() => handleTabChange('trainer-schedule')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainer-schedule'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <CalendarPlus size={20} weight={activeTab === 'trainer-schedule' ? 'fill' : 'duotone'} />
                <span className="font-medium">Harmonogram</span>
              </button>

              <Separator className="my-3" />

              <button
                onClick={() => handleTabChange('trainer-marketplace')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainer-marketplace'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <ShoppingBag size={20} weight={activeTab === 'trainer-marketplace' ? 'fill' : 'duotone'} />
                <span className="font-medium">Moje produkty</span>
              </button>

              <button
                onClick={() => handleTabChange('trainer-reviews')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeTab === 'trainer-reviews'
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'hover:bg-muted'
                }`}
              >
                <Trophy size={20} weight={activeTab === 'trainer-reviews' ? 'fill' : 'duotone'} />
                <span className="font-medium">Opinie</span>
              </button>

              <Separator className="my-3" />

              <button
                onClick={() => setIsTrainerMode(false)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 hover:bg-muted"
              >
                <UserCircle size={20} weight="duotone" />
                <span className="font-medium">Powrót do trybu użytkownika</span>
              </button>
            </nav>
          </aside>
        )}

        <main id="main-content" className="flex-1 px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-12" tabIndex={-1}>
          <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto">
            {isTrainerMode ? (
              <div key="trainer-mode" className="space-y-6 sm:space-y-8">
                {activeTab === 'trainer-dashboard' && (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-gradient">Tryb Trenera</h2>
                        <p className="text-muted-foreground mt-1">Zarządzaj sesjami, klientami i rezerwacjami</p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setIsTrainerMode(false)
                          setActiveTab('feed')
                        }}
                        className="btn-scale"
                      >
                        <UserCircle size={18} className="mr-2" />
                        Tryb użytkownika
                      </Button>
                    </div>

                    <Suspense fallback={<TrainerDashboardSkeleton />}>
                      <TrainerDashboard
                        trainerId={userProfile?.name || 'current-trainer'}
                        trainerName={userProfile?.name || 'Trener'}
                        sessions={trainingSessions || []}
                        bookings={bookings || []}
                        onApproveBooking={handleApproveBooking}
                        onRejectBooking={handleRejectBooking}
                        onCreateSession={handleCreateTrainingSession}
                      />
                    </Suspense>
                  </>
                )}

                {activeTab === 'trainer-sessions' && (
                    <TrainerSessionsManager
                      trainerId={userProfile?.name || 'current-trainer'}
                      trainerName={userProfile?.name || 'Trener'}
                      sessions={trainingSessions || []}
                      onCreateSession={handleCreateTrainingSession}
                      onStartLive={(sessionId) => {
                        const session = (trainingSessions || []).find(s => s.id === sessionId)
                        if (session) {
                          handleStartStreamForSession(session)
                        }
                      }}
                      onDeleteSession={(sessionId) => {
                        setTrainingSessions((current) => 
                          (current || []).filter(s => s.id !== sessionId)
                        )
                        toast.success('Sesja usunięta')
                      }}
                    />
                )}
              </div>
            ) : !hasProfile ? (
            <div
              key="setup-profile"
              className="max-w-2xl mx-auto text-center space-y-8 py-12"
            >
              <div className="space-y-6">
                <div className="inline-block animate-spin" style={{ animationDuration: '20s' }}>
                  <Sparkle size={72} weight="fill" className="text-primary drop-shadow-lg" />
                </div>
                <h2 className="text-4xl font-bold text-gradient">Witaj w StyleSphere!</h2>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                  Zanim zaczniemy, uzupełnij swój profil, aby poznać ludzi o podobnych pasjach
                </p>
              </div>

              <Card className="text-left luxury-card depth-4 ultra-smooth overflow-hidden">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl">Utwórz swój profil</CardTitle>
                  <CardDescription className="text-base">
                    Kliknij poniżej, aby uzupełnić swój profil
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <Button 
                    onClick={() => setShowProfileDialog(true)} 
                    className="w-full h-12 premium-button text-lg"
                  >
                    <UserCircle size={24} className="mr-2" />
                    Rozpocznij przygodę
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div
              key="main-app"
              className="space-y-6 sm:space-y-8"
            >
                <WelcomeBanner userName={userProfile?.name} />
                {activeTab !== 'feed' && <Breadcrumbs items={getBreadcrumbs()} />}
                

                
                <div className="hidden lg:block">
                  {activeTab === 'feed' && (
                    <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in">
                      <div className="lg:col-span-2 space-y-6 sm:space-y-8">
                      {userProfile && (
                        <div className="space-y-4">
                          <ProfileCard profile={userProfile} onNavigate={handleTabChange} />
                          <Card className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5">
                            <CardContent className="py-4">
                              <div className="grid grid-cols-3 divide-x divide-border">
                                <div className="text-center px-4">
                                  <div className="text-2xl font-bold text-primary">{posts?.length || 0}</div>
                                  <div className="text-xs text-muted-foreground mt-1">Postów</div>
                                </div>
                                <div className="text-center px-4">
                                  <div className="text-2xl font-bold text-secondary">
                                    {posts?.reduce((acc, p) => acc + p.comments.length, 0) || 0}
                                  </div>
                                  <div className="text-xs text-muted-foreground mt-1">Komentarzy</div>
                                </div>
                                <div className="text-center px-4">
                                  <div className="text-2xl font-bold text-accent">{followingUsers?.length || 0}</div>
                                  <div className="text-xs text-muted-foreground mt-1">Obserwowanych</div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                      <QuickActions 
                        onCreateEvent={() => setShowEventDialog(true)}
                        onInviteFriend={handleInviteFriend}
                        onSetGoal={handleSetGoal}
                      />
                      <SocialFeed
                        posts={filteredPosts}
                        currentUserName={userProfile?.name || 'Użytkownik'}
                        userSpheres={selectedSpheres || []}
                        feedFilter={feedFilter || 'all'}
                        onFilterChange={setFeedFilter}
                        onCreatePost={handleCreatePost}
                        onAddReaction={handleAddReaction}
                        onAddComment={handleAddComment}
                        onLikeComment={handleLikeComment}
                      />
                    </div>
                    <div className="space-y-6 sm:space-y-8">
                      <ActiveChallengesWidget
                        dailyChallenge={activeDailyChallenge || null}
                        weeklyChallenge={activeWeeklyChallenge || null}
                        seasonalChallenge={activeSeasonalChallenge || null}
                        onClaimReward={handleClaimReward}
                        onViewAll={() => handleTabChange('challenges')}
                      />
                      <ActivityInsights
                        weeklyStats={weeklyStats || {
                          posts: 0,
                          postsChange: 0,
                          comments: 0,
                          commentsChange: 0,
                          reactions: 0,
                          reactionsChange: 0,
                          eventsJoined: 0,
                          eventsChange: 0
                        }}
                        previousWeekStats={previousWeekStats}
                        onNavigate={handleTabChange}
                      />
                      <ActivityStreak
                        currentStreak={activityStreak || 7}
                        longestStreak={longestStreak || 12}
                        totalActiveDays={totalActiveDays || 45}
                        thisWeekActivity={weeklyActivity?.filter(Boolean).length || 5}
                        weeklyActivityData={weeklyActivity}
                      />
                      <Card className="shadow-smooth">
                        <CardHeader>
                          <CardTitle className="text-base">💡 Wskazówki</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="space-y-2 text-sm text-muted-foreground">
                            <p>• Publikuj posty i komentuj, aby zdobywać energię profilu - wyższa energia = lepsza widoczność!</p>
                            <p>• Dołącz do wydarzeń w swoich sferach, aby poznać ludzi o podobnych pasjach.</p>
                            <p>• Ukończ wyzwania, aby zdobywać odznaki i dodatkowe punkty do rankingu.</p>
                            <p>• Obserwuj innych użytkowników, aby śledzić ich aktywność i filtrować feed.</p>
                            <p>• Sprawdź zakładkę Trenerzy, aby znaleźć profesjonalną pomoc w rozwoju swoich umiejętności.</p>
                          </div>
                        </CardContent>
                      </Card>
                      </div>
                    </div>
                  )}

                  {activeTab === 'marketplace' && (
                    <div className="animate-fade-in">
                      <Suspense fallback={<MarketplaceSkeleton />}>
                        <Marketplace
                          products={mockDigitalProducts}
                          streams={mockLiveStreams}
                          purchasedProductIds={purchases?.filter(p => p.type === 'digital_product' && p.status === 'completed').map(p => p.productId!).filter(Boolean) || []}
                          purchasedStreamIds={purchases?.filter(p => (p.type === 'live_stream' || p.type === 'stream_recording') && p.status === 'completed').map(p => p.streamId!).filter(Boolean) || []}
                          onPurchaseProduct={handlePurchaseProduct}
                          onPurchaseStream={handlePurchaseStream}
                          onPreviewProduct={handlePreviewProduct}
                          onDownloadProduct={handleDownloadProduct}
                          onJoinStream={handleJoinStream}
                          onViewStreamDetails={handleViewStreamDetails}
                        />
                      </Suspense>
                    </div>
                  )}

                  {activeTab === 'settings' && (
                    <div className="animate-fade-in">
                      <Tabs defaultValue="account">
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="account">Konto</TabsTrigger>
                          <TabsTrigger value="privacy">Prywatność</TabsTrigger>
                          <TabsTrigger value="photos">Zdjęcia</TabsTrigger>
                          <TabsTrigger value="badges">Odznaki</TabsTrigger>
                        </TabsList>
                        <TabsContent value="account">
                            <AccountSettings
                              user={{
                                name: userProfile?.name || '',
                                email: userProfile?.email || '',
                                isVerified: false
                              }}
                              onUpdateEmail={handleUpdateEmail}
                              onUpdatePassword={handleUpdatePassword}
                              onDeleteAccount={handleDeleteAccount}
                              onExportData={handleExportData}
                            />
                        </TabsContent>
                        <TabsContent value="privacy">
                            <PrivacySettings
                              settings={privacySettings || {
                                profileVisibility: 'public',
                                showLocation: true,
                                showActivity: true,
                                showEmail: false,
                                allowMessages: 'everyone',
                                emailNotifications: true,
                                pushNotifications: true,
                                activityNotifications: true,
                                eventReminders: true,
                                weeklyDigest: true
                              }}
                              onSave={setPrivacySettings}
                            />
                        </TabsContent>
                        <TabsContent value="photos">
                            <ProfilePhotoManager
                              photos={profilePhotos || []}
                              onUpload={handleUploadPhoto}
                              onDelete={handleDeletePhoto}
                              onSetProfilePhoto={handleSetProfilePhoto}
                              onToggleFeatured={handleToggleFeatured}
                              maxPhotos={20}
                            />
                        </TabsContent>
                        <TabsContent value="badges">
                          <Suspense fallback={<LoadingFallback />}>
                            <BadgeCollection
                              badges={mockActivityBadges}
                              unlockedBadgeIds={activityBadges || []}
                            />
                          </Suspense>
                        </TabsContent>
                      </Tabs>
                    </div>
                  )}

                  {activeTab === 'recommendations' && (
                    <div className="animate-fade-in">
                      <PersonalizedRecommendations
                        userProfile={userProfile || {
                          name: '',
                          location: '',
                          spheres: [],
                          level: 'intermediate',
                          energy: 0,
                          badges: []
                        }}
                        users={mockUsers}
                        events={mockEvents}
                        challenges={mockChallenges}
                        followingUsers={followingUsers || []}
                        joinedEvents={joinedEvents || []}
                        activeChallenges={challenges || []}
                        onFollowUser={handleConnectWithUser}
                        onJoinEvent={handleJoinEvent}
                        onStartChallenge={handleStartChallenge}
                        onJoinSphere={handleSphereToggle}
                        onViewUser={handleViewUserProfile}
                        onViewEvent={handleViewEvent}
                        maxRecommendations={8}
                      />
                    </div>
                  )}

                  {activeTab === 'spheres' && (
                    <div className="animate-fade-in">
                      <Card className="shadow-smooth">
                        <CardHeader className="space-y-3">
                          <CardTitle className="text-2xl">Wybierz swoje sfery</CardTitle>
                          <CardDescription className="text-base">
                            Możesz wybrać maksymalnie 5 sfer, które Cię interesują
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          {selectedSpheres && selectedSpheres.length > 0 && (
                            <div className="p-4 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 rounded-xl border border-primary/10">
                              <div className="flex items-center justify-between mb-3">
                                <p className="text-sm font-semibold text-foreground">Wybrane sfery ({selectedSpheres.length}/5):</p>
                                <div className="flex gap-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => handleTabChange('people')}
                                    className="btn-scale"
                                  >
                                    <Users size={16} className="mr-2" />
                                    Zobacz ludzi
                                  </Button>
                                  <Button 
                                    size="sm"
                                    onClick={() => handleTabChange('events')}
                                    className="btn-scale"
                                  >
                                    <CalendarPlus size={16} className="mr-2" />
                                    Zobacz wydarzenia
                                  </Button>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {selectedSpheres.map(id => {
                                  const sphere = SPHERES.find(s => s.id === id)
                                  return sphere ? (
                                    <Badge 
                                      key={id}
                                      style={{ backgroundColor: sphere.color }}
                                      className="text-white px-3 py-1.5 text-sm font-medium shadow-sm cursor-pointer hover:opacity-80 transition-opacity"
                                      onClick={() => {
                                        setSelectedSphere(id)
                                        handleTabChange('people')
                                      }}
                                    >
                                      {sphere.name}
                                    </Badge>
                                  ) : null
                                })}
                              </div>
                            </div>
                          )}
                          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {SPHERES.map(sphere => (
                              <SphereCard
                                key={sphere.id}
                                sphere={sphere}
                                isSelected={selectedSpheres?.includes(sphere.id) || false}
                                onClick={() => {
                                  if (selectedSpheres && selectedSpheres.length >= 5 && !selectedSpheres.includes(sphere.id)) {
                                    toast.error('Możesz wybrać maksymalnie 5 sfer')
                                    return
                                  }
                                  handleSphereToggle(sphere.id)
                                }}
                              />
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {activeTab === 'people' && (
                    <div className="space-y-6 animate-fade-in">
                      {activeSphere ? (
                        <>
                          <SphereStats 
                            sphereName={activeSphere.name}
                            userCount={mockUsers.filter(u => u.sphere === selectedSphere).length}
                            eventCount={mockEvents.filter(e => e.sphereId === selectedSphere).length}
                            growthRate={23}
                          />

                          <SphereGallery
                            sphere={activeSphere}
                            userCount={mockUsers.filter(u => u.sphere === selectedSphere).length}
                            eventCount={mockEvents.filter(e => e.sphereId === selectedSphere).length}
                          />

                          <Card>
                            <CardHeader>
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                  <CardTitle>Ludzie w sferze: {activeSphere.name}</CardTitle>
                                  <CardDescription>
                                    {filteredAndSortedUsers.length} {filteredAndSortedUsers.length === 1 ? 'osoba' : 'osób'} spełnia kryteria
                                  </CardDescription>
                                </div>
                                {selectedSpheres && selectedSpheres.length > 1 && (
                                  <Select value={selectedSphere || ''} onValueChange={setSelectedSphere}>
                                    <SelectTrigger className="w-full sm:w-48">
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      {selectedSpheres.map(id => {
                                        const sphere = SPHERES.find(s => s.id === id)
                                        return sphere ? (
                                          <SelectItem key={id} value={id}>
                                            {sphere.name}
                                          </SelectItem>
                                        ) : null
                                      })}
                                    </SelectContent>
                                  </Select>
                                )}
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <FilterBar 
                                searchQuery={searchQuery}
                                onSearchChange={setSearchQuery}
                                distanceFilter={distanceFilter}
                                onDistanceChange={setDistanceFilter}
                                levelFilter={levelFilter}
                                onLevelChange={setLevelFilter}
                                sortBy={sortBy}
                                onSortChange={setSortBy}
                              />
                              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {filteredAndSortedUsers.map(user => (
                                  <UserCard
                                    key={user.id}
                                    user={user}
                                    onMessage={handleMessageUser}
                                    onViewProfile={handleViewUserProfile}
                                  />
                                ))}
                              </div>
                              {filteredAndSortedUsers.length === 0 && (
                                <div className="col-span-full">
                                  <EmptyState
                                    icon={<Users size={48} />}
                                    title="Brak użytkowników"
                                    description="Nie znaleziono użytkowników spełniających kryteria. Spróbuj zmienić filtry lub rozszerzyć promień wyszukiwania."
                                  />
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        </>
                      ) : (
                        <EmptyState
                          icon={<Sparkle size={48} />}
                          title="Wybierz sferę"
                          description="Przejdź do zakładki Sfery i wybierz tematy, które Cię interesują"
                          action={
                            <Button onClick={() => handleTabChange('spheres')}>
                              <Sparkle size={18} className="mr-2" />
                              Przejdź do Sfer
                            </Button>
                          }
                        />
                      )}
                    </div>
                  )}

                  {activeTab === 'following' && (
                    <div className="animate-fade-in">
                      <FollowingList
                        followingUsers={followingUsers || []}
                        allUsers={mockUsers}
                        onViewProfile={handleViewUserProfile}
                        onUnfollow={handleUnfollowUser}
                      />
                    </div>
                  )}

                  {activeTab === 'friends' && (
                    <div className="space-y-6 animate-fade-in">
                      {friendRequests && (friendRequests.filter(r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending').length > 0 || 
                        friendRequests.filter(r => r.senderId === (userProfile?.name || 'current') && r.status === 'pending').length > 0) && (
                        <FriendRequests
                          incomingRequests={friendRequests.filter(
                            r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending'
                          )}
                          outgoingRequests={friendRequests.filter(
                            r => r.senderId === (userProfile?.name || 'current') && r.status === 'pending'
                          )}
                          onAccept={handleAcceptFriendRequest}
                          onReject={handleRejectFriendRequest}
                          onCancel={handleCancelFriendRequest}
                          onViewProfile={handleViewUserProfile}
                        />
                      )}

                      <FriendsManagement
                        friends={friends || []}
                        currentUserId={userProfile?.name || 'current'}
                        onMessage={handleMessageUser}
                        onRemoveFriend={handleRemoveFriend}
                        onViewProfile={handleViewUserProfile}
                        onCreatePrivateEvent={handleCreatePrivateEvent}
                      />
                    </div>
                  )}

                  {activeTab === 'events' && (
                    <div className="space-y-6 animate-fade-in">
                      {activeSphere ? (
                        <>
                          <Card>
                            <CardHeader>
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                  <CardTitle>Wydarzenia w sferze: {activeSphere.name}</CardTitle>
                                  <CardDescription>Nadchodzące spotkania i aktywności</CardDescription>
                                </div>
                                <div className="flex gap-2">
                                  {selectedSpheres && selectedSpheres.length > 1 && (
                                    <Select value={selectedSphere || ''} onValueChange={setSelectedSphere}>
                                      <SelectTrigger className="w-full sm:w-48">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {selectedSpheres.map(id => {
                                          const sphere = SPHERES.find(s => s.id === id)
                                          return sphere ? (
                                            <SelectItem key={id} value={id}>
                                              {sphere.name}
                                            </SelectItem>
                                          ) : null
                                        })}
                                      </SelectContent>
                                    </Select>
                                  )}
                                  <Button onClick={() => setShowEventDialog(true)} className="btn-scale">
                                    <Plus size={18} className="mr-2" />
                                    <span className="hidden sm:inline">Organizuj wydarzenie</span>
                                    <span className="sm:hidden">Dodaj</span>
                                  </Button>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent>
                              {!eventsListLoaded ? (
                                <EventsListSkeleton />
                              ) : (
                                <>
                              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {mockEvents
                                  .filter(e => e.sphereId === selectedSphere)
                                  .map(event => (
                                    <EnhancedEventCard
                                      key={event.id}
                                      event={event}
                                      onJoin={() => handleJoinEvent(event.id)}
                                      hasJoined={joinedEvents?.includes(event.id) || false}
                                      isFavorite={favoriteEvents?.includes(event.id) || false}
                                      onToggleFavorite={() => handleToggleFavoriteEvent(event.id)}
                                      onShare={() => handleShareEvent(event)}
                                      onViewDetails={() => handleViewEventDetails(event)}
                                    />
                                  ))}
                              </div>
                              {mockEvents.filter(e => e.sphereId === selectedSphere).length === 0 && (
                                <div className="col-span-full">
                                  <EmptyState
                                    icon={<CalendarPlus size={48} />}
                                    title="Brak nadchodzących wydarzeń"
                                    description="Stwórz pierwsze wydarzenie i zaproś innych z tej sfery!"
                                    action={
                                      <Button onClick={() => setShowEventDialog(true)}>
                                        <Plus size={18} className="mr-2" />
                                        Stwórz wydarzenie
                                      </Button>
                                    }
                                  />
                                </div>
                              )}
                                </>
                              )}
                            </CardContent>
                          </Card>
                          
                          {eventsListLoaded && mockEvents.filter(e => e.sphereId === selectedSphere).length > 0 && (
                            <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                              <CardHeader>
                                <CardTitle className="text-base flex items-center gap-2">
                                  <Sparkle size={20} weight="fill" className="text-primary" />
                                  Polecane dla Ciebie
                                </CardTitle>
                                <CardDescription>
                                  Na podstawie Twojego profilu i aktywności
                                </CardDescription>
                              </CardHeader>
                              <CardContent>
                                <div className="grid md:grid-cols-2 gap-4">
                                  {mockEvents
                                    .filter(e => !joinedEvents?.includes(e.id) && e.sphereId !== selectedSphere && selectedSpheres?.includes(e.sphereId))
                                    .slice(0, 2)
                                    .map(event => (
                                      <EnhancedEventCard
                                        key={event.id}
                                        event={event}
                                        onJoin={() => handleJoinEvent(event.id)}
                                        hasJoined={false}
                                        isFavorite={favoriteEvents?.includes(event.id) || false}
                                        onToggleFavorite={() => handleToggleFavoriteEvent(event.id)}
                                        onShare={() => handleShareEvent(event)}
                                        onViewDetails={() => handleViewEventDetails(event)}
                                      />
                                    ))}
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </>
                      ) : (
                        <EmptyState
                          icon={<Sparkle size={48} />}
                          title="Wybierz sferę"
                          description="Przejdź do zakładki Sfery i wybierz tematy, które Cię interesują"
                          action={
                            <Button onClick={() => handleTabChange('spheres')}>
                              <Sparkle size={18} className="mr-2" />
                              Przejdź do Sfer
                            </Button>
                          }
                        />
                      )}
                    </div>
                  )}

                  {activeTab === 'challenges' && (
                    <div className="animate-fade-in">
                        <ChallengesHub
                          challenges={allChallenges}
                          onStartChallenge={handleStartChallenge}
                          onClaimReward={handleClaimReward}
                        />
                    </div>
                  )}

                  {activeTab === 'goals' && (
                    <div className="animate-fade-in">
                        <GoalManager
                          goals={personalGoals || []}
                          onAddGoal={handleAddGoal}
                          onDeleteGoal={handleDeleteGoal}
                          onCompleteGoal={handleCompleteGoal}
                        />
                    </div>
                  )}

                  {activeTab === 'achievements' && (
                    <div className="animate-fade-in">
                        <AchievementsGallery
                          achievements={mockAchievements}
                          unlockedIds={unlockedAchievements || []}
                        />
                    </div>
                  )}

                  {activeTab === 'leaderboard' && (
                    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
                      <div className="lg:col-span-2">
                          <Leaderboard
                            entries={mockLeaderboardEntries}
                            currentUserId={userProfile?.name || 'current'}
                            period={leaderboardPeriod || 'week'}
                            onPeriodChange={setLeaderboardPeriod}
                            sphereName={activeSphere?.name}
                          />
                      </div>
                      <div className="space-y-6">
                        <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                          <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                              <Trophy size={20} weight="duotone" className="text-primary" />
                              Twoje statystyki
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <div className="text-3xl font-bold text-primary">{userPoints || 850}</div>
                              <div className="text-sm text-muted-foreground">Punktów ogółem</div>
                            </div>
                            <Separator />
                            <div>
                              <div className="text-2xl font-bold">#4</div>
                              <div className="text-sm text-muted-foreground">Twoja pozycja</div>
                            </div>
                            <Separator />
                            <div>
                              <div className="text-2xl font-bold text-accent">+3</div>
                              <div className="text-sm text-muted-foreground">Zmiana w tym tygodniu</div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Następny poziom</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span>Postęp do poziomu 10</span>
                                <span className="font-semibold">{userPoints || 850}/1000</span>
                              </div>
                              <Progress value={((userPoints || 850) / 1000) * 100} />
                            </div>
                            <p className="text-xs text-muted-foreground">
                              Zdobądź jeszcze {1000 - (userPoints || 850)} punktów, aby awansować!
                            </p>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  )}

                  {activeTab === 'trainers' && (
                    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
                      <div className="lg:col-span-2 space-y-6">
                        <Card>
                          <CardHeader>
                            <CardTitle>Trenerzy personalni w Twojej okolicy</CardTitle>
                            <CardDescription>
                              Profesjonalni trenerzy gotowi pomóc Ci osiągnąć Twoje cele
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            {!trainersListLoaded ? (
                              <TrainersListSkeleton />
                            ) : (
                            <div className="grid md:grid-cols-2 gap-4">
                              {mockTrainers.map(trainer => (
                                <TrainerCard
                                  key={trainer.id}
                                  trainer={trainer}
                                  onBookSession={handleBookTrainerSession}
                                  onViewProfile={handleViewTrainerProfile}
                                />
                              ))}
                            </div>
                            )}
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader>
                            <CardTitle>Dostępne sesje treningowe</CardTitle>
                            <CardDescription>
                              Gotowe sesje które możesz od razu zarezerwować
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="grid md:grid-cols-2 gap-4">
                              {(trainingSessions && trainingSessions.length > 0 
                                ? [...mockSessions, ...trainingSessions] 
                                : mockSessions
                              ).map(session => (
                                <SessionCard
                                  key={session.id}
                                  session={session}
                                  onBook={handleBookSession}
                                  onJoinLive={handleJoinLiveSession}
                                  isBooked={bookings?.some(b => b.sessionId === session.id)}
                                  isTrainer={false}
                                />
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="space-y-6">
                        <MyBookings 
                          bookings={bookings || []}
                          sessions={mockSessions}
                          trainers={mockTrainers}
                        />

                        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                          <CardHeader>
                            <CardTitle className="text-base">Korzyści z treningu personalnego</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3 text-sm">
                            <div className="flex items-start gap-2">
                              <span className="text-primary">✓</span>
                              <p>Spersonalizowany plan treningowy dostosowany do Twoich celów</p>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-primary">✓</span>
                              <p>Profesjonalna korekta techniki i unikanie kontuzji</p>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-primary">✓</span>
                              <p>Motywacja i wsparcie doświadczonego trenera</p>
                            </div>
                            <div className="flex items-start gap-2">
                              <span className="text-primary">✓</span>
                              <p>Szybsze osiąganie wymarzonych rezultatów</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  )}

                  {activeTab === 'streams' && (
                    <div className="animate-fade-in">
                      <StreamsBrowser
                        trainerStreams={trainerStreams?.filter(s => s.isLive || s.status === 'scheduled') || []}
                        userSpheres={selectedSpheres || []}
                        onJoinTrainerStream={handleJoinTrainerStream}
                      />
                    </div>
                  )}

                  {activeTab === 'progress' && (
                    <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
                      <div className="lg:col-span-2">
                        <TrainingHistory
                          progress={trainingProgress || []}
                          totalSessions={trainingProgress?.length || 0}
                          totalHours={Math.round(totalTrainingHours)}
                          currentStreak={trainingStreak}
                        />
                      </div>
                      <div className="space-y-6">
                        <Card>
                          <CardHeader>
                            <CardTitle className="text-base">Twoje cele</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span>Sesje w tym miesiącu</span>
                                <span className="font-semibold">{trainingProgress?.length || 0}/12</span>
                              </div>
                              <Progress value={((trainingProgress?.length || 0) / 12) * 100} />
                            </div>
                            <Separator />
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span>Godziny treningowe</span>
                                <span className="font-semibold">{Math.round(totalTrainingHours)}/20h</span>
                              </div>
                              <Progress value={(totalTrainingHours / 20) * 100} />
                            </div>
                            <Separator />
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span>Seria dni treningowych</span>
                                <span className="font-semibold">{trainingStreak}/30</span>
                              </div>
                              <Progress value={(trainingStreak / 30) * 100} />
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
                          <CardHeader>
                            <CardTitle className="text-base">Motywacja</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">
                              "Sukces to suma małych wysiłków powtarzanych dzień po dniu."
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              - Robert Collier
                            </p>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  )}
                </div>

                <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-6 lg:hidden">
                  <TooltipProvider>
                    <TabsList className="grid w-full md:grid-cols-6 grid-cols-2 gap-1 h-auto p-1.5 bg-muted/50 backdrop-blur-sm">
                      <TabsTrigger value="feed" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Article size={20} weight="duotone" />
                        <span className="hidden sm:inline">Tablica</span>
                      </TabsTrigger>
                      <TabsTrigger value="recommendations" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Sparkle size={20} weight="fill" className="text-primary" />
                        <span className="hidden sm:inline">Rekomendacje</span>
                      </TabsTrigger>
                      <TabsTrigger value="spheres" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Sparkle size={20} weight="duotone" />
                        <span className="hidden sm:inline">Sfery</span>
                      </TabsTrigger>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TabsTrigger value="people" disabled={!selectedSpheres || selectedSpheres.length === 0} className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200 relative">
                            <Users size={20} weight="duotone" />
                            <span className="hidden sm:inline">Ludzie</span>
                            {(!selectedSpheres || selectedSpheres.length === 0) && (
                              <Lock size={12} className="absolute top-1 right-1 text-muted-foreground" />
                            )}
                          </TabsTrigger>
                        </TooltipTrigger>
                        {(!selectedSpheres || selectedSpheres.length === 0) && (
                          <TooltipContent>
                            <p>Wybierz najpierw swoje sfery</p>
                          </TooltipContent>
                        )}
                      </Tooltip>
                      <TabsTrigger value="following" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <UserCircle size={20} weight="duotone" />
                        <span className="hidden sm:inline">Obserwowani</span>
                      </TabsTrigger>
                      <TabsTrigger value="friends" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200 relative">
                        <Users size={20} weight="fill" />
                        <span className="hidden sm:inline">Znajomi</span>
                        {friendRequests && friendRequests.filter(r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending').length > 0 && (
                          <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] animate-subtle-bounce">
                            {friendRequests.filter(r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending').length}
                          </Badge>
                        )}
                      </TabsTrigger>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <TabsTrigger value="events" disabled={!selectedSpheres || selectedSpheres.length === 0} className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200 relative">
                            <CalendarPlus size={20} weight="duotone" />
                            <span className="hidden sm:inline">Wydarzenia</span>
                            {(!selectedSpheres || selectedSpheres.length === 0) && (
                              <Lock size={12} className="absolute top-1 right-1 text-muted-foreground" />
                            )}
                          </TabsTrigger>
                        </TooltipTrigger>
                        {(!selectedSpheres || selectedSpheres.length === 0) && (
                          <TooltipContent>
                            <p>Wybierz najpierw swoje sfery</p>
                          </TooltipContent>
                        )}
                      </Tooltip>
                      <TabsTrigger value="challenges" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Target size={20} weight="duotone" />
                        <span className="hidden sm:inline">Wyzwania</span>
                      </TabsTrigger>
                      <TabsTrigger value="goals" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Target size={20} weight="fill" className="text-primary" />
                        <span className="hidden sm:inline">Cele</span>
                      </TabsTrigger>
                      <TabsTrigger value="achievements" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Trophy size={20} weight="duotone" />
                        <span className="hidden sm:inline">Osiągnięcia</span>
                      </TabsTrigger>
                      <TabsTrigger value="leaderboard" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <RocketLaunch size={20} weight="duotone" />
                        <span className="hidden sm:inline">Ranking</span>
                      </TabsTrigger>
                      <TabsTrigger value="streams" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <VideoCamera size={20} weight="duotone" />
                        <span className="hidden sm:inline">Transmisje</span>
                      </TabsTrigger>
                      <TabsTrigger value="trainers" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Barbell size={20} weight="duotone" />
                        <span className="hidden sm:inline">Trenerzy</span>
                      </TabsTrigger>
                      <TabsTrigger value="progress" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <TrendUp size={20} weight="duotone" />
                        <span className="hidden sm:inline">Postępy</span>
                      </TabsTrigger>
                      <TabsTrigger value="marketplace" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <ShoppingBag size={20} weight="duotone" />
                        <span className="hidden sm:inline">Sklep</span>
                      </TabsTrigger>
                      <TabsTrigger value="library" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <Archive size={20} weight="duotone" />
                        <span className="hidden sm:inline">Biblioteka</span>
                      </TabsTrigger>
                      <TabsTrigger value="settings" className="flex-col gap-1 text-xs py-2.5 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200">
                        <UserCircleGear size={20} weight="duotone" />
                        <span className="hidden sm:inline">Ustawienia</span>
                      </TabsTrigger>
                    </TabsList>
                  </TooltipProvider>

                <TabsContent value="feed" className="space-y-6 animate-fade-in">
                  <SocialFeed
                    posts={filteredPosts}
                    currentUserName={userProfile?.name || 'Użytkownik'}
                    userSpheres={selectedSpheres || []}
                    feedFilter={feedFilter || 'all'}
                    onFilterChange={setFeedFilter}
                    onCreatePost={handleCreatePost}
                    onAddReaction={handleAddReaction}
                    onAddComment={handleAddComment}
                    onLikeComment={handleLikeComment}
                  />
                </TabsContent>

                <TabsContent value="recommendations" className="space-y-6 animate-fade-in">
                  <PersonalizedRecommendations
                    userProfile={userProfile || {
                      name: '',
                      location: '',
                      spheres: [],
                      level: 'intermediate',
                      energy: 0,
                      badges: []
                    }}
                    users={mockUsers}
                    events={mockEvents}
                    challenges={mockChallenges}
                    followingUsers={followingUsers || []}
                    joinedEvents={joinedEvents || []}
                    activeChallenges={challenges || []}
                    onFollowUser={handleConnectWithUser}
                    onJoinEvent={handleJoinEvent}
                    onStartChallenge={handleStartChallenge}
                    onJoinSphere={handleSphereToggle}
                    onViewUser={handleViewUserProfile}
                    onViewEvent={handleViewEvent}
                    maxRecommendations={8}
                  />
                </TabsContent>

                <TabsContent value="spheres" className="space-y-6 sm:space-y-8 animate-fade-in">
                  <Card className="shadow-smooth">
                    <CardHeader className="space-y-3">
                      <CardTitle className="text-2xl">Wybierz swoje sfery</CardTitle>
                      <CardDescription className="text-base">
                        Możesz wybrać maksymalnie 5 sfer, które Cię interesują
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {selectedSpheres && selectedSpheres.length > 0 && (
                        <div className="p-4 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 rounded-xl border border-primary/10">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-sm font-semibold text-foreground">Wybrane sfery ({selectedSpheres.length}/5):</p>
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleTabChange('people')}
                                className="btn-scale"
                              >
                                <Users size={16} className="mr-2" />
                                Zobacz ludzi
                              </Button>
                              <Button 
                                size="sm"
                                onClick={() => handleTabChange('events')}
                                className="btn-scale"
                              >
                                <CalendarPlus size={16} className="mr-2" />
                                Zobacz wydarzenia
                              </Button>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {selectedSpheres.map(id => {
                              const sphere = SPHERES.find(s => s.id === id)
                              return sphere ? (
                                <Badge 
                                  key={id}
                                  style={{ backgroundColor: sphere.color }}
                                  className="text-white px-3 py-1.5 text-sm font-medium shadow-sm cursor-pointer hover:opacity-80 transition-opacity"
                                  onClick={() => {
                                    setSelectedSphere(id)
                                    handleTabChange('people')
                                  }}
                                >
                                  {sphere.name}
                                </Badge>
                              ) : null
                            })}
                          </div>
                        </div>
                      )}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {SPHERES.map(sphere => (
                          <SphereCard
                            key={sphere.id}
                            sphere={sphere}
                            isSelected={selectedSpheres?.includes(sphere.id) || false}
                            onClick={() => {
                              if (selectedSpheres && selectedSpheres.length >= 5 && !selectedSpheres.includes(sphere.id)) {
                                toast.error('Możesz wybrać maksymalnie 5 sfer')
                                return
                              }
                              handleSphereToggle(sphere.id)
                            }}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="people" className="space-y-6 animate-fade-in">
                  {activeSphere ? (
                    <>
                      <SphereStats 
                        sphereName={activeSphere.name}
                        userCount={mockUsers.filter(u => u.sphere === selectedSphere).length}
                        eventCount={mockEvents.filter(e => e.sphereId === selectedSphere).length}
                        growthRate={23}
                      />

                      <SphereGallery
                        sphere={activeSphere}
                        userCount={mockUsers.filter(u => u.sphere === selectedSphere).length}
                        eventCount={mockEvents.filter(e => e.sphereId === selectedSphere).length}
                      />

                      <Card>
                        <CardHeader>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                              <CardTitle>Ludzie w sferze: {activeSphere.name}</CardTitle>
                              <CardDescription>
                                {filteredAndSortedUsers.length} {filteredAndSortedUsers.length === 1 ? 'osoba' : 'osób'} spełnia kryteria
                              </CardDescription>
                            </div>
                            {selectedSpheres && selectedSpheres.length > 1 && (
                              <Select value={selectedSphere || ''} onValueChange={setSelectedSphere}>
                                <SelectTrigger className="w-full sm:w-48">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {selectedSpheres.map(id => {
                                    const sphere = SPHERES.find(s => s.id === id)
                                    return sphere ? (
                                      <SelectItem key={id} value={id}>
                                        {sphere.name}
                                      </SelectItem>
                                    ) : null
                                  })}
                                </SelectContent>
                              </Select>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <FilterBar 
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                            distanceFilter={distanceFilter}
                            onDistanceChange={setDistanceFilter}
                            levelFilter={levelFilter}
                            onLevelChange={setLevelFilter}
                            sortBy={sortBy}
                            onSortChange={setSortBy}
                          />
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredAndSortedUsers.map(user => (
                              <UserCard
                                key={user.id}
                                user={user}
                                onMessage={handleMessageUser}
                                onViewProfile={handleViewUserProfile}
                              />
                            ))}
                          </div>
                          {filteredAndSortedUsers.length === 0 && (
                            <div className="col-span-full">
                              <EmptyState
                                icon={<Users size={48} />}
                                title="Brak użytkowników"
                                description="Nie znaleziono użytkowników spełniających kryteria. Spróbuj zmienić filtry lub rozszerzyć promień wyszukiwania."
                              />
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </>
                  ) : (
                    <EmptyState
                      icon={<Sparkle size={48} />}
                      title="Wybierz sferę"
                      description="Przejdź do zakładki Sfery i wybierz tematy, które Cię interesują"
                      action={
                        <Button onClick={() => handleTabChange('spheres')}>
                          <Sparkle size={18} className="mr-2" />
                          Przejdź do Sfer
                        </Button>
                      }
                    />
                  )}
                </TabsContent>

                <TabsContent value="following" className="space-y-6 animate-fade-in">
                  <FollowingList
                    followingUsers={followingUsers || []}
                    allUsers={mockUsers}
                    onViewProfile={handleViewUserProfile}
                    onUnfollow={handleUnfollowUser}
                  />
                </TabsContent>

                <TabsContent value="friends" className="space-y-6 animate-fade-in">
                  {friendRequests && (friendRequests.filter(r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending').length > 0 || 
                    friendRequests.filter(r => r.senderId === (userProfile?.name || 'current') && r.status === 'pending').length > 0) && (
                    <FriendRequests
                      incomingRequests={friendRequests.filter(
                        r => r.receiverId === (userProfile?.name || 'current') && r.status === 'pending'
                      )}
                      outgoingRequests={friendRequests.filter(
                        r => r.senderId === (userProfile?.name || 'current') && r.status === 'pending'
                      )}
                      onAccept={handleAcceptFriendRequest}
                      onReject={handleRejectFriendRequest}
                      onCancel={handleCancelFriendRequest}
                      onViewProfile={handleViewUserProfile}
                    />
                  )}

                  <FriendsManagement
                    friends={friends || []}
                    currentUserId={userProfile?.name || 'current'}
                    onMessage={handleMessageUser}
                    onRemoveFriend={handleRemoveFriend}
                    onViewProfile={handleViewUserProfile}
                    onCreatePrivateEvent={handleCreatePrivateEvent}
                  />
                </TabsContent>

                <TabsContent value="events" className="space-y-6 animate-fade-in">
                  {activeSphere ? (
                    <>
                      <Card>
                        <CardHeader>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                              <CardTitle>Wydarzenia w sferze: {activeSphere.name}</CardTitle>
                              <CardDescription>Nadchodzące spotkania i aktywności</CardDescription>
                            </div>
                            <div className="flex gap-2">
                              {selectedSpheres && selectedSpheres.length > 1 && (
                                <Select value={selectedSphere || ''} onValueChange={setSelectedSphere}>
                                  <SelectTrigger className="w-full sm:w-48">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {selectedSpheres.map(id => {
                                      const sphere = SPHERES.find(s => s.id === id)
                                      return sphere ? (
                                        <SelectItem key={id} value={id}>
                                          {sphere.name}
                                        </SelectItem>
                                      ) : null
                                    })}
                                  </SelectContent>
                                </Select>
                              )}
                              <Button onClick={() => setShowEventDialog(true)} className="btn-scale">
                                <Plus size={18} className="mr-2" />
                                <span className="hidden sm:inline">Organizuj wydarzenie</span>
                                <span className="sm:hidden">Dodaj</span>
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {mockEvents
                              .filter(e => e.sphereId === selectedSphere)
                              .map(event => (
                                <EnhancedEventCard
                                  key={event.id}
                                  event={event}
                                  onJoin={() => handleJoinEvent(event.id)}
                                  hasJoined={joinedEvents?.includes(event.id) || false}
                                  isFavorite={favoriteEvents?.includes(event.id) || false}
                                  onToggleFavorite={() => handleToggleFavoriteEvent(event.id)}
                                  onShare={() => handleShareEvent(event)}
                                  onViewDetails={() => handleViewEventDetails(event)}
                                />
                              ))}
                          </div>
                          {mockEvents.filter(e => e.sphereId === selectedSphere).length === 0 && (
                            <div className="col-span-full">
                              <EmptyState
                                icon={<CalendarPlus size={48} />}
                                title="Brak nadchodzących wydarzeń"
                                description="Stwórz pierwsze wydarzenie i zaproś innych z tej sfery!"
                                action={
                                  <Button onClick={() => setShowEventDialog(true)}>
                                    <Plus size={18} className="mr-2" />
                                    Stwórz wydarzenie
                                  </Button>
                                }
                              />
                            </div>
                          )}
                        </CardContent>
                      </Card>
                      
                      {mockEvents.filter(e => e.sphereId === selectedSphere).length > 0 && (
                        <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                          <CardHeader>
                            <CardTitle className="text-base flex items-center gap-2">
                              <Sparkle size={20} weight="fill" className="text-primary" />
                              Polecane dla Ciebie
                            </CardTitle>
                            <CardDescription>
                              Na podstawie Twojego profilu i aktywności
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="grid md:grid-cols-2 gap-4">
                              {mockEvents
                                .filter(e => !joinedEvents?.includes(e.id) && e.sphereId !== selectedSphere && selectedSpheres?.includes(e.sphereId))
                                .slice(0, 2)
                                .map(event => (
                                  <EnhancedEventCard
                                    key={event.id}
                                    event={event}
                                    onJoin={() => handleJoinEvent(event.id)}
                                    hasJoined={false}
                                    isFavorite={favoriteEvents?.includes(event.id) || false}
                                    onToggleFavorite={() => handleToggleFavoriteEvent(event.id)}
                                    onShare={() => handleShareEvent(event)}
                                    onViewDetails={() => handleViewEventDetails(event)}
                                  />
                                ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </>
                  ) : (
                    <EmptyState
                      icon={<Sparkle size={48} />}
                      title="Wybierz sferę"
                      description="Przejdź do zakładki Sfery i wybierz tematy, które Cię interesują"
                      action={
                        <Button onClick={() => handleTabChange('spheres')}>
                          <Sparkle size={18} className="mr-2" />
                          Przejdź do Sfer
                        </Button>
                      }
                    />
                  )}
                </TabsContent>

                <TabsContent value="challenges" className="space-y-6 animate-fade-in">
                  <ChallengesHub
                    challenges={allChallenges}
                    onStartChallenge={handleStartChallenge}
                    onClaimReward={handleClaimReward}
                  />
                </TabsContent>

                <TabsContent value="goals" className="space-y-6 animate-fade-in">
                  <GoalManager
                    goals={personalGoals || []}
                    onAddGoal={handleAddGoal}
                    onDeleteGoal={handleDeleteGoal}
                    onCompleteGoal={handleCompleteGoal}
                  />
                </TabsContent>

                <TabsContent value="achievements" className="space-y-6 animate-fade-in">
                  <AchievementsGallery
                    achievements={mockAchievements}
                    unlockedIds={unlockedAchievements || []}
                  />
                </TabsContent>

                <TabsContent value="leaderboard" className="space-y-6 animate-fade-in">
                  <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <Leaderboard
                        entries={mockLeaderboardEntries}
                        currentUserId={userProfile?.name || 'current'}
                        period={leaderboardPeriod || 'week'}
                        onPeriodChange={setLeaderboardPeriod}
                        sphereName={activeSphere?.name}
                      />
                    </div>
                    <div className="space-y-6">
                      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                        <CardHeader>
                          <CardTitle className="text-base flex items-center gap-2">
                            <Trophy size={20} weight="duotone" className="text-primary" />
                            Twoje statystyki
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <div className="text-3xl font-bold text-primary">{userPoints || 850}</div>
                            <div className="text-sm text-muted-foreground">Punktów ogółem</div>
                          </div>
                          <Separator />
                          <div>
                            <div className="text-2xl font-bold">#4</div>
                            <div className="text-sm text-muted-foreground">Twoja pozycja</div>
                          </div>
                          <Separator />
                          <div>
                            <div className="text-2xl font-bold text-accent">+3</div>
                            <div className="text-sm text-muted-foreground">Zmiana w tym tygodniu</div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Następny poziom</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Postęp do poziomu 10</span>
                              <span className="font-semibold">{userPoints || 850}/1000</span>
                            </div>
                            <Progress value={((userPoints || 850) / 1000) * 100} />
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Zdobądź jeszcze {1000 - (userPoints || 850)} punktów, aby awansować!
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="trainers" className="space-y-6 animate-fade-in">
                  <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Trenerzy personalni w Twojej okolicy</CardTitle>
                          <CardDescription>
                            Profesjonalni trenerzy gotowi pomóc Ci osiągnąć Twoje cele
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid md:grid-cols-2 gap-4">
                            {mockTrainers.map(trainer => (
                              <TrainerCard
                                key={trainer.id}
                                trainer={trainer}
                                onBookSession={handleBookTrainerSession}
                                onViewProfile={handleViewTrainerProfile}
                              />
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Dostępne sesje treningowe</CardTitle>
                          <CardDescription>
                            Gotowe sesje które możesz od razu zarezerwować
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid md:grid-cols-2 gap-4">
                            {(trainingSessions && trainingSessions.length > 0 
                              ? [...mockSessions, ...trainingSessions] 
                              : mockSessions
                            ).map(session => (
                              <SessionCard
                                key={session.id}
                                session={session}
                                onBook={handleBookSession}
                                onJoinLive={handleJoinLiveSession}
                                isBooked={bookings?.some(b => b.sessionId === session.id)}
                                isTrainer={false}
                              />
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="space-y-6">
                      <MyBookings 
                        bookings={bookings || []}
                        sessions={trainingSessions && trainingSessions.length > 0 
                          ? [...mockSessions, ...trainingSessions] 
                          : mockSessions}
                        trainers={mockTrainers}
                      />

                      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                        <CardHeader>
                          <CardTitle className="text-base">Korzyści z treningu personalnego</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                          <div className="flex items-start gap-2">
                            <span className="text-primary">✓</span>
                            <p>Spersonalizowany plan treningowy dostosowany do Twoich celów</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-primary">✓</span>
                            <p>Profesjonalna korekta techniki i unikanie kontuzji</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-primary">✓</span>
                            <p>Motywacja i wsparcie doświadczonego trenera</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-primary">✓</span>
                            <p>Szybsze osiąganie wymarzonych rezultatów</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="streams" className="space-y-6 animate-fade-in">
                  <StreamsBrowser
                    trainerStreams={trainerStreams?.filter(s => s.isLive || s.status === 'scheduled') || []}
                    userSpheres={selectedSpheres || []}
                    onJoinTrainerStream={handleJoinTrainerStream}
                  />
                </TabsContent>

                <TabsContent value="progress" className="space-y-6 animate-fade-in">
                  <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <TrainingHistory
                        progress={trainingProgress || []}
                        totalSessions={trainingProgress?.length || 0}
                        totalHours={Math.round(totalTrainingHours)}
                        currentStreak={trainingStreak}
                      />
                    </div>
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-base">Twoje cele</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Sesje w tym miesiącu</span>
                              <span className="font-semibold">{trainingProgress?.length || 0}/12</span>
                            </div>
                            <Progress value={((trainingProgress?.length || 0) / 12) * 100} />
                          </div>
                          <Separator />
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Godziny treningowe</span>
                              <span className="font-semibold">{Math.round(totalTrainingHours)}/20h</span>
                            </div>
                            <Progress value={(totalTrainingHours / 20) * 100} />
                          </div>
                          <Separator />
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Seria dni treningowych</span>
                              <span className="font-semibold">{trainingStreak}/30</span>
                            </div>
                            <Progress value={(trainingStreak / 30) * 100} />
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
                        <CardHeader>
                          <CardTitle className="text-base">Motywacja</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            "Sukces to suma małych wysiłków powtarzanych dzień po dniu."
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            - Robert Collier
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="marketplace" className="space-y-6 animate-fade-in">
                  <Suspense fallback={<MarketplaceSkeleton />}>
                    <Marketplace
                      products={mockDigitalProducts}
                      streams={mockLiveStreams}
                      purchasedProductIds={purchases?.filter(p => p.type === 'digital_product' && p.status === 'completed').map(p => p.productId!).filter(Boolean) || []}
                      purchasedStreamIds={purchases?.filter(p => (p.type === 'live_stream' || p.type === 'stream_recording') && p.status === 'completed').map(p => p.streamId!).filter(Boolean) || []}
                      onPurchaseProduct={handlePurchaseProduct}
                      onPurchaseStream={handlePurchaseStream}
                      onPreviewProduct={handlePreviewProduct}
                      onDownloadProduct={handleDownloadProduct}
                      onJoinStream={handleJoinStream}
                      onViewStreamDetails={handleViewStreamDetails}
                    />
                  </Suspense>
                </TabsContent>

                <TabsContent value="library" className="space-y-6 animate-fade-in">
                  <MyLibrary
                    purchases={purchases || []}
                    products={mockDigitalProducts}
                    streams={mockLiveStreams}
                    onDownloadProduct={handleDownloadProduct}
                    onWatchRecording={handleWatchRecording}
                    onJoinStream={handleJoinStream}
                  />
                </TabsContent>

                <TabsContent value="settings" className="space-y-6 animate-fade-in">
                  <Tabs defaultValue="account">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="account">Konto</TabsTrigger>
                      <TabsTrigger value="privacy">Prywatność</TabsTrigger>
                    </TabsList>
                    <TabsList className="grid w-full grid-cols-2 mt-2">
                      <TabsTrigger value="photos">Zdjęcia</TabsTrigger>
                      <TabsTrigger value="badges">Odznaki</TabsTrigger>
                    </TabsList>
                    <TabsContent value="account">
                      <AccountSettings
                        user={{
                          name: userProfile?.name || '',
                          email: userProfile?.email || '',
                          isVerified: false
                        }}
                        onUpdateEmail={handleUpdateEmail}
                        onUpdatePassword={handleUpdatePassword}
                        onDeleteAccount={handleDeleteAccount}
                        onExportData={handleExportData}
                      />
                    </TabsContent>
                    <TabsContent value="privacy">
                      <PrivacySettings
                        settings={privacySettings || {
                          profileVisibility: 'public',
                          showLocation: true,
                          showActivity: true,
                          showEmail: false,
                          allowMessages: 'everyone',
                          emailNotifications: true,
                          pushNotifications: true,
                          activityNotifications: true,
                          eventReminders: true,
                          weeklyDigest: true
                        }}
                        onSave={setPrivacySettings}
                      />
                    </TabsContent>
                    <TabsContent value="photos">
                      <ProfilePhotoManager
                        photos={profilePhotos || []}
                        onUpload={handleUploadPhoto}
                        onDelete={handleDeletePhoto}
                        onSetProfilePhoto={handleSetProfilePhoto}
                        onToggleFeatured={handleToggleFeatured}
                        maxPhotos={20}
                      />
                    </TabsContent>
                    <TabsContent value="badges">
                      <BadgeCollection
                        badges={mockActivityBadges}
                        unlockedBadgeIds={activityBadges || []}
                      />
                    </TabsContent>
                  </Tabs>
                </TabsContent>

                <TabsContent value="map" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Mapa usług specjalistycznych</CardTitle>
                      <CardDescription>
                        Miejsca i usługi dopasowane do Twojej sfery
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <MapPlaceholder 
                        sphereName={activeSphere?.name || 'wybranej'}
                        locations={mockServiceLocations}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer 
        onShowPrivacy={() => {
          setLegalDialogType('privacy')
          setShowLegalDialog(true)
        }}
        onShowTerms={() => {
          setLegalDialogType('terms')
          setShowLegalDialog(true)
        }}
      />

      <EditProfileDialog
        isOpen={showProfileDialog}
        onClose={() => setShowProfileDialog(false)}
        profile={userProfile || {
          name: '',
          location: '',
          spheres: [],
          level: 'intermediate',
          energy: 25,
          badges: ['early_adopter']
        }}
        onSave={handleSaveProfile}
      />

      <Dialog open={showEventDialog} onOpenChange={setShowEventDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-2xl">Organizuj wydarzenie</DialogTitle>
            <DialogDescription className="text-base leading-relaxed">
              Stwórz spotkanie dla społeczności Twojej sfery i zaangażuj innych
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-5 py-4">
            <div className="space-y-2">
              <Label htmlFor="event-title" className="text-sm font-semibold">Tytuł wydarzenia</Label>
              <Input
                id="event-title"
                value={eventForm.title}
                onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                placeholder="Poranna przejażdżka..."
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="event-location" className="text-sm font-semibold">Miejsce</Label>
              <Input
                id="event-location"
                value={eventForm.location}
                onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                placeholder="Planty Krakowskie"
                className="h-11"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event-date" className="text-sm font-semibold">Data</Label>
                <Input
                  id="event-date"
                  type="date"
                  value={eventForm.date}
                  onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="event-time" className="text-sm font-semibold">Godzina</Label>
                <Input
                  id="event-time"
                  type="time"
                  value={eventForm.time}
                  onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                  className="h-11"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-attendees" className="text-sm font-semibold">Maksymalna liczba uczestników</Label>
              <Input
                id="max-attendees"
                type="number"
                value={eventForm.maxAttendees}
                onChange={(e) => setEventForm({ ...eventForm, maxAttendees: e.target.value })}
                className="h-11"
              />
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowEventDialog(false)} className="btn-scale">
              Anuluj
            </Button>
            <Button onClick={handleCreateEvent} className="btn-scale">
              <CalendarPlus size={18} className="mr-2" />
              Utwórz wydarzenie
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {showTrainerProfile && (
          <TrainerProfile
            trainer={selectedTrainer}
            isOpen={showTrainerProfile}
            onClose={() => {
              setShowTrainerProfile(false)
              setSelectedTrainer(null)
            }}
            onBookSession={handleBookTrainerSession}
          />
      )}

      {showBookingDialog && (
          <BookingDialog
            trainer={selectedTrainer}
            isOpen={showBookingDialog}
            onClose={() => {
              setShowBookingDialog(false)
              setSelectedTrainer(null)
            }}
            onConfirm={handleConfirmBooking}
          />
      )}

      {showReviewDialog && (
          <ReviewDialog
            isOpen={showReviewDialog}
            onClose={() => {
              setShowReviewDialog(false)
              setSelectedSessionForReview(null)
            }}
            onSubmit={handleSubmitReview}
            trainerName={selectedSessionForReview?.trainerName || ''}
            sessionTitle={selectedSessionForReview?.title || ''}
          />
      )}

      {showUserProfileDialog && (
          <UserProfileDialog
            user={selectedUserProfile}
            isOpen={showUserProfileDialog}
            onClose={() => {
              setShowUserProfileDialog(false)
              setSelectedUserProfile(null)
            }}
            onMessage={handleMessageUser}
            onFollow={handleFollowUser}
            onUnfollow={handleUnfollowUser}
            onSendFriendRequest={handleSendFriendRequest}
            userPosts={posts?.filter(p => p.authorId === selectedUserProfile?.id) || []}
            achievements={mockAchievements.filter(a => selectedUserProfile?.achievements.includes(a.id))}
          />
      )}

      <Dialog open={showEventDetailsDialog} onOpenChange={setShowEventDetailsDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="sr-only">
            <DialogTitle>Szczegóły wydarzenia</DialogTitle>
          </DialogHeader>
          {selectedEvent && (
            <EventDetails
              event={selectedEvent}
              hasJoined={joinedEvents?.includes(selectedEvent.id) || false}
              isFavorite={favoriteEvents?.includes(selectedEvent.id) || false}
              onJoin={() => {
                handleJoinEvent(selectedEvent.id)
              }}
              onToggleFavorite={() => handleToggleFavoriteEvent(selectedEvent.id)}
              onShare={() => handleShareEvent(selectedEvent)}
              onMessage={handleMessageUser}
              attendeesList={mockUsers.filter(u => u.sphere === selectedEvent.sphereId)}
              currentUserId={userProfile?.name}
            />
          )}
        </DialogContent>
      </Dialog>

      <CommandPalette
        isOpen={showCommandPalette}
        onClose={() => setShowCommandPalette(false)}
        onNavigate={handleTabChange}
        onCreateEvent={() => setShowEventDialog(true)}
        onCreatePost={() => handleTabChange('feed')}
      />

      <AuthDialog
        isOpen={showAuthDialog}
        onClose={() => setShowAuthDialog(false)}
        onSuccess={handleAuthSuccess}
      />

      <StartTrainerStreamDialog
        isOpen={showStartTrainerStreamDialog}
        onClose={() => {
          setShowStartTrainerStreamDialog(false)
          setSelectedSessionForStream(null)
        }}
        onStartStream={handleStartTrainerStream}
        trainerName={userProfile?.name || 'Trener'}
        sessionId={selectedSessionForStream?.id}
        sessionTitle={selectedSessionForStream?.title}
      />

      <LegalDialog
        isOpen={showLegalDialog}
        onClose={() => setShowLegalDialog(false)}
        type={legalDialogType}
      />

      {reportTarget && (
        <ReportDialog
          isOpen={showReportDialog}
          onClose={() => {
            setShowReportDialog(false)
            setReportTarget(null)
          }}
          contentType={reportTarget.type}
          contentId={reportTarget.id}
          contentAuthor={reportTarget.author}
        />
      )}
    </div>
  )
}

export default App
