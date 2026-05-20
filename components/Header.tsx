'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiFileText, FiPlusCircle, FiHome } from 'react-icons/fi'

const navItems = [
  { href: '/', label: 'Início', icon: FiHome },
  { href: '/sistema/paginas/curriculos', label: 'Currículos', icon: FiFileText },
  { href: '/sistema/paginas/curriculos/novo', label: 'Cadastrar', icon: FiPlusCircle },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-rose-100 shadow-sm">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-blush-400 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <FiFileText className="text-white" size={16} />
          </div>
          <span className="font-display font-bold text-lg text-blush-700 tracking-tight">
            CV<span className="text-blush-400">67</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive =
              href === '/'
                ? pathname === '/'
                : pathname.startsWith(href)

            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200
                  ${
                    isActive
                      ? 'bg-blush-100 text-blush-700'
                      : 'text-slate-500 hover:bg-rose-50 hover:text-blush-600'
                  }
                `}
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
