'use client'

import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import InputMask from 'react-input-mask'
import { toast } from 'sonner'
import { FiPlus, FiTrash2, FiArrowLeft, FiSave } from 'react-icons/fi'
import { curriculoSchema, CurriculoFormData } from '@/lib/schema'
import { Curriculo } from '@/lib/data'
import { Button, Field, Input, Textarea, Card, SectionTitle } from '@/components/ui'

interface Props {
  defaultValues?: Partial<CurriculoFormData>
  onSubmit: (data: CurriculoFormData) => void
  onBack: () => void
  isEdit?: boolean
}

const emptyExp = { empresa: '', cargo: '', inicio: '', fim: '', descricao: '' }
const emptyForm = { instituicao: '', curso: '', inicio: '', fim: '' }

export default function CurriculoForm({ defaultValues, onSubmit, onBack, isEdit }: Props) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CurriculoFormData>({
    resolver: yupResolver(curriculoSchema),
    defaultValues: {
      nome: '',
      cargoDesejado: '',
      email: '',
      telefone: '',
      cpf: '',
      resumoProfissional: '',
      habilidades: '',
      experiencias: [emptyExp],
      formacoes: [emptyForm],
      ...defaultValues,
    },
  })

  const { fields: expFields, append: addExp, remove: removeExp } = useFieldArray({
    control,
    name: 'experiencias',
  })

  const { fields: frmFields, append: addFrm, remove: removeFrm } = useFieldArray({
    control,
    name: 'formacoes',
  })

  const submit = handleSubmit(
    (data) => { onSubmit(data) },
    () => { toast.error('Corrija os erros antes de salvar.') }
  )

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-blush-400 font-semibold hover:text-blush-600 transition-colors mb-8"
      >
        <FiArrowLeft size={14} /> Voltar
      </button>

      <div className="mb-8 fade-up">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-blush-400 mb-1">
          Formulário
        </p>
        <h1 className="font-display text-3xl font-bold text-blush-800">
          {isEdit ? 'Editar Currículo' : 'Cadastrar Currículo'}
        </h1>
      </div>

      <form onSubmit={submit} noValidate className="flex flex-col gap-6">

        {/* Dados pessoais */}
        <Card className="fade-up">
          <SectionTitle>Dados Pessoais</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Nome Completo" required error={errors.nome?.message}>
              <Input {...register('nome')} error={!!errors.nome} placeholder="Ana Beatriz Souza" />
            </Field>

            <Field label="Cargo Desejado" required error={errors.cargoDesejado?.message}>
              <Input {...register('cargoDesejado')} error={!!errors.cargoDesejado} placeholder="Engenheira de Software" />
            </Field>

            <Field label="E-mail" required error={errors.email?.message}>
              <Input type="email" {...register('email')} error={!!errors.email} placeholder="ana@email.com" />
            </Field>

            <Field label="Telefone" required error={errors.telefone?.message}>
              <Controller
                control={control}
                name="telefone"
                render={({ field }) => (
                  <InputMask mask="(99) 99999-9999" {...field}>
                    {(inputProps: any) => (
                      <Input {...inputProps} error={!!errors.telefone} placeholder="(11) 98765-4321" />
                    )}
                  </InputMask>
                )}
              />
            </Field>

            <Field label="CPF" required error={errors.cpf?.message} className="sm:col-span-1">
              <Controller
                control={control}
                name="cpf"
                render={({ field }) => (
                  <InputMask mask="999.999.999-99" {...field}>
                    {(inputProps: any) => (
                      <Input {...inputProps} error={!!errors.cpf} placeholder="123.456.789-00" />
                    )}
                  </InputMask>
                )}
              />
            </Field>
          </div>
        </Card>

        {/* Perfil */}
        <Card className="fade-up fade-up-delay-1">
          <SectionTitle>Perfil Profissional</SectionTitle>
          <div className="flex flex-col gap-4">
            <Field label="Resumo Profissional" required error={errors.resumoProfissional?.message}>
              <Textarea
                {...register('resumoProfissional')}
                error={!!errors.resumoProfissional}
                placeholder="Descreva sua trajetória, especialidades e objetivos (mín. 20 caracteres)…"
                className="min-h-[100px]"
              />
            </Field>

            <Field label="Habilidades (separe por vírgula)">
              <Input {...register('habilidades')} placeholder="React, Node.js, TypeScript, AWS" />
            </Field>

            <Field label="Foto (upload simulado)">
              <div
                className="border-2 border-dashed border-rose-200 rounded-xl p-5 text-center text-sm text-blush-300 font-medium cursor-pointer hover:border-blush-300 hover:bg-rose-50 transition-colors"
                onClick={() => toast.info('Upload simulado — em produção enviaria para /public.')}
              >
                📷 Clique para selecionar uma imagem
              </div>
            </Field>
          </div>
        </Card>

        {/* Experiências — Field Array */}
        <Card className="fade-up fade-up-delay-2">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle>Experiências Profissionais</SectionTitle>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => addExp(emptyExp)}
            >
              <FiPlus size={13} /> Adicionar
            </Button>
          </div>

          <div className="flex flex-col gap-4">
            {expFields.map((field, i) => (
              <div key={field.id} className="bg-rose-50 rounded-xl p-4 relative">
                <p className="text-[10px] font-bold uppercase tracking-widest text-blush-300 mb-3">
                  Experiência {i + 1}
                </p>
                {expFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeExp(i)}
                    className="absolute top-4 right-4 text-red-400 hover:text-red-600 transition-colors"
                  >
                    <FiTrash2 size={14} />
                  </button>
                )}
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="Empresa" required error={errors.experiencias?.[i]?.empresa?.message}>
                    <Input
                      {...register(`experiencias.${i}.empresa`)}
                      error={!!errors.experiencias?.[i]?.empresa}
                      placeholder="TechCorp"
                    />
                  </Field>
                  <Field label="Cargo" required error={errors.experiencias?.[i]?.cargo?.message}>
                    <Input
                      {...register(`experiencias.${i}.cargo`)}
                      error={!!errors.experiencias?.[i]?.cargo}
                      placeholder="Desenvolvedor Pleno"
                    />
                  </Field>
                  <Field label="Data Início" required error={errors.experiencias?.[i]?.inicio?.message}>
                    <Input
                      type="month"
                      {...register(`experiencias.${i}.inicio`)}
                      error={!!errors.experiencias?.[i]?.inicio}
                    />
                  </Field>
                  <Field label="Data Fim (vazio = atual)">
                    <Input type="month" {...register(`experiencias.${i}.fim`)} />
                  </Field>
                  <Field label="Descrição" className="sm:col-span-2">
                    <Textarea
                      {...register(`experiencias.${i}.descricao`)}
                      placeholder="Descreva suas responsabilidades e conquistas…"
                      className="min-h-[70px]"
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Formações — Field Array */}
        <Card className="fade-up fade-up-delay-3">
          <div className="flex items-center justify-between mb-4">
            <SectionTitle>Formação Acadêmica</SectionTitle>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => addFrm(emptyForm)}
            >
              <FiPlus size={13} /> Adicionar
            </Button>
          </div>

          <div className="flex flex-col gap-4">
            {frmFields.map((field, i) => (
              <div key={field.id} className="bg-rose-50 rounded-xl p-4 relative">
                <p className="text-[10px] font-bold uppercase tracking-widest text-blush-300 mb-3">
                  Formação {i + 1}
                </p>
                {frmFields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeFrm(i)}
                    className="absolute top-4 right-4 text-red-400 hover:text-red-600 transition-colors"
                  >
                    <FiTrash2 size={14} />
                  </button>
                )}
                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="Instituição" required error={errors.formacoes?.[i]?.instituicao?.message}>
                    <Input
                      {...register(`formacoes.${i}.instituicao`)}
                      error={!!errors.formacoes?.[i]?.instituicao}
                      placeholder="USP"
                    />
                  </Field>
                  <Field label="Curso" required error={errors.formacoes?.[i]?.curso?.message}>
                    <Input
                      {...register(`formacoes.${i}.curso`)}
                      error={!!errors.formacoes?.[i]?.curso}
                      placeholder="Ciência da Computação"
                    />
                  </Field>
                  <Field label="Data Início">
                    <Input type="month" {...register(`formacoes.${i}.inicio`)} />
                  </Field>
                  <Field label="Data Fim">
                    <Input type="month" {...register(`formacoes.${i}.fim`)} />
                  </Field>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-3 pb-4">
          <Button type="button" variant="secondary" onClick={onBack}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            <FiSave size={14} />
            {isSubmitting ? 'Salvando…' : isEdit ? 'Salvar Alterações' : 'Cadastrar Currículo'}
          </Button>
        </div>
      </form>
    </div>
  )
}
