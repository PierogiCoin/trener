import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Warning, ArrowClockwise } from "@phosphor-icons/react";

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export const ErrorFallback = ({ error, resetErrorBoundary }: ErrorFallbackProps) => {
  if (import.meta.env.DEV) {
    console.error('Application Error:', error);
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md luxury-card depth-4">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center gap-2">
            <Warning size={20} weight="fill" />
            Błąd aplikacji
          </CardTitle>
          <CardDescription>
            Wystąpił nieoczekiwany błąd podczas działania aplikacji. Poniżej znajdują się szczegóły błędu.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-card border rounded-lg p-4">
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Szczegóły błędu:</h3>
            <pre className="text-xs text-destructive bg-muted/50 p-3 rounded border overflow-auto max-h-32">
              {error.message}
            </pre>
          </div>
          
          <Button 
            onClick={resetErrorBoundary} 
            className="w-full premium-button"
            variant="default"
          >
            <ArrowClockwise size={16} className="mr-2" />
            Spróbuj ponownie
          </Button>
          
          <Button 
            onClick={() => window.location.reload()} 
            className="w-full"
            variant="outline"
          >
            Odśwież stronę
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
