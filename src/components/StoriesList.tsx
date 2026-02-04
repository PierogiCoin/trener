import { StoryGroup } from '@/types'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import { Plus, Sparkle } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface StoriesListProps {
  storyGroups: StoryGroup[]
  currentUserId: string
  currentUserName: string
  currentUserAvatar?: string
  hasCurrentUserStories: boolean
  onViewStories: (userId: string) => void
  onCreateStory: () => void
  className?: string
}

export function StoriesList({
  storyGroups,
  currentUserId,
  currentUserName,
  currentUserAvatar,
  hasCurrentUserStories,
  onViewStories,
  onCreateStory,
  className
}: StoriesListProps) {
  return (
    <div className={cn('w-full', className)}>
      <ScrollArea className="w-full">
        <div className="flex gap-3 px-4 py-3">
          <button
            onClick={hasCurrentUserStories ? () => onViewStories(currentUserId) : onCreateStory}
            className="flex-shrink-0 group"
          >
            <div className="relative">
              <div className={cn(
                'w-16 h-16 rounded-full flex items-center justify-center overflow-hidden',
                hasCurrentUserStories
                  ? 'bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500 p-0.5'
                  : 'bg-muted border-2 border-dashed border-primary'
              )}>
                {hasCurrentUserStories ? (
                  <div className="w-full h-full rounded-full bg-background p-0.5">
                    {currentUserAvatar ? (
                      <img src={currentUserAvatar} alt={currentUserName} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <div className="w-full h-full rounded-full bg-primary flex items-center justify-center text-white font-bold">
                        {currentUserName.substring(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Plus size={24} className="text-primary" weight="bold" />
                  </div>
                )}
              </div>
              {!hasCurrentUserStories && (
                <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-2 border-background">
                  <Plus size={12} weight="bold" className="text-primary-foreground" />
                </div>
              )}
            </div>
            <p className="text-xs font-medium text-center mt-2 max-w-[64px] truncate">
              {hasCurrentUserStories ? 'Twoja relacja' : 'Dodaj'}
            </p>
          </button>

          {storyGroups
            .filter(group => group.userId !== currentUserId)
            .map((group) => (
              <button
                key={group.userId}
                onClick={() => onViewStories(group.userId)}
                className="flex-shrink-0 group"
              >
                <div className="relative">
                  <div className={cn(
                    'w-16 h-16 rounded-full p-0.5',
                    group.hasUnviewed
                      ? 'bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500'
                      : 'bg-muted'
                  )}>
                    <div className="w-full h-full rounded-full bg-background p-0.5">
                      {group.userAvatar ? (
                        <img 
                          src={group.userAvatar} 
                          alt={group.userName} 
                          className="w-full h-full rounded-full object-cover" 
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                          {group.userName.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                  </div>
                  {group.stories.length > 1 && (
                    <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-2 border-background text-[10px] font-bold text-primary-foreground">
                      {group.stories.length}
                    </div>
                  )}
                </div>
                <p className="text-xs font-medium text-center mt-2 max-w-[64px] truncate">
                  {group.userName}
                </p>
              </button>
            ))}

          {storyGroups.length === 0 && !hasCurrentUserStories && (
            <div className="flex-1 flex items-center justify-center py-8">
              <div className="text-center max-w-xs">
                <Sparkle size={48} className="mx-auto mb-3 text-muted-foreground" weight="duotone" />
                <p className="text-sm text-muted-foreground mb-3">
                  Bądź pierwszy! Dodaj swoją relację i podziel się chwilą ze znajomymi.
                </p>
                <Button size="sm" onClick={onCreateStory}>
                  <Plus size={16} className="mr-2" />
                  Dodaj relację
                </Button>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
