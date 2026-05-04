import type { Category, HoursEntry } from './types'

export const SITE = {
  name: 'FAShiON',
  tagline: 'enjoy shopping',
  location: 'Lefkimmi, Corfu, Greece',
  phone: '2662024742',
  email: 'Info@fashioncompany.gr',
  mapsUrl: 'https://maps.app.goo.gl/3qtCoukXBuJhgSEW6',
  facebookUrl: 'https://www.facebook.com/fashionlefkimmi/',
}

export const CATEGORIES: { id: Category; label: string; description: string }[] = [
  { id: 'women', label: 'WOMEN', description: 'Elegant pieces for the modern woman' },
  { id: 'men', label: 'MEN', description: 'Sharp tailoring, timeless style' },
  { id: 'kids', label: 'KIDS', description: 'Comfort meets style for every adventure' },
]

export const HOURS: HoursEntry[] = [
  { days: 'Monday', shortDays: 'Mon', indices: [1], slots: ['09:00 – 14:30'] },
  { days: 'Tuesday', shortDays: 'Tue', indices: [2], slots: ['09:00 – 14:00', '17:30 – 21:00'] },
  { days: 'Wednesday', shortDays: 'Wed', indices: [3], slots: ['09:00 – 14:30'] },
  { days: 'Thursday', shortDays: 'Thu', indices: [4], slots: ['09:00 – 14:00', '17:30 – 21:00'] },
  { days: 'Saturday', shortDays: 'Sat', indices: [6], slots: ['09:00 – 14:30'] },
  { days: 'Friday', shortDays: 'Fri', indices: [5], slots: ['Closed'] },
  { days: 'Sunday', shortDays: 'Sun', indices: [0], slots: ['Closed'] },
]

export const HERO_IMAGES = ['/hero-1.jpg', '/hero-2.jpg']
