import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, X } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

interface HelpWidgetProps {
  tips: string[]
}

export function HelpWidget({ tips }: HelpWidgetProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [currentTip, setCurrentTip] = useState(0)

  if (!isVisible || tips.length === 0) return null

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb size={20} weight="fill" className="text-accent" />
                Wskazówka
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setIsVisible(false)}
              >
                <X size={14} />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">{tips[currentTip]}</p>
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {tips.map((_, index) => (
                  <div
                    key={index}
                    className={`h-1.5 rounded-full transition-all ${
                      index === currentTip ? 'w-6 bg-accent' : 'w-1.5 bg-muted'
                    }`}
                  />
                ))}
              </div>
              {tips.length > 1 && (
                <Button size="sm" variant="ghost" onClick={nextTip}>
                  Następna
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
