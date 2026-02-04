import { Toaster as Sonner } from 'sonner'

export function Toaster() {
  return (
    <Sonner
      position="top-right"
      expand={false}
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast: 'luxury-card elevated-3 border-l-4 animate-fade-in smooth-corners backdrop-blur-strong',
          title: 'font-semibold text-base',
          description: 'text-sm opacity-90 leading-relaxed',
          actionButton: 'premium-button bg-primary text-primary-foreground hover:bg-primary/90 smooth-corners',
          cancelButton: 'bg-muted text-muted-foreground hover:bg-muted/80 smooth-corners',
          closeButton: 'bg-background hover:bg-muted transition-all smooth-corners',
          success: 'border-l-green-500 bg-green-50 dark:bg-green-950/20',
          error: 'border-l-red-500 bg-red-50 dark:bg-red-950/20',
          warning: 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-950/20',
          info: 'border-l-blue-500 bg-blue-50 dark:bg-blue-950/20',
        },
        duration: 5000,
      }}
    />
  )
}
