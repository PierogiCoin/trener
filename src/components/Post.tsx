import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { 
  ThumbsUp, 
  Heart, 
  HandsClapping,
  Chats,
  ShareNetwork
} from '@phosphor-icons/react'
import { Post as PostType, Comment } from '@/types'
import { SPHERES } from '@/lib/data'
import { formatDistanceToNow } from 'date-fns'
import { pl } from 'date-fns/locale'
import { motion, AnimatePresence } from 'framer-motion'

interface PostProps {
  post: PostType
  currentUserName: string
  onAddReaction: (postId: string, type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful') => void
  onAddComment: (postId: string, text: string) => void
  onLikeComment: (postId: string, commentId: string) => void
}

const reactionIcons = {
  like: { icon: ThumbsUp, color: 'text-blue-500', label: 'Lubię' },
  love: { icon: Heart, color: 'text-red-500', label: 'Kocham' },
  celebrate: { icon: HandsClapping, color: 'text-amber-500', label: 'Brawo' },
}

export function Post({ post, currentUserName, onAddReaction, onAddComment, onLikeComment }: PostProps) {
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [showReactionPicker, setShowReactionPicker] = useState(false)
  const reactionPickerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (reactionPickerRef.current && !reactionPickerRef.current.contains(event.target as Node)) {
        setShowReactionPicker(false)
      }
    }

    if (showReactionPicker) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }
  }, [showReactionPicker])

  const initials = post.authorName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  const sphere = post.sphereId ? SPHERES.find(s => s.id === post.sphereId) : null

  const userReaction = post.reactions.find(r => r.userName === currentUserName)

  const reactionCounts = post.reactions.reduce((acc, r) => {
    acc[r.type] = (acc[r.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const totalReactions = post.reactions.length
  const totalComments = post.comments.length

  const handleAddComment = () => {
    if (!commentText.trim()) return
    onAddComment(post.id, commentText)
    setCommentText('')
  }

  const handleReaction = (type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful') => {
    onAddReaction(post.id, type)
    setShowReactionPicker(false)
  }

  const timeAgo = formatDistanceToNow(new Date(post.timestamp), { 
    addSuffix: true,
    locale: pl 
  })

  return (
    <Card id={`post-${post.id}`} className="transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-primary text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-semibold text-base">{post.authorName}</h4>
              {sphere && (
                <Badge 
                  variant="secondary" 
                  className="text-xs"
                  style={{ backgroundColor: sphere.color + '20', color: sphere.color }}
                >
                  {sphere.name}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {post.authorLocation && <span>{post.authorLocation}</span>}
              {post.authorLocation && <span>•</span>}
              <span>{timeAgo}</span>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-base whitespace-pre-wrap">{post.content}</p>

        {post.imageUrl && (
          <div className="rounded-lg overflow-hidden bg-muted">
            <img 
              src={post.imageUrl} 
              alt="Post image" 
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        )}

        {(totalReactions > 0 || totalComments > 0) && (
          <div className="flex items-center justify-between text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-1">
              {totalReactions > 0 && (
                <div className="flex items-center gap-1">
                  <div className="flex -space-x-1">
                    {Object.entries(reactionCounts).slice(0, 3).map(([type]) => {
                      const ReactionIcon = reactionIcons[type as keyof typeof reactionIcons]?.icon || ThumbsUp
                      const iconColor = reactionIcons[type as keyof typeof reactionIcons]?.color || 'text-blue-500'
                      return (
                        <div 
                          key={type}
                          className={`w-5 h-5 rounded-full bg-background flex items-center justify-center border border-border`}
                        >
                          <ReactionIcon size={12} weight="fill" className={iconColor} />
                        </div>
                      )
                    })}
                  </div>
                  <span>{totalReactions}</span>
                </div>
              )}
            </div>
            {totalComments > 0 && (
              <button 
                onClick={() => setShowComments(!showComments)}
                className="hover:underline"
              >
                Komentarze: {totalComments}
              </button>
            )}
          </div>
        )}

        <Separator />

        <div className="flex items-center gap-1">
          <div className="relative" ref={reactionPickerRef}>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={() => setShowReactionPicker(!showReactionPicker)}
            >
              {userReaction ? (
                <>
                  {reactionIcons[userReaction.type as keyof typeof reactionIcons]?.icon && (
                    (() => {
                      const Icon = reactionIcons[userReaction.type as keyof typeof reactionIcons].icon
                      const color = reactionIcons[userReaction.type as keyof typeof reactionIcons].color
                      return <Icon size={18} weight="fill" className={color} />
                    })()
                  )}
                  <span className={reactionIcons[userReaction.type as keyof typeof reactionIcons]?.color}>
                    {reactionIcons[userReaction.type as keyof typeof reactionIcons]?.label}
                  </span>
                </>
              ) : (
                <>
                  <ThumbsUp size={18} />
                  <span>Lubię to</span>
                </>
              )}
            </Button>

            <AnimatePresence>
              {showReactionPicker && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute bottom-full left-0 mb-2 bg-card border rounded-full shadow-lg p-2 flex gap-1 z-10"
                >
                  {Object.entries(reactionIcons).map(([type, { icon: Icon, color, label }]) => (
                    <button
                      key={type}
                      onClick={() => handleReaction(type as any)}
                      className="w-10 h-10 rounded-full hover:bg-accent flex items-center justify-center transition-all hover:scale-125"
                      title={label}
                    >
                      <Icon size={24} weight="fill" className={color} />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="gap-2"
            onClick={() => setShowComments(!showComments)}
          >
            <Chats size={18} />
            <span>Komentuj</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="gap-2"
          >
            <ShareNetwork size={18} />
            <span>Udostępnij</span>
          </Button>
        </div>

        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <Separator />
              
              {post.comments.map((comment) => (
                <CommentItem
                  key={comment.id}
                  comment={comment}
                  onLike={() => onLikeComment(post.id, comment.id)}
                />
              ))}

              <div className="flex gap-2 pt-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
                    {currentUserName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 flex gap-2">
                  <Input
                    placeholder="Napisz komentarz..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleAddComment()
                      }
                    }}
                    className="flex-1"
                  />
                  <Button 
                    size="sm"
                    onClick={handleAddComment}
                    disabled={!commentText.trim()}
                  >
                    Wyślij
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}

interface CommentItemProps {
  comment: Comment
  onLike: () => void
}

function CommentItem({ comment, onLike }: CommentItemProps) {
  const initials = comment.userName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="flex gap-2">
      <Avatar className="h-8 w-8">
        <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="bg-muted rounded-2xl px-3 py-2">
          <p className="font-semibold text-sm">{comment.userName}</p>
          <p className="text-sm">{comment.text}</p>
        </div>
        <div className="flex items-center gap-3 px-3 mt-1">
          <button 
            onClick={onLike}
            className="text-xs text-muted-foreground hover:text-foreground font-semibold"
          >
            Lubię to
          </button>
          {comment.likes > 0 && (
            <span className="text-xs text-muted-foreground">
              <ThumbsUp size={12} weight="fill" className="inline mr-1" />
              {comment.likes}
            </span>
          )}
          <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
        </div>
      </div>
    </div>
  )
}
