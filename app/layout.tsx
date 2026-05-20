import type { Metadata } from 'next'
import { Nunito, Playfair_Display } from 'next/font/google'
import { Toaster } from 'sonner'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CV67 — Sistema de Gestão',
  description: 'Sistema moderno de gestão de currículos profissionais.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${playfair.variable}`}>
      <body className="bg-rose-50 text-slate-800 font-sans min-h-screen flex flex-col">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              fontFamily: 'var(--font-nunito)',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '600',
            },
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
