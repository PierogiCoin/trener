import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookmarkSimple, X } from '@phosphor-icons/react'
import { Post } from '@/types'
import { formatPostContentWithMentions } from '@/lib/formatting'
import { motion, AnimatePresence } from 'framer-motion'

interface SavedPostsProps {
  savedPosts: string[]
  allPosts: Post[]
  onUnsave: (postId: string) => void
  onViewPost: (postId: string) => void
}

export function SavedPosts({ savedPosts, allPosts, onUnsave, onViewPost }: SavedPostsProps) {
  const [filter, setFilter] = useState<string | null>(null)

  const posts = allPosts.filter(p => savedPosts.includes(p.id))
  
  const uniqueSpheres = Array.from(new Set(posts.map(p => p.sphereId).filter(Boolean)))
  
  const filteredPosts = filter
    ? posts.filter(p => p.sphereId === filter)
    : posts

  if (savedPosts.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <BookmarkSimple size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Brak zapisanych postów</h3>
          <p className="text-sm text-muted-foreground">
            Kliknij ikonę zakładki na poście aby zapisać go do przeczytania później
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {uniqueSpheres.length > 0 && (
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filter === null ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(null)}
              >
                Wszystkie ({posts.length})
              </Button>
              {uniqueSpheres.map(sphereId => {
                const count = posts.filter(p => p.sphereId === sphereId).length
                return (
                  <Button
                    key={sphereId}
                    variant={filter === sphereId ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilter(sphereId || null)}
                  >
                    {sphereId} ({count})
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              layout
            >
              <Card className="hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2" onClick={() => onViewPost(post.id)}>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold">{post.authorName}</span>
                        {post.sphereId && (
                          <Badge variant="secondary" className="text-xs">
                            {post.sphereId}
                          </Badge>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {new Date(post.timestamp).toLocaleDateString('pl-PL')}
                        </span>
                      </div>
                      <div className="text-sm line-clamp-3 text-muted-foreground group-hover:text-foreground transition-colors">
                        {formatPostContentWithMentions(post.content)}
                      </div>
                      {post.imageUrl && (
                        <div className="text-xs text-muted-foreground italic">
                          📷 Zawiera zdjęcie
                        </div>
                      )}
                      <div className="flex gap-4 text-xs text-muted-foreground">
                        <span>👍 {post.reactions.length} reakcji</span>
                        <span>💬 {post.comments.length} komentarzy</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation()
                        onUnsave(post.id)
                      }}
                      className="flex-shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <X size={20} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
