import { Sphere } from '@/types'

export const SPHERES: Sphere[] = [
  {
    id: 'running',
    name: 'Bieganie Ultra',
    icon: 'PersonRunning',
    color: 'oklch(0.55 0.22 290)',
    description: 'Dla pasjonatów długodystansowego biegania i ultra maratonów',
    coverImage: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200&h=400&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1483721310020-03333e577078?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 'climbing',
    name: 'Wspinaczka Skałkowa',
    icon: 'Mountain',
    color: 'oklch(0.60 0.15 200)',
    description: 'Społeczność wspinaczy i miłośników gór',
    coverImage: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=1200&h=400&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1486218119243-13883505764c?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 'cycling',
    name: 'Kolarstwo',
    icon: 'Bicycle',
    color: 'oklch(0.70 0.20 50)',
    description: 'Od szosówek po MTB - dla wszystkich cyklistów',
    coverImage: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200&h=400&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 'training',
    name: 'Trening Personalny',
    icon: 'Barbell',
    color: 'oklch(0.62 0.24 25)',
    description: 'Trenerzy personalni, siłownia i trening funkcjonalny',
    coverImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=400&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 'vegan',
    name: 'Dieta Wegańska',
    icon: 'Leaf',
    color: 'oklch(0.65 0.18 130)',
    description: 'Wegański styl życia, przepisy i wymianaDoświadczeń',
    coverImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&h=400&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 'crypto',
    name: 'Crypto Inwestor',
    icon: 'CurrencyBtc',
    color: 'oklch(0.68 0.20 80)',
    description: 'Inwestorzy kryptowalut i blockchain entuzjaści',
    coverImage: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=1200&h=400&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&h=400&fit=crop'
    ]
  },
  {
    id: 'diy',
    name: 'DIY Maker',
    icon: 'Hammer',
    color: 'oklch(0.58 0.16 30)',
    description: 'Twórcy, majsterkowicze i projektanci DIY'
  },
  {
    id: 'fighter',
    name: 'Sports Walki',
    icon: 'Lightning',
    color: 'oklch(0.50 0.20 15)',
    description: 'Sztuki walki, boks, MMA i samoobrona'
  },
  {
    id: 'yoga',
    name: 'Yoga & Wellness',
    icon: 'Heart',
    color: 'oklch(0.72 0.15 340)',
    description: 'Praktykujący yogę i dbający o wellness'
  }
]

export const BADGES = {
  verified_expert: { name: 'Zweryfikowany Ekspert', icon: 'Seal', color: 'oklch(0.70 0.20 50)', description: 'Potwierdzony ekspert w swojej dziedzinie' },
  community_leader: { name: 'Lider Społeczności', icon: 'Crown', color: 'oklch(0.55 0.22 290)', description: 'Aktywny lider i inspiracja dla społeczności' },
  early_adopter: { name: 'Wczesny Użytkownik', icon: 'Rocket', color: 'oklch(0.60 0.15 200)', description: 'Jeden z pierwszych członków StyleSphere' },
  event_organizer: { name: 'Organizator Wydarzeń', icon: 'CalendarCheck', color: 'oklch(0.65 0.18 130)', description: 'Organizuje wspaniałe wydarzenia dla społeczności' },
  master_trainer: { name: 'Mistrz Tras', icon: 'MapPin', color: 'oklch(0.68 0.20 80)', description: 'Ekspert w treningach i osiąganiu celów' }
}
