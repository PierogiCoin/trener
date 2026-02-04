import { Separator } from '@/components/ui/separator'
import { Sparkle, Heart } from '@phosphor-icons/react'

interface FooterProps {
  onShowPrivacy?: () => void
  onShowTerms?: () => void
}

export function Footer({ onShowPrivacy, onShowTerms }: FooterProps = {}) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t bg-card mt-12">
      <div className="w-full max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg energy-gradient flex items-center justify-center">
                <Sparkle size={18} weight="fill" className="text-white" />
              </div>
              <h3 className="font-bold text-lg">StyleSphere</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Platforma łącząca ludzi o wspólnych pasjach i stylach życia
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-sm">O nas</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Znajdź swoją sferę zainteresowań</li>
              <li>Poznawaj ludzi z okolicy</li>
              <li>Organizuj wspólne wydarzenia</li>
              <li>Rozwijaj swoje pasje</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Funkcje</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Inteligentne matchowanie</li>
              <li>Trenerzy personalni</li>
              <li>Wyzwania i osiągnięcia</li>
              <li>Ranking społeczności</li>
            </ul>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} StyleSphere. Wszelkie prawa zastrzeżone.</p>
          
          <div className="flex gap-4">
            {onShowTerms && (
              <button onClick={onShowTerms} className="hover:text-foreground transition-colors underline">
                Regulamin
              </button>
            )}
            {onShowPrivacy && (
              <button onClick={onShowPrivacy} className="hover:text-foreground transition-colors underline">
                Polityka prywatności
              </button>
            )}
          </div>
          
          <p className="flex items-center gap-1">
            Stworzone z <Heart size={14} weight="fill" className="text-red-500" /> dla społeczności
          </p>
        </div>
      </div>
    </footer>
  )
}
