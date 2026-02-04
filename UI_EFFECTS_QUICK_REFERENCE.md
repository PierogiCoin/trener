# 🎨 StyleSphere - UI Effects Quick Reference

## 🚀 Najczęściej Używane Kombinacje

### Premium Card
```jsx
<div className="luxury-card card-hover stagger-fade-in">
  <div className="p-6">
    Content
  </div>
</div>
```

### Interactive Button
```jsx
<button className="premium-button magnetic-hover btn-scale">
  Click Me
</button>
```

### Hero Section
```jsx
<section className="aurora-bg particle-bg min-h-screen">
  <h1 className="gradient-text-animated text-6xl font-bold">
    Welcome to StyleSphere
  </h1>
</section>
```

### Modal/Dialog
```jsx
<div className="frosted-glass depth-4 rounded-2xl p-8 animate-scale-in">
  <div className="space-y-4">
    {/* Content */}
  </div>
</div>
```

### Product Grid
```jsx
<div className="grid grid-cols-3 gap-6 stagger-scale">
  {products.map(p => (
    <div key={p.id} className="sphere-card perspective-card">
      {/* Product */}
    </div>
  ))}
</div>
```

## 📦 Efekty według Kategorii

### Karty & Kontenery
| Klasa | Efekt | Użycie |
|-------|-------|--------|
| `luxury-card` | Premium glass card z wielowarstwowym cieniem | Cards, panels |
| `frosted-glass` | Ultra-smooth frosted glass | Overlays, modals |
| `sphere-card` | 3D interactive card z glow | Feature cards |
| `card-hover` | Subtle lift na hover | List items |
| `glass-effect` | Animated glass morphism | Headers, nav |

### Przyciski
| Klasa | Efekt | Użycie |
|-------|-------|--------|
| `premium-button` | Ripple + shimmer effect | Primary actions |
| `btn-scale` | Scale animation | All buttons |
| `magnetic-hover` | Mouse tracking effect | Interactive elements |
| `neon-glow` | Pulsating glow | CTAs, alerts |
| `pulsing-ring` | Expanding ring | Notifications |

### Animacje Wejścia
| Klasa | Efekt | Timing |
|-------|-------|--------|
| `animate-fade-in` | Fade up | 0.5s |
| `animate-slide-up` | Slide from bottom | 0.6s |
| `animate-slide-in` | Slide from right | 0.5s |
| `animate-scale-in` | Scale bounce | 0.4s |
| `animate-bounce-in` | Elastic bounce | 0.6s |
| `animate-rotate-in` | Rotate + scale | 0.5s |

### Stagger Animations
| Klasa | Efekt | Dla |
|-------|-------|-----|
| `stagger-fade-in` | Sequential fade | Listy |
| `stagger-slide-up` | Sequential slide | Gridy |
| `stagger-scale` | Sequential scale | Product grids |

### Backgrounds
| Klasa | Efekt | Użycie |
|-------|-------|--------|
| `aurora-bg` | Northern lights effect | Hero sections |
| `particle-bg` | Drifting dots | Full page |
| `gradient-mesh` | Multi-gradient overlay | Sections |
| `holographic` | Shifting metallic sheen | Premium areas |

### Tekst
| Klasa | Efekt | Użycie |
|-------|-------|--------|
| `text-gradient` | Static gradient | Headings |
| `gradient-text-animated` | Flowing gradient | Hero text |
| `text-shadow-sm/md/lg` | Text depth | Headings |

### Specjalne Efekty
| Klasa | Efekt | Użycie |
|-------|-------|--------|
| `parallax-float` | Floating motion | Icons, illustrations |
| `perspective-card` | 3D tilt on hover | Product cards |
| `morphing-border` | Border-radius transition | Interactive cards |
| `slide-reveal` | Curtain reveal | Hero images |
| `interactive-3d` | Z-axis transform | Feature blocks |

### Cienie (Depth System)
| Klasa | Wysokość | Użycie |
|-------|----------|--------|
| `depth-1` | 1-2px | Subtle elevation |
| `depth-2` | 2-8px | Cards |
| `depth-3` | 8-24px | Dialogs |
| `depth-4` | 16-48px | Dropdowns |
| `depth-5` | 24-64px | Maximum elevation |

### Utilities
| Klasa | Efekt | Użycie |
|-------|-------|--------|
| `custom-scrollbar` | Branded scrollbar | Containers |
| `no-scrollbar` | Hidden scrollbar | Full-width |
| `smooth-scroll` | Smooth scrolling | Main containers |
| `selection-highlight` | Themed text selection | Body/containers |

## 🎯 Kombinacje według Use Case

### Landing Page Hero
```jsx
<section className="aurora-bg particle-bg min-h-screen flex items-center justify-center">
  <div className="container mx-auto px-4">
    <div className="stagger-slide-up space-y-8">
      <h1 className="gradient-text-animated text-6xl font-bold">
        StyleSphere
      </h1>
      <p className="text-2xl text-muted-foreground animate-fade-in">
        Znajdź swoją sferę
      </p>
      <button className="premium-button magnetic-hover neon-glow">
        Rozpocznij
      </button>
    </div>
  </div>
</section>
```

### Feature Grid
```jsx
<div className="grid grid-cols-3 gap-8 stagger-scale">
  {features.map(feature => (
    <div key={feature.id} className="sphere-card perspective-card p-8">
      <div className="parallax-float mb-4">
        <Icon size={48} />
      </div>
      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
      <p className="text-muted-foreground">{feature.description}</p>
    </div>
  ))}
</div>
```

### Product Card
```jsx
<div className="luxury-card card-hover holographic">
  <div className="aspect-square bg-gradient-to-br from-primary to-secondary rounded-t-xl slide-reveal">
    <img src={product.image} alt={product.name} />
  </div>
  <div className="p-6 space-y-4">
    <h3 className="text-xl font-bold">{product.name}</h3>
    <p className="text-muted-foreground">{product.description}</p>
    <div className="flex items-center justify-between">
      <span className="text-2xl font-bold gradient-text-animated">
        ${product.price}
      </span>
      <button className="premium-button magnetic-hover">
        Kup teraz
      </button>
    </div>
  </div>
</div>
```

### Modal Dialog
```jsx
<Dialog>
  <DialogContent className="frosted-glass depth-4 border-0 animate-scale-in">
    <DialogHeader className="stagger-fade-in">
      <DialogTitle className="text-2xl gradient-text-animated">
        Premium Feature
      </DialogTitle>
      <DialogDescription>
        Unlock amazing capabilities
      </DialogDescription>
    </DialogHeader>
    <div className="space-y-4 stagger-slide-up">
      {/* Content */}
    </div>
    <DialogFooter>
      <Button className="premium-button magnetic-hover">
        Confirm
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Navigation Bar
```jsx
<nav className="luxury-card sticky top-0 z-50 depth-2">
  <div className="container mx-auto px-4 py-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 premium-button">
        <Logo />
        <span className="gradient-text-animated font-bold text-xl">
          StyleSphere
        </span>
      </div>
      <div className="flex items-center gap-4">
        {navItems.map((item, i) => (
          <button
            key={item.id}
            className="premium-button magnetic-hover"
            style={{ '--delay': i }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  </div>
</nav>
```

### Call-to-Action Section
```jsx
<section className="aurora-bg py-24">
  <div className="container mx-auto px-4">
    <div className="frosted-glass depth-3 rounded-3xl p-12 text-center">
      <div className="stagger-slide-up space-y-6">
        <h2 className="text-5xl font-bold gradient-text-animated">
          Ready to Start?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Join thousands of users already experiencing the future
        </p>
        <div className="flex gap-4 justify-center">
          <button className="premium-button neon-glow magnetic-hover pulsing-ring">
            Get Started Free
          </button>
          <button className="premium-button magnetic-hover">
            Learn More
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Dashboard Card
```jsx
<div className="luxury-card card-hover">
  <div className="p-6 space-y-4">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-semibold">Statistics</h3>
      <div className="parallax-float">
        <TrendingUp className="text-primary" />
      </div>
    </div>
    <div className="stagger-fade-in space-y-2">
      {stats.map(stat => (
        <div key={stat.id} className="flex items-center justify-between">
          <span className="text-muted-foreground">{stat.label}</span>
          <span className="font-bold gradient-text-animated">
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  </div>
</div>
```

## ⚡ Performance Tips

### DO ✅
- Combine 2-3 related effects
- Use stagger animations for lists
- Apply depth system consistently
- Use GPU-accelerated properties (transform, opacity)
- Test on mobile devices

### DON'T ❌
- Stack more than 3-4 heavy effects
- Use backdrop-filter excessively
- Animate expensive properties (width, height)
- Forget accessibility (prefers-reduced-motion)
- Ignore mobile performance

## 🎨 Color Variables

Use these in combination with effects:

```jsx
// Gradient backgrounds
className="bg-gradient-to-br from-primary via-secondary to-accent"

// Text gradients
className="gradient-text-animated"

// Glow effects (use with CSS variables)
style={{ '--glow-color': 'oklch(0.55 0.22 290)' }}
```

## 📱 Responsive Considerations

```jsx
// Desktop: Full effects
<div className="hidden lg:block sphere-card perspective-card holographic">

// Mobile: Simplified
<div className="lg:hidden card-hover animate-fade-in">

// Adaptive
<div className="luxury-card lg:perspective-card hover:scale-105 lg:hover:scale-100">
```

## 🎯 Accessibility

Always include:

```jsx
// For animations
<div className="animate-fade-in" role="group" aria-live="polite">

// For interactive elements
<button 
  className="premium-button magnetic-hover"
  aria-label="Descriptive label"
>

// Respect user preferences (CSS handles this automatically)
```

---

**Szybki start**: Skopiuj kombinacje, dostosuj do swoich potrzeb, ciesz się efektami! ✨
