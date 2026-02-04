import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { TrainerReview } from '@/types'
import { Star, ThumbsUp } from '@phosphor-icons/react'

interface TrainerReviewsProps {
  reviews: TrainerReview[]
  averageRating: number
  totalReviews: number
}

export function TrainerReviews({ reviews, averageRating, totalReviews }: TrainerReviewsProps) {
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    stars: rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: totalReviews > 0 ? (reviews.filter(r => r.rating === rating).length / totalReviews) * 100 : 0
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Oceny i recenzje</CardTitle>
        <CardDescription>
          Co klienci mówią o tym trenerze
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex gap-1 mb-2 justify-center">
              {[1, 2, 3, 4, 5].map(star => (
                <Star
                  key={star}
                  size={20}
                  weight={star <= Math.round(averageRating) ? 'fill' : 'regular'}
                  className="text-primary"
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {totalReviews} {totalReviews === 1 ? 'ocena' : 'ocen'}
            </p>
          </div>

          <div className="flex-1 space-y-2">
            {ratingDistribution.map(({ stars, count, percentage }) => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-sm w-8">{stars} ★</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-12 text-right">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <ScrollArea className="h-[400px]">
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Star size={48} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">Brak recenzji</p>
                <p className="text-xs mt-1">Bądź pierwszą osobą, która wystawi opinię!</p>
              </div>
            ) : (
              reviews.map(review => (
                <div key={review.id} className="p-4 bg-muted/30 rounded-lg space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{review.userName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              size={14}
                              weight={star <= review.rating ? 'fill' : 'regular'}
                              className="text-primary"
                            />
                          ))}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {review.sessionType}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                  {review.comment && (
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {review.comment}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
