import { motion } from 'framer-motion'

interface OnlineIndicatorProps {
  isOnline?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function OnlineIndicator({ isOnline = true, size = 'md' }: OnlineIndicatorProps) {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3'
  }

  if (!isOnline) return null

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`${sizeClasses[size]} rounded-full bg-green-500 ring-2 ring-background`}
    >
      <motion.div
        className="w-full h-full rounded-full bg-green-500"
        animate={{
          opacity: [1, 0.5, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.div>
  )
}
