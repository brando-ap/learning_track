import { displayStreak, levelFromXp } from '../domain/progress'
import { useProgress } from '../state/store'

export function Hud() {
  const xp = useProgress((s) => s.xp)
  const streak = useProgress((s) => s.streak)
  const reset = useProgress((s) => s.reset)
  const adminMode = useProgress((s) => s.adminMode)
  const toggleAdminMode = useProgress((s) => s.toggleAdminMode)
  const { level, intoLevel, needed } = levelFromXp(xp)
  const streakDays = displayStreak(streak)

  return (
    <>
      <header className="hud">
        <div className="hud-brand">
          <h1>The JavaScript Quest</h1>
          <span className="hud-subtitle">a learning game</span>
        </div>
        <div className="hud-stats">
          {adminMode && (
            <span className="admin-chip" title="Every Skill is browsable; nothing is recorded">
              ⚙ Admin view — nothing records
            </span>
          )}
          <div className="hud-level" title={`${xp} XP total`}>
            <span className="hud-level-sigil">
              <span>{level}</span>
            </span>
            <div className="hud-xp">
              <div className="hud-xp-label">
                Level {level} · {intoLevel} / {needed} XP
              </div>
              <div className="hud-xp-track">
                <div className="hud-xp-fill" style={{ width: `${Math.round((intoLevel / needed) * 100)}%` }} />
              </div>
            </div>
          </div>
          <div className={`hud-streak ${streakDays > 0 ? 'is-lit' : ''}`} title="Days in a row with a green run">
            <span className="hud-streak-flame" aria-hidden>
              🔥
            </span>
            <span className="hud-streak-count">{streakDays}</span>
          </div>
        </div>
      </header>
      <div className="corner-tools">
        <button className={`admin-toggle ${adminMode ? 'is-on' : ''}`} onClick={toggleAdminMode}>
          {adminMode ? 'Admin view: on' : 'Admin view: off'}
        </button>
        <button
          className="reset-link"
          onClick={() => {
            if (window.confirm('Begin anew? All progress, XP, and streaks will be erased.')) reset()
          }}
        >
          Begin anew
        </button>
      </div>
    </>
  )
}
