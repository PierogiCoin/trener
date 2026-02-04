import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'

interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  description: string
  action?: React.ReactNode
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="luxury-card depth-2 smooth-corners border-2 border-dashed border-muted-foreground/25 overflow-hidden relative">
        <div className="absolute inset-0 gradient-mesh opacity-15 pointer-events-none" aria-hidden />
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center relative z-10 stagger-slide-up">
          <div className="mb-5 w-16 h-16 rounded-2xl bg-muted/60 flex items-center justify-center text-muted-foreground border border-border/80 shadow-inner">
            <div className="[&>svg]:size-8 [&>svg]:opacity-70">
              {icon}
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
            {description}
          </p>
          {action && <div className="mt-2">{action}</div>}
        </div>
      </Card>
    </motion.div>
  )
}
