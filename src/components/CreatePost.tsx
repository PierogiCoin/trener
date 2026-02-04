import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sparkle } from '@phosphor-icons/react'
import { SPHERES } from '@/lib/data'
import { ImageUpload } from './ImageUpload'

interface CreatePostProps {
  userName: string
  userSpheres: string[]
  onCreatePost: (content: string, sphereId?: string, imageUrl?: string) => void | Promise<void>
}

export function CreatePost({ userName, userSpheres, onCreatePost }: CreatePostProps) {
  const [content, setContent] = useState('')
  const [selectedSphere, setSelectedSphere] = useState<string>('')
  const [imageUrl, setImageUrl] = useState<string>()
  const [isExpanded, setIsExpanded] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!content.trim()) return
    setIsSubmitting(true)
    try {
      await Promise.resolve(onCreatePost(content, selectedSphere || undefined, imageUrl))
      setContent('')
      setSelectedSphere('')
      setImageUrl(undefined)
      setIsExpanded(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const initials = userName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-primary text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-3">
            <Textarea
              placeholder={`Co u Ciebie słychać, ${userName.split(' ')[0]}?`}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              className="min-h-[60px] resize-none"
              rows={isExpanded ? 4 : 2}
            />
            
            {isExpanded && (
              <div className="space-y-3">
                <ImageUpload
                  onImageSelect={setImageUrl}
                  onImageRemove={() => setImageUrl(undefined)}
                  imageUrl={imageUrl}
                />
                
                <div className="flex items-center justify-between gap-3">
                  <Select value={selectedSphere} onValueChange={setSelectedSphere}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Wybierz sferę" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Bez sfery</SelectItem>
                      {userSpheres.map(sphereId => {
                        const sphere = SPHERES.find(s => s.id === sphereId)
                        return sphere ? (
                          <SelectItem key={sphere.id} value={sphere.id}>
                            <div className="flex items-center gap-2">
                              <Sparkle size={14} weight="fill" style={{ color: sphere.color }} />
                              {sphere.name}
                            </div>
                          </SelectItem>
                        ) : null
                      })}
                    </SelectContent>
                  </Select>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        setContent('')
                        setSelectedSphere('')
                        setImageUrl(undefined)
                        setIsExpanded(false)
                      }}
                    >
                      Anuluj
                    </Button>
                    <Button 
                      size="sm"
                      onClick={handleSubmit}
                      disabled={!content.trim() || isSubmitting}
                      className={isSubmitting ? 'button-loading' : ''}
                    >
                      {isSubmitting ? 'Publikowanie…' : 'Opublikuj'}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
