import { useState } from 'react'
import { skillsById } from './content'
import { useProgress } from './state/store'
import { Hud } from './ui/Hud'
import { SkillPanel } from './ui/SkillPanel'
import { ExerciseView } from './ui/ExerciseView'
import { LessonView } from './ui/lesson/LessonView'
import { QuestMap } from './ui/map/QuestMap'

export function App() {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null)
  const [activeExerciseId, setActiveExerciseId] = useState<string | null>(null)
  const [lessonOpen, setLessonOpen] = useState(false)
  const passed = useProgress((s) => s.passed)

  const selectedSkill = selectedSkillId ? (skillsById.get(selectedSkillId) ?? null) : null
  const activeIndex = selectedSkill?.exercises.findIndex((e) => e.id === activeExerciseId) ?? -1
  const activeExercise = activeIndex >= 0 ? (selectedSkill?.exercises[activeIndex] ?? null) : null
  const nextExercise =
    selectedSkill && activeIndex >= 0 ? (selectedSkill.exercises[activeIndex + 1] ?? null) : null

  return (
    <div className="app">
      <QuestMap
        selectedSkillId={selectedSkillId}
        onSelectSkill={(skillId) => {
          setSelectedSkillId(skillId)
          setActiveExerciseId(null)
          setLessonOpen(false)
        }}
      />
      <Hud />
      {selectedSkill && (
        <SkillPanel
          skill={selectedSkill}
          onClose={() => setSelectedSkillId(null)}
          onOpenExercise={setActiveExerciseId}
          onOpenLesson={() => setLessonOpen(true)}
        />
      )}
      {selectedSkill && lessonOpen && !activeExercise && (
        <LessonView
          skill={selectedSkill}
          onClose={() => setLessonOpen(false)}
          onBeginTrials={() => {
            setLessonOpen(false)
            const next = selectedSkill.exercises.find((e) => !(e.id in passed)) ?? selectedSkill.exercises[0]
            setActiveExerciseId(next.id)
          }}
        />
      )}
      {selectedSkill && activeExercise && (
        <ExerciseView
          key={activeExercise.id}
          skill={selectedSkill}
          exercise={activeExercise}
          onClose={() => setActiveExerciseId(null)}
          onNext={nextExercise ? () => setActiveExerciseId(nextExercise.id) : null}
        />
      )}
    </div>
  )
}
