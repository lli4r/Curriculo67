'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import {
  FiArrowLeft, FiEdit2, FiTrash2, FiMail, FiPhone, FiCreditCard,
  FiBriefcase, FiBook, FiStar,
} from 'react-icons/fi'
import { getCurriculoById, deleteCurriculo } from '@/lib/storage'
import { Curriculo } from '@/lib/data'
import { Button, Tag, Card, SectionTitle } from '@/components/ui'

export default function DetalhesCurriculo({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [curriculo, setCurriculo] = useState<Curriculo | null>(null)

  useEffect(() => {
    const c = getCurriculoById(params.id)
    if (!c) { router.push('/sistema/paginas/curriculos'); return }
    setCurriculo(c)
  }, [params.id, router])

  function handleDelete() {
    if (!curriculo) return
    if (!confirm(`Remover o currículo de ${curriculo.nome}?`)) return
    deleteCurriculo(curriculo.id)
    toast.error('Currículo removido.')
    router.push('/sistema/paginas/curriculos')
  }

  if (!curriculo) return (
    <div className="flex items-center justify-center min-h-64">
      <div className="w-8 h-8 border-2 border-blush-300 border-t-blush-500 rounded-full animate-spin" />
    </div>
  )

  const formatPeriodo = (inicio: string, fim: string) => {
    const fmt = (d: string) => {
      if (!d) return 'atual'
      const [y, m] = d.split('-')
      const meses = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']
      return `${meses[parseInt(m) - 1]} ${y}`
    }
    return `${fmt(inicio)} → ${fmt(fim)}`
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Back */}
      <Link
        href="/sistema/paginas/curriculos"
        className="inline-flex items-center gap-2 text-sm text-blush-400 font-semibold hover:text-blush-600 transition-colors mb-8"
      >
        <FiArrowLeft size={14} /> Voltar à lista
      </Link>

      {/* Header card */}
      <Card className="mb-6 fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blush-200 to-blush-400 flex items-center justify-center text-white font-bold text-3xl flex-shrink-0 shadow-sm">
              {curriculo.nome.charAt(0)}
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-blush-800">{curriculo.nome}</h1>
              <p className="text-blush-500 font-semibold">{curriculo.cargoDesejado}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href={`/sistema/paginas/curriculos/${curriculo.id}/editar`}>
              <Button variant="secondary" size="sm">
                <FiEdit2 size={13} /> Editar
              </Button>
            </Link>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              <FiTrash2 size={13} /> Remover
            </Button>
          </div>
        </div>
      </Card>

      {/* Contato */}
      <Card className="mb-6 fade-up fade-up-delay-1">
        <SectionTitle>
          <span className="flex items-center gap-2"><FiMail size={11} /> Contato</span>
        </SectionTitle>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: FiMail, label: 'E-mail', value: curriculo.email },
            { icon: FiPhone, label: 'Telefone', value: curriculo.telefone },
            { icon: FiCreditCard, label: 'CPF', value: curriculo.cpf },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-rose-50 rounded-xl p-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-blush-300 mb-1">{label}</p>
              <div className="flex items-center gap-2">
                <Icon size={13} className="text-blush-400 flex-shrink-0" />
                <p className="text-sm font-semibold text-blush-700 truncate">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Resumo */}
      <Card className="mb-6 fade-up fade-up-delay-2">
        <SectionTitle>Resumo Profissional</SectionTitle>
        <p className="text-sm text-slate-500 leading-relaxed">{curriculo.resumoProfissional}</p>
      </Card>

      {/* Habilidades */}
      <Card className="mb-6 fade-up fade-up-delay-3">
        <SectionTitle>
          <span className="flex items-center gap-2"><FiStar size={11} /> Habilidades</span>
        </SectionTitle>
        <div className="flex flex-wrap gap-2">
          {curriculo.habilidades.map((h) => <Tag key={h}>{h}</Tag>)}
        </div>
      </Card>

      {/* Experiências */}
      <Card className="mb-6 fade-up fade-up-delay-3">
        <SectionTitle>
          <span className="flex items-center gap-2"><FiBriefcase size={11} /> Experiências Profissionais</span>
        </SectionTitle>
        <div className="flex flex-col gap-4">
          {curriculo.experiencias.map((exp, i) => (
            <div key={i} className="border-l-2 border-blush-200 pl-4">
              <div className="flex justify-between items-start gap-2 flex-wrap">
                <div>
                  <p className="font-bold text-blush-800">{exp.cargo}</p>
                  <p className="text-sm text-blush-500 font-semibold">{exp.empresa}</p>
                </div>
                <span className="text-xs text-slate-400 font-medium bg-rose-50 px-2 py-1 rounded-lg whitespace-nowrap">
                  {formatPeriodo(exp.inicio, exp.fim)}
                </span>
              </div>
              {exp.descricao && (
                <p className="text-sm text-slate-500 mt-2 leading-relaxed">{exp.descricao}</p>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Formações */}
      <Card className="fade-up fade-up-delay-4">
        <SectionTitle>
          <span className="flex items-center gap-2"><FiBook size={11} /> Formação Acadêmica</span>
        </SectionTitle>
        <div className="flex flex-col gap-4">
          {curriculo.formacoes.map((f, i) => (
            <div key={i} className="border-l-2 border-blush-200 pl-4">
              <div className="flex justify-between items-start gap-2 flex-wrap">
                <div>
                  <p className="font-bold text-blush-800">{f.curso}</p>
                  <p className="text-sm text-blush-500 font-semibold">{f.instituicao}</p>
                </div>
                <span className="text-xs text-slate-400 font-medium bg-rose-50 px-2 py-1 rounded-lg whitespace-nowrap">
                  {formatPeriodo(f.inicio, f.fim)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
