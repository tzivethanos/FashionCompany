export type Category = 'women' | 'men' | 'kids'

export interface Image {
  id: string
  category: Category
  url: string
  storage_path: string
  alt: string
  display_order: number
  created_at: string
}

export interface HoursEntry {
  days: string
  shortDays: string
  indices: number[]
  slots: string[]
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}

export interface UploadFile {
  file: File
  id: string
  status: 'pending' | 'uploading' | 'success' | 'error'
  progress: number
  error?: string
}
