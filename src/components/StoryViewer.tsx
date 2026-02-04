import { useState, useEffect } from 'react'
import { Story, StoryReaction } from '@/types'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { 
  X, 
  CaretLeft, 
  CaretRight,
  Heart,
  Smiley,
  Fire,
  HandsClapping,
  ThumbsUp,
  PaperPlaneRight
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface StoryViewerProps {
  stories: Story[]
  initialIndex?: number
  isOpen: boolean
  onClose: () => void
  onReaction: (storyId: string, emoji: string) => void
  onMarkAsViewed: (storyId: string) => void
  currentUserId: string
  currentUserName: string
}

const STORY_DURATION = 5000
const REACTION_EMOJIS = [
  { emoji: '❤️', icon: Heart, label: 'Serce' },
  { emoji: '😍', icon: Smiley, label: 'Uśmiech' },
  { emoji: '🔥', icon: Fire, label: 'Ogień' },
  { emoji: '👏', icon: HandsClapping, label: 'Brawa' },
  { emoji: '👍', icon: ThumbsUp, label: 'Lubię' },
]

export function StoryViewer({
  stories,
  initialIndex = 0,
  isOpen,
  onClose,
  onReaction,
  onMarkAsViewed,
  currentUserId,
  currentUserName
}: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [showReactions, setShowReactions] = useState(false)
  const [replyText, setReplyText] = useState('')

  const currentStory = stories[currentIndex]

  useEffect(() => {
    if (!isOpen || isPaused) return

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          handleNext()
          return 0
        }
        return prev + (100 / (STORY_DURATION / 100))
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isOpen, isPaused, currentIndex])

  useEffect(() => {
    if (currentStory && isOpen) {
      onMarkAsViewed(currentStory.id)
    }
  }, [currentStory?.id, isOpen])

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex)
      setProgress(0)
    }
  }, [isOpen, initialIndex])

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setProgress(0)
    } else {
      onClose()
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
      setProgress(0)
    }
  }

  const handleReaction = (emoji: string) => {
    onReaction(currentStory.id, emoji)
    setShowReactions(false)
    toast.success('Reakcja wysłana!')
  }

  const handleReply = () => {
    if (!replyText.trim()) return
    
    toast.success('Odpowiedź wysłana!')
    setReplyText('')
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / 3600000)
    
    if (diffHours < 1) {
      const diffMins = Math.floor(diffMs / 60000)
      return `${diffMins}m temu`
    }
    
    if (diffHours < 24) return `${diffHours}h temu`
    
    return date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })
  }

  const hasReacted = currentStory?.reactions.some(r => r.userId === currentUserId)

  if (!currentStory) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-[90vh] p-0 overflow-hidden bg-black">
        <div className="relative h-full flex flex-col">
          <div className="absolute top-0 left-0 right-0 z-10 p-4">
            <div className="flex gap-1 mb-3">
              {stories.map((_, index) => (
                <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      'h-full bg-white transition-all duration-100',
                      index < currentIndex && 'w-full',
                      index === currentIndex && `w-[${progress}%]`,
                      index > currentIndex && 'w-0'
                    )}
                    style={index === currentIndex ? { width: `${progress}%` } : undefined}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                  {currentStory.userAvatar ? (
                    <img src={currentStory.userAvatar} alt={currentStory.userName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                      {currentStory.userName.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{currentStory.userName}</p>
                  <p className="text-white/70 text-xs">{formatTime(currentStory.createdAt)}</p>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <X size={24} />
              </Button>
            </div>
          </div>

          <div 
            className="flex-1 flex items-center justify-center relative"
            onMouseDown={() => setIsPaused(true)}
            onMouseUp={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <button
              onClick={handlePrevious}
              className="absolute left-0 top-0 bottom-0 w-1/3 z-20"
              disabled={currentIndex === 0}
            />
            <button
              onClick={handleNext}
              className="absolute right-0 top-0 bottom-0 w-1/3 z-20"
            />

            {currentStory.type === 'image' && currentStory.mediaUrl && (
              <img 
                src={currentStory.mediaUrl} 
                alt="Story" 
                className="max-w-full max-h-full object-contain"
              />
            )}

            {currentStory.type === 'video' && currentStory.mediaUrl && (
              <video
                src={currentStory.mediaUrl}
                autoPlay
                loop
                muted
                playsInline
                className="max-w-full max-h-full object-contain"
              />
            )}

            {currentStory.type === 'text' && (
              <div 
                className="w-full h-full flex items-center justify-center p-8"
                style={{ backgroundColor: currentStory.backgroundColor || '#6366f1' }}
              >
                <p className="text-white text-2xl font-bold text-center">
                  {currentStory.text}
                </p>
              </div>
            )}

            {isPaused && (
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none">
                <div className="w-12 h-12 border-4 border-white rounded-full" />
              </div>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-10 p-4 bg-gradient-to-t from-black/80 to-transparent">
            {currentStory.reactions.length > 0 && (
              <div className="mb-3 flex items-center gap-2 flex-wrap">
                {Array.from(new Set(currentStory.reactions.map(r => r.emoji))).map(emoji => {
                  const count = currentStory.reactions.filter(r => r.emoji === emoji).length
                  return (
                    <div key={emoji} className="px-2 py-1 bg-white/20 rounded-full flex items-center gap-1">
                      <span>{emoji}</span>
                      <span className="text-white text-xs font-semibold">{count}</span>
                    </div>
                  )
                })}
              </div>
            )}

            {showReactions ? (
              <div className="flex items-center gap-2 mb-3 p-2 bg-white/10 rounded-full backdrop-blur-sm">
                {REACTION_EMOJIS.map(({ emoji, icon: Icon, label }) => (
                  <Button
                    key={emoji}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleReaction(emoji)}
                    className="text-2xl hover:scale-125 transition-transform"
                    title={label}
                  >
                    {emoji}
                  </Button>
                ))}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReactions(false)}
                  className="text-white hover:bg-white/20 ml-auto"
                >
                  <X size={20} />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Wyślij wiadomość..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onFocus={() => setIsPaused(true)}
                  onBlur={() => setIsPaused(false)}
                  className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50 backdrop-blur-sm"
                />
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReactions(true)}
                  className={cn(
                    'text-white hover:bg-white/20',
                    hasReacted && 'bg-white/20'
                  )}
                >
                  <Heart size={24} weight={hasReacted ? 'fill' : 'regular'} />
                </Button>

                {replyText.trim() && (
                  <Button
                    size="sm"
                    onClick={handleReply}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <PaperPlaneRight size={20} weight="fill" />
                  </Button>
                )}
              </div>
            )}

            <div className="flex items-center justify-between mt-2 text-xs text-white/70">
              <span>{currentStory.viewCount} wyświetleń</span>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                  className="h-6 px-2 text-white hover:bg-white/20 disabled:opacity-30"
                >
                  <CaretLeft size={16} />
                </Button>
                <span>{currentIndex + 1}/{stories.length}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNext}
                  disabled={currentIndex === stories.length - 1}
                  className="h-6 px-2 text-white hover:bg-white/20 disabled:opacity-30"
                >
                  <CaretRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
