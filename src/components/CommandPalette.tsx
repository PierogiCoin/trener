import { useEffect, useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  MagnifyingGlass, 
  Users, 
  CalendarPlus, 
  Barbell, 
  Article,
  Sparkle,
  Trophy,
  Target,
  RocketLaunch,
  TrendUp,
  Clock,
  Fire
} from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

interface CommandItem {
  id: string
  title: string
  description?: string
  icon: React.ReactNode
  category: 'Akcje' | 'Nawigacja' | 'Ostatnie' | 'Popularne'
  action: () => void
  keywords?: string[]
}

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  onNavigate: (tab: string) => void
  onCreateEvent: () => void
  onCreatePost: () => void
  recentItems?: Array<{ type: string; title: string; action: () => void }>
}

export function CommandPalette({ 
  isOpen, 
  onClose, 
  onNavigate, 
  onCreateEvent,
  onCreatePost,
  recentItems = []
}: CommandPaletteProps) {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(0)

  const commands: CommandItem[] = [
    {
      id: 'create-post',
      title: 'Utwórz post',
      description: 'Podziel się swoimi osiągnięciami',
      icon: <Article size={20} weight="duotone" />,
      category: 'Akcje',
      action: () => {
        onCreatePost()
        onClose()
      },
      keywords: ['post', 'napisz', 'publikuj', 'udostępnij']
    },
    {
      id: 'create-event',
      title: 'Organizuj wydarzenie',
      description: 'Stwórz nowe spotkanie',
      icon: <CalendarPlus size={20} weight="duotone" />,
      category: 'Akcje',
      action: () => {
        onCreateEvent()
        onClose()
      },
      keywords: ['wydarzenie', 'event', 'spotkanie', 'organizuj']
    },
    {
      id: 'nav-feed',
      title: 'Tablica',
      description: 'Zobacz aktywność społeczności',
      icon: <Article size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('feed')
        onClose()
      },
      keywords: ['tablica', 'feed', 'posty', 'aktywność']
    },
    {
      id: 'nav-people',
      title: 'Ludzie',
      description: 'Znajdź osoby w Twoich sferach',
      icon: <Users size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('people')
        onClose()
      },
      keywords: ['ludzie', 'użytkownicy', 'znajomi', 'społeczność']
    },
    {
      id: 'nav-events',
      title: 'Wydarzenia',
      description: 'Przeglądaj nadchodzące spotkania',
      icon: <CalendarPlus size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('events')
        onClose()
      },
      keywords: ['wydarzenia', 'spotkania', 'kalendarz']
    },
    {
      id: 'nav-trainers',
      title: 'Trenerzy',
      description: 'Znajdź profesjonalnych trenerów',
      icon: <Barbell size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('trainers')
        onClose()
      },
      keywords: ['trenerzy', 'instruktorzy', 'szkolenia']
    },
    {
      id: 'nav-challenges',
      title: 'Wyzwania',
      description: 'Sprawdź swoje wyzwania',
      icon: <Trophy size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('challenges')
        onClose()
      },
      keywords: ['wyzwania', 'cele', 'osiągnięcia']
    },
    {
      id: 'nav-goals',
      title: 'Cele',
      description: 'Zarządzaj swoimi celami',
      icon: <Target size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('goals')
        onClose()
      },
      keywords: ['cele', 'postanowienia', 'plany']
    },
    {
      id: 'nav-achievements',
      title: 'Osiągnięcia',
      description: 'Zobacz swoje trofea',
      icon: <Trophy size={20} weight="fill" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('achievements')
        onClose()
      },
      keywords: ['osiągnięcia', 'trofea', 'nagrody', 'odznaki']
    },
    {
      id: 'nav-leaderboard',
      title: 'Ranking',
      description: 'Sprawdź swoją pozycję',
      icon: <RocketLaunch size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('leaderboard')
        onClose()
      },
      keywords: ['ranking', 'tabela', 'wyniki', 'pozycja']
    },
    {
      id: 'nav-progress',
      title: 'Postępy',
      description: 'Twoje statystyki treningowe',
      icon: <TrendUp size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('progress')
        onClose()
      },
      keywords: ['postępy', 'statystyki', 'wyniki']
    },
    {
      id: 'nav-recommendations',
      title: 'Rekomendacje',
      description: 'Odkryj nowe możliwości',
      icon: <Sparkle size={20} weight="fill" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('recommendations')
        onClose()
      },
      keywords: ['rekomendacje', 'sugestie', 'dla ciebie']
    },
    {
      id: 'nav-spheres',
      title: 'Sfery',
      description: 'Wybierz swoje zainteresowania',
      icon: <Sparkle size={20} weight="duotone" />,
      category: 'Nawigacja',
      action: () => {
        onNavigate('spheres')
        onClose()
      },
      keywords: ['sfery', 'zainteresowania', 'kategorie']
    }
  ]

  const recentCommands: CommandItem[] = recentItems.slice(0, 5).map((item, idx) => ({
    id: `recent-${idx}`,
    title: item.title,
    icon: <Clock size={20} weight="duotone" />,
    category: 'Ostatnie',
    action: () => {
      item.action()
      onClose()
    }
  }))

  const allCommands = [...recentCommands, ...commands]

  const filteredCommands = search
    ? allCommands.filter(cmd => {
        const searchLower = search.toLowerCase()
        const titleMatch = cmd.title.toLowerCase().includes(searchLower)
        const descMatch = cmd.description?.toLowerCase().includes(searchLower)
        const keywordMatch = cmd.keywords?.some(k => k.toLowerCase().includes(searchLower))
        return titleMatch || descMatch || keywordMatch
      })
    : allCommands

  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    if (!acc[cmd.category]) {
      acc[cmd.category] = []
    }
    acc[cmd.category].push(cmd)
    return acc
  }, {} as Record<string, CommandItem[]>)

  useEffect(() => {
    if (isOpen) {
      setSearch('')
      setSelected(0)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelected(prev => Math.min(prev + 1, filteredCommands.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelected(prev => Math.max(prev - 1, 0))
      } else if (e.key === 'Enter' && filteredCommands[selected]) {
        e.preventDefault()
        filteredCommands[selected].action()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, selected, filteredCommands])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl p-0 gap-0 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b">
          <MagnifyingGlass size={20} className="text-muted-foreground" weight="duotone" />
          <Input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setSelected(0)
            }}
            placeholder="Wyszukaj akcje, nawigację..."
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 h-10 text-base"
            autoFocus
          />
          <Badge variant="secondary" className="ml-auto font-mono text-xs">
            ESC
          </Badge>
        </div>

        <ScrollArea className="max-h-[400px]">
          <div className="p-2">
            <AnimatePresence mode="wait">
              {Object.keys(groupedCommands).length > 0 ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {Object.entries(groupedCommands).map(([category, items], catIdx) => (
                    <div key={category} className="mb-3 last:mb-0">
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground flex items-center gap-2">
                        {category === 'Ostatnie' && <Clock size={14} weight="duotone" />}
                        {category === 'Popularne' && <Fire size={14} weight="duotone" />}
                        {category}
                      </div>
                      {items.map((cmd, idx) => {
                        const globalIdx = filteredCommands.indexOf(cmd)
                        const isSelected = globalIdx === selected
                        
                        return (
                          <motion.button
                            key={cmd.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (catIdx * items.length + idx) * 0.02 }}
                            onClick={() => cmd.action()}
                            onMouseEnter={() => setSelected(globalIdx)}
                            className={`
                              w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150
                              ${isSelected 
                                ? 'bg-primary/10 text-primary' 
                                : 'hover:bg-muted/50 text-foreground'
                              }
                            `}
                          >
                            <div className={`
                              flex items-center justify-center w-8 h-8 rounded-md transition-all duration-150
                              ${isSelected 
                                ? 'bg-primary/20 text-primary' 
                                : 'bg-muted text-muted-foreground'
                              }
                            `}>
                              {cmd.icon}
                            </div>
                            <div className="flex-1 text-left">
                              <div className="font-medium text-sm">{cmd.title}</div>
                              {cmd.description && (
                                <div className="text-xs text-muted-foreground">
                                  {cmd.description}
                                </div>
                              )}
                            </div>
                            {isSelected && (
                              <Badge variant="secondary" className="font-mono text-xs">
                                ↵
                              </Badge>
                            )}
                          </motion.button>
                        )
                      })}
                      {catIdx < Object.keys(groupedCommands).length - 1 && (
                        <Separator className="my-2" />
                      )}
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="py-12 text-center"
                >
                  <MagnifyingGlass size={48} className="mx-auto mb-3 text-muted-foreground/50" weight="duotone" />
                  <p className="text-sm text-muted-foreground">
                    Nie znaleziono wyników dla "{search}"
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>

        <div className="px-4 py-2 border-t bg-muted/30 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Badge variant="outline" className="font-mono px-1.5 py-0.5 h-5">↑</Badge>
              <Badge variant="outline" className="font-mono px-1.5 py-0.5 h-5">↓</Badge>
              Nawiguj
            </span>
            <span className="flex items-center gap-1.5">
              <Badge variant="outline" className="font-mono px-1.5 py-0.5 h-5">↵</Badge>
              Wykonaj
            </span>
          </div>
          <span>
            {filteredCommands.length} {filteredCommands.length === 1 ? 'wynik' : 'wyników'}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
