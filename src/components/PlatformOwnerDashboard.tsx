import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  CurrencyDollar, 
  TrendUp, 
  Users, 
  ShoppingBag,
  VideoCamera,
  Barbell,
  Target,
  ChartLine,
  Sparkle,
  Crown,
  Calendar,
  Trophy
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface PlatformOwnerDashboardProps {
  onNavigate?: (tab: string) => void
}

export function PlatformOwnerDashboard({ onNavigate }: PlatformOwnerDashboardProps) {
  const totalRevenue = 47850
  const monthlyGrowth = 23.5
  const activeUsers = 1247
  const premiumUsers = 189

  const revenueStreams = [
    {
      id: 'commissions',
      name: 'Prowizje od trenerów',
      description: 'Prowizja 15-20% od każdej sesji treningowej zarezerwowanej przez platformę',
      icon: <Barbell size={32} weight="duotone" className="text-primary" />,
      revenue: 18750,
      percentage: 39.2,
      growth: 28.5,
      color: 'oklch(0.55 0.22 290)',
      details: [
        { label: 'Sesje indywidualne', value: '12,450 PLN', count: '83 sesje' },
        { label: 'Sesje grupowe', value: '6,300 PLN', count: '105 sesji' }
      ]
    },
    {
      id: 'marketplace',
      name: 'Marketplace produktów cyfrowych',
      description: 'Prowizja 30% od sprzedaży e-booków, kursów i planów treningowych',
      icon: <ShoppingBag size={32} weight="duotone" className="text-secondary" />,
      revenue: 14250,
      percentage: 29.8,
      growth: 35.2,
      color: 'oklch(0.60 0.15 200)',
      details: [
        { label: 'E-booki i przewodniki', value: '8,550 PLN', count: '127 sprzedaży' },
        { label: 'Kursy wideo', value: '5,700 PLN', count: '38 sprzedaży' }
      ]
    },
    {
      id: 'subscriptions',
      name: 'Subskrypcje Premium',
      description: 'Plany miesięczne i roczne dla użytkowników (49-399 PLN/mies.)',
      icon: <Crown size={32} weight="duotone" className="text-accent" />,
      revenue: 9265,
      percentage: 19.4,
      growth: 18.3,
      color: 'oklch(0.70 0.20 50)',
      details: [
        { label: 'Plan miesięczny (49 PLN)', value: '3,920 PLN', count: '80 użytkowników' },
        { label: 'Plan roczny (399 PLN)', value: '5,345 PLN', count: '109 użytkowników' }
      ]
    },
    {
      id: 'livestreams',
      name: 'Transmisje live',
      description: 'Prowizja 25% od płatnych transmisji treningowych',
      icon: <VideoCamera size={32} weight="duotone" className="text-destructive" />,
      revenue: 3800,
      percentage: 7.9,
      growth: 42.7,
      color: 'oklch(0.577 0.245 27.325)',
      details: [
        { label: 'Transmisje live', value: '2,280 PLN', count: '76 sesji' },
        { label: 'Nagrania archiwalne', value: '1,520 PLN', count: '152 dostępy' }
      ]
    },
    {
      id: 'advertising',
      name: 'Reklamy i sponsoring',
      description: 'Targetowane reklamy marek sportowych i lokali fitness',
      icon: <Target size={32} weight="duotone" className="text-primary" />,
      revenue: 1785,
      percentage: 3.7,
      growth: 12.1,
      color: 'oklch(0.65 0.18 330)',
      details: [
        { label: 'Reklamy displayowe', value: '1,070 PLN', count: '24 kampanie' },
        { label: 'Posty sponsorowane', value: '715 PLN', count: '11 postów' }
      ]
    }
  ]

  const premiumFeatures = [
    { name: 'Priorytetowe wyświetlanie w wynikach wyszukiwania', included: true },
    { name: 'Nieograniczony dostęp do wszystkich sfer', included: true },
    { name: 'Zaawansowane statystyki i analytics', included: true },
    { name: 'Odznaka Premium przy profilu', included: true },
    { name: 'Dostęp do ekskluzywnych wydarzeń', included: true },
    { name: 'Bezpłatne konsultacje z wybranymi trenerami (1x/mies.)', included: true },
    { name: 'Rabaty na produkty w marketplace (10-20%)', included: true }
  ]

  const upcomingFeatures = [
    {
      name: 'Treści premium za paywallem',
      description: 'Model subskrypcji dla ekskluzywnych treści od influencerów',
      potentialRevenue: '5,000-8,000 PLN/mies.',
      implementation: 'Q2 2024'
    },
    {
      name: 'Programy partnerskie z markami',
      description: 'Prowizje od poleceń produktów i usług (affiliate marketing)',
      potentialRevenue: '3,000-6,000 PLN/mies.',
      implementation: 'Q3 2024'
    },
    {
      name: 'System rezerwacji obiektów',
      description: 'Prowizje od rezerwacji kortów, boisk, sal fitness',
      potentialRevenue: '4,000-7,000 PLN/mies.',
      implementation: 'Q3 2024'
    },
    {
      name: 'White-label dla firm',
      description: 'Licencjonowanie platformy dla firm wellness i korporacji',
      potentialRevenue: '10,000-20,000 PLN/firma',
      implementation: 'Q4 2024'
    }
  ]

  const monthlyStats = [
    { month: 'Sty', revenue: 38200 },
    { month: 'Lut', revenue: 41500 },
    { month: 'Mar', revenue: 43800 },
    { month: 'Kwi', revenue: 47850 }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gradient flex items-center gap-3">
            <CurrencyDollar size={36} weight="duotone" className="text-primary" />
            Panel Właściciela Platformy
          </h2>
          <p className="text-muted-foreground mt-2">
            Przegląd wszystkich źródeł przychodów StyleSphere
          </p>
        </div>
        <Badge className="px-4 py-2 text-lg premium-gradient text-white smooth-corners">
          Właściciel
        </Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="luxury-card elevated-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Przychody (kwiecień)</CardTitle>
            <CurrencyDollar size={20} className="text-muted-foreground" weight="duotone" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{totalRevenue.toLocaleString('pl-PL')} PLN</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <TrendUp size={14} weight="bold" className="text-accent" />
              <span className="text-accent font-semibold">+{monthlyGrowth}%</span>
              <span>vs marzec</span>
            </div>
          </CardContent>
        </Card>

        <Card className="luxury-card elevated-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Aktywni użytkownicy</CardTitle>
            <Users size={20} className="text-muted-foreground" weight="duotone" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeUsers.toLocaleString('pl-PL')}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <TrendUp size={14} weight="bold" className="text-accent" />
              <span className="text-accent font-semibold">+156</span>
              <span>w tym miesiącu</span>
            </div>
          </CardContent>
        </Card>

        <Card className="luxury-card elevated-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Użytkownicy Premium</CardTitle>
            <Crown size={20} className="text-muted-foreground" weight="duotone" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">{premiumUsers}</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <span className="font-semibold">{((premiumUsers / activeUsers) * 100).toFixed(1)}%</span>
              <span>konwersji</span>
            </div>
          </CardContent>
        </Card>

        <Card className="luxury-card elevated-hover">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Średni przychód/użytkownik</CardTitle>
            <ChartLine size={20} className="text-muted-foreground" weight="duotone" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(totalRevenue / activeUsers)} PLN</div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <TrendUp size={14} weight="bold" className="text-accent" />
              <span className="text-accent font-semibold">+8.2%</span>
              <span>miesięcznie</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sources" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="sources">Źródła przychodów</TabsTrigger>
          <TabsTrigger value="premium">Plan Premium</TabsTrigger>
          <TabsTrigger value="growth">Rozwój platformy</TabsTrigger>
        </TabsList>

        <TabsContent value="sources" className="space-y-4">
          <Card className="luxury-card">
            <CardHeader>
              <CardTitle className="text-xl">Podział przychodów wg źródeł</CardTitle>
              <CardDescription>
                Szczegółowa analiza wszystkich strumieni przychodów platformy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {revenueStreams.map((stream, index) => (
                <motion.div
                  key={stream.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="space-y-3"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-muted to-muted/50">
                      {stream.icon}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-lg">{stream.name}</h4>
                          <p className="text-sm text-muted-foreground">{stream.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold" style={{ color: stream.color }}>
                            {stream.revenue.toLocaleString('pl-PL')} PLN
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {stream.percentage.toFixed(1)}% całości
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Udział w przychodach</span>
                          <div className="flex items-center gap-1">
                            <TrendUp size={12} weight="bold" className="text-accent" />
                            <span className="text-accent font-semibold">+{stream.growth}%</span>
                          </div>
                        </div>
                        <Progress value={stream.percentage} className="h-2" />
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        {stream.details.map((detail, idx) => (
                          <div key={idx} className="p-3 rounded-lg bg-muted/50 border border-border">
                            <div className="text-xs text-muted-foreground mb-1">{detail.label}</div>
                            <div className="font-semibold">{detail.value}</div>
                            <div className="text-xs text-muted-foreground mt-0.5">{detail.count}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {index < revenueStreams.length - 1 && <Separator className="mt-6" />}
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card className="luxury-card bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy size={24} weight="duotone" className="text-primary" />
                Kluczowe wskaźniki
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-xl bg-background/50 backdrop-blur">
                  <div className="text-3xl font-bold text-primary">23.5%</div>
                  <div className="text-sm text-muted-foreground mt-1">Wzrost MoM</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-background/50 backdrop-blur">
                  <div className="text-3xl font-bold text-secondary">15.2%</div>
                  <div className="text-sm text-muted-foreground mt-1">Wskaźnik konwersji</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-background/50 backdrop-blur">
                  <div className="text-3xl font-bold text-accent">38 PLN</div>
                  <div className="text-sm text-muted-foreground mt-1">Śr. przychód/user</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="premium" className="space-y-4">
          <Card className="luxury-card">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Crown size={24} weight="duotone" className="text-accent" />
                Plan Premium - Źródło stałych przychodów
              </CardTitle>
              <CardDescription>
                Model subskrypcyjny zapewniający przewidywalne miesięczne przychody
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-accent/10 to-accent/5">
                  <CardHeader>
                    <CardTitle className="text-lg">Plan Miesięczny</CardTitle>
                    <CardDescription>49 PLN/miesiąc</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-accent mb-2">80</div>
                    <div className="text-sm text-muted-foreground">aktywnych subskrypcji</div>
                    <Separator className="my-3" />
                    <div className="text-xl font-semibold">3,920 PLN/mies.</div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg">Plan Roczny</CardTitle>
                    <CardDescription>399 PLN/rok (33 PLN/mies.)</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-primary mb-2">109</div>
                    <div className="text-sm text-muted-foreground">aktywnych subskrypcji</div>
                    <Separator className="my-3" />
                    <div className="text-xl font-semibold">5,345 PLN/mies.</div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5">
                  <CardHeader>
                    <CardTitle className="text-lg">Razem</CardTitle>
                    <CardDescription>Wszystkie subskrypcje</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-secondary mb-2">189</div>
                    <div className="text-sm text-muted-foreground">łącznie użytkowników</div>
                    <Separator className="my-3" />
                    <div className="text-xl font-semibold">9,265 PLN/mies.</div>
                  </CardContent>
                </Card>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  <Sparkle size={20} weight="fill" className="text-accent" />
                  Funkcje Premium - co otrzymują użytkownicy:
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {premiumFeatures.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                      <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                      </div>
                      <span className="text-sm">{feature.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Card className="bg-gradient-to-r from-accent/5 to-primary/5 border-accent/20">
                <CardContent className="py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold mb-1">MRR (Monthly Recurring Revenue)</div>
                      <div className="text-2xl font-bold text-accent">9,265 PLN</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground mb-1">ARR (Annual Recurring Revenue)</div>
                      <div className="text-xl font-bold">111,180 PLN</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="growth" className="space-y-4">
          <Card className="luxury-card">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <TrendUp size={24} weight="duotone" className="text-primary" />
                Planowane źródła wzrostu przychodów
              </CardTitle>
              <CardDescription>
                Nowe funkcje i modele biznesowe w przygotowaniu
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-gradient-to-br from-muted/50 to-background border-primary/10">
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg mb-1">{feature.name}</h4>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                        <Badge variant="outline" className="ml-4">
                          {feature.implementation}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <div className="text-sm text-muted-foreground">Potencjalny przychód</div>
                        <div className="font-semibold text-primary">{feature.potentialRevenue}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card className="luxury-card bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ChartLine size={24} weight="duotone" className="text-primary" />
                Prognoza przychodów (Q4 2024)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Obecne przychody (kwiecień 2024)</span>
                  <span className="text-xl font-bold">47,850 PLN</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Prognozowane przychody po wdrożeniu</span>
                  <span className="text-2xl font-bold text-primary">70,000-95,000 PLN</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Potencjalny wzrost</span>
                  <span className="font-semibold text-accent">+46% do +99%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="luxury-card">
            <CardHeader>
              <CardTitle>Kluczowe strategie rozwoju</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary">1</span>
                  </div>
                  <div>
                    <div className="font-semibold">Zwiększenie konwersji do Premium</div>
                    <div className="text-sm text-muted-foreground">Cel: 25% użytkowników (obecnie 15.2%)</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-secondary">2</span>
                  </div>
                  <div>
                    <div className="font-semibold">Ekspansja marketplace</div>
                    <div className="text-sm text-muted-foreground">Więcej twórców treści i większa prowizja</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-accent">3</span>
                  </div>
                  <div>
                    <div className="font-semibold">Partnerstwa korporacyjne</div>
                    <div className="text-sm text-muted-foreground">White-label dla firm wellness i HR</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary">4</span>
                  </div>
                  <div>
                    <div className="font-semibold">Rozwój transmisji live</div>
                    <div className="text-sm text-muted-foreground">Największy potencjał wzrostu (+42.7% MoM)</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default PlatformOwnerDashboard
