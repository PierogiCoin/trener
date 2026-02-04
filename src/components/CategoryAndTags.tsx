import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tag, Sparkle } from '@phosphor-icons/react'

interface CategoryFilterProps {
  categories: {
    id: string
    name: string
    color: string
    count: number
  }[]
  selectedCategories: string[]
  onToggleCategory: (categoryId: string) => void
  onClearAll: () => void
}

export function CategoryFilter({
  categories,
  selectedCategories,
  onToggleCategory,
  onClearAll
}: CategoryFilterProps) {
  return (
    <Card className="shadow-smooth">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Tag size={20} weight="duotone" className="text-primary" />
              Kategorie
            </CardTitle>
            <CardDescription className="mt-1">
              Filtruj treści po kategoriach
            </CardDescription>
          </div>
          {selectedCategories.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              className="text-xs"
            >
              Wyczyść
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => {
            const isSelected = selectedCategories.includes(category.id)
            return (
              <Badge
                key={category.id}
                variant={isSelected ? 'default' : 'outline'}
                className="cursor-pointer px-3 py-1.5 gap-2 transition-all hover:scale-105"
                style={{
                  backgroundColor: isSelected ? category.color : undefined,
                  borderColor: category.color,
                  color: isSelected ? 'white' : category.color
                }}
                onClick={() => onToggleCategory(category.id)}
              >
                <span>{category.name}</span>
                <span className="text-xs opacity-75">({category.count})</span>
              </Badge>
            )
          })}
        </div>
        {selectedCategories.length === 0 && (
          <p className="text-xs text-muted-foreground mt-3 text-center">
            Kliknij kategorię, aby filtrować treści
          </p>
        )}
      </CardContent>
    </Card>
  )
}

interface TrendingTagsProps {
  tags: {
    name: string
    count: number
    trend: 'up' | 'down' | 'stable'
  }[]
  onTagClick: (tag: string) => void
}

export function TrendingTags({ tags, onTagClick }: TrendingTagsProps) {
  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return '📈'
    if (trend === 'down') return '📉'
    return '➡️'
  }

  return (
    <Card className="shadow-smooth">
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Sparkle size={20} weight="fill" className="text-accent" />
          Popularne tagi
        </CardTitle>
        <CardDescription>
          Najczęściej używane tagi w społeczności
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {tags.slice(0, 10).map((tag, index) => (
            <div
              key={tag.name}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => onTagClick(tag.name)}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {index + 1}
                </div>
                <div>
                  <div className="font-semibold text-sm">#{tag.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {tag.count} {tag.count === 1 ? 'użycie' : 'użyć'}
                  </div>
                </div>
              </div>
              <div className="text-lg">
                {getTrendIcon(tag.trend)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
