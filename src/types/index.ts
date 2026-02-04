export interface Sphere {
  id: string
  name: string
  icon: string
  color: string
  description: string
  coverImage?: string
  gallery?: string[]
}

export interface UserProfile {
  name: string
  location: string
  spheres: string[]
  level: 'beginner' | 'intermediate' | 'advanced'
  energy: number
  badges: string[]
  email?: string
  avatar?: string
  coverPhoto?: string
  bio?: string
  birthDate?: string
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say'
  phone?: string
  website?: string
  socialLinks?: {
    facebook?: string
    instagram?: string
    twitter?: string
    linkedin?: string
  }
  interests?: string[]
  favoriteActivities?: string[]
  goals?: string[]
  achievements?: string[]
  photoGallery?: string[]
  visibility?: {
    showEmail?: boolean
    showPhone?: boolean
    showBirthDate?: boolean
    showLocation?: boolean
  }
  isTrainer?: boolean
}

export interface Event {
  id: string
  sphereId: string
  title: string
  location: string
  date: string
  time: string
  attendees: number
  maxAttendees: number
  description?: string
  organizerId?: string
  organizerName?: string
  organizerAvatar?: string
  whatToBring?: string[]
  tips?: string[]
  difficulty?: 'beginner' | 'intermediate' | 'advanced' | 'all'
  duration?: string
  isPrivate?: boolean
  friendsOnly?: boolean
}

export interface Service {
  id: string
  sphereId: string
  name: string
  type: string
  location: string
  lat: number
  lng: number
  description: string
}

export interface User {
  id: string
  name: string
  location: string
  sphere: string
  level: 'beginner' | 'intermediate' | 'advanced'
  distance: number
  energy: number
  isTrainer?: boolean
}

export interface Trainer {
  id: string
  name: string
  avatar?: string
  location: string
  specializations: string[]
  experience: number
  rating: number
  reviewCount: number
  hourlyRate: number
  bio: string
  certifications: string[]
  availability: {
    day: string
    slots: string[]
  }[]
  distance: number
  verified: boolean
}

export interface TrainingSession {
  id: string
  trainerId: string
  trainerName: string
  title: string
  type: 'individual' | 'group'
  date: string
  time: string
  duration: number
  location: string
  price: number
  maxParticipants?: number
  currentParticipants: number
  description: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
  isLive?: boolean
  liveSessionId?: string
}

export interface Booking {
  id: string
  sessionId: string
  userId: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  bookedAt: string
}

export interface Message {
  id: string
  senderId: string
  text: string
  timestamp: string
}

export interface Conversation {
  id: string
  participantId: string
  participantName: string
  participantSphere: string
  messages: Message[]
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
}

export interface TrainingProgress {
  id: string
  sessionId: string
  userId: string
  trainerId: string
  date: string
  duration: number
  notes: string
  rating?: number
  review?: string
}

export interface TrainerReview {
  id: string
  trainerId: string
  userId: string
  userName: string
  rating: number
  comment: string
  date: string
  sessionType: string
}

export interface PostReaction {
  userId: string
  userName: string
  type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful'
}

export interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  text: string
  timestamp: string
  likes: number
}

export interface Post {
  id: string
  authorId: string
  authorName: string
  authorAvatar?: string
  authorLocation?: string
  authorSphere?: string
  content: string
  imageUrl?: string
  timestamp: string
  reactions: PostReaction[]
  comments: Comment[]
  sphereId?: string
}

export interface Challenge {
  id: string
  title: string
  description: string
  type: 'event' | 'social' | 'training' | 'distance' | 'streak' | 'special'
  target: number
  current: number
  reward: string
  rewardEnergy: number
  expiresAt?: string
  icon: string
  color: string
  completed: boolean
  completedAt?: string
  bonusMultiplier?: number
  isDaily?: boolean
  isWeekly?: boolean
  isSeasonal?: boolean
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  color: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  unlockedAt?: string
  progress?: number
  maxProgress?: number
}

export interface UserPublicProfile extends UserProfile {
  id: string
  bio?: string
  joinedDate: string
  totalEvents: number
  totalTrainingSessions: number
  achievements: string[]
  currentStreak: number
  followers?: number
  following?: number
  isFollowing?: boolean
  isFriend?: boolean
  friendRequestSent?: boolean
  friendRequestReceived?: boolean
}

export interface FriendRequest {
  id: string
  senderId: string
  senderName: string
  senderAvatar?: string
  senderLocation?: string
  senderSpheres: string[]
  senderLevel: 'beginner' | 'intermediate' | 'advanced'
  senderEnergy: number
  receiverId: string
  status: 'pending' | 'accepted' | 'rejected'
  message?: string
  sentAt: string
  respondedAt?: string
}

export interface Friend {
  id: string
  userId: string
  name: string
  avatar?: string
  location?: string
  spheres: string[]
  level: 'beginner' | 'intermediate' | 'advanced'
  energy: number
  friendSince: string
  mutualFriends?: number
  mutualSpheres?: string[]
}

export interface Leaderboard {
  sphereId: string
  period: 'week' | 'month' | 'alltime'
  entries: LeaderboardEntry[]
}

export interface LeaderboardEntry {
  rank: number
  userId: string
  userName: string
  userAvatar?: string
  score: number
  change: number
  badge?: string
}

export interface PersonalGoal {
  id: string
  title: string
  description: string
  category: 'events' | 'training' | 'social' | 'streak'
  target: number
  current: number
  reward: string
  createdAt: string
  deadline?: string
  completedAt?: string
}

export interface DigitalProduct {
  id: string
  creatorId: string
  creatorName: string
  creatorAvatar?: string
  type: 'ebook' | 'guide' | 'video' | 'course' | 'template' | 'other'
  title: string
  description: string
  price: number
  currency: string
  coverImage?: string
  previewImages?: string[]
  fileUrl?: string
  fileSize?: string
  pages?: number
  rating: number
  reviewCount: number
  purchaseCount: number
  tags: string[]
  sphereIds: string[]
  level?: 'beginner' | 'intermediate' | 'advanced' | 'all'
  createdAt: string
  updatedAt: string
  featured?: boolean
}

export interface LiveStream {
  id: string
  hostId: string
  hostName: string
  hostAvatar?: string
  title: string
  description: string
  type: 'group' | 'private'
  category: 'workout' | 'tutorial' | 'qa' | 'workshop' | 'other'
  scheduledDate: string
  scheduledTime: string
  duration: number
  price: number
  currency: string
  maxParticipants?: number
  currentParticipants: number
  coverImage?: string
  streamUrl?: string
  chatEnabled: boolean
  recordingAvailable: boolean
  recordingPrice?: number
  sphereIds: string[]
  level?: 'beginner' | 'intermediate' | 'advanced' | 'all'
  requirements?: string[]
  whatYouWillLearn?: string[]
  status: 'scheduled' | 'live' | 'ended' | 'cancelled'
  createdAt: string
}

export interface Purchase {
  id: string
  userId: string
  productId?: string
  streamId?: string
  type: 'digital_product' | 'live_stream' | 'stream_recording'
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  purchasedAt: string
  accessGrantedAt?: string
  expiresAt?: string
}

export interface Review {
  id: string
  productId?: string
  streamId?: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  createdAt: string
  helpful: number
  verified: boolean
}

export interface StreamParticipant {
  id: string
  name: string
  avatar?: string
  joinedAt: string
  role: 'host' | 'moderator' | 'participant'
  isMuted?: boolean
  isCameraOff?: boolean
  handRaised?: boolean
}

export interface StreamMessage {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  text: string
  timestamp: string
  isSystemMessage?: boolean
}

export interface StreamSettings {
  chatEnabled: boolean
  participantsCanUnmute: boolean
  participantsCanShareScreen: boolean
  recordingEnabled: boolean
  maxParticipants?: number
  requireApproval: boolean
}

export interface UserStream {
  id: string
  hostId: string
  hostName: string
  hostAvatar?: string
  title: string
  description: string
  category: 'casual' | 'workout' | 'tutorial' | 'qa' | 'event' | 'other'
  sphereIds: string[]
  isLive: boolean
  startedAt?: string
  scheduledFor?: string
  duration?: number
  participants: StreamParticipant[]
  messages: StreamMessage[]
  settings: StreamSettings
  viewCount: number
  peakViewers: number
  thumbnailUrl?: string
  tags: string[]
}

export interface TrainerStream {
  id: string
  trainerId: string
  trainerName: string
  trainerAvatar?: string
  sessionId?: string
  title: string
  description: string
  type: 'workout' | 'tutorial' | 'consultation' | 'group_class'
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
  price: number
  maxParticipants?: number
  currentParticipants: number
  duration: number
  isLive: boolean
  startedAt?: string
  endedAt?: string
  participants: StreamParticipant[]
  chatMessages: StreamMessage[]
  chatEnabled: boolean
  recordingEnabled: boolean
  recordingUrl?: string
  currentExercise?: string
  exerciseTimer?: number
  viewCount: number
  peakViewers: number
  status: 'scheduled' | 'live' | 'ended'
}

export interface CommissionSettings {
  digitalProductRate: number
  digitalProductCommission: number
  liveStreamRate: number
  liveStreamCommission: number
  trainingSessionRate: number
  trainingSessionCommission: number
  minimumPayout: number
  payoutSchedule: 'weekly' | 'biweekly' | 'monthly'
  autoPayoutEnabled: boolean
  currency: string
}

export interface PlatformCommission {
  id: string
  purchaseId: string
  sellerId: string
  sellerName: string
  buyerId: string
  buyerName: string
  productType: 'digital_product' | 'live_stream' | 'training_session'
  productId: string
  productTitle: string
  productName: string
  saleAmount: number
  commissionRate: number
  commissionAmount: number
  status: 'pending' | 'completed' | 'refunded'
  purchasedAt: string
  paidOutAt?: string
  currency: string
}

export interface GroupChatMessage {
  id: string
  groupId: string
  senderId: string
  senderName: string
  senderAvatar?: string
  text?: string
  imageUrl?: string
  fileUrl?: string
  fileName?: string
  fileSize?: number
  timestamp: string
  readBy: string[]
  isSystemMessage?: boolean
}

export interface GroupChatMember {
  userId: string
  name: string
  avatar?: string
  role: 'admin' | 'member'
  joinedAt: string
  lastSeen?: string
  isOnline?: boolean
}

export interface GroupChat {
  id: string
  name: string
  description?: string
  avatar?: string
  creatorId: string
  creatorName: string
  members: GroupChatMember[]
  messages: GroupChatMessage[]
  type: 'general' | 'event' | 'sphere' | 'friends'
  eventId?: string
  sphereId?: string
  createdAt: string
  lastActivity: string
  unreadCount?: number
  isPinned?: boolean
  settings?: {
    allowMemberInvites: boolean
    allowFileSharing: boolean
    allowImageSharing: boolean
    muteNotifications: boolean
  }
}

export interface Story {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  type: 'image' | 'video' | 'text'
  mediaUrl?: string
  text?: string
  backgroundColor?: string
  duration?: number
  createdAt: string
  expiresAt: string
  viewCount: number
  viewers: StoryViewer[]
  reactions: StoryReaction[]
  visibility: 'public' | 'spheres' | 'friends' | 'custom'
  visibleToSpheres?: string[]
  visibleToUserIds?: string[]
}

export interface StoryViewer {
  userId: string
  userName: string
  userAvatar?: string
  viewedAt: string
}

export interface StoryReaction {
  userId: string
  userName: string
  userAvatar?: string
  emoji: string
  timestamp: string
}

export interface StoryGroup {
  userId: string
  userName: string
  userAvatar?: string
  stories: Story[]
  hasUnviewed: boolean
  lastStoryAt: string
}

export interface RecurringPattern {
  frequency: 'daily' | 'weekly' | 'monthly'
  interval: number
  daysOfWeek?: number[]
  dayOfMonth?: number
  endDate?: string
  occurrences?: number
}

export interface WorkoutSession {
  id: string
  title: string
  type: 'strength' | 'cardio' | 'flexibility' | 'sports' | 'other'
  date: string
  time: string
  duration: number
  location?: string
  notes?: string
  reminder: boolean
  reminderMinutes: number
  isRecurring: boolean
  recurringPattern?: RecurringPattern
  status: 'scheduled' | 'completed' | 'cancelled' | 'missed'
  completed: boolean
  completedAt?: string
  exercises?: WorkoutExercise[]
  stats?: WorkoutStats
  createdAt: string
  updatedAt?: string
}

export interface WorkoutExercise {
  id: string
  name: string
  sets?: number
  reps?: number
  weight?: number
  duration?: number
  distance?: number
  notes?: string
  completed: boolean
}

export interface WorkoutStats {
  caloriesBurned?: number
  averageHeartRate?: number
  maxHeartRate?: number
  distance?: number
  totalWeight?: number
  totalReps?: number
}
