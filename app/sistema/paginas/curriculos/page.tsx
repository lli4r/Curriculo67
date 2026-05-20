'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { FiSearch, FiPlusCircle, FiTrash2, FiEye, FiUser } from 'react-icons/fi'
import { getCurriculos, deleteCurriculo } from '@/lib/storage'
import { Curriculo } from '@/lib/data'
import { Button, Tag } from '@/components/ui'

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export default function ListaCurriculos() {
  const [curriculos, setCurriculos] = useState<Curriculo[]>([])
  const [search, setSearch] = useState('')
  const [filterField, setFilterField] = useState<'nome' | 'cargoDesejado'>('nome')
  const debouncedSearch = useDebounce(search, 300)

  useEffect(() => {
    setCurriculos(getCurriculos())
  }, [])

  const filtered = useMemo(() => {
    if (!debouncedSearch.trim()) return curriculos
    return curriculos.filter((c) =>
      c[filterField].toLowerCase().includes(debouncedSearch.toLowerCase())
    )
  }, [curriculos, debouncedSearch, filterField])

  function handleDelete(id: string, nome: string) {
    if (!confirm(`Remover o currículo de ${nome}?`)) return
    deleteCurriculo(id)
    setCurriculos(getCurriculos())
    toast.error(`Currículo de ${nome} removido.`)
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 fade-up">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blush-400 mb-1">
            Sistema
          </p>
          <h1 className="font-display text-3xl font-bold text-blush-800">
            Lista de Currículos
          </h1>
        </div>
        <Link href="/sistema/paginas/curriculos/novo">
          <Button size="md">
            <FiPlusCircle size={15} />
            Novo Currículo
          </Button>
        </Link>
      </div>

      {/* Search bar */}
      <div className="flex gap-3 mb-8 fade-up fade-up-delay-1">
        <div className="relative flex-1">
          <FiSearch
            className="absolute left-4 top-1/2 -translate-y-1/2 text-blush-300"
            size={16}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Buscar por ${filterField === 'nome' ? 'nome' : 'cargo'}…`}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-rose-200 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blush-200 focus:border-blush-400 placeholder:text-slate-300 transition-all"
          />
        </div>
        <select
          value={filterField}
          onChange={(e) => setFilterField(e.target.value as 'nome' | 'cargoDesejado')}
          className="px-4 py-2.5 rounded-xl border border-rose-200 bg-white text-sm font-semibold text-blush-600 focus:outline-none focus:ring-2 focus:ring-blush-200 transition-all"
        >
          <option value="nome">Nome</option>
          <option value="cargoDesejado">Cargo</option>
        </select>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-24 fade-up">
          <div className="w-16 h-16 bg-blush-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FiUser className="text-blush-300" size={28} />
          </div>
          <p className="text-slate-400 font-medium">Nenhum currículo encontrado.</p>
          <Link href="/sistema/paginas/curriculos/novo" className="mt-4 inline-block">
            <Button variant="ghost" size="sm">Cadastrar o primeiro →</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((c, i) => (
            <div
              key={c.id}
              className={`bg-white rounded-2xl border border-rose-100 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md hover:border-blush-200 transition-all duration-200 fade-up`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-center gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blush-200 to-blush-400 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  {c.nome.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-blush-800">{c.nome}</p>
                  <p className="text-sm text-blush-500 font-semibold">{c.cargoDesejado}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{c.email}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 sm:items-center">
                {c.habilidades.slice(0, 3).map((h) => (
                  <Tag key={h}>{h}</Tag>
                ))}
                {c.habilidades.length > 3 && (
                  <span className="text-xs text-blush-400 font-semibold">
                    +{c.habilidades.length - 3}
                  </span>
                )}
              </div>

              <div className="flex gap-2 flex-shrink-0">
                <Link href={`/sistema/paginas/curriculos/${c.id}`}>
                  <Button variant="secondary" size="sm">
                    <FiEye size={13} />
                    Ver
                  </Button>
                </Link>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(c.id, c.nome)}
                >
                  <FiTrash2 size={13} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
