// Cartão de besteiras na tela Hoje: quantas hoje e atalho para anotar.
import { cleanStreak, junkCount } from '../besteiras'
import { t } from '../i18n'
import type { AppState } from '../store'
import { Icon } from './Icon'

export function JunkCard({ s, onOpen }: { s: AppState; onOpen: () => void }) {
  const n = junkCount(s)
  const clean = cleanStreak(s)
  return (
    <button type="button" className={`card junk-card ${n ? 'dirty' : 'clean'}`} onClick={onOpen}>
      <span className="junk-emoji">{n ? '🍔' : '🥗'}</span>
      <span className="junk-txt">
        <small>{t('Besteiras hoje')}</small>
        <b>{n === 0 ? t('Zero. Dia limpo') : n === 1 ? t('1 besteira') : t('{n} besteiras', { n })}</b>
        <span>{n === 0 ? (clean > 1 ? t('{n} dias limpos seguidos', { n: clean }) : t('Comeu besteira? Anote aqui')) : t('Toque para ver ou anotar')}</span>
      </span>
      <Icon name="chevR" size={18} />
    </button>
  )
}
