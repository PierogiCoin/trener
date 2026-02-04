import { useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { X, Sparkle, Users, CalendarPlus, Trophy } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

interface WelcomeBannerProps {
  userName?: string
}

export function WelcomeBanner({ userName }: WelcomeBannerProps) {
  const [hasSeenWelcome, setHasSeenWelcome] = useKV<boolean>('has-seen-welcome', false)
  
  if (hasSeenWelcome) return null

  const steps = [
    {
      icon: Sparkle,
      title: 'Wybierz swoje sfery',
      description: 'Znajdź obszary, które Cię interesują i pasjonują',
      color: 'text-primary'
    },
    {
      icon: Users,
      title: 'Poznaj ludzi',
      description: 'Matchuj się z osobami o podobnych zainteresowaniach',
      color: 'text-secondary'
    },
    {
      icon: CalendarPlus,
      title: 'Dołącz do wydarzeń',
      description: 'Weź udział w lokalnych spotkaniach i aktywnościach',
      color: 'text-accent'
    },
    {
      icon: Trophy,
      title: 'Zdobywaj osiągnięcia',
      description: 'Kolekcjonuj odznaki i wspinaj się w rankingu',
      color: 'text-amber-500'
    }
  ]

  return (
    <AnimatePresence mode="wait">
      {!hasSeenWelcome && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="mb-6"
        >
          <Card className="luxury-card bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-primary/20 shadow-lg overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 animate-shimmer" aria-hidden />
            <CardContent className="pt-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
                    <motion.span
                      initial={{ rotate: 0 }}
                      animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      👋
                    </motion.span>
                    Witaj{userName ? `, ${userName.split(' ')[0]}` : ''}!
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Odkryj swoją społeczność i rozwijaj pasje
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 -mr-2 -mt-2 hover:bg-destructive/10 hover:text-destructive transition-all"
                  onClick={() => setHasSeenWelcome(true)}
                >
                  <X size={18} />
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 stagger-slide-up">
                {steps.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08, duration: 0.35 }}
                      className="flex items-start gap-3 p-3 bg-background/50 smooth-corners hover:bg-background/70 transition-all duration-200 group cursor-default"
                    >
                      <div className="w-8 h-8 smooth-corners bg-gradient-to-br from-background to-background/80 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon size={18} weight="duotone" className={step.color} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-sm mb-0.5">{step.title}</h4>
                        <p className="text-xs text-muted-foreground leading-tight">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              <div className="flex justify-end">
                <Button
                  size="sm"
                  onClick={() => setHasSeenWelcome(true)}
                  className="premium-button"
                >
                  <Sparkle size={16} weight="fill" className="mr-2" />
                  Zaczynajmy!
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
