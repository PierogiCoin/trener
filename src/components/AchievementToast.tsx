import { motion } from 'framer-motion'
import { Sparkle } from '@phosphor-icons/react'

interface AchievementToastProps {
  badgeName: string
  badgeColor: string
}

export function AchievementToast({ badgeName, badgeColor }: AchievementToastProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-white shadow-lg"
    >
      <motion.div
        animate={{ 
          rotate: [0, 10, -10, 10, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 0.5,
          repeat: 2
        }}
      >
        <Sparkle size={32} weight="fill" />
      </motion.div>
      <div>
        <p className="font-bold">Nowa odznaka!</p>
        <p className="text-sm opacity-90">{badgeName}</p>
      </div>
    </motion.div>
  )
}
