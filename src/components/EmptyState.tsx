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
      transition={{ duration: 0.4 }}
    >
      <Card className="border-dashed">
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
          <div className="mb-4 text-muted-foreground opacity-50">
            {icon}
          </div>
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground max-w-sm mb-6">
            {description}
          </p>
          {action && action}
        </div>
      </Card>
    </motion.div>
  )
}
