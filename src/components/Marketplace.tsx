import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { DigitalProductCard } from './DigitalProductCard'
import { LiveStreamCard } from './LiveStreamCard'
import { EmptyState } from './EmptyState'
import { DigitalProduct, LiveStream } from '@/types'
import { 
  ShoppingBag, 
  VideoCamera, 
  MagnifyingGlass, 
  SlidersHorizontal,
  Star,
  TrendUp,
  Sparkle
} from '@phosphor-icons/react'

interface MarketplaceProps {
  products: DigitalProduct[]
  streams: LiveStream[]
  purchasedProductIds: string[]
  purchasedStreamIds: string[]
  onPurchaseProduct: (productId: string) => void
  onPurchaseStream: (streamId: string) => void
  onPreviewProduct: (productId: string) => void
  onDownloadProduct: (productId: string) => void
  onJoinStream: (streamId: string) => void
  onViewStreamDetails: (streamId: string) => void
}

export function Marketplace({
  products,
  streams,
  purchasedProductIds,
  purchasedStreamIds,
  onPurchaseProduct,
  onPurchaseStream,
  onPreviewProduct,
  onDownloadProduct,
  onJoinStream,
  onViewStreamDetails
}: MarketplaceProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'streams'>('products')
  const [searchQuery, setSearchQuery] = useState('')
  const [productTypeFilter, setProductTypeFilter] = useState('all')
  const [levelFilter, setLevelFilter] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [streamStatusFilter, setStreamStatusFilter] = useState('all')

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = productTypeFilter === 'all' || product.type === productTypeFilter
    const matchesLevel = levelFilter === 'all' || product.level === levelFilter || product.level === 'all'
    
    return matchesSearch && matchesType && matchesLevel
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'popular':
        return b.purchaseCount - a.purchaseCount
      case 'featured':
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
    }
  })

  const filteredStreams = streams.filter(stream => {
    const matchesSearch = stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         stream.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = streamStatusFilter === 'all' || stream.status === streamStatusFilter
    const matchesLevel = levelFilter === 'all' || stream.level === levelFilter || stream.level === 'all'
    
    return matchesSearch && matchesStatus && matchesLevel
  }).sort((a, b) => {
    if (a.status === 'live' && b.status !== 'live') return -1
    if (a.status !== 'live' && b.status === 'live') return 1
    return new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()
  })

  const stats = {
    totalProducts: products.length,
    totalStreams: streams.length,
    liveStreams: streams.filter(s => s.status === 'live').length,
    featuredProducts: products.filter(p => p.featured).length
  }

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Produkty cyfrowe</p>
                <p className="text-3xl font-bold text-primary mt-1">{stats.totalProducts}</p>
              </div>
              <ShoppingBag size={32} weight="duotone" className="text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Transmisje</p>
                <p className="text-3xl font-bold text-secondary mt-1">{stats.totalStreams}</p>
              </div>
              <VideoCamera size={32} weight="duotone" className="text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-destructive/10 to-destructive/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Na żywo</p>
                <p className="text-3xl font-bold text-destructive mt-1">{stats.liveStreams}</p>
              </div>
              <VideoCamera size={32} weight="fill" className="text-destructive animate-pulse" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/10 to-accent/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Polecane</p>
                <p className="text-3xl font-bold text-accent mt-1">{stats.featuredProducts}</p>
              </div>
              <Star size={32} weight="fill" className="text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingBag size={24} weight="duotone" />
            Sklep
          </CardTitle>
          <CardDescription>
            Cyfrowe produkty i transmisje live od ekspertów
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <MagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Szukaj produktów, kursów, transmisji..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-[180px]">
                  <SlidersHorizontal size={16} className="mr-2" />
                  <SelectValue placeholder="Poziom" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Wszystkie poziomy</SelectItem>
                  <SelectItem value="beginner">Początkujący</SelectItem>
                  <SelectItem value="intermediate">Średnio zaawansowany</SelectItem>
                  <SelectItem value="advanced">Zaawansowany</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'products' | 'streams')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products" className="flex items-center gap-2">
                <ShoppingBag size={18} />
                Produkty cyfrowe
                {filteredProducts.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filteredProducts.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="streams" className="flex items-center gap-2">
                <VideoCamera size={18} />
                Transmisje live
                {filteredStreams.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filteredStreams.length}
                  </Badge>
                )}
                {stats.liveStreams > 0 && (
                  <Badge className="ml-2 bg-destructive text-destructive-foreground animate-pulse">
                    {stats.liveStreams} na żywo
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="space-y-4 mt-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex gap-2">
                  <Select value={productTypeFilter} onValueChange={setProductTypeFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Typ produktu" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Wszystkie typy</SelectItem>
                      <SelectItem value="ebook">E-booki</SelectItem>
                      <SelectItem value="guide">Poradniki</SelectItem>
                      <SelectItem value="video">Wideo</SelectItem>
                      <SelectItem value="course">Kursy</SelectItem>
                      <SelectItem value="template">Szablony</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[200px]">
                    <TrendUp size={16} className="mr-2" />
                    <SelectValue placeholder="Sortuj" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Polecane</SelectItem>
                    <SelectItem value="popular">Najpopularniejsze</SelectItem>
                    <SelectItem value="rating">Najwyżej oceniane</SelectItem>
                    <SelectItem value="price-low">Cena: rosnąco</SelectItem>
                    <SelectItem value="price-high">Cena: malejąco</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <DigitalProductCard
                      key={product.id}
                      product={product}
                      onPurchase={onPurchaseProduct}
                      onPreview={onPreviewProduct}
                      onDownload={onDownloadProduct}
                      isPurchased={purchasedProductIds.includes(product.id)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<ShoppingBag size={48} weight="duotone" />}
                  title="Brak produktów"
                  description="Nie znaleziono produktów spełniających wybrane kryteria"
                />
              )}
            </TabsContent>

            <TabsContent value="streams" className="space-y-4 mt-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex gap-2">
                  <Select value={streamStatusFilter} onValueChange={setStreamStatusFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Wszystkie</SelectItem>
                      <SelectItem value="live">Na żywo</SelectItem>
                      <SelectItem value="scheduled">Zaplanowane</SelectItem>
                      <SelectItem value="ended">Zakończone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <p className="text-sm text-muted-foreground">
                  {filteredStreams.length} {filteredStreams.length === 1 ? 'transmisja' : 'transmisji'}
                </p>
              </div>

              {filteredStreams.length > 0 ? (
                <div>
                  {stats.liveStreams > 0 && streamStatusFilter === 'all' && (
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                          NA ŻYWO TERAZ
                        </Badge>
                        <Sparkle size={20} weight="fill" className="text-destructive animate-pulse" />
                      </div>
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredStreams
                          .filter(s => s.status === 'live')
                          .map(stream => (
                            <LiveStreamCard
                              key={stream.id}
                              stream={stream}
                              onJoin={onJoinStream}
                              onPurchase={onPurchaseStream}
                              onViewDetails={onViewStreamDetails}
                              isPurchased={purchasedStreamIds.includes(stream.id)}
                            />
                          ))}
                      </div>
                    </div>
                  )}

                  {(streamStatusFilter === 'all' || streamStatusFilter === 'scheduled') && (
                    <div className={stats.liveStreams > 0 && streamStatusFilter === 'all' ? 'mt-8' : ''}>
                      {stats.liveStreams > 0 && streamStatusFilter === 'all' && (
                        <h3 className="text-lg font-semibold mb-4">Nadchodzące transmisje</h3>
                      )}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredStreams
                          .filter(s => streamStatusFilter === 'all' ? s.status !== 'live' : s.status === streamStatusFilter)
                          .map(stream => (
                            <LiveStreamCard
                              key={stream.id}
                              stream={stream}
                              onJoin={onJoinStream}
                              onPurchase={onPurchaseStream}
                              onViewDetails={onViewStreamDetails}
                              isPurchased={purchasedStreamIds.includes(stream.id)}
                            />
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <EmptyState
                  icon={<VideoCamera size={48} weight="duotone" />}
                  title="Brak transmisji"
                  description="Nie znaleziono transmisji spełniających wybrane kryteria"
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

export default Marketplace
