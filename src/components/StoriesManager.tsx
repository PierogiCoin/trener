import { useState, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import { Story, StoryGroup, StoryViewer as StoryViewerType, Friend } from '@/types'
import { StoriesList } from '@/components/StoriesList'
import { StoryViewer } from '@/components/StoryViewer'
import { CreateStoryDialog } from '@/components/CreateStoryDialog'
import { toast } from 'sonner'

interface StoriesManagerProps {
  currentUserId: string
  currentUserName: string
  currentUserAvatar?: string
  userSpheres: string[]
  sphereNames: { [key: string]: string }
  friends: Friend[]
  allUsers: Array<{ id: string; name: string; avatar?: string }>
}

export function StoriesManager({
  currentUserId,
  currentUserName,
  currentUserAvatar,
  userSpheres,
  sphereNames,
  friends,
  allUsers
}: StoriesManagerProps) {
  const [stories, setStories] = useKV<Story[]>('user-stories', [])
  const [storyViewers, setStoryViewers] = useKV<{ [storyId: string]: string[] }>('story-viewers', {})
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [viewingUserId, setViewingUserId] = useState<string>()
  const [showViewer, setShowViewer] = useState(false)

  const now = new Date()
  const activeStories = useMemo(() => {
    return (stories || []).filter(story => {
      const expiresAt = new Date(story.expiresAt)
      return expiresAt > now
    })
  }, [stories, now])

  const storyGroups = useMemo(() => {
    const groups: StoryGroup[] = []
    const userStoriesMap = new Map<string, Story[]>()

    activeStories.forEach(story => {
      if (!userStoriesMap.has(story.userId)) {
        userStoriesMap.set(story.userId, [])
      }
      userStoriesMap.get(story.userId)!.push(story)
    })

    userStoriesMap.forEach((userStories, userId) => {
      const user = allUsers.find(u => u.id === userId)
      const viewedStories = storyViewers || {}
      const hasUnviewed = userStories.some(story => 
        !viewedStories[story.id]?.includes(currentUserId)
      )

      groups.push({
        userId,
        userName: user?.name || 'Użytkownik',
        userAvatar: user?.avatar,
        stories: userStories.sort((a, b) => 
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        ),
        hasUnviewed,
        lastStoryAt: userStories[userStories.length - 1].createdAt
      })
    })

    return groups.sort((a, b) => {
      if (a.userId === currentUserId) return -1
      if (b.userId === currentUserId) return 1
      if (a.hasUnviewed !== b.hasUnviewed) return a.hasUnviewed ? -1 : 1
      return new Date(b.lastStoryAt).getTime() - new Date(a.lastStoryAt).getTime()
    })
  }, [activeStories, allUsers, currentUserId, storyViewers])

  const currentUserStories = useMemo(() => {
    return activeStories.filter(story => story.userId === currentUserId)
  }, [activeStories, currentUserId])

  const handleCreateStory = (data: {
    type: 'image' | 'video' | 'text'
    mediaUrl?: string
    text?: string
    backgroundColor?: string
    visibility: 'public' | 'spheres' | 'friends' | 'custom'
    visibleToSpheres?: string[]
    visibleToUserIds?: string[]
  }) => {
    const newStory: Story = {
      id: `story-${Date.now()}`,
      userId: currentUserId,
      userName: currentUserName,
      userAvatar: currentUserAvatar,
      type: data.type,
      mediaUrl: data.mediaUrl,
      text: data.text,
      backgroundColor: data.backgroundColor,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      viewCount: 0,
      viewers: [],
      reactions: [],
      visibility: data.visibility,
      visibleToSpheres: data.visibleToSpheres,
      visibleToUserIds: data.visibleToUserIds
    }

    setStories(current => [...(current || []), newStory])
    setShowCreateDialog(false)

    toast.success('Relacja opublikowana!', {
      description: 'Zniknie za 24 godziny'
    })
  }

  const handleViewStories = (userId: string) => {
    setViewingUserId(userId)
    setShowViewer(true)
  }

  const handleMarkAsViewed = (storyId: string) => {
    if (storyViewers?.[storyId]?.includes(currentUserId)) {
      return
    }

    setStoryViewers(current => ({
      ...current,
      [storyId]: [...(current?.[storyId] || []), currentUserId]
    }))

    setStories(current =>
      (current || []).map(story => {
        if (story.id === storyId) {
          const isAlreadyViewed = story.viewers.some(v => v.userId === currentUserId)
          if (isAlreadyViewed) return story

          return {
            ...story,
            viewCount: story.viewCount + 1,
            viewers: [
              ...story.viewers,
              {
                userId: currentUserId,
                userName: currentUserName,
                userAvatar: currentUserAvatar,
                viewedAt: new Date().toISOString()
              }
            ]
          }
        }
        return story
      })
    )
  }

  const handleReaction = (storyId: string, emoji: string) => {
    setStories(current =>
      (current || []).map(story => {
        if (story.id === storyId) {
          const existingReaction = story.reactions.find(r => r.userId === currentUserId)
          
          if (existingReaction) {
            return {
              ...story,
              reactions: story.reactions.map(r =>
                r.userId === currentUserId
                  ? { ...r, emoji, timestamp: new Date().toISOString() }
                  : r
              )
            }
          }

          return {
            ...story,
            reactions: [
              ...story.reactions,
              {
                userId: currentUserId,
                userName: currentUserName,
                userAvatar: currentUserAvatar,
                emoji,
                timestamp: new Date().toISOString()
              }
            ]
          }
        }
        return story
      })
    )
  }

  const viewingStories = useMemo(() => {
    if (!viewingUserId) return []
    const group = storyGroups.find(g => g.userId === viewingUserId)
    return group?.stories || []
  }, [viewingUserId, storyGroups])

  return (
    <>
      <StoriesList
        storyGroups={storyGroups}
        currentUserId={currentUserId}
        currentUserName={currentUserName}
        currentUserAvatar={currentUserAvatar}
        hasCurrentUserStories={currentUserStories.length > 0}
        onViewStories={handleViewStories}
        onCreateStory={() => setShowCreateDialog(true)}
      />

      <StoryViewer
        stories={viewingStories}
        initialIndex={0}
        isOpen={showViewer}
        onClose={() => {
          setShowViewer(false)
          setViewingUserId(undefined)
        }}
        onReaction={handleReaction}
        onMarkAsViewed={handleMarkAsViewed}
        currentUserId={currentUserId}
        currentUserName={currentUserName}
      />

      <CreateStoryDialog
        isOpen={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onCreateStory={handleCreateStory}
        userSpheres={userSpheres}
        sphereNames={sphereNames}
        friends={friends.map(f => ({
          userId: f.userId,
          name: f.name,
          avatar: f.avatar
        }))}
      />
    </>
  )
}
