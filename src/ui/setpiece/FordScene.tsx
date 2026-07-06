import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { FORD_TRAVELERS, type FordRoute } from '../../content/ford-data'
import type { RunResult } from '../../runner/evaluate'

/* The Ford of Three Ways: a live diorama driven by the Learner's function.
   Each traveler takes whatever route the Learner's code returned for them —
   correct routes play out safely, wrong ones end in the river, a bounced
   boarding, or bewildered spinning at the signpost. */

const JUNCTION = new THREE.Vector3(-3, 0, 0)
const STAGGER = 1.6
const WALK_END = 1.2

interface TravelerPlan {
  route: FordRoute | 'confused'
  correct: boolean
}

function plansFromResult(result: RunResult | null): TravelerPlan[] | null {
  if (!result) return null
  return FORD_TRAVELERS.map((_, i) => {
    const got = result.results[i]?.got
    const route: TravelerPlan['route'] =
      got === 'bridge' || got === 'ferry' || got === 'wait' ? got : 'confused'
    return { route, correct: result.results[i]?.pass === true }
  })
}

/** Bridge deck height above the river at position x (arched between -2 and 2). */
function bridgeArc(x: number): number {
  return Math.abs(x) < 2 ? 0.9 * Math.cos((x / 2) * (Math.PI / 2)) + 0.15 : 0
}

const lerp = THREE.MathUtils.lerp
const clamp01 = (v: number) => THREE.MathUtils.clamp(v, 0, 1)

interface Pose {
  x: number
  y: number
  z: number
  spin: number
  drowned: boolean
  rejected: boolean
  arrived: boolean
}

function travelerPose(index: number, plan: TravelerPlan | null, t: number): Pose {
  const queue = { x: -6.5 - index * 0.9, y: 0, z: 2.6 - index * 1.4 }
  const pose: Pose = { ...queue, spin: 0, drowned: false, rejected: false, arrived: false }
  if (!plan || t <= 0) return pose

  // walk to the junction signpost
  const w = clamp01(t / WALK_END)
  pose.x = lerp(queue.x, JUNCTION.x, w)
  pose.z = lerp(queue.z, JUNCTION.z, w)
  if (w < 1) return pose
  const s = t - WALK_END // time since reaching the junction

  if (plan.route === 'confused') {
    pose.spin = s * 5
    pose.rejected = true
    return pose
  }

  if (plan.route === 'bridge') {
    const u = clamp01(s / 2.6)
    pose.x = lerp(JUNCTION.x, 4.5, u)
    pose.y = bridgeArc(pose.x)
    if (!plan.correct) {
      // the bridge gives way at the middle
      if (pose.x >= 0) {
        pose.x = Math.min(pose.x, 0.3)
        const sink = clamp01((s - 1.3) / 0.8)
        pose.y = lerp(bridgeArc(0.3), -0.55, sink) + Math.sin(t * 3) * 0.05 * sink
        pose.drowned = sink > 0.4
      }
    } else if (u >= 1) {
      pose.arrived = true
    }
    return pose
  }

  if (plan.route === 'ferry') {
    // leg 1: junction → dock
    const d = clamp01(s / 1.0)
    pose.x = lerp(JUNCTION.x, -3, d)
    pose.z = lerp(JUNCTION.z, 3.5, d)
    if (d < 1) return pose
    const r = s - 1.0
    if (!plan.correct) {
      // no coin — bounced back up the bank
      const b = clamp01(r / 0.8)
      pose.x = lerp(-3, -5.5, b)
      pose.z = lerp(3.5, 2.8, b)
      pose.rejected = b >= 1
      return pose
    }
    // leg 2: ride the raft, then step ashore
    const ride = clamp01(r / 2.4)
    pose.x = lerp(-3, 3, ride)
    pose.z = 3.5
    pose.y = 0.18
    if (ride >= 1) {
      const off = clamp01((r - 2.4) / 0.8)
      pose.x = lerp(3, 4.5, off)
      pose.y = lerp(0.18, 0, off)
      pose.arrived = off >= 1
    }
    return pose
  }

  // wait: settle on the bench
  const b = clamp01(s / 1.2)
  pose.x = lerp(JUNCTION.x, -4.5, b)
  pose.z = lerp(JUNCTION.z, -3.2, b)
  if (b >= 1) pose.arrived = plan.correct
  if (!plan.correct && b >= 1) pose.rejected = true
  return pose
}

function Traveler({
  index,
  plan,
  startTimeRef,
}: {
  index: number
  plan: TravelerPlan | null
  startTimeRef: React.MutableRefObject<number | null>
}) {
  const group = useRef<THREE.Group>(null)
  const body = useRef<THREE.Mesh>(null)
  const spec = FORD_TRAVELERS[index]
  const size = 0.35 + spec.weight / 400

  useFrame((state) => {
    if (!group.current || !body.current) return
    const since =
      startTimeRef.current === null ? -1 : state.clock.elapsedTime - startTimeRef.current - index * STAGGER
    const pose = travelerPose(index, plan, since)
    group.current.position.set(pose.x, pose.y, pose.z)
    group.current.rotation.y = pose.spin
    const material = body.current.material as THREE.MeshStandardMaterial
    material.emissive.set(pose.drowned || pose.rejected ? '#8e2f24' : pose.arrived ? '#2b7a5e' : '#000000')
    material.emissiveIntensity = pose.drowned || pose.rejected || pose.arrived ? 0.7 : 0
  })

  return (
    <group ref={group}>
      <mesh ref={body} position={[0, size * 0.7, 0]}>
        <capsuleGeometry args={[size * 0.42, size * 0.8, 4, 10]} />
        <meshStandardMaterial color={spec.color} flatShading />
      </mesh>
      <mesh position={[0, size * 1.55, 0]}>
        <sphereGeometry args={[size * 0.3, 12, 12]} />
        <meshStandardMaterial color="#e8cba8" flatShading />
      </mesh>
      <Html center position={[0, size * 2.3, 0]} distanceFactor={16} style={{ pointerEvents: 'none' }}>
        <div className="ford-label">
          {spec.name}
          <span>
            {spec.weight} st · {spec.gold}g
          </span>
        </div>
      </Html>
    </group>
  )
}

function River() {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (mesh.current) mesh.current.position.y = -0.45 + Math.sin(state.clock.elapsedTime * 1.2) * 0.03
  })
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
      <planeGeometry args={[4, 14]} />
      <meshStandardMaterial color="#2a6a7d" transparent opacity={0.9} />
    </mesh>
  )
}

function Stage({ result, runToken }: { result: RunResult | null; runToken: number }) {
  const startTimeRef = useRef<number | null>(null)
  const lastToken = useRef(0)
  const [banner, setBanner] = useState(false)
  const plans = useMemo(() => plansFromResult(result), [result])
  const totalDuration = (FORD_TRAVELERS.length - 1) * STAGGER + 7

  useFrame((state) => {
    if (runToken !== lastToken.current) {
      lastToken.current = runToken
      startTimeRef.current = runToken === 0 ? null : state.clock.elapsedTime
      setBanner(false)
    }
    if (
      result?.ok &&
      startTimeRef.current !== null &&
      state.clock.elapsedTime - startTimeRef.current > totalDuration &&
      !banner
    ) {
      setBanner(true)
    }
  })

  return (
    <>
      <ambientLight intensity={0.9} color="#9db3c6" />
      <hemisphereLight args={['#587a9e', '#22352c', 1.15]} />
      <directionalLight position={[-6, 10, 4]} intensity={2.6} color="#b6cbe4" />

      {/* banks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-6, 0, 0]}>
        <planeGeometry args={[8, 14]} />
        <meshStandardMaterial color="#1b3c31" flatShading />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[6, 0, 0]}>
        <planeGeometry args={[8, 14]} />
        <meshStandardMaterial color="#1b3c31" flatShading />
      </mesh>
      <River />

      {/* the old bridge (arched planks over z = 0) */}
      {Array.from({ length: 9 }, (_, i) => {
        const x = -2 + (i / 8) * 4
        return (
          <mesh key={i} position={[x, bridgeArc(x) - 0.08, 0]} rotation={[0, 0, (-x / 2) * 0.35]}>
            <boxGeometry args={[0.55, 0.12, 1.4]} />
            <meshStandardMaterial color="#6b543b" flatShading />
          </mesh>
        )
      })}

      {/* ferry raft and rope */}
      <mesh position={[-3, -0.28, 3.5]}>
        <boxGeometry args={[1.6, 0.18, 1.2]} />
        <meshStandardMaterial color="#7a6248" flatShading />
      </mesh>
      <mesh position={[0, 0.4, 3.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 12, 6]} />
        <meshStandardMaterial color="#3d3428" />
      </mesh>

      {/* waiting bench */}
      <mesh position={[-4.5, 0.25, -3.6]}>
        <boxGeometry args={[1.6, 0.12, 0.5]} />
        <meshStandardMaterial color="#6b543b" flatShading />
      </mesh>

      {/* the signpost at the junction */}
      <group position={[-3, 0, -0.8]}>
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.06, 0.08, 1.4, 6]} />
          <meshStandardMaterial color="#4a382a" flatShading />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[0.9, 0.3, 0.08]} />
          <meshStandardMaterial color="#6b543b" flatShading />
        </mesh>
      </group>

      {FORD_TRAVELERS.map((_, i) => (
        <Traveler key={i} index={i} plan={plans?.[i] ?? null} startTimeRef={startTimeRef} />
      ))}

      {banner && (
        <Html center position={[0, 3, 0]} style={{ pointerEvents: 'none' }}>
          <div className="ford-banner">✦ The ford is mastered — every traveler home safe</div>
        </Html>
      )}
    </>
  )
}

export function FordScene({ result, runToken }: { result: RunResult | null; runToken: number }) {
  return (
    <div className="setpiece-stage">
      <Canvas camera={{ position: [0, 8.5, 11], fov: 42 }} dpr={[1, 2]}>
        <color attach="background" args={['#0c161a']} />
        <fog attach="fog" args={['#0c161a', 18, 40]} />
        <Stage result={result} runToken={runToken} />
      </Canvas>
      {!result && (
        <div className="setpiece-hint">The travelers wait on the west bank. Write the law, then run it.</div>
      )}
    </div>
  )
}
