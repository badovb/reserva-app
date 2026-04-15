import { useTheme } from '../hooks/useTheme'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-md border border-slate-500 px-3 py-2 text-sm hover:bg-slate-200 dark:hover:bg-slate-800"
    >
      Tema: {theme === 'dark' ? 'Escuro' : 'Claro'}
    </button>
  )
}

export default ThemeToggle
