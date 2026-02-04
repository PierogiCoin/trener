import { motion } from 'framer-motion'

interface ProgressBarProps {
  isVisible: boolean
}

export function ProgressBar({ isVisible }: ProgressBarProps) {
  if (!isVisible) return null

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent z-[100]"
      initial={{ scaleX: 0, transformOrigin: 'left' }}
      animate={{ scaleX: 1 }}
      exit={{ scaleX: 0, transformOrigin: 'right' }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    />
  )
}
