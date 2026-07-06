import type { Skill } from '../../domain/types'
import { useProgress } from '../../state/store'
import { renderPrompt } from '../prompt'
import { TryIt } from './TryIt'
import { VizRenderer } from './viz'

export function LessonView({
  skill,
  onClose,
  onBeginTrials,
}: {
  skill: Skill
  onClose: () => void
  onBeginTrials: () => void
}) {
  const markLessonRead = useProgress((s) => s.markLessonRead)
  const adminMode = useProgress((s) => s.adminMode)

  const finish = () => {
    markLessonRead(skill.id)
    onBeginTrials()
  }

  return (
    <div className="tome-backdrop" role="dialog" aria-modal="true" aria-label={`${skill.title} lesson`}>
      <div className="tome tome-lesson">
        <header className="tome-header">
          <div>
            <span className="tome-eyebrow">{skill.title} · The Scroll</span>
            <h2>{skill.title}</h2>
          </div>
          <div className="tome-header-right">
            <button className="btn btn-quiet" onClick={onClose}>
              Return to map
            </button>
          </div>
        </header>

        <div className="tome-body lesson-body">
          {skill.lesson.map((section, i) => {
            switch (section.kind) {
              case 'prose':
                return (
                  <p key={i} className="lesson-prose">
                    {renderPrompt(section.body)}
                  </p>
                )
              case 'code':
                return (
                  <figure key={i} className="lesson-code">
                    {section.caption && <figcaption>{renderPrompt(section.caption)}</figcaption>}
                    <pre>{section.code}</pre>
                    {section.output && (
                      <div className="lesson-code-output">
                        <span className="console-title">It prints</span>
                        <pre>{section.output.join('\n')}</pre>
                      </div>
                    )}
                  </figure>
                )
              case 'tryit':
                return (
                  <div key={i}>
                    {section.caption && <p className="lesson-prose">{renderPrompt(section.caption)}</p>}
                    <TryIt initialCode={section.code} />
                  </div>
                )
              case 'viz':
                return <VizRenderer key={i} viz={section.viz} />
            }
          })}
        </div>

        <footer className="tome-pass">
          <span className="tome-pass-text">
            {adminMode ? '⚙ Admin view — reading is not recorded.' : 'The scroll ends. The trials await.'}
          </span>
          <button className="btn btn-primary" onClick={finish}>
            To the trials →
          </button>
        </footer>
      </div>
    </div>
  )
}
