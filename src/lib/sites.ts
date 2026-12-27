import { Gamepad2, Globe, GraduationCap, Languages } from 'lucide-react'
export const sites = [
  {
    key: 'pow',
    name: 'POW! ARCADE',
    url: 'https://ppgs8903.github.io/pow-arcade/',
    tint: 'bg-tint-peach',
    icon: Gamepad2,
  },
  {
    key: 'logic',
    name: 'LogicOracly',
    url: 'https://ppgs8903.github.io/LogicOraclyOrganizer/',
    tint: 'bg-tint-lavender',
    icon: Globe,
  },
  {
    key: 'postlingo',
    name: 'PostLingo',
    url: 'https://ppgs8903.github.io/postlingo/',
    tint: 'bg-tint-sky',
    icon: Languages,
  },
  {
    key: 'self',
    name: 'Certfolio',
    url: 'https://ppgs8903.github.io/certfolio/',
    tint: 'bg-tint-mint',
    icon: GraduationCap,
  },
] as const
export const externalSites = [
  { name: 'POW! ARCADE', url: 'https://ppgs8903.github.io/pow-arcade/' },
  { name: 'LogicOracly', url: 'https://ppgs8903.github.io/LogicOraclyOrganizer/' },
  { name: 'PostLingo', url: 'https://ppgs8903.github.io/postlingo/' },
  { name: 'GitHub', url: 'https://github.com/ppgs8903' },
]
