import { HERBS, GENERIC_HERB, DOSHAS, PHYSIOLOGY } from './herbs.js'

/** find the herb record for an ingredient label such as "Ashwagandha" or "Sesame oil base" */
export function herbInfo(ingredient) {
  const key = ingredient.toLowerCase()
  const hit = Object.keys(HERBS).sort((a, b) => b.length - a.length).find((k) => key.includes(k))
  return hit ? { label: ingredient, ...HERBS[hit] } : { label: ingredient, name: ingredient, ...GENERIC_HERB }
}

/** Everything the Explainability card shows, derived from one dataset entry. */
export function buildExplanation(result, matchedTerms = []) {
  const doshas = result.dosha_list || []
  const dosha = doshas.map((d) => ({ name: d, ...DOSHAS[d] }))
  const herbs = (result.ingredients || []).map(herbInfo)
  return {
    doshas: dosha,
    herbs,
    physiology: PHYSIOLOGY[result.category] || PHYSIOLOGY.immunity,
    matched: matchedTerms,
  }
}

/* ---------------------------------------------------------------- chart data */

const VEHICLE = /(base|decoction|ghee|honey|sugar|jaggery|milk|water|oil$)/i

/**
 * Pie 1 – ingredient share. The dataset lists ingredients but not their weights, so
 * this is an ILLUSTRATIVE equal-part split (the way many classical churnas such as
 * Trikatu and Triphala are specified). Carriers (ghee, honey, oil bases…) are
 * shown as one "Carrier / base" slice.
 */
export function ingredientShare(result) {
  const list = result.ingredients || []
  const actives = list.filter((i) => !VEHICLE.test(i))
  const carriers = list.length - actives.length
  const parts = actives.length + (carriers ? 1 : 0)
  if (!parts) return []
  const each = Math.round((100 / parts) * 10) / 10
  const data = actives.map((n) => ({ name: n.replace(/\s*\(.*?\)/g, ''), value: each }))
  if (carriers) data.push({ name: 'Carrier / base', value: each })
  return data
}

/** Pie 2 – how the daily dose is split, parsed from the dosage text ("twice daily", "at bedtime"…). */
export function doseSlots(result) {
  const t = (result.dosage || '').toLowerCase()
  const slots = []
  if (/(thrice|three times|3 times|tid)/.test(t)) slots.push('Morning', 'Afternoon', 'Night')
  else if (/(twice|two times|2 times|bd\b|morning and|and evening|morning & evening)/.test(t)) slots.push('Morning', 'Night')
  else if (/(bedtime|night)/.test(t)) slots.push('Night')
  else if (/(morning|empty stomach)/.test(t)) slots.push('Morning')
  else if (/(once)/.test(t)) slots.push('Morning')
  else slots.push('Morning', 'Night')
  return slots.map((n) => ({ name: n, value: Math.round(1000 / slots.length) / 10 }))
}

/** Pie 3 – a typical classical three-phase treatment plan (12 weeks, illustrative). */
export const TREATMENT_PHASES = [
  { name: 'Shodhana · cleanse', weeks: 'Weeks 1-3', value: 25 },
  { name: 'Shamana · pacify', weeks: 'Weeks 4-9', value: 50 },
  { name: 'Rasayana · rejuvenate', weeks: 'Weeks 10-12', value: 25 },
]
