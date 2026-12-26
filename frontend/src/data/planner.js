/**
 * Personalised yoga planner – content + the plan builder.
 *
 * Goals (PCOS support, stress relief, sleep, digestion, flexibility, general wellness) and an
 * optional dosha (Vata / Pitta / Kapha / unsure) are turned into a short, beginner-friendly
 * sequence: warm-up → poses → breathing → relaxation, each with a duration, instructions,
 * why it helps, an easier modification and a caution.
 *
 * IMPORTANT: this is traditional wellness guidance, never a diagnosis or a cure. Every
 * screen that shows a plan also shows the safety notes and disclaimer exported below.
 * Text is plain English; the UI translates it on demand (see lib/translate.js).
 */
import { POSES, PRANAYAMA, MEDITATIONS } from './yoga'

export const GOAL_KEYS = ['pcos', 'stress', 'sleep', 'digestion', 'flexibility', 'general']
export const DOSHA_KEYS = ['vata', 'pitta', 'kapha', 'unsure']

/* ------------------------------------------------------------------ per-pose facts */
// lvl 1 = beginner friendly, 2 = needs some experience (hidden for beginners)
// hold = seconds per hold; sides = repeat each side; flow = {label, secs} for counted practices
// rank = place in a natural class order (0 warm-up … 6 floor rest)
const FACTS = {
  marjaryasana: { lvl: 1, rank: 0, flow: { n: 8, unit: 'slow rounds', secs: 60 }, mod: 'Pad the knees with a folded blanket and keep the movement small.' },
  tadasana: { lvl: 1, rank: 1, hold: 45, mod: 'Stand with your back against a wall for support.' },
  vrikshasana: { lvl: 1, rank: 1, hold: 25, sides: true, mod: 'Keep the toes on the floor and rest the heel against the ankle, one hand on a wall.' },
  trikonasana: { lvl: 1, rank: 1, hold: 25, sides: true, mod: 'Rest the lower hand on a chair or yoga block instead of the floor; bend the front knee slightly.' },
  virabhadrasana2: { lvl: 1, rank: 1, hold: 25, sides: true, mod: 'Shorten the stance and bend the front knee only as far as is comfortable.' },
  utkatasana: { lvl: 1, rank: 1, hold: 20, mod: 'Bend the knees only a little and keep the hands on the hips.' },
  uttanasana: { lvl: 1, rank: 1, hold: 30, mod: 'Keep the knees well bent and rest the hands on the thighs or a chair.' },
  suryanamaskar: { lvl: 2, rank: 1, flow: { n: 3, unit: 'slow rounds', secs: 150 }, mod: 'Do half rounds and step (rather than jump) between the postures.' },
  natarajasana: { lvl: 2, rank: 1, hold: 15, sides: true, mod: 'Hold a wall with one hand and keep the lifted foot low.' },
  adhomukha: { lvl: 1, rank: 2, hold: 30, mod: 'Bend the knees generously, or press the hands against a wall (standing version).' },
  ustrasana: { lvl: 2, rank: 2, hold: 15, mod: 'Keep the hands on the lower back instead of reaching for the heels.' },
  vajrasana: { lvl: 1, rank: 2, hold: 90, mod: 'Place a cushion between the calves and thighs, or sit on a chair.' },
  bhujangasana: { lvl: 1, rank: 3, hold: 20, mod: 'Come up only to the height of the ribs (baby cobra) and keep the elbows bent.' },
  dhanurasana: { lvl: 2, rank: 3, hold: 15, mod: 'Lift one leg at a time, or just raise the chest (Shalabhasana).' },
  baddhakonasana: { lvl: 1, rank: 4, hold: 60, mod: 'Sit on a folded blanket and place cushions under the knees.' },
  janushirshasana: { lvl: 1, rank: 4, hold: 25, sides: true, mod: 'Bend the straight knee, sit on a cushion and hold a strap around the foot.' },
  paschimottanasana: { lvl: 1, rank: 4, hold: 30, mod: 'Keep the knees bent and sit on a cushion; hold the shins, not the feet.' },
  ardhamatsyendrasana: { lvl: 1, rank: 4, hold: 25, sides: true, mod: 'Keep the bottom leg straight and twist gently from the middle back.' },
  gomukhasana: { lvl: 1, rank: 4, hold: 25, sides: true, mod: 'Hold a strap or towel between the hands.' },
  chakki: { lvl: 1, rank: 4, flow: { n: 8, unit: 'circles each way', secs: 45 }, mod: 'Make the circles smaller and bend the knees slightly.' },
  naukasana: { lvl: 2, rank: 5, hold: 15, mod: 'Keep the knees bent and the hands behind the thighs.' },
  setubandhasana: { lvl: 1, rank: 5, hold: 25, mod: 'Lift the hips only a little and keep the arms flat; a block under the hips makes it restful.' },
  pawanmuktasana: { lvl: 1, rank: 5, hold: 25, sides: true, mod: 'Hold behind the thigh instead of the shin and keep the head down.' },
  viparitakarani: { lvl: 1, rank: 5, hold: 120, mod: 'Rest the legs on a chair or bolster instead of the wall.' },
  matsyasana: { lvl: 2, rank: 5, hold: 20, mod: 'Support the back with a rolled blanket and keep the head on the floor.' },
  shashankasana: { lvl: 1, rank: 6, hold: 45, mod: 'Rest the forehead on stacked fists or a cushion.' },
  balasana: { lvl: 1, rank: 6, hold: 60, mod: 'Place a bolster under the chest, and open the knees wide for comfort.' },
  sukhasana: { lvl: 1, rank: 4, hold: 60, mod: 'Sit on a cushion, or on a chair with the feet flat.' },
  shavasana: { lvl: 1, rank: 7, hold: 180, mod: 'Put a pillow under the knees and a blanket over you for warmth.' },
}

const BREATH_FACTS = {
  nadishodhana: { lvl: 1, secs: 180, label: '3 min, gentle 1:1 breath (no breath holding)' },
  bhramari: { lvl: 1, secs: 60, label: '5-7 rounds' },
  sheetali: { lvl: 1, secs: 60, label: '9 rounds' },
  kapalabhati: { lvl: 2, secs: 60, label: '2 rounds of 20 gentle pumps' },
  ujjayi: { lvl: 1, secs: 180, label: '3 min of slow ocean breath' },
  deepbreath: { lvl: 1, secs: 180, label: '3 min, belly breathing' },
}

/* ------------------------------------------------------------------ goals */
export const GOALS = {
  pcos: {
    emoji: '🌸', color: '#c26b8e',
    intro: 'Gentle, regular movement and calming breathwork are traditionally practised to support hormonal balance, pelvic circulation, healthy weight and stress levels. They complement, and never replace, medical care for PCOS.',
    poses: ['baddhakonasana', 'setubandhasana', 'bhujangasana', 'balasana', 'ardhamatsyendrasana', 'paschimottanasana', 'marjaryasana', 'suryanamaskar', 'naukasana', 'dhanurasana', 'viparitakarani'],
    why: {
      baddhakonasana: 'Opens the hips and pelvis and encourages circulation in the lower abdomen.',
      setubandhasana: 'Gently lifts the pelvis and is traditionally used to support the reproductive area and ease stress.',
      bhujangasana: 'Stretches the abdomen and strengthens the back; a traditional posture for the pelvic region.',
      balasana: 'A calming rest that lowers stress, which is closely linked to hormonal balance.',
      ardhamatsyendrasana: 'A gentle twist that massages the abdominal organs and supports digestion and metabolism.',
      suryanamaskar: 'A flowing full-body practice that supports healthy weight and metabolism.',
      naukasana: 'Strengthens the core and stimulates metabolism.',
      viparitakarani: 'A restful inversion that soothes the nervous system.',
    },
    breath: ['nadishodhana', 'bhramari', 'kapalabhati'], meditation: 'nidra',
    safety: ['Keep taking any treatment your doctor has prescribed; yoga is a complementary practice, not a replacement.', 'Move gently and avoid over-exercising; stop if you feel pelvic pain, dizziness or unusual bleeding.', 'Avoid Kapalabhati and strong abdominal work during periods and pregnancy.'],
  },
  stress: {
    emoji: '🍃', color: '#527d49',
    intro: 'Slow stretches, long exhales and quiet attention calm the nervous system. These practices are traditionally used to ease tension, worry and restlessness.',
    poses: ['balasana', 'marjaryasana', 'uttanasana', 'paschimottanasana', 'shashankasana', 'sukhasana', 'viparitakarani', 'setubandhasana', 'vrikshasana'],
    why: {
      balasana: 'Folding forward quiets the mind and releases the back and shoulders.',
      marjaryasana: 'Links breath with movement and relaxes the neck and spine, where stress is often held.',
      uttanasana: 'A calming forward fold that lets the head and neck hang heavy.',
      paschimottanasana: 'Soothes the mind and stretches the whole back of the body.',
      viparitakarani: 'Resting with legs up slows the heart rate and eases fatigue.',
      vrikshasana: 'Single-point focus on balance steadies a wandering mind.',
    },
    breath: ['bhramari', 'nadishodhana', 'deepbreath'], meditation: 'breath',
    safety: ['If breathing practices feel uncomfortable or make you anxious, return to natural breathing.', 'These practices support relaxation but are not a treatment for anxiety or depression; talk to a doctor if symptoms are persistent.'],
  },
  sleep: {
    emoji: '🌙', color: '#6f5a9a',
    intro: 'A slow, cooling evening routine with long exhales and deep relaxation prepares body and mind for rest.',
    poses: ['viparitakarani', 'balasana', 'shashankasana', 'janushirshasana', 'paschimottanasana', 'pawanmuktasana', 'baddhakonasana', 'setubandhasana'],
    why: {
      viparitakarani: 'Draws the body into deep rest and slows the breath.',
      balasana: 'A safe, womb-like fold that settles the nervous system.',
      shashankasana: 'Lets the forehead rest and the mind quieten.',
      janushirshasana: 'A quiet forward fold that releases the day’s tension.',
      pawanmuktasana: 'Releases the lower back and belly so the body can relax.',
      baddhakonasana: 'Opens the hips softly and calms the breath.',
    },
    breath: ['deepbreath', 'bhramari', 'nadishodhana'], meditation: 'nidra',
    safety: ['Practise in the evening, in dim light, at least 2 hours after dinner.', 'Skip stimulating breathing such as Kapalabhati close to bedtime.', 'Persistent insomnia deserves a conversation with a doctor.'],
  },
  digestion: {
    emoji: '🌿', color: '#d6a93c',
    intro: 'Twists, forward bends and gentle compression are traditionally used to stimulate the digestive fire (Agni) and relieve gas and bloating.',
    poses: ['pawanmuktasana', 'vajrasana', 'ardhamatsyendrasana', 'bhujangasana', 'chakki', 'setubandhasana', 'paschimottanasana', 'janushirshasana', 'trikonasana', 'naukasana', 'dhanurasana', 'suryanamaskar'],
    why: {
      pawanmuktasana: 'Compresses the abdomen to help release trapped wind.',
      vajrasana: 'The one pose that can be practised after a meal; supports digestion.',
      ardhamatsyendrasana: 'Twisting massages the abdominal organs and supports the liver and gut.',
      bhujangasana: 'Stretches the abdomen and invigorates the digestive organs.',
      chakki: 'Circular movement tones the belly and eases sluggish digestion.',
      trikonasana: 'Side stretching helps release abdominal tension.',
    },
    breath: ['nadishodhana', 'sheetali', 'kapalabhati'], meditation: 'breath',
    safety: ['Practise on an empty stomach (2-3 hours after a meal); only Vajrasana is suitable after eating.', 'Avoid deep twists and abdominal pressure with hernia, ulcer, recent surgery or pregnancy.', 'Persistent digestive pain, weight loss or blood in stool needs medical attention.'],
  },
  flexibility: {
    emoji: '🤸', color: '#c9825f',
    intro: 'Regular, patient stretching lengthens tight muscles and frees the joints. Warm up first and never bounce or force a stretch.',
    poses: ['marjaryasana', 'uttanasana', 'adhomukha', 'trikonasana', 'virabhadrasana2', 'janushirshasana', 'paschimottanasana', 'baddhakonasana', 'gomukhasana', 'bhujangasana', 'ustrasana', 'balasana'],
    why: {
      marjaryasana: 'Warms up and mobilises the whole spine.',
      uttanasana: 'Lengthens the hamstrings and lower back.',
      adhomukha: 'Stretches the calves, hamstrings, shoulders and spine together.',
      trikonasana: 'Opens the sides of the body, hips and hamstrings.',
      virabhadrasana2: 'Strengthens and opens the hips and shoulders.',
      janushirshasana: 'Lengthens one hamstring and the back at a time.',
      paschimottanasana: 'A deep stretch for the back of the body.',
      baddhakonasana: 'Opens inner thighs and hips.',
      gomukhasana: 'Releases tight shoulders and hips.',
      ustrasana: 'Opens the chest and front of the body.',
    },
    breath: ['ujjayi', 'deepbreath'], meditation: 'bodyscan',
    safety: ['Warm up for a few minutes; never stretch cold muscles.', 'Stretch to a comfortable tension, never to pain, and never bounce.', 'Use blocks, straps and cushions freely; props are a sign of wisdom, not weakness.'],
  },
  general: {
    emoji: '☀️', color: '#e0a030',
    intro: 'A balanced mix of standing, bending, twisting and resting poses keeps the body strong, supple and calm.',
    poses: ['tadasana', 'marjaryasana', 'bhujangasana', 'trikonasana', 'vrikshasana', 'setubandhasana', 'paschimottanasana', 'ardhamatsyendrasana', 'virabhadrasana2', 'uttanasana', 'suryanamaskar'],
    why: {
      tadasana: 'Builds posture and body awareness.',
      marjaryasana: 'Warms the spine gently.',
      bhujangasana: 'Strengthens the back and opens the chest.',
      trikonasana: 'Stretches and strengthens the whole side body.',
      vrikshasana: 'Improves balance and focus.',
      setubandhasana: 'Strengthens legs and back; opens the chest.',
      virabhadrasana2: 'Builds stamina in the legs and shoulders.',
      suryanamaskar: 'A complete flow for strength, flexibility and circulation.',
    },
    breath: ['nadishodhana', 'deepbreath'], meditation: 'breath',
    safety: ['Warm up first and move with the breath.', 'Keep practising regularly rather than intensely; 15 relaxed minutes daily beats one hard hour a week.'],
  },
}

/* ------------------------------------------------------------------ dosha guidance */
export const DOSHAS = {
  vata: {
    color: '#8b5f9f', pace: 0.9,
    style: 'Slow, steady and grounding. Hold poses with a relaxed breath, practise somewhere warm and finish with a longer rest.',
    avoid: 'Avoid rushing, very fast flows, long breath-holds and skipping the final rest.',
    prefer: ['vajrasana', 'balasana', 'pawanmuktasana'], breath: ['nadishodhana', 'deepbreath'], exclude: ['kapalabhati'],
  },
  pitta: {
    color: '#c9825f', pace: 0.9,
    style: 'Cooling, calm and non-competitive. Practise in a cool, airy place, keep effort at about 70%, and favour forward bends and side stretches.',
    avoid: 'Avoid heating breath work (Kapalabhati), very sweaty sequences and pushing to your limit.',
    prefer: ['paschimottanasana', 'uttanasana', 'viparitakarani', 'janushirshasana'], breath: ['sheetali', 'nadishodhana'], exclude: ['kapalabhati', 'suryanamaskar'],
  },
  kapha: {
    color: '#527d49', pace: 1.15,
    style: 'Energising and dynamic. Move a little faster, hold the standing and back-bending poses, and practise in the morning.',
    avoid: 'Avoid long, heavy, sleepy practice; keep it warming and lively.',
    prefer: ['suryanamaskar', 'utkatasana', 'virabhadrasana2', 'ustrasana', 'bhujangasana'], breath: ['kapalabhati', 'ujjayi'], exclude: [],
  },
  unsure: {
    color: '#7a8f6a', pace: 1,
    style: 'A balanced, gentle practice that suits most body types. Take the Body Type quiz to fine-tune it for your dosha.',
    avoid: '', prefer: [], breath: [], exclude: [],
  },
}

/* ------------------------------------------------------------------ always-shown safety guidance */
export const GENERAL_SAFETY = [
  'Practise on an empty stomach (2-3 hours after a meal) on a non-slip mat, in comfortable clothes.',
  'Move slowly with your breath; never hold your breath or push into pain. A mild stretch is right, sharp pain means stop.',
  'Consult your doctor or a qualified yoga teacher before starting if you are pregnant, have high blood pressure, a heart condition, glaucoma, a hernia, a recent surgery, an injury, or any ongoing medical condition.',
  'Skip any pose that does not feel right today. Choosing the easier option is always correct.',
  'Seek medical help for severe, sudden or persistent symptoms. Yoga and Ayurveda here are wellness guidance, not emergency care.',
]
export const DISCLAIMER = 'AyurMitra shares traditional Ayurvedic and yoga wellness guidance for general education only. It is not a medical diagnosis, treatment or cure for PCOS or any other condition, and it does not replace advice from a qualified healthcare professional.'

/* ------------------------------------------------------------------ plan builder */
const roundTo5 = (n) => Math.max(10, Math.round(n / 5) * 5)

const fmtSecs = (s) => (s >= 90 ? `${(s / 60).toFixed(1).replace('.0', '')} min` : `${s} s`)

/** one pose entry of the plan */
function poseItem(key, goals, level, pace, stretch = 1) {
  const f = FACTS[key], P = POSES[key]
  const why = goals.map((g) => GOALS[g].why[key]).find(Boolean) || P.benefit
  let label, secs
  if (f.flow) {
    const n = level === 1 ? Math.max(2, Math.round(f.flow.n * 0.7)) : f.flow.n
    label = `${n} ${f.flow.unit}`
    secs = Math.round(f.flow.secs * (n / f.flow.n))
  } else {
    const hold = roundTo5(f.hold * (level === 1 ? 0.75 : 1) * pace * stretch)
    label = `Hold ${fmtSecs(hold)}${f.sides ? ' on each side' : ''}`
    secs = hold * (f.sides ? 2 : 1) + 15           // + time to move into / out of the pose
  }
  return {
    type: 'pose', key, shape: key, sa: P.sa, en: P.en, label, secs, steps: P.steps, why, mod: f.mod, caution: P.caution,
    benefit: P.benefit,
  }
}

function breathItem(key, level, minutes) {
  const B = PRANAYAMA[key], f = BREATH_FACTS[key]
  return { type: 'breath', key, shape: B.shape, sa: B.sa, en: B.en, label: f.label, secs: minutes <= 10 ? Math.min(f.secs, 120) : f.secs, steps: B.steps, why: B.benefit, mod: 'Breathe gently and naturally; if you feel light-headed, stop and return to normal breathing.', caution: key === 'kapalabhati' ? 'Skip during pregnancy, periods, high blood pressure, heart disease or hernia.' : 'Never strain; keep the breath smooth.' }
}

function restItem(goals, minutes) {
  const medKey = GOALS[goals[0]]?.meditation || 'breath'
  const M = MEDITATIONS[medKey]
  const secs = minutes <= 10 ? 120 : minutes <= 20 ? 180 : 300
  return { type: 'rest', key: medKey, shape: M.shape, sa: M.sa, en: M.en, label: `${secs / 60} min of quiet rest`, secs, steps: M.steps, why: M.benefit || 'Lets the body absorb the practice and calms the mind.', mod: 'Place a pillow under the knees and a blanket over you; use a chair if the floor is uncomfortable.', caution: 'Come out slowly and roll to one side before sitting up.' }
}

/**
 * @param {{goals:string[], dosha:string, level:1|2, minutes:10|20|30}} opts
 * @returns {{items:object[], totalMin:number, safety:string[], doshaInfo:object}}
 */
export function buildPlan({ goals, dosha = 'unsure', level = 1, minutes = 20 }) {
  const gs = goals.length ? goals : ['general']
  const D = DOSHAS[dosha] || DOSHAS.unsure
  const allowed = (k) => FACTS[k] && FACTS[k].lvl <= level && !D.exclude.includes(k)
  const wanted = minutes <= 10 ? 4 : minutes <= 20 ? 7 : 10

  // 1) round-robin through each goal's priority list so every selected goal is represented
  const picked = []
  const lists = gs.map((g) => GOALS[g].poses.filter(allowed))
  for (let i = 0; picked.length < wanted && lists.some((l) => i < l.length); i++) {
    lists.forEach((l) => { if (picked.length < wanted && l[i] && !picked.includes(l[i]) && l[i] !== 'marjaryasana') picked.push(l[i]) })
  }
  // 2) make sure the dosha's signature pose is in (replace the last pick if needed)
  const sig = D.prefer.find((k) => allowed(k) && !picked.includes(k))
  if (sig && picked.length >= 3) picked[picked.length - 1] = sig
  else if (sig) picked.push(sig)

  // 3) order like a real class and put the gentle warm-up in front
  const ordered = [...new Set(picked)].sort((a, b) => FACTS[a].rank - FACTS[b].rank)
  const warm = ['marjaryasana']
  const body = warm.concat(ordered.filter((k) => k !== 'marjaryasana'))
  const items = body.map((k) => poseItem(k, gs, level, D.pace, minutes >= 30 ? 1.3 : 1))

  // 4) breathing (1 practice for short plans, 2 for longer ones), dosha-aware and level-aware
  const breathPool = [...new Set([...D.breath, ...gs.flatMap((g) => GOALS[g].breath)])]
    .filter((k) => BREATH_FACTS[k].lvl <= level && !D.exclude.includes(k))
  const nb = minutes <= 10 ? 1 : 2
  breathPool.slice(0, nb).forEach((k) => items.push(breathItem(k, level, minutes)))

  // 5) closing relaxation / meditation
  items.push(restItem(gs, minutes))

  const totalMin = Math.max(5, Math.round(items.reduce((s, it) => s + it.secs, 0) / 60))
  const safety = [...new Set([...gs.flatMap((g) => GOALS[g].safety)])]
  return { items, totalMin, safety, doshaInfo: D }
}
