import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Sparkle,
  Users,
  CalendarPlus,
  Target,
  Trophy,
  Barbell,
  VideoCamera,
  TrendUp,
  ChatCircleDots,
  MapTrifold,
  ShoppingBag,
  Fire,
  Crown,
  Heart,
  Lightning,
  RocketLaunch,
  Star,
  CheckCircle,
  ArrowRight,
  UserCircle,
  Globe
} from '@phosphor-icons/react'

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: <Sparkle size={48} weight="duotone" />,
      title: 'Znajdź swoją sferę',
      description: 'Wybierz spośród wielu kategorii aktywności - od kolarstwa, przez jogę, aż po wspinaczkę. Dołącz do społeczności pasjonatów.',
      color: 'oklch(0.55 0.22 290)',
      gradient: 'from-primary/20 to-primary/5'
    },
    {
      icon: <Users size={48} weight="duotone" />,
      title: 'Poznaj ludzi jak Ty',
      description: 'Inteligentny matching łączy Cię z osobami o podobnych zainteresowaniach, poziomie i z Twojej okolicy.',
      color: 'oklch(0.60 0.15 200)',
      gradient: 'from-secondary/20 to-secondary/5'
    },
    {
      icon: <CalendarPlus size={48} weight="duotone" />,
      title: 'Organizuj wydarzenia',
      description: 'Twórz lokalne spotkania, treningi grupowe i wspólne wyjazdy. Buduj społeczność wokół siebie.',
      color: 'oklch(0.70 0.20 50)',
      gradient: 'from-accent/20 to-accent/5'
    },
    {
      icon: <Target size={48} weight="duotone" />,
      title: 'Osiągaj cele',
      description: 'Wyznaczaj osobiste cele, śledź postępy i zbieraj nagrody. System wyzwań motywuje do regularnej aktywności.',
      color: 'oklch(0.62 0.24 25)',
      gradient: 'from-red-500/20 to-red-500/5'
    },
    {
      icon: <Trophy size={48} weight="duotone" />,
      title: 'Zdobywaj osiągnięcia',
      description: 'Odznaki, punkty, ranking i system poziomów. Rywalizuj z innymi i świętuj swoje sukcesy.',
      color: 'oklch(0.68 0.20 80)',
      gradient: 'from-yellow-500/20 to-yellow-500/5'
    },
    {
      icon: <Barbell size={48} weight="duotone" />,
      title: 'Trenerzy personalni',
      description: 'Znajdź certyfikowanego trenera w swojej okolicy. Rezerwuj sesje indywidualne lub dołączaj do grup.',
      color: 'oklch(0.65 0.18 130)',
      gradient: 'from-green-500/20 to-green-500/5'
    },
    {
      icon: <VideoCamera size={48} weight="duotone" />,
      title: 'Transmisje live',
      description: 'Uczestnic w treningach online na żywo. Interakcja z trenerem w czasie rzeczywistym.',
      color: 'oklch(0.72 0.15 340)',
      gradient: 'from-pink-500/20 to-pink-500/5'
    },
    {
      icon: <ShoppingBag size={48} weight="duotone" />,
      title: 'Sklep z materiałami',
      description: 'E-booki, plany treningowe, kursy wideo - wszystko czego potrzebujesz do rozwoju w jednym miejscu.',
      color: 'oklch(0.50 0.20 15)',
      gradient: 'from-orange-500/20 to-orange-500/5'
    }
  ]

  const benefits = [
    'Darmowe konto bazowe - zacznij bez zobowiązań',
    'Lokalna społeczność - poznaj ludzi z Twojego miasta',
    'Sprawdzone profile - weryfikacja trenerów i organizatorów',
    'Bezpieczne płatności - zabezpieczone transakcje',
    'Mobilna aplikacja - wkrótce dostępna',
    'Wsparcie 24/7 - zawsze gotowi pomóc'
  ]



  return (
    <div className="min-h-screen bg-background">
      {/* Hero – aurora + gradient title + CTA glow */}
      <section className="relative overflow-hidden py-20 sm:py-32 lg:py-40 aurora-bg">
        <div className="absolute inset-0 gradient-mesh opacity-20" aria-hidden="true" />
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/15 blur-3xl parallax-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/15 blur-3xl parallax-float" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full bg-accent/10 blur-3xl parallax-float" style={{ animationDelay: '3s' }} />
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8 max-w-5xl mx-auto stagger-slide-up">
            <div className="inline-block animate-scale-in">
              <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 smooth-corners premium-gradient glow-on-hover flex items-center justify-center depth-4 mx-auto cta-glow">
                <Sparkle size={80} weight="fill" className="text-white drop-shadow-2xl" />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <Badge variant="secondary" className="px-6 py-2 text-base smooth-corners mb-6 animate-subtle-bounce">
                  <Lightning size={20} weight="fill" className="mr-2 text-accent" />
                  Nowa era aktywnego stylu życia
                </Badge>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold gradient-text-animated drop-shadow-lg leading-tight">
                Odkryj swoją sferę
              </h1>

              <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed text-balance">
                Platforma łącząca pasjonatów aktywnego trybu życia. Znajdź ludzi, organizuj wydarzenia, rozwijaj się razem z najlepszymi trenerami.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="w-full sm:w-auto text-lg h-16 px-10 premium-button smooth-corners premium-gradient text-white cta-glow group"
              >
                <RocketLaunch size={28} className="mr-3 group-hover:rotate-12 transition-transform" weight="bold" />
                Rozpocznij przygodę
                <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform" weight="bold" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-lg h-16 px-10 premium-button smooth-corners border-2"
              >
                <Globe size={28} className="mr-3" weight="duotone" />
                Zobacz jak działa
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle size={20} weight="fill" className="text-green-500" />
                <span>Darmowe konto</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} weight="fill" className="text-green-500" />
                <span>Bez karty kredytowej</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} weight="fill" className="text-green-500" />
                <span>Anuluj w każdej chwili</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 mb-16 stagger-fade-in">
            <Badge variant="secondary" className="px-4 py-2 smooth-corners">
              <Star size={18} weight="fill" className="mr-2 text-primary" />
              Funkcje
            </Badge>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient">
              Wszystko czego potrzebujesz
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Kompleksowa platforma dla aktywnych ludzi - od znajdowania partnerów po profesjonalny rozwój
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-slide-up">
            {features.map((feature, index) => (
              <div key={index} className="perspective-card">
                <Card className={`luxury-card elevated-hover border-2 border-transparent hover:border-primary/20 group relative overflow-hidden ultra-smooth h-full bg-gradient-to-br ${feature.gradient}`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <CardContent className="relative p-6 space-y-4 h-full flex flex-col">
                    <div
                      className="transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500"
                      style={{ color: feature.color }}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-grow">
                      {feature.description}
                    </p>
                    <div className="pt-2">
                      <ArrowRight
                        size={20}
                        className="text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300"
                        weight="bold"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <Badge variant="secondary" className="px-4 py-2 smooth-corners">
                <CheckCircle size={18} weight="fill" className="mr-2 text-green-500" />
                Korzyści
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-bold text-gradient">
                Dlaczego StyleSphere?
              </h2>
              <p className="text-xl text-muted-foreground">
                Wszystko czego potrzebujesz do aktywnego życia w jednym miejscu
              </p>
              <div className="space-y-4 stagger-fade-in">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                  >
                    <CheckCircle size={24} weight="fill" className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative animate-fade-in">
              <div className="grid grid-cols-2 gap-4">
                <Card className="luxury-card smooth-corners p-6 space-y-3 bg-gradient-to-br from-primary/10 to-primary/5">
                  <Trophy size={40} weight="duotone" className="text-primary" />
                  <h3 className="font-bold text-lg">System odznak</h3>
                  <p className="text-sm text-muted-foreground">Zdobywaj osiągnięcia za aktywność</p>
                </Card>
                <Card className="luxury-card smooth-corners p-6 space-y-3 bg-gradient-to-br from-secondary/10 to-secondary/5 mt-8">
                  <Fire size={40} weight="duotone" className="text-secondary" />
                  <h3 className="font-bold text-lg">Serie aktywności</h3>
                  <p className="text-sm text-muted-foreground">Buduj nawyki regularnego treningu</p>
                </Card>
                <Card className="luxury-card smooth-corners p-6 space-y-3 bg-gradient-to-br from-accent/10 to-accent/5">
                  <Crown size={40} weight="duotone" className="text-accent" />
                  <h3 className="font-bold text-lg">Ranking</h3>
                  <p className="text-sm text-muted-foreground">Rywalizuj z innymi użytkownikami</p>
                </Card>
                <Card className="luxury-card smooth-corners p-6 space-y-3 bg-gradient-to-br from-green-500/10 to-green-500/5 mt-8">
                  <ChatCircleDots size={40} weight="duotone" className="text-green-500" />
                  <h3 className="font-bold text-lg">Społeczność</h3>
                  <p className="text-sm text-muted-foreground">Poznaj ludzi o podobnych pasjach</p>
                </Card>
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-primary/20 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-accent/20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32 bg-gradient-to-br from-primary via-secondary to-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6TTI0IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00ek0xMiAzNGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6bTAtMTBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8 max-w-4xl mx-auto stagger-slide-up">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
              Gotowy na zmianę?
            </h2>
            <p className="text-xl sm:text-2xl text-white/90 drop-shadow">
              Dołącz do tysięcy użytkowników, którzy już odkryli swoją pasję i zbudowali aktywną społeczność
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="w-full sm:w-auto text-lg h-16 px-10 bg-white text-primary hover:bg-white/90 smooth-corners shadow-2xl hover:scale-105 transition-transform group"
              >
                <UserCircle size={28} className="mr-3 group-hover:rotate-12 transition-transform" weight="bold" />
                Utwórz darmowe konto
                <ArrowRight size={24} className="ml-3 group-hover:translate-x-1 transition-transform" weight="bold" />
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 pt-4 text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle size={20} weight="fill" />
                <span>Rejestracja w 30 sekund</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} weight="fill" />
                <span>100% darmowe</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
