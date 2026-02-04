import { Moon, Sun } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import { useEffect } from 'react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const handleToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    toast.success(
      newTheme === 'dark' ? 'Tryb ciemny włączony' : 'Tryb jasny włączony',
      { description: 'Twoje ustawienie zostało zapisane' }
    )
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleToggle}
      title={theme === 'light' ? 'Przełącz na tryb ciemny' : 'Przełącz na tryb jasny'}
      className="premium-button smooth-corners"
    >
      {theme === 'light' ? <Moon size={18} weight="duotone" /> : <Sun size={18} weight="duotone" />}
    </Button>
  )
}
