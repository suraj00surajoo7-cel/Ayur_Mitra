/**
 * Pose library for the vector figure engine (see figure.js).
 * Angles are absolute screen degrees: 0 = right, 90 = down, 180 = left, -90 = up.
 * l = [thigh, shin, foot], a = [upper arm, forearm] or {reach:'ankle1'|'knee1'|'toe1'|'nose'|'lap'|'head'}.
 */
export const SHAPES = {
  // ---------------------------------------------------------------- standing
  tadasana: { view: 'front', torso: -90, l1: [92, 90, 60], l2: [88, 90, 120], a1: [95, 92], a2: [85, 88] },
  vrikshasana: { view: 'front', torso: -90, l1: [90, 90, 30], l2: [140, -12, 60], a1: [-118, -62], a2: [-62, -118] },
  trikonasana: { view: 'front', torso: -22, head: -55, l1: [57, 57, 20], l2: [123, 123, 160], a1: [92, 92], a2: [-95, -95] },
  virabhadrasana2: { view: 'front', torso: -90, l1: [22, 90, 10], l2: [143, 145, 190], a1: [2, 0], a2: [178, 180] },
  utkatasana: { view: 'side', torso: -66, head: 14, l1: [18, 108, 0], l2: [18, 108, 0], a1: [-36, -30], a2: [-36, -30] },
  natarajasana: { view: 'side', torso: -80, head: 4, l1: [88, 90, 0], l2: [135, 250, 270], a1: [-30, -22], a2: { reach: 'ankle2', bend: -1 } },
  uttanasana: { view: 'side', torso: 72, head: 12, l1: [90, 90, 0], l2: [90, 90, 0], a1: { reach: 'ankle1', bend: -1 }, a2: { reach: 'ankle1', bend: -1 } },
  suryanamaskar: { view: 'side', torso: -98, head: -8, arch: 4, l1: [90, 90, 0], l2: [90, 90, 0], a1: [-118, -102], a2: [-118, -102] },
  // ------------------------------------------------------------------ seated
  sukhasana: { view: 'front', torso: -90, l1: [18, 168, 80], l2: [162, 12, 100], a1: { reach: 'knee1' }, a2: { reach: 'knee2' } },
  padmasana: { view: 'front', torso: -90, l1: [14, 190, 80], l2: [166, -10, 100], a1: { reach: 'knee1' }, a2: { reach: 'knee2' } },
  vajrasana: { view: 'side', torso: -90, l1: [8, 180, 180], l2: [8, 180, 180], a1: { reach: 'knee1' }, a2: { reach: 'knee1' } },
  baddhakonasana: { view: 'front', torso: -90, l1: [24, 160, 90], l2: [156, 20, 90], a1: { reach: 'ankle1' }, a2: { reach: 'ankle2' } },
  paschimottanasana: { view: 'side', torso: -38, head: 62, arch: -5, l1: [0, 0, -75], l2: [0, 0, -75], a1: { reach: 'toe1', bend: -1 }, a2: { reach: 'toe1', bend: -1 } },
  janushirshasana: { view: 'side', torso: -38, head: 62, arch: -5, l1: [0, 0, -75], l2: [-12, 168, 90], a1: { reach: 'toe1', bend: -1 }, a2: { reach: 'toe1', bend: -1 } },
  ardhamatsyendrasana: { view: 'side', torso: -92, head: 6, l1: [-52, 96, 0], l2: [0, 0, -70], a1: { reach: 'knee1', bend: 1 }, a2: [150, 120] },
  chakki: { view: 'side', torso: -72, head: -4, l1: [-2, 0, -75], l2: [-2, 0, -75], a1: [-6, 0], a2: [-4, 2] },
  naukasana: { view: 'side', torso: -122, head: 20, l1: [-42, -42, -60], l2: [-42, -42, -60], a1: [-4, 0], a2: [-4, 0] },
  gomukhasana: { view: 'front', torso: -90, l1: [18, 168, 80], l2: [162, 12, 100], a1: [-86, 80], a2: [110, -70] },
  simhasana: { view: 'side', torso: -90, tongue: true, l1: [8, 180, 180], l2: [8, 180, 180], a1: { reach: 'knee1' }, a2: { reach: 'knee1' } },
  nadishodhana: { view: 'front', torso: -90, l1: [18, 168, 80], l2: [162, 12, 100], a1: { reach: 'nose', bend: 1 }, a2: { reach: 'knee2' } },
  bhramari: { view: 'front', torso: -90, l1: [18, 168, 80], l2: [162, 12, 100], a1: { reach: 'ear1', bend: 1 }, a2: { reach: 'ear2', bend: -1 } },
  dhyana: { view: 'front', torso: -90, l1: [18, 168, 80], l2: [162, 12, 100], a1: { reach: 'lap' }, a2: { reach: 'lap' } },
  // ------------------------------------------------------------ all fours etc
  marjaryasana: { view: 'side', torso: -16, head: 40, arch: -9, l1: [90, 180, 180], l2: [90, 180, 180], a1: [90, 90], a2: [90, 90] },
  balasana: { view: 'side', torso: -28, head: 95, arch: -4, l1: [8, 180, 180], l2: [8, 180, 180], a1: [100, 175], a2: [100, 175] },
  shashankasana: { view: 'side', torso: -30, head: 92, arch: -4, l1: [8, 180, 180], l2: [8, 180, 180], a1: [38, 8], a2: [38, 8] },
  ustrasana: { view: 'side', torso: -112, head: -22, arch: -9, l1: [90, 180, 180], l2: [90, 180, 180], a1: { reach: 'ankle1', bend: 1 }, a2: { reach: 'ankle1', bend: 1 } },
  adhomukha: { view: 'side', face: 1, torso: 38, head: 14, l1: [110, 108, 0], l2: [110, 108, 0], a1: [62, 76], a2: [62, 76] },
  // ------------------------------------------------------------------ prone
  bhujangasana: { view: 'side', torso: -52, head: -20, arch: -3, l1: [180, 180, 130], l2: [180, 180, 130], a1: [90, 90], a2: [90, 90] },
  dhanurasana: { view: 'side', torso: -54, head: -28, arch: -5, l1: [208, 282, 250], l2: [208, 282, 250], a1: { reach: 'ankle1', bend: 1 }, a2: { reach: 'ankle2', bend: 1 } },
  shalabhasana: { view: 'side', torso: -22, head: -30, l1: [190, 190, 120], l2: [190, 190, 120], a1: [172, 172], a2: [172, 172] },
  // ------------------------------------------------------------------ supine
  shavasana: { view: 'side', torso: 182, head: 0, l1: [-2, 0, -80], l2: [-2, 0, -80], a1: [14, 8], a2: [14, 8], face: 1 },
  setubandhasana: { view: 'side', torso: 138, head: 30, arch: 3, l1: [10, 92, 0], l2: [10, 92, 0], a1: [8, 4], a2: [8, 4] },
  viparitakarani: { view: 'side', torso: 182, head: 0, l1: [-90, -90, -90], l2: [-90, -90, -90], a1: [20, 10], a2: [20, 10] },
  matsyasana: { view: 'side', torso: 182, head: -40, arch: 9, l1: [-2, 0, -80], l2: [-2, 0, -80], a1: [14, 8], a2: [14, 8] },
  sarvangasana: { view: 'side', torso: 92, head: 80, l1: [-90, -90, -90], l2: [-90, -90, -90], a1: [12, -78], a2: [12, -78] },
  pawanmuktasana: { view: 'side', torso: 182, head: 0, l1: [-40, 150, 90], l2: [-40, 150, 90], a1: { reach: 'knee1', bend: -1 }, a2: { reach: 'knee1', bend: -1 } },
}
