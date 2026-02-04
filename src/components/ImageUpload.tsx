import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Image, X } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ImageUploadProps {
  onImageSelect: (imageUrl: string) => void
  onImageRemove: () => void
  imageUrl?: string
}

export function ImageUpload({ onImageSelect, onImageRemove, imageUrl }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | undefined>(imageUrl)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Wybierz plik graficzny')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Zdjęcie jest za duże (max 5MB)')
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      const result = reader.result as string
      setPreview(result)
      onImageSelect(result)
    }
    reader.readAsDataURL(file)
  }

  const handleRemove = () => {
    setPreview(undefined)
    onImageRemove()
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-2">
      {preview ? (
        <div className="relative group">
          <img 
            src={preview} 
            alt="Preview" 
            className="w-full h-48 object-cover rounded-lg"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleRemove}
          >
            <X size={18} />
          </Button>
        </div>
      ) : (
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileSelect}
          />
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => fileInputRef.current?.click()}
          >
            <Image size={18} className="mr-2" />
            Dodaj zdjęcie
          </Button>
        </>
      )}
    </div>
  )
}
