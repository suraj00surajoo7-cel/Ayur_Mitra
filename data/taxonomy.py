"""Maps each of the 100 dataset conditions (by id) to a broad body-system
category. Categories drive which yoga plan, articles and explanation themes
are shown on the recommendation page."""

CATEGORY_LABELS = {
    "digestive": "Digestive health",
    "respiratory": "Respiratory health",
    "metabolic": "Metabolic & endocrine health",
    "cardiac": "Heart & circulation",
    "musculoskeletal": "Joints, bones & muscles",
    "mental": "Mind, sleep & nervous system",
    "skin_hair": "Skin & hair",
    "urogenital": "Urinary & reproductive health",
    "ent_eye_oral": "Eyes, ears, throat & mouth",
    "immunity": "Immunity, fever & general vitality",
}

_RANGES = [
    (range(1, 16), "digestive"), (range(16, 25), "respiratory"),
    (range(25, 32), "metabolic"), (range(35, 41), "cardiac"),
    (range(41, 50), "musculoskeletal"), (range(50, 60), "mental"),
    (range(60, 70), "skin_hair"), (range(70, 80), "urogenital"),
    (range(80, 85), "ent_eye_oral"),
]
_OVERRIDES = {
    32: "urogenital",   # PCOS
    33: "immunity",     # Low immunity
    34: "metabolic",    # Vitamin D deficiency
    85: "immunity", 86: "immunity", 87: "immunity",
    88: "respiratory",  # sleep apnea
    89: "immunity", 90: "immunity", 91: "immunity", 92: "immunity",
    93: "cardiac", 94: "urogenital", 95: "respiratory",
    96: "musculoskeletal", 97: "metabolic", 98: "digestive",
    99: "respiratory", 100: "musculoskeletal",
}


def category_for_id(cid: int) -> str:
    if cid in _OVERRIDES:
        return _OVERRIDES[cid]
    for rng, cat in _RANGES:
        if cid in rng:
            return cat
    return "immunity"


def short_condition_name(name: str) -> str:
    """'Indigestion (Ajirna)' -> 'Indigestion'; drops '- supportive care' tails."""
    import re
    name = re.split(r"\s+-\s+", name)[0]
    return re.sub(r"\s*\(.*?\)\s*", " ", name).strip()
