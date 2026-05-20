import { Curriculo, CURRICULOS_MOCK } from './data'

const KEY = 'curriculos_pro_data'

export function getCurriculos(): Curriculo[] {
  if (typeof window === 'undefined') return CURRICULOS_MOCK
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(CURRICULOS_MOCK))
      return CURRICULOS_MOCK
    }
    return JSON.parse(raw)
  } catch {
    return CURRICULOS_MOCK
  }
}

export function saveCurriculos(curriculos: Curriculo[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(curriculos))
}

export function getCurriculoById(id: string): Curriculo | undefined {
  return getCurriculos().find((c) => c.id === id)
}

export function addCurriculo(curriculo: Omit<Curriculo, 'id'>): Curriculo {
  const all = getCurriculos()
  const novo: Curriculo = { ...curriculo, id: Date.now().toString() }
  saveCurriculos([...all, novo])
  return novo
}

export function updateCurriculo(id: string, data: Omit<Curriculo, 'id'>): Curriculo {
  const all = getCurriculos()
  const updated: Curriculo = { ...data, id }
  saveCurriculos(all.map((c) => (c.id === id ? updated : c)))
  return updated
}

export function deleteCurriculo(id: string): void {
  const all = getCurriculos()
  saveCurriculos(all.filter((c) => c.id !== id))
}
