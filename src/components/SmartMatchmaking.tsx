import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { UserCard } from '@/components/UserCard'
import { User } from '@/types'
import { Sparkle, MagnifyingGlass } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface SmartMatchmakingProps {
  users: User[]
  userProfile: {
    name: string
    location: string
    level: 'beginner' | 'intermediate' | 'advanced'
    spheres: string[]
  }
  onMessage: (userId: string) => void
}

export function SmartMatchmaking({ users, userProfile, onMessage }: SmartMatchmakingProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [matches, setMatches] = useState<User[]>([])
  const [matchReasons, setMatchReasons] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)

  const generateSmartMatches = async () => {
    try {
      setIsGenerating(true)
      setError(null)
      
      await new Promise(resolve => setTimeout(resolve, 1500))

    const scoredUsers = users.map(user => {
      let score = 0
      let reasons: string[] = []

      if (user.level === userProfile.level) {
        score += 30
        reasons.push('Ten sam poziom')
      } else if (
        (user.level === 'intermediate' && (userProfile.level === 'beginner' || userProfile.level === 'advanced')) ||
        (userProfile.level === 'intermediate' && (user.level === 'beginner' || user.level === 'advanced'))
      ) {
        score += 15
        reasons.push('Podobny poziom')
      }

      if (user.distance < 3) {
        score += 25
        reasons.push('Blisko Ciebie')
      } else if (user.distance < 5) {
        score += 15
      }

      if (user.energy > 70) {
        score += 20
        reasons.push('Wysoka aktywność')
      } else if (user.energy > 50) {
        score += 10
      }

      if (userProfile.spheres.includes(user.sphere)) {
        score += 35
        reasons.push('Wspólna pasja')
      }

      return { user, score, reasons }
    })

    const topMatches = scoredUsers
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(m => m.user)

    const reasons: Record<string, string> = {}
    scoredUsers.forEach(({ user, reasons: r }) => {
      if (r.length > 0) {
        reasons[user.id] = r.join(' • ')
      }
    })

    setMatches(topMatches)
    setMatchReasons(reasons)
    setIsGenerating(false)
    } catch (err) {
      console.error('Błąd generowania dopasowań:', err)
      setError('Nie udało się wygenerować dopasowań. Spróbuj ponownie.')
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    if (users.length > 0 && userProfile.spheres.length > 0) {
      generateSmartMatches()
    }
  }, [])

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkle size={24} weight="fill" className="text-primary" />
          Inteligentne Dopasowanie
        </CardTitle>
        <CardDescription>
          AI-powered matchmaking na podstawie Twojego profilu
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error ? (
          <div className="text-center py-8">
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg mb-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
            <Button onClick={generateSmartMatches} variant="outline">
              Spróbuj ponownie
            </Button>
          </div>
        ) : isGenerating ? (
          <div className="text-center py-12">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="inline-block"
            >
              <Sparkle size={48} weight="fill" className="text-primary" />
            </motion.div>
            <p className="mt-4 text-sm text-muted-foreground">
              Szukamy idealnych dopasowań...
            </p>
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-8">
            <MagnifyingGlass size={48} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm text-muted-foreground mb-4">
              Nie znaleziono dopasowań
            </p>
            <Button onClick={generateSmartMatches} variant="outline">
              Spróbuj ponownie
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {matches.map(user => (
                <div key={user.id} className="space-y-2">
                  <UserCard user={user} onMessage={() => onMessage(user.id)} />
                  {matchReasons[user.id] && (
                    <div className="flex gap-2 flex-wrap pl-2">
                      {matchReasons[user.id].split(' • ').map((reason, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="text-xs bg-primary/10 text-primary border-primary/20"
                        >
                          {reason}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <Button
              onClick={generateSmartMatches}
              variant="outline"
              className="w-full"
              size="sm"
            >
              <Sparkle size={16} className="mr-2" />
              Odśwież dopasowania
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}
