// Arcade car handling shared by the player, the police and race opponents.
// input: { throttle -1..1, steer -1..1 (positive turns right), hand, boost, power 0..1,
//   limit (fraction of top speed, for bicycles), accel (how hard it pulls away) }
import * as C from 'cannon-es'
import { G } from './physics.js'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const fwd = new C.Vec3(),
  side = new C.Vec3(),
  upv = new C.Vec3()

export const TOP_SPEED = 34,
  BOOST_SPEED = 42

export function drive(b, input, dt, phys) {
  b.quaternion.vmult(fwd.set(1, 0, 0), fwd)
  b.quaternion.vmult(side.set(0, 0, 1), side)
  b.quaternion.vmult(upv.set(0, 1, 0), upv)
  const gy = phys.groundBelow(b.position.x, b.position.y, b.position.z, 1.05, G.GROUND | G.STATIC)
  const onWheels = gy !== null && upv.y > 0.55
  const v = b.velocity,
    vf = v.dot(fwd),
    vs = v.dot(side)
  if (onWheels) {
    const ay = input.throttle,
      power = input.power ?? 1
    const max = (input.boost ? BOOST_SPEED : TOP_SPEED) * (input.limit ?? 1) * (0.45 + 0.55 * power)
    let a = 0
    if (ay > 0) a = vf < max ? (15 * (1 - Math.max(0, vf) / (max * 1.15)) + 3) * ay * (power > 0 ? 1 : 0) * (input.accel ?? 1) : 0
    else if (ay < 0) a = (vf > 0.8 ? -26 : vf > -11 * Math.min(1, (input.limit ?? 1) * 1.6) ? -9 * (power > 0 ? 1 : 0) : 0) * -ay
    // Rolling to a stop. At walking pace the brake holds the car, also on a mountain road.
    else a = Math.abs(vf) < 1.2 ? -vf * Math.min(1, 9 * dt) / dt : -Math.sign(vf) * 2.2
    if (input.hand) a -= Math.sign(vf) * Math.min(Math.abs(vf) / dt, 9)
    v.x += fwd.x * a * dt
    v.y += fwd.y * a * dt
    v.z += fwd.z * a * dt
    const grip = input.hand ? 1.4 : 8.5
    const k = Math.min(1, (ay === 0 && !input.hand && Math.abs(vf) < 1.5 ? 30 : grip) * dt)
    v.x -= side.x * vs * k
    v.z -= side.z * vs * k
    // Steering turns faster at low speed and gently at high speed.
    const want =
      -input.steer * 1.85 * clamp(vf / 5, -1, 1) * (1 / (1 + Math.abs(vf) / 30)) * (input.hand ? 1.35 : 1)
    b.angularVelocity.y += (want - b.angularVelocity.y) * Math.min(1, 9 * dt)
    b.wakeUp()
  }
  return { vf, onWheels, upright: upv.y }
}
