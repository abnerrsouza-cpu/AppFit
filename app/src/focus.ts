// Modo foco: em dia de treino ainda não feito, o app esconde o resto e puxa a pessoa para treinar.
import { type AppState, hasTrainPlan, today, workoutFor } from './store'

export function trainLocked(s: AppState) {
  if (!s.onboarded || s.demo || s.firstRun) return false
  const p = s.profile
  const hasPlan = hasTrainPlan(p)
  if (hasPlan && !workoutFor(p, new Date())) return false // dia de descanso
  const c = s.checks[today()] || {}
  const log = s.daily[today()]
  if (c.train || c.gym || log) return false
  // marcou horário de treino: libera o app até o horário (com 30 min de folga); passou e não foi, bloqueia de novo
  const at = s.trainAt?.[today()]
  if (at) {
    const [h, m] = at.split(':').map(Number)
    const now = new Date()
    if (now.getHours() * 60 + now.getMinutes() <= h * 60 + m + 30) return false
  }
  return true
}
