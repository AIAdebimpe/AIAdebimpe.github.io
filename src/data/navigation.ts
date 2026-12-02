
export interface NavigationItem {
  name: string
  path: string
}

export const navigation: NavigationItem[] = [
  { name: 'About', path: '/' },
  { name: 'Research', path: '/research' },
  { name: 'Publications', path: '/publications' },
  { name: 'Projects', path: '/projects' },
  { name: 'Teaching', path: '/teaching' },
]