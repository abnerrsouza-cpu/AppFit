// Depois do cadastro: oferece um tour pelo app, para a pessoa ver tudo o que tem à mão.
import { t } from '../i18n'
import { Icon } from './Icon'

const PARTS = [
  ['bell', 'Cobrança o dia inteiro, no seu horário'],
  ['dumbbell', 'Treino e dieta dia a dia, com check'],
  ['droplet', 'Controle de água e de besteiras'],
  ['star', 'Projetinho com prazo e previsão de chegada'],
  ['camera', 'Antes e depois e ranking com amigos'],
] as const

export function TourOffer({ onTour, onSkip }: { onTour: () => void; onSkip: () => void }) {
  return (
    <div className="tour-bg" role="dialog" aria-modal="true" aria-label={t('Tour pelo app')}>
      <div className="tour-card">
        <span className="tour-ic">
          <Icon name="star" size={34} />
        </span>
        <h2>{t('Quer um tour pelo app?')}</h2>
        <p>{t('Em 2 minutos você vê tudo o que tem aqui para te ajudar a chegar no seu objetivo.')}</p>
        <ul>
          {PARTS.map(([ic, txt]) => (
            <li key={txt}>
              <Icon name={ic} size={16} /> {t(txt)}
            </li>
          ))}
        </ul>
        <button type="button" className="cta" onClick={onTour}>
          {t('Fazer o tour')}
        </button>
        <button type="button" className="link" onClick={onSkip}>
          {t('Agora não, depois eu vejo')}
        </button>
      </div>
    </div>
  )
}
