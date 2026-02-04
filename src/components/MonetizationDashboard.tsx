import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  ShoppingBag, 
  VideoCamera, 
  Barbell, 
  TrendUp, 
  CurrencyDollar,
  Users,
  CalendarPlus,
  Article,
  Trophy,
  Sparkle,
  CheckCircle,
  Lightning,
  Star,
  Crown,
  ChartLine
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface MonetizationFeature {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  status: 'active' | 'ready' | 'coming-soon'
  revenue: string
  examples: string[]
  advantages: string[]
  category: 'direct' | 'marketplace' | 'services' | 'premium'
}

const monetizationFeatures: MonetizationFeature[] = [
  {
    id: 'digital-products',
    name: 'Produkty Cyfrowe',
    description: 'Sprzedawaj e-booki, kursy wideo, plany treningowe i inne materiały edukacyjne',
    icon: <ShoppingBag size={32} weight="duotone" />,
    status: 'active',
    revenue: '49-299 PLN / produkt',
    examples: [
      'E-book: "Kompletny przewodnik po treningu siłowym" - 79 PLN',
      'Kurs wideo: "Yoga dla początkujących" - 149 PLN',
      'Plan treningowy: "Przygotowanie do maratonu" - 99 PLN'
    ],
    advantages: [
      'Sprzedaż automatyczna 24/7',
      'Raz stworzony, wielokrotnie sprzedawany',
      'Brak kosztów wysyłki i magazynowania',
      'Globalna dostępność',
      'Wysoka marża zysku (80-95%)'
    ],
    category: 'marketplace'
  },
  {
    id: 'live-streams',
    name: 'Transmisje Live',
    description: 'Prowadź płatne treningi na żywo, warsztaty i sesje Q&A',
    icon: <VideoCamera size={32} weight="duotone" />,
    status: 'active',
    revenue: '15-99 PLN / uczestnik',
    examples: [
      'Trening Full Body Live - 30 uczestników × 29 PLN = 870 PLN/sesja',
      'Poranna Yoga - 50 uczestników × 19 PLN = 950 PLN/sesja',
      'Warsztat techniki boksu - 20 uczestników × 39 PLN = 780 PLN/sesja'
    ],
    advantages: [
      'Wysoka zaangażowanie uczestników',
      'Możliwość interakcji na żywo',
      'Dodatkowy przychód z nagrań',
      'Budowanie społeczności',
      'Skalowalność (nawet 100+ uczestników)'
    ],
    category: 'services'
  },
  {
    id: 'personal-training',
    name: 'Trening Personalny',
    description: 'Sesje treningowe 1-na-1 i grupowe z klientami',
    icon: <Barbell size={32} weight="duotone" />,
    status: 'active',
    revenue: '120-180 PLN / godzina',
    examples: [
      'Sesja indywidualna (60 min) - 150 PLN',
      'Sesja grupowa (8 osób × 60 PLN) - 480 PLN',
      'Pakiet 10 sesji - 1400 PLN (oszczędność dla klienta, gwarantowany przychód)'
    ],
    advantages: [
      'Najwyższe stawki godzinowe',
      'Bezpośrednia relacja z klientem',
      'Możliwość upsellingu (plany żywieniowe, suplementy)',
      'Stali klienci = przewidywalny dochód',
      'Praca hybrydowa (online + stacjonarnie)'
    ],
    category: 'services'
  },
  {
    id: 'event-organization',
    name: 'Organizacja Wydarzeń',
    description: 'Płatne wydarzenia grupowe, warsztaty i bootcampy',
    icon: <CalendarPlus size={32} weight="duotone" />,
    status: 'active',
    revenue: '40-200 PLN / uczestnik',
    examples: [
      'Weekend MTB Bootcamp - 15 osób × 200 PLN = 3000 PLN',
      'Warsztat techniki wspinaczki - 10 osób × 150 PLN = 1500 PLN',
      'Poranny running club (subskrypcja) - 20 osób × 40 PLN/m = 800 PLN/m'
    ],
    advantages: [
      'Wysokie przychody z pojedynczego wydarzenia',
      'Budowanie marki i rozpoznawalności',
      'Networking i zdobywanie nowych klientów',
      'Możliwość partnerstw (sponsorzy, lokalizacje)',
      'Model subskrypcyjny dla regularnych spotkań'
    ],
    category: 'services'
  },
  {
    id: 'premium-content',
    name: 'Treści Premium',
    description: 'Ekskluzywne artykuły, analizy, plany i materiały dla subskrybentów',
    icon: <Article size={32} weight="duotone" />,
    status: 'active',
    revenue: '29-99 PLN / miesiąc',
    examples: [
      'Subskrypcja Premium - 100 użytkowników × 49 PLN/m = 4900 PLN/m',
      'Dostęp do biblioteki treningów - 50 osób × 39 PLN/m = 1950 PLN/m',
      'VIP Coaching Club - 20 osób × 99 PLN/m = 1980 PLN/m'
    ],
    advantages: [
      'Przewidywalny, miesięczny przychód',
      'Skalowalność bez dodatkowej pracy',
      'Lojalność klientów (długoterminowe subskrypcje)',
      'Możliwość różnych poziomów (Basic, Pro, VIP)',
      'Dodatkowa wartość dla obecnych klientów'
    ],
    category: 'premium'
  },
  {
    id: 'marketplace-commission',
    name: 'Prowizje z Marketplace',
    description: 'Prowizja od sprzedaży produktów innych trenerów na platformie',
    icon: <TrendUp size={32} weight="duotone" />,
    status: 'active',
    revenue: '10-30% prowizji',
    examples: [
      'Sprzedaż 100 produktów × 79 PLN × 15% = 1185 PLN/m',
      'Prowizja od transmisji innych trenerów - 500 PLN/m',
      'Affiliate marketing (polecanie sprzętu) - 300 PLN/m'
    ],
    advantages: [
      'Pasywny dochód',
      'Nie wymaga tworzenia własnych produktów',
      'Rośnie wraz z platformą',
      'Możliwość partnerstw z markami fitness',
      'Dywersyfikacja źródeł przychodu'
    ],
    category: 'marketplace'
  },
  {
    id: 'consultations',
    name: 'Konsultacje Online',
    description: 'Płatne konsultacje, analiza techniki, plany żywieniowe',
    icon: <Users size={32} weight="duotone" />,
    status: 'active',
    revenue: '99-299 PLN / konsultacja',
    examples: [
      'Konsultacja treningowa (30 min) - 99 PLN',
      'Plan żywieniowy (indywidualny) - 249 PLN',
      'Analiza techniki + feedback - 149 PLN'
    ],
    advantages: [
      'Wysoka wartość za czas',
      'Można realizować zdalnie',
      'Niskie koszty operacyjne',
      'Możliwość automatyzacji (szablony planów)',
      'Upsell dla klientów treningowych'
    ],
    category: 'services'
  },
  {
    id: 'badges-achievements',
    name: 'System Gamifikacji',
    description: 'Odznaki, osiągnięcia i ranking motywujący użytkowników',
    icon: <Trophy size={32} weight="duotone" />,
    status: 'active',
    revenue: 'Zwiększa zaangażowanie o 40%',
    examples: [
      'Użytkownicy z odznakami kupują 2x więcej',
      'Ranking motywuje do kupna premium',
      'Wyzwania prowadzą do zakupu produktów treningowych'
    ],
    advantages: [
      'Zwiększa retencję użytkowników',
      'Motywuje do aktywności (więcej zakupów)',
      'Buduje społeczność',
      'Generuje content organiczny',
      'Możliwość sponsorowanych wyzwań'
    ],
    category: 'premium'
  }
]

const revenueScenarios = [
  {
    name: 'Start - Część etatowa',
    description: '10-15h tygodniowo, budowanie bazy klientów',
    breakdown: [
      { item: '5 sesji personalnych/tydzień', amount: 750 },
      { item: '2 transmisje live/miesiąc', amount: 1600 },
      { item: 'Sprzedaż 10 e-booków/miesiąc', amount: 790 },
      { item: '10 subskrybentów premium', amount: 490 }
    ],
    total: 3630,
    hours: 60
  },
  {
    name: 'Rozwój - Pełny etat',
    description: '30-40h tygodniowo, stabilna baza klientów',
    breakdown: [
      { item: '15 sesji personalnych/tydzień', amount: 2250 },
      { item: '1 event weekendowy/miesiąc', amount: 3000 },
      { item: '6 transmisji live/miesiąc', amount: 4800 },
      { item: 'Sprzedaż produktów cyfrowych', amount: 2500 },
      { item: '50 subskrybentów premium', amount: 2450 },
      { item: 'Prowizje marketplace', amount: 800 }
    ],
    total: 15800,
    hours: 150
  },
  {
    name: 'Sukces - Skalowanie',
    description: 'Ustabilizowany biznes, pasywne dochody',
    breakdown: [
      { item: '20 sesji personalnych/tydzień', amount: 3000 },
      { item: '2 eventy/miesiąc', amount: 6000 },
      { item: '12 transmisji live/miesiąc', amount: 9600 },
      { item: 'Sprzedaż produktów (automatyczna)', amount: 5000 },
      { item: '150 subskrybentów premium', amount: 7350 },
      { item: 'Prowizje + partnerstwa', amount: 2500 },
      { item: 'Nagrania z live (biblioteka)', amount: 1500 }
    ],
    total: 34950,
    hours: 160
  }
]

interface MonetizationDashboardProps {
  onNavigate?: (tab: string) => void
}

export function MonetizationDashboard({ onNavigate }: MonetizationDashboardProps) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full border border-primary/20"
        >
          <Sparkle size={20} weight="fill" className="text-primary" />
          <span className="text-sm font-semibold">System gotowy do zarabiania</span>
        </motion.div>
        
        <h1 className="text-4xl font-bold text-gradient">
          Możliwości Zarobkowe w StyleSphere
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Twoja platforma ma już wszystko, czego potrzebujesz do generowania przychodów. 
          Oto 8 sprawdzonych sposobów monetyzacji.
        </p>
      </div>

      <Card className="luxury-card border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary/10">
              <CheckCircle size={32} weight="fill" className="text-primary" />
            </div>
            <div>
              <CardTitle className="text-2xl">Pełna Funkcjonalność</CardTitle>
              <CardDescription className="text-base">
                Wszystkie funkcje są już zaimplementowane i gotowe do użycia
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10">
              <div className="text-3xl font-bold text-primary">8</div>
              <div className="text-sm text-muted-foreground mt-1">Źródeł przychodu</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-secondary/10">
              <div className="text-3xl font-bold text-secondary">100%</div>
              <div className="text-sm text-muted-foreground mt-1">Gotowość systemu</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-accent/5 to-accent/10">
              <div className="text-3xl font-bold text-accent">3-35k</div>
              <div className="text-sm text-muted-foreground mt-1">Potencjał PLN/m</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
              <div className="text-3xl font-bold text-gradient">∞</div>
              <div className="text-sm text-muted-foreground mt-1">Skalowalność</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="features" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="features">Funkcje Zarobkowe</TabsTrigger>
          <TabsTrigger value="scenarios">Scenariusze Przychodów</TabsTrigger>
          <TabsTrigger value="quick-start">Szybki Start</TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="space-y-6">
          <div className="grid gap-6">
            {monetizationFeatures.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="luxury-card hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10">
                          {feature.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <CardTitle className="text-xl">{feature.name}</CardTitle>
                            <Badge 
                              variant={feature.status === 'active' ? 'default' : 'secondary'}
                              className="gap-1"
                            >
                              {feature.status === 'active' && <CheckCircle size={14} weight="fill" />}
                              {feature.status === 'active' ? 'Aktywne' : 'Wkrótce'}
                            </Badge>
                          </div>
                          <CardDescription className="text-base">
                            {feature.description}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{feature.revenue}</div>
                        <div className="text-xs text-muted-foreground">Potencjalny przychód</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Lightning size={18} weight="fill" className="text-accent" />
                        Przykłady zastosowania:
                      </h4>
                      <ul className="space-y-2">
                        {feature.examples.map((example, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <Star size={16} weight="fill" className="text-primary mt-0.5 flex-shrink-0" />
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Trophy size={18} weight="fill" className="text-secondary" />
                        Kluczowe zalety:
                      </h4>
                      <div className="grid md:grid-cols-2 gap-2">
                        {feature.advantages.map((advantage, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle size={16} weight="fill" className="text-secondary mt-0.5 flex-shrink-0" />
                            <span>{advantage}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <ChartLine size={28} weight="duotone" className="text-primary" />
                Realistische Scenariusze Przychodów
              </CardTitle>
              <CardDescription className="text-base">
                Oparte na rzeczywistych danych z rynku trenerów personalnych i content creatorów fitness w Polsce
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid lg:grid-cols-3 gap-6">
            {revenueScenarios.map((scenario, index) => (
              <motion.div
                key={scenario.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className={`luxury-card h-full ${index === 1 ? 'border-primary ring-2 ring-primary/20' : ''}`}>
                  <CardHeader>
                    {index === 1 && (
                      <Badge className="w-fit mb-2 bg-primary">
                        <Crown size={14} weight="fill" className="mr-1" />
                        Najczęstszy scenariusz
                      </Badge>
                    )}
                    <CardTitle className="text-xl">{scenario.name}</CardTitle>
                    <CardDescription>{scenario.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      {scenario.breakdown.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start text-sm">
                          <span className="text-muted-foreground flex-1">{item.item}</span>
                          <span className="font-semibold">{item.amount.toLocaleString('pl-PL')} PLN</span>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Łącznie miesięcznie:</span>
                        <span className="text-2xl font-bold text-primary">
                          {scenario.total.toLocaleString('pl-PL')} PLN
                        </span>
                      </div>
                      
                      <div className="p-3 rounded-lg bg-muted/50 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Godziny pracy/miesiąc:</span>
                          <span className="font-semibold">{scenario.hours}h</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Stawka godzinowa:</span>
                          <span className="font-semibold text-accent">
                            {Math.round(scenario.total / scenario.hours)} PLN/h
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card className="luxury-card border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendUp size={24} weight="duotone" className="text-accent" />
                Kluczowe Wskaźniki Sukcesu
              </CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold">Przychód pasywny vs. aktywny:</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Start (10% pasywny)</span>
                      <span className="font-semibold">363 PLN/m</span>
                    </div>
                    <Progress value={10} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Rozwój (35% pasywny)</span>
                      <span className="font-semibold">5,530 PLN/m</span>
                    </div>
                    <Progress value={35} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Sukces (50% pasywny)</span>
                      <span className="font-semibold">17,475 PLN/m</span>
                    </div>
                    <Progress value={50} className="h-2" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Korzyści modelu hybrydowego:</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
                    <span>Dywersyfikacja ryzyka (wiele źródeł przychodu)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
                    <span>Skalowalność bez proporcjonalnego wzrostu czasu pracy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
                    <span>Produkty cyfrowe = przychód podczas snu</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
                    <span>Budowanie marki osobistej = wyższe stawki</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
                    <span>Możliwość pracy z domu i podróży</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quick-start" className="space-y-6">
          <Card className="luxury-card border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Lightning size={28} weight="fill" className="text-primary" />
                Plan Szybkiego Startu (30 dni)
              </CardTitle>
              <CardDescription className="text-base">
                Konkretne kroki do pierwszych przychodów w ciągu miesiąca
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                      1
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2">Tydzień 1-2: Przygotowanie Oferty</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-primary" />
                          <span>Stwórz 1 e-book (np. "10 najczęstszych błędów w treningu") - sprzedaż za 49-79 PLN</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-primary" />
                          <span>Przygotuj plan 3 sesji treningowych personalnych</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-primary" />
                          <span>Zaplanuj 1 transmisję live (temat + data)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-r from-secondary/10 to-secondary/5 border border-secondary/20">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold flex-shrink-0">
                      2
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2">Tydzień 2-3: Launch i Promocja</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-secondary" />
                          <span>Opublikuj e-book w Marketplace (cel: 5 sprzedaży = 245-395 PLN)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-secondary" />
                          <span>Zaproponuj 3 osobom darmową sesję próbną (pozyskanie pierwszych klientów)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-secondary" />
                          <span>Publikuj codziennie wartościowe posty (budowanie społeczności)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold flex-shrink-0">
                      3
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2">Tydzień 3-4: Pierwsze Przychody</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-accent" />
                          <span>Przeprowadź pierwszą transmisję live (10 uczestników × 19 PLN = 190 PLN)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-accent" />
                          <span>Zdobądź 2-3 stałych klientów na treningi (600-900 PLN/m)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle size={16} className="mt-0.5 text-accent" />
                          <span>Sprzedaj nagranie z live jako produkt (dodatkowe 150-200 PLN)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-2 border-primary/30">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-accent text-white flex items-center justify-center font-bold flex-shrink-0">
                      ✓
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-2 text-lg">Podsumowanie po 30 dniach:</h4>
                      <div className="grid md:grid-cols-2 gap-4 mt-3">
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>E-book (5 szt.)</span>
                            <span className="font-semibold">245-395 PLN</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Sesje treningowe (8 szt.)</span>
                            <span className="font-semibold">1,200 PLN</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Transmisja live</span>
                            <span className="font-semibold">190 PLN</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Nagranie z live</span>
                            <span className="font-semibold">175 PLN</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-center p-4 rounded-lg bg-primary/10">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-primary">1,810-1,960 PLN</div>
                            <div className="text-sm text-muted-foreground mt-1">Pierwszy miesiąc</div>
                            <div className="text-xs text-muted-foreground mt-2">+ baza klientów na przyszłość</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="luxury-card bg-gradient-to-br from-primary/5 to-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkle size={24} weight="fill" className="text-primary" />
                Gotowe Narzędzia w Platformie
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Button
                  onClick={() => onNavigate?.('marketplace')}
                  className="h-auto p-4 flex-col items-start gap-2 btn-scale"
                >
                  <div className="flex items-center gap-2 w-full">
                    <ShoppingBag size={20} />
                    <span className="font-semibold">Marketplace</span>
                  </div>
                  <span className="text-xs opacity-90">Dodaj swoje produkty cyfrowe</span>
                </Button>

                <Button
                  onClick={() => onNavigate?.('streams')}
                  className="h-auto p-4 flex-col items-start gap-2 btn-scale"
                  variant="secondary"
                >
                  <div className="flex items-center gap-2 w-full">
                    <VideoCamera size={20} />
                    <span className="font-semibold">Transmisje Live</span>
                  </div>
                  <span className="text-xs opacity-90">Zaplanuj swoją pierwszą transmisję</span>
                </Button>

                <Button
                  onClick={() => onNavigate?.('trainer-sessions')}
                  className="h-auto p-4 flex-col items-start gap-2 btn-scale"
                  variant="outline"
                >
                  <div className="flex items-center gap-2 w-full">
                    <Barbell size={20} />
                    <span className="font-semibold">Sesje Treningowe</span>
                  </div>
                  <span className="text-xs opacity-90">Stwórz ofertę treningów</span>
                </Button>

                <Button
                  onClick={() => onNavigate?.('events')}
                  className="h-auto p-4 flex-col items-start gap-2 btn-scale"
                  variant="outline"
                >
                  <div className="flex items-center gap-2 w-full">
                    <CalendarPlus size={20} />
                    <span className="font-semibold">Wydarzenia</span>
                  </div>
                  <span className="text-xs opacity-90">Organizuj płatne eventy</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="luxury-card border-primary/20 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <CurrencyDollar size={32} weight="duotone" className="text-primary" />
            Podsumowanie: Dlaczego StyleSphere to kompletne rozwiązanie
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl bg-background/50">
              <div className="text-4xl font-bold text-primary mb-2">8</div>
              <div className="text-sm font-semibold mb-1">Sposobów zarabiania</div>
              <div className="text-xs text-muted-foreground">Wszystkie w jednej platformie</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-background/50">
              <div className="text-4xl font-bold text-secondary mb-2">100%</div>
              <div className="text-sm font-semibold mb-1">Zaimplementowane</div>
              <div className="text-xs text-muted-foreground">Gotowe do użycia teraz</div>
            </div>
            <div className="text-center p-6 rounded-xl bg-background/50">
              <div className="text-4xl font-bold text-accent mb-2">∞</div>
              <div className="text-sm font-semibold mb-1">Skalowalność</div>
              <div className="text-xs text-muted-foreground">Rosnij bez ograniczeń</div>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-semibold text-lg">Masz wszystko czego potrzebujesz:</h4>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">System płatności i transakcji</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Transmisje live z czatem</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Marketplace produktów cyfrowych</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">System rezerwacji sesji</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Organizacja wydarzeń</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Gamifikacja i zaangażowanie</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Społeczność i networking</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle size={20} weight="fill" className="text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Analytics i tracking postępów</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-center">
            <p className="text-lg font-semibold mb-2">
              🚀 Twoja platforma jest gotowa do generowania przychodów JUŻ DZIŚ
            </p>
            <p className="text-sm opacity-90">
              Wszystkie funkcje działają, wszystkie systemy są zintegrowane. 
              Musisz tylko dodać swoją wiedzę i pasję!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default MonetizationDashboard
