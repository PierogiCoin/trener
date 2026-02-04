import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { MagnifyingGlass, Funnel } from '@phosphor-icons/react'

interface FilterBarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  distanceFilter: string
  onDistanceChange: (distance: string) => void
  levelFilter: string
  onLevelChange: (level: string) => void
  sortBy: string
  onSortChange: (sort: string) => void
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  distanceFilter,
  onDistanceChange,
  levelFilter,
  onLevelChange,
  sortBy,
  onSortChange
}: FilterBarProps) {
  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Label htmlFor="search" className="text-sm font-medium mb-2 flex items-center gap-2">
              <MagnifyingGlass size={16} />
              Szukaj
            </Label>
            <Input
              id="search"
              placeholder="Szukaj po imieniu lub lokalizacji..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="distance" className="text-sm font-medium mb-2 flex items-center gap-2">
              <Funnel size={16} />
              Promień
            </Label>
            <Select value={distanceFilter} onValueChange={onDistanceChange}>
              <SelectTrigger id="distance">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszyscy</SelectItem>
                <SelectItem value="5">Do 5 km</SelectItem>
                <SelectItem value="10">Do 10 km</SelectItem>
                <SelectItem value="25">Do 25 km</SelectItem>
                <SelectItem value="50">Do 50 km</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="level" className="text-sm font-medium mb-2">Poziom</Label>
            <Select value={levelFilter} onValueChange={onLevelChange}>
              <SelectTrigger id="level">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie</SelectItem>
                <SelectItem value="beginner">Początkujący</SelectItem>
                <SelectItem value="intermediate">Średnio zaawansowany</SelectItem>
                <SelectItem value="advanced">Zaawansowany</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="mt-4">
          <Label htmlFor="sort" className="text-sm font-medium mb-2">Sortuj według</Label>
          <Select value={sortBy} onValueChange={onSortChange}>
            <SelectTrigger id="sort" className="max-w-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="distance">Najbliżej</SelectItem>
              <SelectItem value="energy">Najwyższa energia</SelectItem>
              <SelectItem value="name">Alfabetycznie</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}
