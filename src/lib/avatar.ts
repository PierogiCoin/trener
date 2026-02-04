export function generateAvatar(name: string, id?: string): string {
  const seed = id || name
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=b6e3f4,c0aede,d1d4f9`
}

export function generateInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function getAvatarColor(name: string): string {
  const colors = [
    'oklch(0.55 0.22 290)',
    'oklch(0.60 0.15 200)',
    'oklch(0.70 0.20 50)',
    'oklch(0.65 0.18 330)',
    'oklch(0.58 0.16 150)',
  ]
  
  const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length
  return colors[index]
}
