"""
Category taxonomy for the 100 conditions in dataset.py.

The dataset itself has no "body system" field, but the dashboards (pie charts of
what a user searches for), the article feed and the yoga sequences all need one.
Rather than guess from keywords at run time, every condition id is mapped here
explicitly so the grouping is predictable and easy to edit.
"""

CATEGORIES = {
    "digestive":  "Digestive Health",
    "liver":      "Liver & Detox",
    "respiratory": "Respiratory Health",
    "metabolic":  "Metabolism & Weight",
    "heart":      "Heart & Circulation",
    "joints":     "Joints, Bones & Muscles",
    "mind":       "Mind, Sleep & Stress",
    "neuro":      "Head & Nervous System",
    "skin":       "Skin Care",
    "hair":       "Hair Care",
    "urinary":    "Urinary & Kidney",
    "womens":     "Women's Health",
    "mens":       "Men's Health",
    "ent":        "Eyes, Ears, Throat & Mouth",
    "immunity":   "Immunity & Fever",
}

_RANGES = {
    "digestive":  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 14, 15, 98],
    "liver":      [11, 12],
    "respiratory": [16, 17, 18, 19, 20, 21, 23, 24, 88, 95, 99],
    "metabolic":  [25, 26, 27, 28, 29, 30, 93],
    "heart":      [35, 36, 37, 38, 39, 40],
    "joints":     [31, 34, 41, 42, 43, 44, 45, 46, 47, 48, 49, 96, 100],
    "mind":       [50, 51, 52, 57],
    "neuro":      [53, 54, 55, 56, 58, 59, 97],
    "skin":       [60, 61, 62, 63, 64, 65, 69, 89],
    "hair":       [66, 67, 68],
    "urinary":    [70, 71, 79, 94],
    "womens":     [32, 72, 73, 74, 77],
    "mens":       [75, 76, 78],
    "ent":        [22, 80, 81, 82, 83, 84],
    "immunity":   [33, 85, 86, 87, 90, 91, 92],
}

CATEGORY_BY_ID = {cid: slug for slug, ids in _RANGES.items() for cid in ids}


def category_of(entry):
    """Slug for a dataset entry (falls back to 'immunity' = general wellness)."""
    return CATEGORY_BY_ID.get(entry.get("id"), "immunity")


def split_doshas(dosha_text):
    """'Pitta-Kapha' / 'Vata-Rakta' / 'Tridosha (all three)' -> ['Pitta','Kapha'] etc.
    Only the three real doshas are returned (used for dosha pie charts)."""
    t = (dosha_text or "").lower()
    if "tridosha" in t:
        return ["Vata", "Pitta", "Kapha"]
    found = [d for d in ("Vata", "Pitta", "Kapha") if d.lower() in t]
    return found or ["Vata"]
