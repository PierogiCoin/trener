import { useState, useEffect, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { MagnifyingGlass, X, Users, CalendarPlus, Barbell, Article, Sparkle, MapPin, Clock, TrendUp } from '@phosphor-icons/react'
import { User, Event, Trainer, Post } from '@/types'
import { motion, AnimatePresence } from 'framer-motion'

interface SearchBarProps {
  users: User[]
  events: Event[]
  trainers: Trainer[]
  posts: Post[]
  onSelectUser?: (userId: string) => void
  onSelectEvent?: (eventId: string) => void
  onSelectTrainer?: (trainerId: string) => void
  onSelectPost?: (postId: string) => void
  onNavigate?: (tab: string) => void
}

type SearchFilter = 'all' | 'users' | 'events' | 'trainers' | 'posts'

interface SearchResult {
  id: string
  type: 'user' | 'event' | 'trainer' | 'post'
  title: string
  subtitle?: string
  metadata?: string
  icon: React.ReactNode
}

const popularSearches = [
  'trening siłowy',
  'yoga',
  'kolarstwo',
  'bieganie',
  'crossfit',
  'pilates'
]

export function SearchBar({ 
  users, 
  events, 
  trainers, 
  posts,
  onSelectUser,
  onSelectEvent,
  onSelectTrainer,
  onSelectPost,
  onNavigate
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<SearchFilter>('all')
  const [showFilters, setShowFilters] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false)
        setShowFilters(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      setShowResults(false)
      return
    }

    const searchQuery = query.toLowerCase()
    const searchResults: SearchResult[] = []

    if (filter === 'all' || filter === 'users') {
      users.forEach(user => {
        if (
          user.name.toLowerCase().includes(searchQuery) ||
          user.location.toLowerCase().includes(searchQuery)
        ) {
          searchResults.push({
            id: user.id,
            type: 'user',
            title: user.name,
            subtitle: user.location,
            metadata: `${user.level} • ${user.distance}km`,
            icon: <Users size={20} weight="duotone" className="text-primary" />
          })
        }
      })
    }

    if (filter === 'all' || filter === 'events') {
      events.forEach(event => {
        if (
          event.title.toLowerCase().includes(searchQuery) ||
          event.location.toLowerCase().includes(searchQuery)
        ) {
          searchResults.push({
            id: event.id,
            type: 'event',
            title: event.title,
            subtitle: event.location,
            metadata: `${event.date} • ${event.time}`,
            icon: <CalendarPlus size={20} weight="duotone" className="text-secondary" />
          })
        }
      })
    }

    if (filter === 'all' || filter === 'trainers') {
      trainers.forEach(trainer => {
        if (
          trainer.name.toLowerCase().includes(searchQuery) ||
          trainer.location.toLowerCase().includes(searchQuery) ||
          trainer.specializations.some(s => s.toLowerCase().includes(searchQuery))
        ) {
          searchResults.push({
            id: trainer.id,
            type: 'trainer',
            title: trainer.name,
            subtitle: trainer.specializations.join(', '),
            metadata: `${trainer.rating}⭐ • ${trainer.distance}km`,
            icon: <Barbell size={20} weight="duotone" className="text-accent" />
          })
        }
      })
    }

    if (filter === 'all' || filter === 'posts') {
      posts.forEach(post => {
        if (
          post.content.toLowerCase().includes(searchQuery) ||
          post.authorName.toLowerCase().includes(searchQuery)
        ) {
          searchResults.push({
            id: post.id,
            type: 'post',
            title: post.content.substring(0, 60) + (post.content.length > 60 ? '...' : ''),
            subtitle: `Autor: ${post.authorName}`,
            metadata: new Date(post.timestamp).toLocaleDateString('pl-PL'),
            icon: <Article size={20} weight="duotone" className="text-muted-foreground" />
          })
        }
      })
    }

    setResults(searchResults.slice(0, 10))
    setShowResults(searchResults.length > 0)
  }, [query, filter, users, events, trainers, posts])

  const handleClear = () => {
    setQuery('')
    setFilter('all')
    setResults([])
    setShowResults(false)
  }

  const handleResultClick = (result: SearchResult) => {
    switch (result.type) {
      case 'user':
        onSelectUser?.(result.id)
        break
      case 'event':
        onSelectEvent?.(result.id)
        break
      case 'trainer':
        onSelectTrainer?.(result.id)
        break
      case 'post':
        onSelectPost?.(result.id)
        break
    }
    setShowResults(false)
    setQuery('')
  }

  const handleFilterChange = (newFilter: SearchFilter) => {
    setFilter(newFilter)
    if (query.trim()) {
      setShowResults(true)
    }
  }

  const handlePopularSearchClick = (search: string) => {
    setQuery(search)
    setShowResults(true)
  }

  const getFilterCount = (filterType: SearchFilter): number => {
    if (filterType === 'all') return results.length

    return results.filter(r => r.type === filterType.slice(0, -1) as any).length
  }

  return (
    <div ref={searchRef} className="relative">
      <Card className="shadow-smooth border-2 transition-all duration-200 hover:border-primary/20">
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MagnifyingGlass 
                  size={20} 
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                />
                <Input
                  type="text"
                  placeholder="Szukaj użytkowników, wydarzeń, trenerów, postów..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setShowFilters(true)}
                  className="pl-10 pr-10 h-12 text-base focus-visible:ring-2 focus-visible:ring-primary"
                />
                {query && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClear}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive rounded-full"
                  >
                    <X size={16} weight="bold" />
                  </Button>
                )}
              </div>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex gap-2 flex-wrap overflow-hidden"
                >
                  <Badge
                    variant={filter === 'all' ? 'default' : 'outline'}
                    className="cursor-pointer px-3 py-1.5 transition-all hover:scale-105 active:scale-95"
                    onClick={() => handleFilterChange('all')}
                  >
                    <Sparkle size={14} weight="fill" className="mr-1" />
                    Wszystko
                    {query && results.length > 0 && (
                      <span className="ml-1.5 text-xs opacity-75">({results.length})</span>
                    )}
                  </Badge>
                  <Badge
                    variant={filter === 'users' ? 'default' : 'outline'}
                    className="cursor-pointer px-3 py-1.5 gap-1.5 transition-all hover:scale-105 active:scale-95"
                    onClick={() => handleFilterChange('users')}
                  >
                    <Users size={14} weight="duotone" />
                    Użytkownicy
                    {query && getFilterCount('users') > 0 && (
                      <span className="ml-1 text-xs opacity-75">({getFilterCount('users')})</span>
                    )}
                  </Badge>
                  <Badge
                    variant={filter === 'events' ? 'default' : 'outline'}
                    className="cursor-pointer px-3 py-1.5 gap-1.5 transition-all hover:scale-105 active:scale-95"
                    onClick={() => handleFilterChange('events')}
                  >
                    <CalendarPlus size={14} weight="duotone" />
                    Wydarzenia
                    {query && getFilterCount('events') > 0 && (
                      <span className="ml-1 text-xs opacity-75">({getFilterCount('events')})</span>
                    )}
                  </Badge>
                  <Badge
                    variant={filter === 'trainers' ? 'default' : 'outline'}
                    className="cursor-pointer px-3 py-1.5 gap-1.5 transition-all hover:scale-105 active:scale-95"
                    onClick={() => handleFilterChange('trainers')}
                  >
                    <Barbell size={14} weight="duotone" />
                    Trenerzy
                    {query && getFilterCount('trainers') > 0 && (
                      <span className="ml-1 text-xs opacity-75">({getFilterCount('trainers')})</span>
                    )}
                  </Badge>
                  <Badge
                    variant={filter === 'posts' ? 'default' : 'outline'}
                    className="cursor-pointer px-3 py-1.5 gap-1.5 transition-all hover:scale-105 active:scale-95"
                    onClick={() => handleFilterChange('posts')}
                  >
                    <Article size={14} weight="duotone" />
                    Posty
                    {query && getFilterCount('posts') > 0 && (
                      <span className="ml-1 text-xs opacity-75">({getFilterCount('posts')})</span>
                    )}
                  </Badge>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showFilters && !query && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <TrendUp size={14} className="text-muted-foreground" />
                    <span className="text-xs font-medium text-muted-foreground">Popularne wyszukiwania</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((search, index) => (
                      <motion.div
                        key={search}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Badge
                          variant="secondary"
                          className="cursor-pointer hover:bg-secondary/80 transition-colors"
                          onClick={() => handlePopularSearchClick(search)}
                        >
                          {search}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>

      <AnimatePresence>
        {showResults && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50"
          >
            <Card className="shadow-floating border-2 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <MagnifyingGlass size={16} weight="duotone" />
                    Wyniki wyszukiwania
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {results.length} {results.length === 1 ? 'wynik' : 'wyników'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <Separator />
              <ScrollArea className="max-h-[400px]">
                <div className="p-2">
                  {results.map((result, index) => (
                    <motion.div
                      key={result.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Button
                        variant="ghost"
                        className="w-full justify-start h-auto py-3 px-3 hover:bg-muted/50 transition-colors"
                        onClick={() => handleResultClick(result)}
                      >
                        <div className="flex items-start gap-3 w-full">
                          <div className="mt-0.5 flex-shrink-0">
                            {result.icon}
                          </div>
                          <div className="flex-1 text-left min-w-0">
                            <div className="font-medium text-sm truncate">
                              {result.title}
                            </div>
                            {result.subtitle && (
                              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5 truncate">
                                <MapPin size={12} weight="duotone" />
                                {result.subtitle}
                              </div>
                            )}
                            {result.metadata && (
                              <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                <Clock size={12} weight="duotone" />
                                {result.metadata}
                              </div>
                            )}
                          </div>
                        </div>
                      </Button>
                      {index < results.length - 1 && <Separator className="my-1" />}
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showResults && results.length === 0 && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 z-50"
          >
            <Card className="shadow-floating border-2 border-muted">
              <CardContent className="py-8 text-center">
                <MagnifyingGlass size={48} className="mx-auto text-muted-foreground mb-3 opacity-50" />
                <p className="text-sm font-medium text-muted-foreground">
                  Nie znaleziono wyników dla "{query}"
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Spróbuj użyć innych słów kluczowych lub zmień filtr
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
