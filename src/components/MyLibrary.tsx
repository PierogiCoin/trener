import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { EmptyState } from './EmptyState'
import { DigitalProduct, LiveStream, Purchase } from '@/types'
import { 
  Download, 
  FileText, 
  Video, 
  BookOpen,
  Calendar,
  Clock,
  CheckCircle,
  Archive,
  Play
} from '@phosphor-icons/react'

interface MyLibraryProps {
  purchases: Purchase[]
  products: DigitalProduct[]
  streams: LiveStream[]
  onDownloadProduct: (productId: string) => void
  onWatchRecording: (streamId: string) => void
  onJoinStream: (streamId: string) => void
}

export function MyLibrary({
  purchases,
  products,
  streams,
  onDownloadProduct,
  onWatchRecording,
  onJoinStream
}: MyLibraryProps) {
  const productPurchases = purchases.filter(p => p.type === 'digital_product' && p.status === 'completed')
  const streamPurchases = purchases.filter(p => 
    (p.type === 'live_stream' || p.type === 'stream_recording') && p.status === 'completed'
  )

  const purchasedProducts = productPurchases
    .map(purchase => products.find(p => p.id === purchase.productId))
    .filter(Boolean) as DigitalProduct[]

  const purchasedStreams = streamPurchases
    .map(purchase => streams.find(s => s.id === purchase.streamId))
    .filter(Boolean) as LiveStream[]

  const upcomingStreams = purchasedStreams.filter(s => s.status === 'scheduled')
  const pastStreams = purchasedStreams.filter(s => s.status === 'ended')

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Archive size={24} weight="duotone" />
            Moja biblioteka
          </CardTitle>
          <CardDescription>
            Twoje zakupione produkty i transmisje
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="products">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products" className="flex items-center gap-2">
                <BookOpen size={18} />
                Produkty cyfrowe
                {purchasedProducts.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {purchasedProducts.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="streams" className="flex items-center gap-2">
                <Video size={18} />
                Transmisje
                {purchasedStreams.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {purchasedStreams.length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              {purchasedProducts.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {purchasedProducts.map(product => {
                    const purchase = productPurchases.find(p => p.productId === product.id)
                    
                    return (
                      <Card key={product.id} className="card-hover">
                        <CardContent className="pt-6">
                          {product.coverImage ? (
                            <div className="relative h-32 bg-muted rounded-lg overflow-hidden mb-4">
                              <img 
                                src={product.coverImage} 
                                alt={product.title}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>
                          ) : (
                            <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center mb-4">
                              <FileText size={48} weight="duotone" className="text-primary" />
                            </div>
                          )}

                          <div className="space-y-3">
                            <div>
                              <Badge variant="outline" className="text-xs mb-2">
                                {product.type === 'ebook' ? 'E-book' : 
                                 product.type === 'guide' ? 'Poradnik' : 
                                 product.type === 'video' ? 'Wideo' : 
                                 product.type === 'course' ? 'Kurs' : 'Inne'}
                              </Badge>
                              <h3 className="font-semibold text-sm line-clamp-2">
                                {product.title}
                              </h3>
                              <p className="text-xs text-muted-foreground mt-1">
                                {product.creatorName}
                              </p>
                            </div>

                            {purchase && (
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <CheckCircle size={14} weight="fill" className="text-primary" />
                                <span>Zakupiono {new Date(purchase.purchasedAt).toLocaleDateString('pl-PL')}</span>
                              </div>
                            )}

                            <Button 
                              onClick={() => onDownloadProduct(product.id)}
                              className="w-full btn-scale"
                              size="sm"
                            >
                              <Download size={16} className="mr-2" />
                              Pobierz
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={<BookOpen size={48} weight="duotone" />}
                  title="Brak zakupionych produktów"
                  description="Rozpocznij swoją kolekcję w sklepie"
                />
              )}
            </TabsContent>

            <TabsContent value="streams" className="mt-6 space-y-6">
              {upcomingStreams.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Nadchodzące transmisje</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {upcomingStreams.map(stream => {
                      const purchase = streamPurchases.find(p => p.streamId === stream.id)
                      
                      return (
                        <Card key={stream.id} className="card-hover">
                          <CardContent className="pt-6">
                            {stream.coverImage ? (
                              <div className="relative h-32 bg-muted rounded-lg overflow-hidden mb-4">
                                <img 
                                  src={stream.coverImage} 
                                  alt={stream.title}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                              </div>
                            ) : (
                              <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center mb-4">
                                <Video size={48} weight="duotone" className="text-primary" />
                              </div>
                            )}

                            <div className="space-y-3">
                              <div>
                                <Badge 
                                  className={stream.status === 'live' 
                                    ? 'bg-destructive text-destructive-foreground animate-pulse mb-2' 
                                    : 'mb-2'
                                  }
                                >
                                  {stream.status === 'live' ? 'NA ŻYWO' : 'Zaplanowane'}
                                </Badge>
                                <h3 className="font-semibold text-sm line-clamp-2">
                                  {stream.title}
                                </h3>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {stream.hostName}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Calendar size={14} />
                                  <span>{stream.scheduledDate}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Clock size={14} />
                                  <span>{stream.scheduledTime} ({stream.duration} min)</span>
                                </div>
                              </div>

                              {purchase && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <CheckCircle size={14} weight="fill" className="text-primary" />
                                  <span>Zakupiono {new Date(purchase.purchasedAt).toLocaleDateString('pl-PL')}</span>
                                </div>
                              )}

                              {stream.status === 'live' ? (
                                <Button 
                                  onClick={() => onJoinStream(stream.id)}
                                  className="w-full btn-scale bg-destructive hover:bg-destructive/90"
                                  size="sm"
                                >
                                  <Play size={16} weight="fill" className="mr-2" />
                                  Dołącz teraz
                                </Button>
                              ) : (
                                <Button 
                                  variant="outline"
                                  className="w-full"
                                  size="sm"
                                  disabled
                                >
                                  <Calendar size={16} className="mr-2" />
                                  Zaplanowane
                                </Button>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}

              {pastStreams.length > 0 && (
                <div className={upcomingStreams.length > 0 ? 'mt-8' : ''}>
                  <h3 className="text-lg font-semibold mb-4">Nagrania</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {pastStreams.map(stream => {
                      const purchase = streamPurchases.find(p => p.streamId === stream.id)
                      
                      return (
                        <Card key={stream.id} className="card-hover">
                          <CardContent className="pt-6">
                            {stream.coverImage ? (
                              <div className="relative h-32 bg-muted rounded-lg overflow-hidden mb-4">
                                <img 
                                  src={stream.coverImage} 
                                  alt={stream.title}
                                  className="w-full h-full object-cover"
                                  loading="lazy"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                  <Play size={32} weight="fill" className="text-white" />
                                </div>
                              </div>
                            ) : (
                              <div className="h-32 bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center mb-4">
                                <Video size={48} weight="duotone" className="text-muted-foreground" />
                              </div>
                            )}

                            <div className="space-y-3">
                              <div>
                                <Badge variant="outline" className="mb-2">
                                  Nagranie
                                </Badge>
                                <h3 className="font-semibold text-sm line-clamp-2">
                                  {stream.title}
                                </h3>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {stream.hostName}
                                </p>
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Calendar size={14} />
                                  <span>Odbyło się {stream.scheduledDate}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <Clock size={14} />
                                  <span>{stream.duration} min</span>
                                </div>
                              </div>

                              {purchase && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  <CheckCircle size={14} weight="fill" className="text-primary" />
                                  <span>Zakupiono {new Date(purchase.purchasedAt).toLocaleDateString('pl-PL')}</span>
                                </div>
                              )}

                              <Button 
                                onClick={() => onWatchRecording(stream.id)}
                                className="w-full btn-scale"
                                size="sm"
                              >
                                <Play size={16} className="mr-2" />
                                Odtwórz nagranie
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}

              {purchasedStreams.length === 0 && (
                <EmptyState
                  icon={<Video size={48} weight="duotone" />}
                  title="Brak zakupionych transmisji"
                  description="Zarezerwuj miejsce na nadchodzące transmisje live"
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
