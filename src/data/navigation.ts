
export interface NavigationItem {
  name: string
  path: string
}

export const navigation: NavigationItem[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Research', path: '/research' },
  { name: 'Publications', path: '/publications' },
  { name: 'Projects', path: '/projects' },
  { name: 'Teaching', path: '/teaching' },
  { name: 'CV', path: '/cv' },
  { name: 'Contact', path: '/contact' },
]