import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DigitalProduct } from '@/types'
import { FilePdf, FileText, Video, BookOpen, ShoppingCart, Star, Download, Eye } from '@phosphor-icons/react'

interface DigitalProductCardProps {
  product: DigitalProduct
  onPurchase: (productId: string) => void
  onPreview: (productId: string) => void
  isPurchased?: boolean
  onDownload?: (productId: string) => void
}

export function DigitalProductCard({ 
  product, 
  onPurchase, 
  onPreview,
  isPurchased = false,
  onDownload 
}: DigitalProductCardProps) {
  const getProductIcon = () => {
    switch (product.type) {
      case 'ebook':
        return <BookOpen size={24} weight="duotone" className="text-primary" />
      case 'guide':
        return <FileText size={24} weight="duotone" className="text-secondary" />
      case 'video':
        return <Video size={24} weight="duotone" className="text-accent" />
      default:
        return <FilePdf size={24} weight="duotone" className="text-primary" />
    }
  }

  const getTypeLabel = () => {
    switch (product.type) {
      case 'ebook':
        return 'E-book'
      case 'guide':
        return 'Poradnik'
      case 'video':
        return 'Wideo'
      case 'course':
        return 'Kurs'
      case 'template':
        return 'Szablon'
      default:
        return 'Inne'
    }
  }

  return (
    <Card className="luxury-card card-hover perspective-card overflow-hidden border-2 border-transparent hover:border-primary/15 group relative h-full flex flex-col transition-all duration-300">
      {product.featured && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-accent text-accent-foreground shadow-lg">
            Polecane
          </Badge>
        </div>
      )}
      
      {product.coverImage ? (
        <div className="relative h-48 bg-muted overflow-hidden">
          <img 
            src={product.coverImage} 
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Button
            variant="secondary"
            size="sm"
            className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            onClick={() => onPreview(product.id)}
          >
            <Eye size={16} className="mr-2" />
            Podgląd
          </Button>
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 flex items-center justify-center">
          <div className="text-center">
            {getProductIcon()}
            <p className="text-xs text-muted-foreground mt-2">{getTypeLabel()}</p>
          </div>
        </div>
      )}

      <CardHeader className="flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <Badge variant="outline" className="text-xs">
            {getTypeLabel()}
          </Badge>
          {product.level && (
            <Badge variant="secondary" className="text-xs">
              {product.level === 'beginner' ? 'Początkujący' : 
               product.level === 'intermediate' ? 'Średnio zaawansowany' : 
               product.level === 'advanced' ? 'Zaawansowany' : 'Wszystkie'}
            </Badge>
          )}
        </div>
        
        <h3 className="font-semibold text-base line-clamp-2 group-hover:text-primary transition-colors">
          {product.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
          {product.description}
        </p>

        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star size={14} weight="fill" className="text-accent" />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
          </div>
          <span>•</span>
          <span>{product.purchaseCount} zakupów</span>
        </div>

        {product.pages && (
          <p className="text-xs text-muted-foreground mt-2">
            {product.pages} stron
          </p>
        )}

        {product.fileSize && (
          <p className="text-xs text-muted-foreground">
            Rozmiar: {product.fileSize}
          </p>
        )}

        <div className="flex items-center gap-2 mt-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-bold">
            {product.creatorName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate">{product.creatorName}</p>
          </div>
        </div>
      </CardHeader>

      <CardFooter className="flex items-center justify-between gap-3 border-t pt-4">
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-primary">
            {product.price} {product.currency}
          </span>
        </div>
        
        {isPurchased ? (
          <Button 
            onClick={() => onDownload?.(product.id)}
            className="btn-scale"
          >
            <Download size={18} className="mr-2" />
            Pobierz
          </Button>
        ) : (
          <Button 
            onClick={() => onPurchase(product.id)}
            className="btn-scale"
          >
            <ShoppingCart size={18} className="mr-2" />
            Kup teraz
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
