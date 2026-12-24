import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

// Light/dark switch for the header. Same purpose as the main site's ThemeToggle (aaawebsite/src/components/theme-toggle.tsx).
export default function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useTheme()
  const dark = theme === 'dark'
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark theme" title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      className={`relative flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded border-[1.5px] border-[#35268F] bg-[#F4F3FB]/60 text-[#35268F] transition-colors hover:bg-[#35268F] hover:text-white ${className}`}>
      <Sun size={16} className={`absolute transition-all duration-300 ${dark ? 'rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
      <Moon size={16} className={`absolute transition-all duration-300 ${dark ? 'rotate-0 scale-100' : '-rotate-90 scale-0'}`} />
    </button>
  )
}
