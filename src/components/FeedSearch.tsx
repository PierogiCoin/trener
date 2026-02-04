import { Input } from '@/components/ui/input'
import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

interface FeedSearchProps {
  value: string
  onChange: (value: string) => void
}

export function FeedSearch({ value, onChange }: FeedSearchProps) {
  return (
    <div className="relative">
      <MagnifyingGlass 
        size={18} 
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
      />
      <Input
        placeholder="Szukaj w postach..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 pr-10"
      />
      {value && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
          onClick={() => onChange('')}
        >
          <X size={16} />
        </Button>
      )}
    </div>
  )
}
