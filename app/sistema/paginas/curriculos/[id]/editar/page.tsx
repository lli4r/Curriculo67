'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { getCurriculoById, updateCurriculo } from '@/lib/storage'
import { Curriculo } from '@/lib/data'
import { CurriculoFormData } from '@/lib/schema'
import CurriculoForm from '@/components/CurriculoForm'

export default function EditarCurriculo({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [curriculo, setCurriculo] = useState<Curriculo | null>(null)

  useEffect(() => {
    const c = getCurriculoById(params.id)
    if (!c) { router.push('/sistema/paginas/curriculos'); return }
    setCurriculo(c)
  }, [params.id, router])

  function handleSubmit(data: CurriculoFormData) {
    const habilidades = data.habilidades
      ? data.habilidades.split(',').map((h) => h.trim()).filter(Boolean)
      : []

    updateCurriculo(params.id, {
      nome: data.nome,
      cargoDesejado: data.cargoDesejado,
      email: data.email,
      telefone: data.telefone,
      cpf: data.cpf,
      resumoProfissional: data.resumoProfissional,
      habilidades,
      experiencias: data.experiencias,
      formacoes: data.formacoes,
    })

    toast.success('Currículo atualizado com sucesso!')
    router.push(`/sistema/paginas/curriculos/${params.id}`)
  }

  if (!curriculo) return (
    <div className="flex items-center justify-center min-h-64">
      <div className="w-8 h-8 border-2 border-blush-300 border-t-blush-500 rounded-full animate-spin" />
    </div>
  )

  const defaultValues = {
    ...curriculo,
    habilidades: curriculo.habilidades.join(', '),
  }

  return (
    <CurriculoForm
      defaultValues={defaultValues}
      onSubmit={handleSubmit}
      onBack={() => router.push(`/sistema/paginas/curriculos/${curriculo.id}`)}
      isEdit
    />
  )
}
