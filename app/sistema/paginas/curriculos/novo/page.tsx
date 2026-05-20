'use client'

import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { addCurriculo } from '@/lib/storage'
import { CurriculoFormData } from '@/lib/schema'
import CurriculoForm from '@/components/CurriculoForm'

export default function NovoCurriculo() {
  const router = useRouter()

  function handleSubmit(data: CurriculoFormData) {
    const habilidades = data.habilidades
      ? data.habilidades.split(',').map((h) => h.trim()).filter(Boolean)
      : []

    addCurriculo({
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

    toast.success('Currículo cadastrado com sucesso! 🎉')
    router.push('/sistema/paginas/curriculos')
  }

  return (
    <CurriculoForm
      onSubmit={handleSubmit}
      onBack={() => router.push('/sistema/paginas/curriculos')}
    />
  )
}
