export default function Footer() {
  return (
    <footer className="border-t border-rose-100 bg-white/60 py-6 mt-12">
      <div className="max-w-5xl mx-auto px-6 text-center text-sm text-blush-400 font-medium">
        © {new Date().getFullYear()} CV67 — Sistema de Gestão de Currículos
        <span className="mx-2 text-blush-200">·</span>
        Desenvolvido por <span className="text-blush-500 font-bold">Gabrielly Luísa da Silva de Queiroz</span>
      </div>
    </footer>
  )
}
