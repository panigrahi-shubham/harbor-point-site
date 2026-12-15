// v15: fist fights and what Nico can do with the people of Harbor Point (the T menu):
// chat, ask the way, give money, hire them as backup, intimidate or rob them.
// The game passes in what this needs (g); the fighting rules live in melee.js.
import { createFighter, attack, step, takeHit, pickTarget, nearestFoe, MOVES } from './melee.js'
import { pedLine, PED, WAYPOINTS, compass, fill } from './dialogue.js'

export const GIFT = 20,
  HIRE = 100,
  MAX_CREW = 2
export const MENU = [
  { id: 'chat', label: 'Chat' },
  { id: 'way', label: 'Ask the way' },
  { id: 'give', label: 'Give $' + GIFT },
  { id: 'hire', label: 'Hire as backup ($' + HIRE + ')' },
  { id: 'scare', label: 'Intimidate' },
  { id: 'rob', label: 'Rob' },
]

export function createStreetLife(g) {
  const { J, jb, npcs, actors, save, toast, talk, rnd } = g
  const fighter = createFighter()
  const pick = (list) => list[Math.floor(rnd() * list.length)]
  const say = (who, line) => talk.play([[who, line]], { channel: 'street' })
  const crew = () => npcs.list.filter((n) => n.follower)
  let menu = null // { n, t }
  let wayIndex = 0
  const el = g.$('#npcmenu')

  // ---------- Fighting ----------
  const standing = (n) => n.mode !== 'rag' && n.mode !== 'getup'
  function foes() {
    const out = []
    for (const n of npcs.list) if (standing(n) && !n.follower) out.push(n)
    for (const a of actors.list) if (a.mode !== 'down') out.push(a)
    return out
  }
  function canFight() {
    return g.playing() && !J.car && !J.ski && !J.boat && !J.down && !g.inside()?.noFight && !g.armed()
  }
  function swing(kind) {
    if (!canFight()) return false
    const id = attack(fighter, kind)
    if (!id) return !!fighter.move
    // Turn to face whoever is closest.
    const f = nearestFoe(jb.position.x, jb.position.z, 3.2, foes())
    if (f) {
      J.yaw = Math.atan2(f.x - jb.position.x, f.z - jb.position.z)
      g.hero.root.rotation.y = J.yaw
    }
    g.audio.sfx('whoosh')
    return true
  }
  // A move lands: hit the person in front, or kick whatever is there.
  function land(id) {
    const m = MOVES[id],
      x = jb.position.x,
      z = jb.position.z
    const t = pickTarget(x, z, J.yaw, m.reach, foes())
    if (!t) {
      if (m.leg !== undefined) g.kickThings()
      return
    }
    const dx = t.x - x,
      dz = t.z - z,
      d = Math.hypot(dx, dz) || 1
    g.audio.sfx?.('punch')
    g.fx.bump(m.knock ? 0.25 : 0.1)
    if (t.h && t.path) {
      // A passer-by.
      const peaceful = t.mode !== 'fight'
      const r = npcs.punch(t, m.dmg, dx / d, dz / d, m.push, m.knock)
      if (peaceful && (g.policeNear(70) || copsNear(30))) g.crime(1, 'assault', 4)
      if (r === 'down') {
        if (t.hp <= 0 && rnd() < 0.6) say(g.pedVoice(t), pick(PED.downed))
        t.angry = t.tough && t.hp > 0
      } else if (r === 'hurt') provoke(t)
      if (m.knock) g.toast(m.name + '!', 0.9)
    } else {
      // An armed actor: gang member, guard or officer.
      actors.hit(t, m.dmg * 1.2, (dx / d) * m.push * 0.2, (dz / d) * m.push * 0.2)
      if (t.team === 'police') g.crime(2, 'cop', 3)
    }
  }
  function copsNear(r) {
    return actors.list.some((a) => a.team === 'police' && a.mode !== 'down' && Math.hypot(a.x - jb.position.x, a.z - jb.position.z) < r)
  }
  // Someone Nico hurt (or threatened) either squares up or runs.
  function provoke(n, line = true) {
    if (n.follower) return
    if (n.tough) {
      npcs.setMode(n, 'fight', 30)
      n.target = 'nico'
      n.angry = true
      if (line) say(g.pedVoice(n), pick(PED.fight))
    } else {
      npcs.setMode(n, 'flee', 8)
      n.dir = (n.x - jb.position.x) * n.dx + (n.z - jb.position.z) * n.dz >= 0 ? 1 : -1
    }
  }
  // A punch thrown by someone fighting (at Nico, or for him).
  function strike(n) {
    const t = n.target
    if (t === 'nico') {
      if (J.car || J.boat || J.down || g.inside()) return
      const dx = jb.position.x - n.x,
        dz = jb.position.z - n.z,
        d = Math.hypot(dx, dz)
      if (d > 1.75) return
      const r = takeHit(fighter, n.tough ? 8 : 6, J.yaw, Math.atan2(-dx, -dz))
      if (r.parried) {
        n.stagger = 0.9
        n.windup = 0
        g.audio.sfx?.('punch')
        g.toast('Parried!', 0.8)
        return
      }
      if (r.dmg > 0) {
        g.hurt(r.dmg)
        g.fx.bump(fighter.block ? 0.06 : 0.18)
        if (!fighter.block) fighter.stagger = 0.22
      }
      return
    }
    if (!t) return
    const d = Math.hypot(t.x - n.x, t.z - n.z)
    if (d > 1.8) return
    const ux = (t.x - n.x) / (d || 1),
      uz = (t.z - n.z) / (d || 1)
    if (t.path) npcs.punch(t, 9, ux, uz, 2.5, rnd() < 0.25)
    else if (t.mode !== 'down') actors.hit(t, 12, ux * 0.4, uz * 0.4)
  }

  // ---------- The T menu ----------
  function open(n) {
    menu = { n, t: 0 }
    n.waveCd = 25
    if (n.mode === 'walk' || n.mode === 'idle') npcs.setMode(n, 'wave', 12)
    J.yaw = Math.atan2(n.x - jb.position.x, n.z - jb.position.z)
    render()
  }
  function close() {
    menu = null
    el.hidden = true
  }
  function render() {
    if (!menu) return close()
    const n = menu.n
    const items = MENU.map((m, i) => {
      let label = m.label
      if (m.id === 'hire' && n.follower) label = 'Let them go'
      return '<button data-i="' + i + '"><b>' + (i + 1) + '</b>' + label + '</button>'
    })
    el.innerHTML = '<div class="who">' + (n.follower ? 'Your backup' : 'Passer-by') + ' · T or Esc to close</div>' + items.join('')
    el.hidden = false
  }
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (b) choose(+b.dataset.i)
  })
  function choose(i) {
    if (!menu) return
    const n = menu.n,
      item = MENU[i]
    if (!item) return
    const voice = g.pedVoice(n)
    close()
    if (item.id === 'chat') {
      talk.play([['nico', pedLine('ask', rnd)], [voice, pedLine('answer', rnd)]], { channel: 'street' })
    } else if (item.id === 'way') {
      const me = jb.position
      const far = WAYPOINTS.filter(([, x, z]) => Math.hypot(x - me.x, z - me.z) > 60)
      const [place, x, z] = far[wayIndex++ % far.length] || WAYPOINTS[0]
      const dist = Math.hypot(x - me.x, z - me.z)
      const vars = { place, dir: compass(x - me.x, z - me.z), dist: dist > 900 ? 'a long drive' : dist > 400 ? Math.round(dist / 100) / 10 + ' km' : Math.round(dist / 50) * 50 + ' metres' }
      talk.play([['nico', fill(pick(PED.askWay), vars)], [voice, fill(pick(PED.way), vars)]], { channel: 'street' })
      g.setWaypoint({ x, z, name: place })
      g.toast(place[0].toUpperCase() + place.slice(1) + ' is marked on your map.', 2.4)
    } else if (item.id === 'give') {
      if (save.cash < GIFT) return g.toast('You need ' + '$' + GIFT + '.', 1.6)
      g.charge(GIFT)
      save.stats.given = (save.stats.given || 0) + GIFT
      g.persist()
      say(voice, pick(PED.thanks))
      // Generous people hear things: sometimes a tip comes back.
      if (rnd() < 0.35) setTimeout(() => say(voice, pick(PED.answer)), 2600)
    } else if (item.id === 'hire') {
      if (n.follower) {
        n.follower = false
        n.target = null
        npcs.setMode(n, 'walk', 10)
        say(voice, pick(PED.letGo))
        return
      }
      if (crew().length >= MAX_CREW) return g.toast('Two people are already watching your back.', 2)
      talk.play([['nico', pick(PED.hireAsk)]], { channel: 'street' })
      if (save.cash < HIRE) return setTimeout(() => say(voice, pick(PED.hireBroke)), 1800)
      if (!n.tough && rnd() < 0.45) return setTimeout(() => say(voice, pick(PED.hireNo)), 1800)
      g.charge(HIRE)
      g.persist()
      n.follower = true
      n.angry = false
      n.target = null
      npcs.setMode(n, 'follow', 999)
      setTimeout(() => say(voice, pick(PED.hireYes)), 1800)
      g.toast('Hired. They follow you on foot and fight for you. T on them to let them go.', 3)
    } else if (item.id === 'scare') {
      if (n.follower) return g.toast('They’re on your side.', 1.4)
      talk.play([['nico', pick(PED.threat)]], { channel: 'street' })
      if (n.tough && !g.armed()) {
        setTimeout(() => say(voice, pick(PED.tough)), 1400)
        provoke(n, false)
      } else {
        npcs.setMode(n, 'cower', 2.5)
        n.goal = null
        setTimeout(() => say(voice, pick(PED.scared)), 1200)
      }
    } else if (item.id === 'rob') {
      if (n.follower) return g.toast('Not your own backup.', 1.4)
      talk.play([['nico', pick(PED.robAsk)]], { channel: 'street' })
      const scared = g.armed() || n.mode === 'cower' || (!n.tough && rnd() < 0.5)
      if (!scared) {
        setTimeout(() => say(voice, pick(PED.robNo)), 1300)
        provoke(n, false)
        return
      }
      const take = 15 + Math.floor(rnd() * 50)
      g.earn(take)
      g.persist()
      setTimeout(() => say(voice, pick(PED.robbed)), 1100)
      g.toast('+$' + take, 1.6)
      npcs.setMode(n, 'flee', 9)
      if (g.policeNear(80) || copsNear(35) || rnd() < 0.35) g.crime(1, 'mugging', 4)
    }
  }

  // ---------- Every frame ----------
  function tick(dt, blockHeld) {
    // Nico's own moves.
    const landed = step(fighter, dt, blockHeld && canFight())
    fighter.guard = canFight() && foes().some((o) => (o.target === 'nico' || o.hostile) && Math.hypot(o.x - jb.position.x, o.z - jb.position.z) < 5)
    if (landed) land(landed)
    if (menu) {
      menu.t += dt
      const n = menu.n
      if (menu.t > 12 || !standing(n) || n.mode === 'flee' || Math.hypot(n.x - jb.position.x, n.z - jb.position.z) > 4.5 || J.car || J.boat) close()
    }
    const me = jb.position
    const onFoot = !J.car && !J.boat && !J.ski && !g.inside()
    for (const n of npcs.list) {
      if (!standing(n)) continue
      // Fighting Nico: give up if he drives off, goes inside or gets far away.
      if (n.mode === 'fight' && n.target === 'nico') {
        if (!onFoot || J.down || Math.hypot(n.x - me.x, n.z - me.z) > 28) {
          n.angry = false
          n.target = null
          npcs.setMode(n, 'walk', 8)
        } else n.goal = { x: me.x, z: me.z }
      }
      // Back on their feet and still angry.
      if (n.angry && !n.follower && (n.mode === 'walk' || n.mode === 'idle') && n.hp > 0 && onFoot && Math.hypot(n.x - me.x, n.z - me.z) < 18) {
        npcs.setMode(n, 'fight', 30)
        n.target = 'nico'
      }
      if (!n.follower) continue
      // Backup: walk with Nico, fight anyone fighting him, go home if he leaves them far behind.
      const d = Math.hypot(n.x - me.x, n.z - me.z)
      if (d > 90 || g.inside()) {
        n.follower = false
        n.target = null
        npcs.setMode(n, 'walk', 10)
        g.toast('Your backup headed home.', 2)
        continue
      }
      let enemy = n.target && n.target !== 'nico' ? n.target : null
      if (enemy && (enemy.mode === 'down' || enemy.mode === 'rag' || enemy.mode === 'getup' || enemy.mode === 'flee' || Math.hypot(enemy.x - me.x, enemy.z - me.z) > 20)) enemy = null
      if (!enemy) {
        for (const o of npcs.list)
          if (o !== n && standing(o) && o.mode === 'fight' && o.target === 'nico' && Math.hypot(o.x - me.x, o.z - me.z) < 14) enemy = o
        for (const a of actors.list)
          if (!enemy && a.mode !== 'down' && a.hostile && a.team !== 'police' && Math.hypot(a.x - me.x, a.z - me.z) < 16) enemy = a
      }
      if (enemy) {
        if (n.mode !== 'fight') npcs.setMode(n, 'fight', 999)
        n.target = enemy
        n.goal = { x: enemy.x, z: enemy.z }
      } else {
        if (n.mode !== 'follow') npcs.setMode(n, 'follow', 999)
        n.target = null
        // Stand a little behind and to the side, so two of them do not overlap.
        const k = crew().indexOf(n) ? -1 : 1
        n.goal = { x: me.x - Math.sin(J.yaw) * 1.6 + Math.cos(J.yaw) * 1.3 * k, z: me.z - Math.cos(J.yaw) * 1.6 - Math.sin(J.yaw) * 1.3 * k }
        if (!onFoot) n.goal = { x: n.x, z: n.z }
      }
    }
  }
  return {
    fighter,
    swing,
    tick,
    strike,
    open,
    close,
    choose,
    crew,
    get menuOpen() {
      return !!menu
    },
    // How much a fighting Nico slows down (blocking and mid-move).
    get slow() {
      return fighter.block ? 0.35 : fighter.move ? 0.55 : 1
    },
  }
}
