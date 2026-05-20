import * as yup from 'yup'

const experienciaSchema = yup.object({
  empresa: yup.string().required('Empresa é obrigatória'),
  cargo: yup.string().required('Cargo é obrigatório'),
  inicio: yup.string().required('Data de início é obrigatória'),
  fim: yup.string().optional().default(''),
  descricao: yup.string().optional().default(''),
})

const formacaoSchema = yup.object({
  instituicao: yup.string().required('Instituição é obrigatória'),
  curso: yup.string().required('Curso é obrigatório'),
  inicio: yup.string().optional().default(''),
  fim: yup.string().optional().default(''),
})

export const curriculoSchema = yup.object({
  nome: yup
    .string()
    .required('Nome é obrigatório')
    .min(3, 'Nome deve ter pelo menos 3 caracteres'),
  cargoDesejado: yup.string().required('Cargo desejado é obrigatório'),
  email: yup
    .string()
    .required('E-mail é obrigatório')
    .email('Informe um e-mail válido'),
  telefone: yup
    .string()
    .required('Telefone é obrigatório')
    .test('telefone-valido', 'Telefone inválido', (val) => {
      if (!val) return false
      return val.replace(/\D/g, '').length >= 10
    }),
  cpf: yup
    .string()
    .required('CPF é obrigatório')
    .test('cpf-valido', 'CPF deve ter 11 dígitos', (val) => {
      if (!val) return false
      return val.replace(/\D/g, '').length === 11
    }),
  resumoProfissional: yup
    .string()
    .required('Resumo profissional é obrigatório')
    .min(20, 'Resumo deve ter pelo menos 20 caracteres'),
  habilidades: yup.string().optional().default(''),
  experiencias: yup
    .array(experienciaSchema)
    .min(1, 'Adicione ao menos uma experiência')
    .required(),
  formacoes: yup
    .array(formacaoSchema)
    .min(1, 'Adicione ao menos uma formação')
    .required(),
})

export type CurriculoFormData = yup.InferType<typeof curriculoSchema>
