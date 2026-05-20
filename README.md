# CV67 — Sistema de Gestão de Currículos

Sistema web desenvolvido com Next.js para cadastro, listagem e gestão de currículos profissionais.

## 🛠 Stack Técnica

- **Framework:** Next.js 14 (App Router)
- **Estilização:** Tailwind CSS
- **Formulários:** React Hook Form + Yup (validação)
- **Máscaras:** React Input Mask (CPF e Telefone)
- **Feedback:** Sonner (toasts)
- **Ícones:** React Icons
- **Linguagem:** TypeScript

## 🚀 Como rodar o projeto

### 1. Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (já vem com o Node)

### 2. Instalar dependências

```bash
npm install
```

### 3. Rodar em modo desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
curriculos-pro/
├── app/
│   ├── layout.tsx                          # Layout raiz (Header, Footer, Toaster)
│   ├── page.tsx                            # Home / Landing page
│   ├── globals.css                         # Estilos globais
│   └── sistema/paginas/curriculos/
│       ├── page.tsx                        # Lista de currículos
│       ├── novo/page.tsx                   # Cadastro de novo currículo
│       └── [id]/
│           ├── page.tsx                    # Detalhes do currículo
│           └── editar/page.tsx             # Edição do currículo
├── components/
│   ├── Header.tsx                          # Cabeçalho com nav e active state
│   ├── Footer.tsx                          # Rodapé
│   ├── CurriculoForm.tsx                   # Formulário dinâmico reutilizável
│   └── ui.tsx                              # Componentes base (Button, Input, Field…)
├── lib/
│   ├── data.ts                             # Tipos e dados mockados
│   ├── storage.ts                          # Funções de localStorage
│   └── schema.ts                           # Schema Yup de validação
└── README.md
```

## ✅ Funcionalidades Implementadas

- [x] Persistência mockada via `localStorage`
- [x] Validação completa com Yup (campos obrigatórios, e-mail, CPF, tamanho mínimo)
- [x] Máscaras de entrada para CPF e Telefone
- [x] Feedback visual via Sonner (toast de sucesso e erro)
- [x] Formulário dinâmico com Field Arrays (experiências e formações)
- [x] Busca em tempo real com debounce por Nome ou Cargo
- [x] Active state visual no menu de navegação
- [x] Botões com hover, focus-visible e disabled
- [x] Toast com descrição do erro específico do Yup
- [x] Upload de foto simulado
- [x] Design responsivo (mobile, tablet, desktop)
