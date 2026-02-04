import { useState } from 'react'
import { Post as PostType } from '@/types'
import { Post } from './Post'
import { CreatePost } from './CreatePost'
import { FeedSearch } from './FeedSearch'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Users, Sparkle } from '@phosphor-icons/react'
import { EmptyState } from './EmptyState'

interface SocialFeedProps {
  posts: PostType[]
  currentUserName: string
  userSpheres: string[]
  feedFilter: 'all' | 'spheres' | 'following'
  onFilterChange: (filter: 'all' | 'spheres' | 'following') => void
  onCreatePost: (content: string, sphereId?: string, imageUrl?: string) => void
  onAddReaction: (postId: string, type: 'like' | 'love' | 'celebrate' | 'support' | 'insightful') => void
  onAddComment: (postId: string, text: string) => void
  onLikeComment: (postId: string, commentId: string) => void
}

export function SocialFeed({
  posts,
  currentUserName,
  userSpheres,
  feedFilter,
  onFilterChange,
  onCreatePost,
  onAddReaction,
  onAddComment,
  onLikeComment
}: SocialFeedProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = posts.filter(post => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      post.content.toLowerCase().includes(query) ||
      post.authorName.toLowerCase().includes(query)
    )
  })

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="pt-6 space-y-4">
          <Tabs value={feedFilter} onValueChange={(v) => onFilterChange(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">
                <Users size={16} className="mr-2" />
                Wszystkie
              </TabsTrigger>
              <TabsTrigger value="spheres">
                <Sparkle size={16} className="mr-2" />
                Moje sfery
              </TabsTrigger>
              <TabsTrigger value="following">
                <Users size={16} className="mr-2" weight="fill" />
                Obserwowani
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          <FeedSearch value={searchQuery} onChange={setSearchQuery} />
        </CardContent>
      </Card>

      <CreatePost
        userName={currentUserName}
        userSpheres={userSpheres}
        onCreatePost={onCreatePost}
      />

      <div className="space-y-4">
        {filteredPosts.length === 0 && searchQuery ? (
          <EmptyState
            icon={<Sparkle size={48} />}
            title="Brak wyników wyszukiwania"
            description={`Nie znaleziono postów pasujących do "${searchQuery}"`}
            action={
              <button
                onClick={() => setSearchQuery('')}
                className="text-primary hover:underline"
              >
                Wyczyść wyszukiwanie
              </button>
            }
          />
        ) : filteredPosts.length === 0 ? (
          <EmptyState
            icon={<Sparkle size={48} />}
            title="Brak postów do wyświetlenia"
            description="Bądź pierwszy i podziel się czymś ze społecznością!"
          />
        ) : (
          filteredPosts.map((post) => (
            <Post
              key={post.id}
              post={post}
              currentUserName={currentUserName}
              onAddReaction={onAddReaction}
              onAddComment={onAddComment}
              onLikeComment={onLikeComment}
            />
          ))
        )}
      </div>
    </div>
  )
}
