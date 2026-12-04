// Cartão de besteiras na tela Hoje, no mesmo jeito do cartão de água: número grande, atalhos e link.
import { addJunk, cleanStreak, junkCount, junkInfo } from '../besteiras'
import { t } from '../i18n'
import type { AppState } from '../store'
import { Icon } from './Icon'

const QUICK = ['lanche', 'doce', 'refri'] as const

export function JunkCard({ s, onOpen }: { s: AppState; onOpen: () => void }) {
  const n = junkCount(s)
  const clean = cleanStreak(s)
  return (
    <section className={`card junk ${n ? 'dirty' : 'clean'}`}>
      <button type="button" className="water-open" onClick={onOpen}>
        <small className="water-k">{t('Besteiras hoje')}</small>
        <span className="water-n">
          <b>{n}</b> <span>{n === 0 ? t('meta: zero') : n === 1 ? t('besteira') : t('besteiras')}</span>
        </span>
      </button>
      <small className="water-sub">
        {n === 0 ? (clean > 1 ? t('{n} dias limpos seguidos. Segue assim.', { n: clean }) : t('Dia limpo até agora. Segue assim.')) : t('Anotou, assumiu. Agora a próxima refeição é do plano.')}
      </small>
      <div className="water-btns">
        {QUICK.map((k) => (
          <button key={k} type="button" onClick={() => addJunk(k)}>
            <span className="junk-q">{junkInfo(k).emoji}</span> {t(junkInfo(k).label)}
          </button>
        ))}
      </div>
      <button type="button" className="water-undo" onClick={onOpen}>
        {t('Ver controle de besteiras')} <Icon name="arrow" size={14} />
      </button>
    </section>
  )
}
