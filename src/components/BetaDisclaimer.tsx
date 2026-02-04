import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Info, Download, Upload } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'

export function BetaDisclaimer() {
  const [isVisible, setIsVisible] = useState(() => {
    const dismissed = localStorage.getItem('beta-disclaimer-dismissed')
    return dismissed !== 'true'
  })

  const handleDismiss = () => {
    localStorage.setItem('beta-disclaimer-dismissed', 'true')
    setIsVisible(false)
  }

  const handleExportData = () => {
    try {
      const allData: Record<string, any> = {}
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key) {
          try {
            const value = localStorage.getItem(key)
            allData[key] = value ? JSON.parse(value) : value
          } catch {
            allData[key] = localStorage.getItem(key)
          }
        }
      }

      const dataStr = JSON.stringify(allData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `stylesphere-backup-${new Date().toISOString().split('T')[0]}.json`
      link.click()
      URL.revokeObjectURL(url)

      toast.success('Dane wyeksportowane!', {
        description: 'Zapisz plik w bezpiecznym miejscu'
      })
    } catch (error) {
      toast.error('Błąd eksportu', {
        description: 'Nie udało się wyeksportować danych'
      })
    }
  }

  const handleImportData = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string)
          
          Object.entries(data).forEach(([key, value]) => {
            localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
          })

          toast.success('Dane zaimportowane!', {
            description: 'Odśwież stronę aby zobaczyć zmiany'
          })
          
          setTimeout(() => {
            window.location.reload()
          }, 2000)
        } catch (error) {
          toast.error('Błąd importu', {
            description: 'Nieprawidłowy format pliku'
          })
        }
      }
      reader.readAsText(file)
    }
    
    input.click()
  }

  if (!isVisible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="fixed top-0 left-0 right-0 z-50 p-2 sm:p-4"
      >
        <Card className="max-w-4xl mx-auto border-2 border-yellow-500/50 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 shadow-xl">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-500 flex items-center justify-center">
                  <Info size={24} weight="bold" className="text-white" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base sm:text-lg text-yellow-900 dark:text-yellow-100 mb-1">
                  ⚠️ Wersja BETA - Dane przechowywane lokalnie
                </h3>
                
                <div className="text-xs sm:text-sm text-yellow-800 dark:text-yellow-200 space-y-2">
                  <p className="leading-relaxed">
                    StyleSphere działa obecnie w <strong>trybie testowym</strong>. Twoje dane są przechowywane 
                    <strong> wyłącznie w przeglądarce</strong> (localStorage).
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-2 mt-3 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="text-red-600 dark:text-red-400">✗</span>
                      <span>Brak synchronizacji między użytkownikami</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-red-600 dark:text-red-400">✗</span>
                      <span>Dane mogą być utracone po wyczyszczeniu cache</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-600 dark:text-green-400">✓</span>
                      <span>Idealne do testowania funkcji</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-600 dark:text-green-400">✓</span>
                      <span>Możesz eksportować/importować dane</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-yellow-300 dark:border-yellow-700">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleExportData}
                      className="text-xs bg-white dark:bg-yellow-950 border-yellow-400"
                    >
                      <Download size={14} className="mr-1" weight="bold" />
                      Exportuj dane
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleImportData}
                      className="text-xs bg-white dark:bg-yellow-950 border-yellow-400"
                    >
                      <Upload size={14} className="mr-1" weight="bold" />
                      Importuj dane
                    </Button>

                    <div className="ml-auto text-xs text-yellow-700 dark:text-yellow-300 flex items-center">
                      <Info size={14} className="mr-1" />
                      Pełna wersja wkrótce!
                    </div>
                  </div>
                </div>
              </div>

              <Button
                size="sm"
                variant="ghost"
                onClick={handleDismiss}
                className="flex-shrink-0 text-yellow-900 hover:bg-yellow-200 dark:text-yellow-100 dark:hover:bg-yellow-900"
              >
                <X size={20} weight="bold" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
