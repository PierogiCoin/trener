import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { FileText, Shield } from '@phosphor-icons/react'

interface LegalDialogProps {
  isOpen: boolean
  onClose: () => void
  type: 'privacy' | 'terms'
}

export function LegalDialog({ isOpen, onClose, type }: LegalDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            {type === 'privacy' ? (
              <>
                <Shield size={28} weight="duotone" className="text-primary" />
                Polityka Prywatności
              </>
            ) : (
              <>
                <FileText size={28} weight="duotone" className="text-primary" />
                Regulamin Serwisu
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            {type === 'privacy' 
              ? 'Informacje o tym, jak przetwarzamy Twoje dane osobowe'
              : 'Zasady korzystania z platformy StyleSphere'
            }
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[60vh] pr-4">
          {type === 'privacy' ? <PrivacyPolicyContent /> : <TermsOfServiceContent />}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}

function PrivacyPolicyContent() {
  return (
    <div className="space-y-6 text-sm">
      <section>
        <h3 className="text-lg font-semibold mb-3">1. Informacje ogólne</h3>
        <p className="text-muted-foreground leading-relaxed">
          StyleSphere ("my", "nas", "nasz") szanuje Twoją prywatność i zobowiązuje się do ochrony Twoich danych osobowych. 
          Niniejsza polityka prywatności wyjaśnia, w jaki sposób zbieramy, wykorzystujemy i chronimy Twoje informacje 
          podczas korzystania z naszej platformy.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">2. Dane, które zbieramy</h3>
        <div className="space-y-3 text-muted-foreground">
          <div>
            <h4 className="font-semibold text-foreground mb-1">2.1. Dane podane przez użytkownika</h4>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Imię i nazwisko</li>
              <li>Adres email</li>
              <li>Lokalizacja (opcjonalnie)</li>
              <li>Zdjęcie profilowe (opcjonalnie)</li>
              <li>Informacje w postach i komentarzach</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">2.2. Dane automatycznie zbierane</h4>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Dane o aktywności (posty, wydarzenia, treningi)</li>
              <li>Dane techniczne (typ urządzenia, przeglądarka)</li>
              <li>Dane o użytkowaniu platformy</li>
            </ul>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">3. Jak wykorzystujemy Twoje dane</h3>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-2">
          <li>Zapewnienie i ulepszanie naszych usług</li>
          <li>Personalizacja doświadczeń użytkownika</li>
          <li>Komunikacja z użytkownikami</li>
          <li>Zapewnienie bezpieczeństwa platformy</li>
          <li>Wysyłanie powiadomień i aktualizacji</li>
          <li>Analiza i statystyki użytkowania</li>
        </ul>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">4. Udostępnianie danych</h3>
        <p className="text-muted-foreground leading-relaxed mb-2">
          Nie sprzedajemy Twoich danych osobowych. Możemy udostępniać dane tylko w następujących przypadkach:
        </p>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
          <li>Za Twoją wyraźną zgodą</li>
          <li>Z dostawcami usług wspierającymi platformę</li>
          <li>W celu spełnienia wymogów prawnych</li>
          <li>W przypadku ochrony naszych praw i bezpieczeństwa użytkowników</li>
        </ul>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">5. Bezpieczeństwo danych</h3>
        <p className="text-muted-foreground leading-relaxed">
          Stosujemy odpowiednie środki techniczne i organizacyjne w celu ochrony Twoich danych osobowych 
          przed nieuprawnionym dostępem, utratą, zniszczeniem lub nieautoryzowanym ujawnieniem. 
          Wszystkie dane są szyfrowane podczas przesyłania i przechowywania.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">6. Twoje prawa</h3>
        <p className="text-muted-foreground leading-relaxed mb-2">
          Zgodnie z RODO masz prawo do:
        </p>
        <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
          <li>Dostępu do swoich danych osobowych</li>
          <li>Poprawiania nieprawidłowych danych</li>
          <li>Usunięcia swoich danych</li>
          <li>Ograniczenia przetwarzania danych</li>
          <li>Przenoszenia danych</li>
          <li>Sprzeciwu wobec przetwarzania</li>
          <li>Wycofania zgody w dowolnym momencie</li>
        </ul>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">7. Pliki cookie</h3>
        <p className="text-muted-foreground leading-relaxed">
          Używamy plików cookie i podobnych technologii w celu poprawy funkcjonalności platformy, 
          personalizacji treści oraz analizy ruchu. Możesz zarządzać preferencjami cookie w ustawieniach 
          swojej przeglądarki.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">8. Zmiany w polityce prywatności</h3>
        <p className="text-muted-foreground leading-relaxed">
          Zastrzegamy sobie prawo do aktualizacji niniejszej polityki prywatności. O istotnych zmianach 
          poinformujemy użytkowników za pośrednictwem platformy lub email.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">9. Kontakt</h3>
        <p className="text-muted-foreground leading-relaxed">
          W przypadku pytań dotyczących niniejszej polityki prywatności lub sposobu przetwarzania danych, 
          skontaktuj się z nami pod adresem: <span className="font-semibold text-foreground">privacy@stylesphere.app</span>
        </p>
        <p className="text-muted-foreground mt-2">
          Data ostatniej aktualizacji: <span className="font-semibold text-foreground">1 stycznia 2025</span>
        </p>
      </section>
    </div>
  )
}

function TermsOfServiceContent() {
  return (
    <div className="space-y-6 text-sm">
      <section>
        <h3 className="text-lg font-semibold mb-3">1. Akceptacja warunków</h3>
        <p className="text-muted-foreground leading-relaxed">
          Korzystając z platformy StyleSphere, akceptujesz niniejszy Regulamin. Jeśli nie zgadzasz się 
          z którymkolwiek z postanowień, nie korzystaj z naszych usług.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">2. Opis usługi</h3>
        <p className="text-muted-foreground leading-relaxed">
          StyleSphere to platforma społecznościowa łącząca osoby o wspólnych pasjach i stylach życia, 
          umożliwiająca organizację wydarzeń, znalezienie trenerów oraz uczestnictwo w wyzwaniach sportowych.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">3. Konto użytkownika</h3>
        <div className="space-y-3 text-muted-foreground">
          <div>
            <h4 className="font-semibold text-foreground mb-1">3.1. Rejestracja</h4>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Musisz mieć ukończone 16 lat, aby założyć konto</li>
              <li>Podane informacje muszą być prawdziwe i aktualne</li>
              <li>Jesteś odpowiedzialny za bezpieczeństwo swojego hasła</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">3.2. Odpowiedzialność za konto</h4>
            <p>
              Jesteś odpowiedzialny za wszystkie działania wykonywane przy użyciu Twojego konta. 
              Natychmiast powiadom nas o jakimkolwiek nieautoryzowanym użyciu.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">4. Zasady korzystania</h3>
        <div className="space-y-3 text-muted-foreground">
          <div>
            <h4 className="font-semibold text-foreground mb-1">4.1. Dozwolone działania</h4>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Tworzenie i udostępnianie wartościowych treści</li>
              <li>Organizacja i uczestnictwo w wydarzeniach</li>
              <li>Szacunek wobec innych użytkowników</li>
              <li>Przestrzeganie prawa lokalnego i międzynarodowego</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">4.2. Zakazane działania</h4>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Publikowanie nielegalnych, obraźliwych lub nieodpowiednich treści</li>
              <li>Nękanie, zastraszanie lub dyskryminacja innych</li>
              <li>Podszywanie się pod inne osoby lub organizacje</li>
              <li>Spam, phishing lub inne formy oszustwa</li>
              <li>Naruszanie praw własności intelektualnej</li>
              <li>Próby włamania lub zakłócania działania platformy</li>
            </ul>
          </div>
        </div>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">5. Treści użytkowników</h3>
        <div className="space-y-2 text-muted-foreground">
          <p>
            Pozostajesz właścicielem treści, które publikujesz na platformie. Udzielasz nam jednak 
            niewyłącznej, bezpłatnej licencji na wykorzystanie, modyfikację i wyświetlanie tych treści 
            w celu świadczenia usług.
          </p>
          <p>
            Zastrzegamy sobie prawo do usunięcia treści naruszających niniejszy Regulamin lub przepisy prawa.
          </p>
        </div>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">6. Usługi płatne</h3>
        <p className="text-muted-foreground leading-relaxed">
          Niektóre funkcje platformy mogą wymagać opłat. Szczegóły dotyczące cen, płatności i zwrotów 
          są dostępne w sekcji danej usługi. Płatności są nieodwracalne, chyba że określono inaczej.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">7. Odpowiedzialność</h3>
        <div className="space-y-2 text-muted-foreground">
          <p>
            Platforma jest świadczona "tak jak jest" bez jakichkolwiek gwarancji. Nie ponosimy 
            odpowiedzialności za:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Treści publikowane przez użytkowników</li>
            <li>Szkody wynikające z korzystania lub niemożności korzystania z platformy</li>
            <li>Interakcje między użytkownikami poza platformą</li>
            <li>Tymczasowe awarie lub przerwy w działaniu</li>
          </ul>
        </div>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">8. Zawieszenie i usunięcie konta</h3>
        <p className="text-muted-foreground leading-relaxed">
          Zastrzegamy sobie prawo do zawieszenia lub usunięcia kont naruszających Regulamin, 
          bez wcześniejszego ostrzeżenia. Możesz w każdej chwili usunąć swoje konto w ustawieniach profilu.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">9. Zmiany w regulaminie</h3>
        <p className="text-muted-foreground leading-relaxed">
          Możemy aktualizować niniejszy Regulamin. O istotnych zmianach poinformujemy użytkowników 
          z odpowiednim wyprzedzeniem. Dalsze korzystanie z platformy po wprowadzeniu zmian oznacza 
          ich akceptację.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">10. Prawo właściwe</h3>
        <p className="text-muted-foreground leading-relaxed">
          Niniejszy Regulamin podlega prawu polskiemu. Wszelkie spory będą rozstrzygane przez 
          właściwe sądy w Polsce.
        </p>
      </section>

      <Separator />

      <section>
        <h3 className="text-lg font-semibold mb-3">11. Kontakt</h3>
        <p className="text-muted-foreground leading-relaxed">
          W przypadku pytań dotyczących Regulaminu skontaktuj się z nami pod adresem: 
          <span className="font-semibold text-foreground"> legal@stylesphere.app</span>
        </p>
        <p className="text-muted-foreground mt-2">
          Data ostatniej aktualizacji: <span className="font-semibold text-foreground">1 stycznia 2025</span>
        </p>
      </section>
    </div>
  )
}
