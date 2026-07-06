import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Line, OrbitControls, Stars, useCursor } from '@react-three/drei'
import * as THREE from 'three'
import { skills, skillsById } from '../../content'
import type { Skill } from '../../domain/types'
import { skillProgress, skillStatus, type SkillStatus } from '../../domain/unlock'
import { useProgress } from '../../state/store'

/** Gentle rolling ground with a mountain rim far from the course. */
function terrainHeight(x: number, z: number): number {
  const rolling = Math.sin(x * 0.11) * Math.cos(z * 0.13) * 0.8 + Math.sin(x * 0.045 + z * 0.06) * 1.1
  const distance = Math.hypot(x - 6, z - 10)
  const rim = Math.max(0, distance - 48) * 0.28
  return rolling + Math.min(rim * rim * 0.2, 16)
}

/** Deterministic RNG so the scenery is identical every visit. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Terrain() {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(220, 180, 80, 64)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, terrainHeight(pos.getX(i), pos.getZ(i)))
    }
    geo.computeVertexNormals()
    return geo
  }, [])
  return (
    <mesh geometry={geometry} position={[6, 0, 10]}>
      <meshStandardMaterial color="#1b3c31" flatShading />
    </mesh>
  )
}

function Scenery() {
  const items = useMemo(() => {
    const random = mulberry32(20260705)
    const trees: { x: number; z: number; h: number; s: number }[] = []
    const rocks: { x: number; z: number; s: number; r: number }[] = []
    const clearOfSites = (x: number, z: number) =>
      skills.every(({ position: [sx, sz] }) => Math.hypot(x - sx, z - sz) > 6.5)
    let guard = 0
    while (trees.length < 110 && guard++ < 900) {
      const x = (random() - 0.5) * 124 + 6
      const z = (random() - 0.5) * 100 + 10
      if (!clearOfSites(x, z) || terrainHeight(x, z) > 2.6) continue
      trees.push({ x, z, h: 1.6 + random() * 2.2, s: 0.7 + random() * 0.8 })
    }
    guard = 0
    while (rocks.length < 34 && guard++ < 400) {
      const x = (random() - 0.5) * 128 + 6
      const z = (random() - 0.5) * 104 + 10
      if (!clearOfSites(x, z) || terrainHeight(x, z) > 3) continue
      rocks.push({ x, z, s: 0.3 + random() * 0.8, r: random() * Math.PI })
    }
    return { trees, rocks }
  }, [])

  return (
    <group>
      {items.trees.map((tree, i) => {
        const y = terrainHeight(tree.x, tree.z)
        return (
          <group key={`t${i}`} position={[tree.x, y, tree.z]} scale={tree.s}>
            <mesh position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.14, 0.2, 1, 5]} />
              <meshStandardMaterial color="#4a382a" flatShading />
            </mesh>
            <mesh position={[0, 1 + tree.h / 2, 0]}>
              <coneGeometry args={[0.9, tree.h, 6]} />
              <meshStandardMaterial color="#25604a" flatShading />
            </mesh>
          </group>
        )
      })}
      {items.rocks.map((rock, i) => {
        const y = terrainHeight(rock.x, rock.z)
        return (
          <mesh key={`r${i}`} position={[rock.x, y + rock.s * 0.3, rock.z]} rotation={[0, rock.r, 0]} scale={rock.s}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#46565e" flatShading />
          </mesh>
        )
      })}
    </group>
  )
}

function PathEdges({ statuses }: { statuses: Map<string, SkillStatus> }) {
  const edges = useMemo(() => {
    const list: { key: string; points: [number, number, number][]; toId: string }[] = []
    for (const skill of skills) {
      for (const prereqId of skill.prerequisites) {
        const from = skillsById.get(prereqId)
        if (!from) continue
        const points: [number, number, number][] = []
        for (let i = 0; i <= 14; i++) {
          const t = i / 14
          const x = from.position[0] + (skill.position[0] - from.position[0]) * t
          const z = from.position[1] + (skill.position[1] - from.position[1]) * t
          points.push([x, terrainHeight(x, z) + 0.35, z])
        }
        list.push({ key: `${prereqId}->${skill.id}`, points, toId: skill.id })
      }
    }
    return list
  }, [])

  return (
    <group>
      {edges.map((edge) => {
        const open = statuses.get(edge.toId) !== 'locked'
        return (
          <Line
            key={edge.key}
            points={edge.points}
            color={open ? '#e8a33d' : '#4c626e'}
            lineWidth={open ? 2 : 1.4}
            dashed={!open}
            dashSize={0.7}
            gapSize={0.5}
            transparent
            opacity={open ? 0.9 : 0.7}
          />
        )
      })}
    </group>
  )
}

const CRYSTAL_LOOK: Record<SkillStatus, { color: string; emissive: string; intensity: number }> = {
  locked: { color: '#3a4a52', emissive: '#1a2833', intensity: 0.4 },
  unlocked: { color: '#e8a33d', emissive: '#b06a10', intensity: 1.1 },
  complete: { color: '#6fc2a0', emissive: '#2b7a5e', intensity: 1.0 },
}

function SkillSite({
  skill,
  status,
  progressLabel,
  selected,
  onSelect,
}: {
  skill: Skill
  status: SkillStatus
  progressLabel: string
  selected: boolean
  onSelect: () => void
}) {
  const [x, z] = skill.position
  const groundY = terrainHeight(x, z)
  const crystalRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  useCursor(hovered)
  const seed = useMemo(() => x * 7.31 + z * 3.17, [x, z])
  const look = CRYSTAL_LOOK[status]

  useFrame((state) => {
    const crystal = crystalRef.current
    if (!crystal) return
    const t = state.clock.elapsedTime
    if (!prefersReducedMotion && status !== 'locked') {
      crystal.rotation.y = t * 0.45 + seed
      crystal.position.y = 2.3 + Math.sin(t * 1.3 + seed) * 0.22
    } else {
      crystal.rotation.y = seed
      crystal.position.y = 2.1
    }
  })

  return (
    <group
      position={[x, groundY, z]}
      onClick={(event) => {
        event.stopPropagation()
        onSelect()
      }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* stone plinth */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[1.15, 1.5, 0.9, 7]} />
        <meshStandardMaterial color={status === 'locked' ? '#39454c' : '#565f66'} flatShading />
      </mesh>
      {/* ring of standing stones */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2 + seed
        return (
          <mesh key={i} position={[Math.cos(angle) * 2.4, 0.35, Math.sin(angle) * 2.4]} rotation={[0, -angle, 0]}>
            <boxGeometry args={[0.4, 0.9 + (i % 2) * 0.4, 0.3]} />
            <meshStandardMaterial color="#48555d" flatShading />
          </mesh>
        )
      })}
      {/* the rune crystal */}
      <mesh ref={crystalRef} position={[0, 2.2, 0]}>
        <icosahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial
          color={look.color}
          emissive={look.emissive}
          emissiveIntensity={selected ? look.intensity + 0.5 : look.intensity}
          flatShading
        />
      </mesh>
      {status === 'complete' && <pointLight position={[0, 2.6, 0]} color="#ffb45e" intensity={26} distance={13} />}
      {selected && (
        <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.9, 3.2, 40]} />
          <meshBasicMaterial color="#e8a33d" transparent opacity={0.85} side={THREE.DoubleSide} />
        </mesh>
      )}
      <Html center position={[0, 4.3, 0]} distanceFactor={30}>
        <div
          className={`map-label map-label-${status} ${selected ? 'is-selected' : ''}`}
          data-skill-id={skill.id}
          onClick={(event) => {
            event.stopPropagation()
            onSelect()
          }}
        >
          <span className="map-label-title">{skill.title}</span>
          <span className="map-label-sub">{status === 'locked' ? '🔒' : progressLabel}</span>
        </div>
      </Html>
    </group>
  )
}

export function QuestMap({
  selectedSkillId,
  onSelectSkill,
}: {
  selectedSkillId: string | null
  onSelectSkill: (skillId: string | null) => void
}) {
  const passed = useProgress((s) => s.passed)
  const statuses = useMemo(() => {
    const map = new Map<string, SkillStatus>()
    for (const skill of skills) map.set(skill.id, skillStatus(skill, skillsById, passed))
    return map
  }, [passed])

  return (
    <div className="map-root">
      <Canvas
        camera={{ position: [6, 40, 66], fov: 40 }}
        dpr={[1, 2]}
        onPointerMissed={() => onSelectSkill(null)}
      >
        <color attach="background" args={['#0c161a']} />
        <fog attach="fog" args={['#0c161a', 60, 220]} />
        <ambientLight intensity={0.55} color="#8ba3b8" />
        <hemisphereLight args={['#4a688a', '#1a2a24', 0.9]} />
        <directionalLight position={[-24, 34, -12]} intensity={2.2} color="#a9c0dd" />
        <Stars radius={115} depth={50} count={2200} factor={3} saturation={0} fade speed={0.5} />
        {/* the moon */}
        <mesh position={[-42, 36, -60]}>
          <sphereGeometry args={[4.4, 24, 24]} />
          <meshBasicMaterial color="#dfe8f5" />
        </mesh>
        <Terrain />
        <Scenery />
        <PathEdges statuses={statuses} />
        {skills.map((skill) => (
          <SkillSite
            key={skill.id}
            skill={skill}
            status={statuses.get(skill.id) ?? 'locked'}
            progressLabel={(() => {
              const { done, total } = skillProgress(skill, passed)
              return `${done}/${total}`
            })()}
            selected={selectedSkillId === skill.id}
            onSelect={() => onSelectSkill(skill.id)}
          />
        ))}
        <OrbitControls
          target={[6, 0, 10]}
          minDistance={16}
          maxDistance={100}
          maxPolarAngle={1.32}
          minPolarAngle={0.4}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  )
}
