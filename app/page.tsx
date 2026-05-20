import Link from 'next/link'
import { FiFileText, FiSearch, FiCheckCircle, FiArrowRight, FiUsers } from 'react-icons/fi'

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">

      {/* Hero */}
      <section className="text-center mb-24 fade-up">
        <div className="inline-flex items-center gap-2 bg-blush-100 text-blush-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
          <FiUsers size={12} />
          Sistema de Gestão de Currículos
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-bold text-blush-800 leading-tight mb-6 tracking-tight">
          Encontre os melhores<br />
          <span className="text-blush-400">talentos</span> com facilidade
        </h1>

        <p className="text-slate-500 text-lg max-w-lg mx-auto mb-10 leading-relaxed">
          Cadastre, visualize e gerencie currículos profissionais em um só lugar.
          Rápido, organizado e bonito.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/sistema/paginas/curriculos"
            className="inline-flex items-center gap-2 bg-blush-400 text-white font-bold px-8 py-4 rounded-2xl hover:bg-blush-500 transition-all duration-200 active:scale-95 shadow-md hover:shadow-lg text-base"
          >
            Ver Currículos <FiArrowRight />
          </Link>
          <Link
            href="/sistema/paginas/curriculos/novo"
            className="inline-flex items-center gap-2 bg-white text-blush-600 font-bold px-8 py-4 rounded-2xl border border-blush-200 hover:bg-blush-50 transition-all duration-200 active:scale-95 text-base"
          >
            Cadastrar Novo
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid sm:grid-cols-3 gap-6">
        {[
          {
            icon: FiSearch,
            title: 'Busca em tempo real',
            desc: 'Filtre candidatos por nome ou cargo instantaneamente. Sem recarregar a página.',
            delay: 'fade-up-delay-1',
          },
          {
            icon: FiCheckCircle,
            title: 'Validação inteligente',
            desc: 'Formulários com validação de CPF, e-mail, campos obrigatórios e máscaras automáticas.',
            delay: 'fade-up-delay-2',
          },
          {
            icon: FiFileText,
            title: 'Formulário dinâmico',
            desc: 'Adicione múltiplas experiências e formações acadêmicas com um clique.',
            delay: 'fade-up-delay-3',
          },
        ].map(({ icon: Icon, title, desc, delay }) => (
          <div
            key={title}
            className={`bg-white rounded-2xl border border-rose-100 p-6 hover:shadow-md transition-shadow fade-up ${delay}`}
          >
            <div className="w-10 h-10 bg-blush-100 rounded-xl flex items-center justify-center mb-4">
              <Icon className="text-blush-500" size={18} />
            </div>
            <h3 className="font-bold text-blush-800 mb-2">{title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      {/* CTA banner */}
      <section className="mt-16 bg-gradient-to-br from-blush-400 to-blush-500 rounded-3xl p-10 text-white text-center fade-up fade-up-delay-4">
        <h2 className="font-display text-3xl font-bold mb-3">Pronto para começar?</h2>
        <p className="text-blush-100 mb-6 text-sm">Cadastre o primeiro currículo agora mesmo.</p>
        <Link
          href="/sistema/paginas/curriculos/novo"
          className="inline-flex items-center gap-2 bg-white text-blush-600 font-bold px-7 py-3 rounded-xl hover:bg-blush-50 transition-all active:scale-95 text-sm"
        >
          Cadastrar Currículo <FiArrowRight size={14} />
        </Link>
      </section>
    </div>
  )
}
