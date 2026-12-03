// Controle de besteiras: como a água, mas ao contrário. Cada toque é uma besteira comida. Meta: zero.
import { toast } from './components/Toast'
import { t } from './i18n'
import { type AppState, addDays, setState, today, ymd } from './store'

export const JUNK = [
  { kind: 'lanche', emoji: '🍔', label: 'Lanche' },
  { kind: 'pizza', emoji: '🍕', label: 'Pizza' },
  { kind: 'pastel', emoji: '🥟', label: 'Pastel' },
  { kind: 'salgado', emoji: '🥐', label: 'Salgado' },
  { kind: 'batata', emoji: '🍟', label: 'Batata frita' },
  { kind: 'chips', emoji: '🥔', label: 'Chips' },
  { kind: 'bolacha', emoji: '🍪', label: 'Bolacha' },
  { kind: 'doce', emoji: '🍫', label: 'Doce' },
  { kind: 'sorvete', emoji: '🍦', label: 'Sorvete' },
  { kind: 'refri', emoji: '🥤', label: 'Refrigerante' },
  { kind: 'alcool', emoji: '🍺', label: 'Bebida alcoólica' },
  { kind: 'outro', emoji: '🍩', label: 'Outra besteira' },
] as const

export const junkInfo = (kind: string) => JUNK.find((j) => j.kind === kind) ?? JUNK[JUNK.length - 1]
export const junkLog = (s: AppState, day = today()) => s.junk?.[day] ?? []
export const junkCount = (s: AppState, day = today()) => junkLog(s, day).length

/** Dias seguidos sem besteira, contando de ontem para trás (hoje entra se ainda está limpo). */
export function cleanStreak(s: AppState) {
  let n = 0
  let d = new Date()
  if (junkCount(s) > 0) return 0
  for (let i = 0; i < 365; i++) {
    const k = ymd(d)
    if (junkCount(s, k) > 0) break
    if (k < (s.profile.startDate || k)) break
    n++
    d = addDays(d, -1)
  }
  return n
}

export function addJunk(kind: string) {
  const n = new Date()
  const at = `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}`
  const key = today()
  setState((x) => ({ ...x, junk: { ...(x.junk || {}), [key]: [...(x.junk?.[key] || []), { at, kind }] } }))
  toast(t('Anotado: {x}', { x: t(junkInfo(kind).label).toLowerCase() }), t('Anotar é ser honesto. Agora volta pro plano.'))
}

export function removeJunk(day: string, index: number) {
  setState((x) => ({ ...x, junk: { ...(x.junk || {}), [day]: (x.junk?.[day] || []).filter((_, i) => i !== index) } }))
}
