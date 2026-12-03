// Aba de besteiras: toca no que comeu fora do plano. Meta: zero. Mostra o dia e a semana.
import { Icon } from '../components/Icon'
import { Info } from '../components/Info'
import { JUNK, addJunk, cleanStreak, junkCount, junkInfo, junkLog, removeJunk } from '../besteiras'
import { t, weekdayShort } from '../i18n'
import { type AppState, today, weekDays, ymd } from '../store'

export function Besteiras({ s, onBack }: { s: AppState; onBack: () => void }) {
  const key = today()
  const n = junkCount(s)
  const log = junkLog(s)
  const clean = cleanStreak(s)
  const days = weekDays()
  const counts = days.map((d) => ({ d, k: ymd(d), n: junkCount(s, ymd(d)) }))
  const weekTotal = counts.reduce((a, c) => a + c.n, 0)
  const cleanDays = counts.filter((c) => c.k <= key && c.n === 0).length
  const max = Math.max(3, ...counts.map((c) => c.n))
  return (
    <div className="screen bst">
      <div className="sheet-h">
        <button type="button" className="round-btn" onClick={onBack} aria-label={t('Voltar')}>
          <Icon name="back" />
        </button>
        <span className="eyebrow">{t('Dieta')}</span>
      </div>
      <h1 className="ttl">
        {t('Controle de besteiras')}
        <Info text={t('Comeu algo fora do plano? Toque no que foi. Ninguém vê além de você. A meta é zero, mas anotar com sinceridade já é metade do caminho.')} />
      </h1>

      <section className={`card bst-hero ${n === 0 ? 'clean' : 'dirty'}`}>
        <span className="bst-n">{n}</span>
        <div>
          <b>{n === 0 ? t('Nenhuma besteira hoje') : n === 1 ? t('1 besteira hoje') : t('{n} besteiras hoje', { n })}</b>
          <small>{n === 0 ? (clean > 1 ? t('{n} dias limpos seguidos. Segue assim.', { n: clean }) : t('Dia limpo até agora. Segue assim.')) : t('Anotou, assumiu. Agora a próxima refeição é do plano.')}</small>
        </div>
      </section>

      <p className="ttl hint">{t('O que você comeu fora do plano?')}</p>
      <div className="bst-grid">
        {JUNK.map((j) => (
          <button key={j.kind} type="button" className="card bst-it" onClick={() => addJunk(j.kind)}>
            <span className="bst-emoji">{j.emoji}</span>
            <small>{t(j.label)}</small>
          </button>
        ))}
      </div>

      <section className="card block">
        <h2 className="ttl">{t('Hoje')}</h2>
        {log.length === 0 ? (
          <p className="muted">{t('Nada anotado. Que continue assim.')}</p>
        ) : (
          <ul className="ag-log">
            {log
              .map((e, i) => ({ e, i }))
              .reverse()
              .map(({ e, i }) => (
                <li key={i}>
                  <span className="ag-ic bst-ic">{junkInfo(e.kind).emoji}</span>
                  <span>
                    <b>{t(junkInfo(e.kind).label)}</b>
                    <small>{e.at}</small>
                  </span>
                  <span />
                  <button type="button" className="ag-del" onClick={() => removeJunk(key, i)} aria-label={t('Remover')}>
                    <Icon name="x" size={14} />
                  </button>
                </li>
              ))}
          </ul>
        )}
      </section>

      <section className="card block">
        <div className="block-h">
          <h2 className="ttl">{t('Esta semana')}</h2>
          <small className="muted">{t('{a} dias limpos · {b} besteiras', { a: cleanDays, b: weekTotal })}</small>
        </div>
        <div className="dt-bars">
          {counts.map((c) => (
            <div key={c.k} className={`dt-col ${c.k === key ? 'now' : ''}`}>
              <span className="dt-v">{c.n || (c.k <= key ? '✓' : '')}</span>
              <span className="dt-bar">
                <span className={c.n ? 'bst-bad' : ''} style={{ height: `${(c.n / max) * 100}%` }} />
              </span>
              <small>{weekdayShort(c.d.getDay())}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
