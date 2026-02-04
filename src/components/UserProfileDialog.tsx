import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { UserPublicProfile, Post, Achievement } from '@/types'
import { DetailedUserProfile } from '@/components/DetailedUserProfile'

interface UserProfileDialogProps {
  user: UserPublicProfile | null
  isOpen: boolean
  onClose: () => void
  onMessage: (userId: string) => void
  onFollow: (userId: string) => void
  onUnfollow: (userId: string) => void
  onSendFriendRequest?: (userId: string, message?: string) => void
  userPosts?: Post[]
  achievements?: Achievement[]
}

export function UserProfileDialog({
  user,
  isOpen,
  onClose,
  onMessage,
  onFollow,
  onUnfollow,
  onSendFriendRequest,
  userPosts = [],
  achievements = []
}: UserProfileDialogProps) {
  if (!user) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto p-6">
        <DialogHeader className="sr-only">
          <DialogTitle>Profil użytkownika: {user.name}</DialogTitle>
        </DialogHeader>

        <DetailedUserProfile
          user={{
            id: user.id,
            name: user.name,
            location: user.location,
            bio: user.bio,
            spheres: user.spheres,
            level: user.level,
            energy: user.energy,
            badges: user.badges,
            joinedDate: user.joinedDate,
            followers: user.followers,
            following: user.following,
            currentStreak: user.currentStreak,
            totalEvents: user.totalEvents,
            totalTrainingSessions: user.totalTrainingSessions,
            achievements: user.achievements,
            isFriend: user.isFriend,
            friendRequestSent: user.friendRequestSent,
            friendRequestReceived: user.friendRequestReceived
          }}
          isFollowing={user.isFollowing || false}
          onFollow={() => onFollow(user.id)}
          onUnfollow={() => onUnfollow(user.id)}
          onSendFriendRequest={onSendFriendRequest ? () => onSendFriendRequest(user.id) : undefined}
          onMessage={() => {
            onMessage(user.id)
            onClose()
          }}
          userPosts={userPosts}
          userAchievements={achievements}
        />
      </DialogContent>
    </Dialog>
  )
}
