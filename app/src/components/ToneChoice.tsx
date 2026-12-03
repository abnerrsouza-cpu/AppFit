// Escolha do jeito das cobranças: Normal, Sargento ou Puto da vida (xinga tudo).
import { t } from '../i18n'
import type { Tone } from '../store'

export const TONE_OPTS: { id: Tone; name: string; desc: string; ex: string }[] = [
  { id: 'treinador', name: 'Normal', desc: 'Direto, sem enrolação', ex: '"Treino às 19h. Gente disciplinada não negocia com a preguiça."' },
  { id: 'sargento', name: 'Sargento', desc: 'Duro. Só pra quem aguenta', ex: '"Levanta. Ninguém vai fazer por você. Sem desculpa."' },
  { id: 'puto', name: 'Puto da vida', desc: 'Xinga tudo. Sem filtro nenhum', ex: '"Vai treinar, caralho. Desculpa não queima gordura."' },
]

export const TONE_KEY = 'sd:tone'

export function ToneChoice({ value, onChange }: { value?: Tone; onChange: (t: Tone) => void }) {
  return (
    <div className="tone-pick col">
      {TONE_OPTS.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} className={`tone tone-${o.id} ${value === o.id ? 'on' : ''}`} onClick={() => onChange(o.id)}>
          <b>{t(o.name)}</b>
          <small>{t(o.desc)}</small>
          <em>{t(o.ex)}</em>
        </button>
      ))}
    </div>
  )
}
