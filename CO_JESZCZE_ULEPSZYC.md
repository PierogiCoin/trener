# Co jeszcze ulepszyć – StyleSphere

Priorytetyzowana lista ulepszeń: od szybkich po większe zmiany.

---

## Szybkie (ok. 15–30 min)

### 1. Skróty klawiaturowe
**Gdzie:** `App.tsx` – rozszerzyć `handleKeyDown` (obecnie tylko Cmd/Ctrl+K).

- **Cmd/Ctrl + N** → nowy post (przejście na feed + otwarcie CreatePost jeśli możliwe).
- **Cmd/Ctrl + E** → nowe wydarzenie (`setShowEventDialog(true)`).
- **Escape** → zamknięcie Command Palette / otwartych modali (jeśli jeszcze nie wszędzie).

### 2. Toasty przy akcjach
**Gdzie:** `App.tsx` – przy handlerach.

- Dołączenie do wydarzenia → `toast.success('Dołączyłeś do wydarzenia', { action: { label: 'Szczegóły', onClick: () => openDetails(id) } })`.
- Nowy follower → toast z linkiem do profilu.
- Nowy komentarz pod postem użytkownika → toast z „Zobacz”.

### 3. Loading na przyciskach
**Gdzie:** wszędzie, gdzie jest async (np. publikacja posta, dołączenie do wydarzenia, rezerwacja).

- `const [isSubmitting, setIsSubmitting] = useState(false)`.
- W handlerze: `setIsSubmitting(true)` w try/finally `setIsSubmitting(false)`.
- Przycisk: `disabled={isSubmitting}`, ewentualnie tekst „Publikowanie…” / „Rezerwuję…”.

### 4. EmptyState – lepszy wygląd
**Gdzie:** `src/components/EmptyState.tsx`.

- Dodać klasy: `luxury-card`, `border-dashed`, `depth-2`, `smooth-corners`.
- Opcjonalnie: większa ikona, delikatny gradient w tle lub `gradient-mesh`.

### 5. LoadingFallback – spójność z brandem
**Gdzie:** `src/components/LoadingFallback.tsx`.

- Zastąpić zwykły `animate-spin` animacją „pulsu” lub delikatnego bounce (np. `animate-pulse` na ikonie Sparkle).
- Dodać klasę `text-primary` i ewentualnie mały gradient na ikonie.

---

## Średnie (1–2 h)

### 6. Skip link (accessibility)
**Gdzie:** `App.tsx` – na początku głównego layoutu.

```tsx
<a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 ...">
  Przejdź do treści
</a>
```
Oraz `id="main-content"` na głównym kontenerze treści.

### 7. Skeleton screens zamiast „Ładowanie…”
**Gdzie:** miejsca z lazy load (Marketplace, TrainerDashboard, BadgeCollection) oraz feed/wydarzenia.

- Użyć istniejącego `LoadingSkeletons` / `SkeletonCard` tam, gdzie to możliwe.
- Dodać skeleton dla listy postów (3–4 karty z placeholderami).

### 8. Focus po zamknięciu modala
**Gdzie:** Dialog/Modal – po zamknięciu przywracać focus na przycisk/element, który otworzył modal (focus trap jest w Radix, warto upewnić się, że focus return jest ustawiony).

### 9. Strona błędu (ErrorFallback)
**Gdzie:** `ErrorFallback.tsx`.

- W produkcji nie pokazywać `error.message` w UI (tylko w DEV).
- Dodać krótki, przyjazny komunikat + „Spróbuj ponownie” i „Odśwież stronę”.
- Zachować obecny wygląd (luxury-card, premium-button).

### 10. Emoji / krótkie reakcje w postach
**Gdzie:** `CreatePost.tsx` (lub komponent reakcji).

- Opcja A: przycisk z podstawowym zestawem emoji (bez zewnętrznej biblioteki).
- Opcja B: `emoji-picker-react` dla pełnego pickera w CreatePost.

---

## Większe (pół dnia+)

### 11. Paginacja / infinite scroll
**Gdzie:** feed, lista wydarzeń, lista użytkowników.

- Limit np. 20 elementów na „stronę”, przycisk „Załaduj więcej” lub Intersection Observer.
- Zmniejszy to początkowy rozmiar danych i poprawi odczucie szybkości.

### 12. Zdjęcia w postach
**Gdzie:** Supabase Storage + `CreatePost` + `Post.tsx`.

- Bucket `post-images`, upload w CreatePost, wyświetlanie w Post (już jest ImageUpload – podłączyć do API/Supabase).

### 13. Zapisane posty (bookmarki)
**Gdzie:** nowy stan `savedPostIds`, przycisk „Zapisz” na karcie posta, zakładka „Zapisane” w menu.

### 14. Kalendarz wydarzeń
**Gdzie:** widok „Wydarzenia” – dodać widok tygodnia/miesiąca (np. `react-day-picker` lub prosty kalendarz grid).

### 15. Lepsze powiadomienia
- Prośba o zezwolenie na powiadomienia przeglądarki (Web Notifications API).
- Toast przy nowych wiadomościach / zaproszeniach (jeśli jeszcze nie ma).

---

## Już dobre – tylko dopilnować

- **Reduced motion** – w `index.css` jest `@media (prefers-reduced-motion)` – upewniać się, że nowe animacje też to respektują.
- **Command Palette** – Cmd+K działa; rozszerzyć o skróty (pkt 1).
- **Dark mode** – działa; nowe komponenty powinny używać zmiennych CSS (np. `--background`, `--foreground`).
- **Responsywność** – mobile-first; nowe widoki testować na wąskim viewporcie.

---

## Propozycja kolejności

1. **Szybkie:** skróty klawiaturowe (1) + toasty (2) + loading na przyciskach (3).
2. **Szybkie UI:** EmptyState (4) + LoadingFallback (5).
3. **Średnie:** skip link (6) + skeleton screens (7) + ErrorFallback w prod (9).
4. **Większe:** według potrzeb – zdjęcia w postach (12) i zapisane posty (13) dają duży zysk przy umiarkowanym nakładzie.

Jeśli wskażesz numer(y) z listy, mogę rozpisać konkretne zmiany w plikach (diff / snippet).
