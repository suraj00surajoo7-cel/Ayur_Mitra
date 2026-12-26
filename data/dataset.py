"""Ayurvedic disease dataset (auto-generated). 100 conditions with Ayurvedic
formulations, ingredients, dosage, cautions, and Allopathic comparison data.
Each entry's "keywords" list is used for keyword-overlap symptom matching
in app.py's find_best_match() function.
"""

DATASET = [
    {
        "id": 1,
        "condition": "Indigestion (Ajirna)",
        "dosha": "Pitta-Kapha",
        "symptoms": [
            "Bloating",
            "heaviness",
            "belching",
            "loss of appetite"
        ],
        "medicines": [
            "Hingvashtak Churna"
        ],
        "ingredients": [
            "Hing (asafoetida)",
            "Ajwain",
            "Black pepper",
            "Ginger",
            "Cumin"
        ],
        "dosage": "1-3 g with warm water after meals, twice daily",
        "uses": "Improves Agni (digestive fire), relieves gas and bloating",
        "cautions": "Avoid in acute peptic ulcer/high Pitta with burning; not during pregnancy without advice",
        "advantage": "Root-cause correction of digestive fire, fewer long-term dependency issues, minimal GI irritation",
        "allopathic_medicine": "Antacids / Domperidone",
        "allopathic_ingredients": [
            "Aluminium hydroxide",
            "Domperidone"
        ],
        "allopathic_side_effects": "Constipation, cardiac rhythm changes with prolonged use",
        "diet": [
            "Light",
            "warm",
            "freshly cooked meals",
            "avoid cold/fried food"
        ],
        "yoga": [
            "Vajrasana after meals",
            "short walk",
            "avoid daytime sleep"
        ],
        "keywords": [
            "ajirna",
            "belching",
            "bloating",
            "heaviness",
            "indigestion",
            "loss of appetite"
        ]
    },
    {
        "id": 2,
        "condition": "Acidity/GERD (Amlapitta)",
        "dosha": "Pitta",
        "symptoms": [
            "Burning in chest/throat",
            "sour belching",
            "nausea"
        ],
        "medicines": [
            "Avipattikar Churna"
        ],
        "ingredients": [
            "Amla",
            "Haritaki",
            "Vidanga",
            "Trikatu",
            "Sugar"
        ],
        "dosage": "3-6 g at bedtime with water",
        "uses": "Balances excess Pitta, neutralizes acid, mild laxative",
        "cautions": "Avoid in diarrhea-prone individuals; monitor sugar content in diabetics",
        "advantage": "Non-habit forming, does not blunt stomach acid long-term, supports digestion",
        "allopathic_medicine": "Proton Pump Inhibitors (Omeprazole)",
        "allopathic_ingredients": [
            "Omeprazole (PPI class)"
        ],
        "allopathic_side_effects": "B12/Magnesium deficiency, headache, rebound acidity on stopping",
        "diet": [
            "Avoid spicy/fried/sour food",
            "no lying down right after meals"
        ],
        "yoga": [
            "Sheetali pranayama",
            "avoid late-night eating"
        ],
        "keywords": [
            "acidity/gerd",
            "amlapitta",
            "burning in chest/throat",
            "nausea",
            "sour belching"
        ]
    },
    {
        "id": 3,
        "condition": "Constipation (Vibandha)",
        "dosha": "Vata",
        "symptoms": [
            "Hard stools",
            "straining",
            "infrequent bowel movements"
        ],
        "medicines": [
            "Triphala Churna"
        ],
        "ingredients": [
            "Amalaki",
            "Bibhitaki",
            "Haritaki"
        ],
        "dosage": "3-5 g at bedtime with warm water",
        "uses": "Gentle bowel regulation, detoxifies colon, tones gut lining",
        "cautions": "Avoid in active diarrhea; use with caution in pregnancy",
        "advantage": "Non-habituating, nourishes gut mucosa rather than just stimulating it",
        "allopathic_medicine": "Stimulant laxatives (Bisacodyl)",
        "allopathic_ingredients": [
            "Bisacodyl",
            "Senna glycosides"
        ],
        "allopathic_side_effects": "Cramping, electrolyte loss, laxative dependency",
        "diet": [
            "Increase fibre",
            "warm water",
            "ghee in diet"
        ],
        "yoga": [
            "Pawanmuktasana",
            "adequate water intake",
            "regular walk"
        ],
        "keywords": [
            "constipation",
            "hard stools",
            "infrequent bowel movements",
            "straining",
            "vibandha"
        ]
    },
    {
        "id": 4,
        "condition": "Diarrhea (Atisara)",
        "dosha": "Pitta-Vata",
        "symptoms": [
            "Loose watery stools",
            "cramping",
            "dehydration"
        ],
        "medicines": [
            "Kutajarishta"
        ],
        "ingredients": [
            "Kutaj (Holarrhena antidysenterica)",
            "Jaggery",
            "Dhataki flowers"
        ],
        "dosage": "15-30 ml with equal water after meals, twice daily",
        "uses": "Antimicrobial and astringent action on gut, restores normal bowel pattern",
        "cautions": "Avoid in severe dehydration without ORS support; not for infants without supervision",
        "advantage": "Gentle on gut flora compared with broad-spectrum antibiotics",
        "allopathic_medicine": "Loperamide / Antibiotics",
        "allopathic_ingredients": [
            "Loperamide",
            "broad-spectrum antibiotics"
        ],
        "allopathic_side_effects": "Constipation rebound, gut flora disruption, antibiotic resistance",
        "diet": [
            "ORS",
            "banana",
            "rice",
            "curd (BRAT-type diet)"
        ],
        "yoga": [
            "Rest",
            "hydration",
            "avoid raw/street food"
        ],
        "keywords": [
            "atisara",
            "cramping",
            "dehydration",
            "diarrhea",
            "loose watery stools"
        ]
    },
    {
        "id": 5,
        "condition": "Irritable Bowel Syndrome",
        "dosha": "Vata-Pitta",
        "symptoms": [
            "Alternating constipation/diarrhea",
            "bloating",
            "cramps"
        ],
        "medicines": [
            "Sanjivani Vati + dietary Vata-pacifying regimen"
        ],
        "ingredients": [
            "Vacha",
            "Chitraka",
            "Guduchi",
            "Bhallataka"
        ],
        "dosage": "1-2 tablets twice daily after food",
        "uses": "Balances Vata-Pitta, reduces gut hypersensitivity",
        "cautions": "Not a substitute for ruling out organic disease; consult if red-flag symptoms",
        "advantage": "Addresses gut-nervous system link (Vata) rather than only masking symptoms",
        "allopathic_medicine": "Antispasmodics (Dicyclomine)",
        "allopathic_ingredients": [
            "Dicyclomine",
            "SSRIs (low dose)"
        ],
        "allopathic_side_effects": "Dry mouth, drowsiness, dependency in long-term use",
        "diet": [
            "Warm cooked meals",
            "avoid raw salads/caffeine"
        ],
        "yoga": [
            "Stress management",
            "Pawanmuktasana",
            "regular sleep"
        ],
        "keywords": [
            "alternating constipation/diarrhea",
            "bloating",
            "cramps",
            "irritable bowel syndrome"
        ]
    },
    {
        "id": 6,
        "condition": "Piles/Hemorrhoids (Arsha)",
        "dosha": "Apana Vata-Pitta",
        "symptoms": [
            "Painful/bleeding swelling near anus",
            "itching"
        ],
        "medicines": [
            "Abhayarishta + Triphala Guggulu"
        ],
        "ingredients": [
            "Haritaki",
            "Guggulu",
            "Triphala",
            "Dhataki"
        ],
        "dosage": "15-30 ml Abhayarishta twice daily; 2 tabs Triphala Guggulu twice daily",
        "uses": "Shrinks pile mass, improves bowel regularity, reduces bleeding",
        "cautions": "Avoid in active severe bleeding without evaluation; caution in pregnancy",
        "advantage": "Non-surgical management with fewer recurrence issues at early stage",
        "allopathic_medicine": "Topical corticosteroid/analgesic creams",
        "allopathic_ingredients": [
            "Hydrocortisone",
            "Lidocaine"
        ],
        "allopathic_side_effects": "Skin thinning with prolonged steroid cream use",
        "diet": [
            "High-fibre diet",
            "buttermilk",
            "avoid spicy food"
        ],
        "yoga": [
            "Sitz bath",
            "avoid prolonged sitting",
            "Vajrasana"
        ],
        "keywords": [
            "arsha",
            "itching",
            "painful/bleeding swelling near anus",
            "piles/hemorrhoids"
        ]
    },
    {
        "id": 7,
        "condition": "Peptic Ulcer",
        "dosha": "Pitta",
        "symptoms": [
            "Epigastric pain",
            "burning",
            "worse on empty stomach"
        ],
        "medicines": [
            "Kamadudha Ras + Yashtimadhu Churna"
        ],
        "ingredients": [
            "Praval Pishti",
            "Mukta Shukti",
            "Licorice (Yashtimadhu)"
        ],
        "dosage": "1 tab twice daily / 3 g Yashtimadhu twice daily",
        "uses": "Coats and heals mucosal lining, reduces acid aggravation",
        "cautions": "Avoid mercury/heavy-metal-containing formulations without certified source; monitor BP with licorice",
        "advantage": "Mucosal-healing approach, generally gentler on kidneys than long-term NSAID use",
        "allopathic_medicine": "H2 blockers / PPIs",
        "allopathic_ingredients": [
            "Ranitidine (withdrawn variants)",
            "Omeprazole"
        ],
        "allopathic_side_effects": "Long-term PPI use linked to fracture risk, B12 deficiency",
        "diet": [
            "Avoid NSAID overuse",
            "bland diet",
            "milk in moderation"
        ],
        "yoga": [
            "Stress reduction",
            "regular meal timing"
        ],
        "keywords": [
            "burning",
            "epigastric pain",
            "peptic ulcer",
            "worse on empty stomach"
        ]
    },
    {
        "id": 8,
        "condition": "Flatulence/Bloating",
        "dosha": "Vata",
        "symptoms": [
            "Excess gas",
            "distension",
            "discomfort"
        ],
        "medicines": [
            "Hingvashtak Churna"
        ],
        "ingredients": [
            "Hing",
            "Ajwain",
            "Saunf",
            "Black salt"
        ],
        "dosage": "1-2 g with warm water before meals",
        "uses": "Carminative action, reduces gas formation",
        "cautions": "Avoid excess in high Pitta/acidity individuals",
        "advantage": "Food-based digestive correction vs symptomatic gas relief only",
        "allopathic_medicine": "Simethicone",
        "allopathic_ingredients": [
            "Simethicone (generally safe",
            "but masks cause)"
        ],
        "allopathic_side_effects": "Rarely allergic reaction; does not address root digestive weakness",
        "diet": [
            "Avoid gas-forming foods (beans",
            "cabbage)",
            "eat slowly"
        ],
        "yoga": [
            "Vajrasana after meals",
            "avoid cold drinks"
        ],
        "keywords": [
            "discomfort",
            "distension",
            "excess gas",
            "flatulence/bloating"
        ]
    },
    {
        "id": 9,
        "condition": "Loss of Appetite (Agnimandya)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Reduced hunger",
            "dislike for food",
            "fatigue"
        ],
        "medicines": [
            "Chitrakadi Vati"
        ],
        "ingredients": [
            "Chitraka",
            "Pippali",
            "Hing",
            "Rock salt"
        ],
        "dosage": "1-2 tablets before meals with water",
        "uses": "Kindles digestive fire, stimulates appetite naturally",
        "cautions": "Avoid in active gastritis/ulcer flare",
        "advantage": "Improves natural hunger signal rather than forcing intake",
        "allopathic_medicine": "Appetite stimulants (Cyproheptadine)",
        "allopathic_ingredients": [
            "Cyproheptadine"
        ],
        "allopathic_side_effects": "Drowsiness, weight gain, dry mouth",
        "diet": [
            "Small frequent warm meals",
            "ginger before meals"
        ],
        "yoga": [
            "Light exercise",
            "morning walk"
        ],
        "keywords": [
            "agnimandya",
            "dislike for food",
            "fatigue",
            "loss of appetite",
            "reduced hunger"
        ]
    },
    {
        "id": 10,
        "condition": "Intestinal Worm Infestation (Krimi Roga)",
        "dosha": "Kapha",
        "symptoms": [
            "Abdominal pain",
            "itching anus",
            "poor growth in children"
        ],
        "medicines": [
            "Vidangarishta / Krimikuthar Ras"
        ],
        "ingredients": [
            "Vidanga",
            "Palasha",
            "Neem"
        ],
        "dosage": "15-20 ml Vidangarishta twice daily after food (adult dose)",
        "uses": "Anthelmintic and digestive-cleansing action",
        "cautions": "Confirm diagnosis before self-treating children; avoid overdose",
        "advantage": "Fewer neurological side effects reported vs some synthetic anthelmintics",
        "allopathic_medicine": "Albendazole/Mebendazole",
        "allopathic_ingredients": [
            "Albendazole"
        ],
        "allopathic_side_effects": "Nausea, headache, rare liver enzyme rise",
        "diet": [
            "Avoid sugary/stale food",
            "maintain hygiene"
        ],
        "yoga": [
            "Hand hygiene",
            "deworming hygiene practices"
        ],
        "keywords": [
            "abdominal pain",
            "intestinal worm infestation",
            "itching anus",
            "krimi roga",
            "poor growth in children"
        ]
    },
    {
        "id": 11,
        "condition": "Jaundice (Kamala)",
        "dosha": "Pitta",
        "symptoms": [
            "Yellow skin/eyes",
            "dark urine",
            "fatigue"
        ],
        "medicines": [
            "Arogyavardhini Vati + Bhumyamalaki"
        ],
        "ingredients": [
            "Kutki",
            "Guggulu",
            "Shilajit",
            "Bhumyamalaki"
        ],
        "dosage": "1-2 tablets twice daily after physician confirmation",
        "uses": "Supports liver detoxification, reduces bilirubin load",
        "cautions": "Needs concurrent medical monitoring of liver function; avoid self-medication in severe jaundice",
        "advantage": "Hepato-protective herbs support regeneration versus purely symptomatic care",
        "allopathic_medicine": "Supportive care (no specific allopathic cure for viral hepatitis)",
        "allopathic_ingredients": [
            "Paracetamol (used cautiously)"
        ],
        "allopathic_side_effects": "Hepatotoxicity risk if overdosed in liver disease",
        "diet": [
            "Light",
            "low-fat",
            "high-fluid diet",
            "avoid alcohol"
        ],
        "yoga": [
            "Complete rest",
            "avoid exertion"
        ],
        "keywords": [
            "dark urine",
            "fatigue",
            "jaundice",
            "kamala",
            "yellow skin/eyes"
        ]
    },
    {
        "id": 12,
        "condition": "Fatty Liver",
        "dosha": "Kapha-Medas",
        "symptoms": [
            "Right upper abdominal discomfort",
            "fatigue",
            "often asymptomatic"
        ],
        "medicines": [
            "Arogyavardhini Vati + Guggulu"
        ],
        "ingredients": [
            "Kutki",
            "Guggulu",
            "Katuki",
            "Chitraka"
        ],
        "dosage": "1 tablet twice daily after meals",
        "uses": "Reduces hepatic fat accumulation, supports metabolism",
        "cautions": "Monitor liver enzymes periodically; avoid unregulated products",
        "advantage": "Addresses metabolic root cause alongside lifestyle change",
        "allopathic_medicine": "Vitamin E / lifestyle management (no approved drug for many cases)",
        "allopathic_ingredients": [
            "Statins if co-prescribed"
        ],
        "allopathic_side_effects": "Muscle pain, liver enzyme elevation with statins",
        "diet": [
            "Low sugar",
            "low fried food",
            "weight-loss oriented diet"
        ],
        "yoga": [
            "Daily brisk walk 30-45 min",
            "weight management"
        ],
        "keywords": [
            "fatigue",
            "fatty liver",
            "often asymptomatic",
            "right upper abdominal discomfort"
        ]
    },
    {
        "id": 13,
        "condition": "Gastritis",
        "dosha": "Pitta",
        "symptoms": [
            "Upper abdominal burning",
            "nausea",
            "sour taste"
        ],
        "medicines": [
            "Kamadudha Ras + Shatavari"
        ],
        "ingredients": [
            "Praval Pishti",
            "Shatavari",
            "Yashtimadhu"
        ],
        "dosage": "1 tab twice daily / 3-6 g Shatavari powder",
        "uses": "Cools Pitta, soothes gastric mucosa",
        "cautions": "Avoid if on blood thinners without advice (interactions possible)",
        "advantage": "Mucosal-soothing without acid-rebound seen after stopping PPIs",
        "allopathic_medicine": "Antacids/PPIs",
        "allopathic_ingredients": [
            "Omeprazole",
            "Aluminium hydroxide"
        ],
        "allopathic_side_effects": "Rebound acidity, mineral malabsorption",
        "diet": [
            "Avoid tea/coffee on empty stomach",
            "bland diet"
        ],
        "yoga": [
            "Avoid stress",
            "eat on time"
        ],
        "keywords": [
            "gastritis",
            "nausea",
            "sour taste",
            "upper abdominal burning"
        ]
    },
    {
        "id": 14,
        "condition": "Nausea/Vomiting",
        "dosha": "Pitta-Kapha",
        "symptoms": [
            "Queasiness",
            "urge to vomit",
            "loss of appetite"
        ],
        "medicines": [
            "Sutshekhar Ras + Ginger"
        ],
        "ingredients": [
            "Praval Pishti",
            "Sunthi (dry ginger)",
            "Shankh Bhasma"
        ],
        "dosage": "1 tab twice daily with honey",
        "uses": "Settles stomach, balances Pitta-Kapha",
        "cautions": "Avoid Bhasma-based products without certified GMP source",
        "advantage": "Natural antiemetic without drowsiness common to synthetic antiemetics",
        "allopathic_medicine": "Ondansetron/Domperidone",
        "allopathic_ingredients": [
            "Domperidone"
        ],
        "allopathic_side_effects": "Cardiac rhythm changes with prolonged high dose",
        "diet": [
            "Ginger tea",
            "light khichdi",
            "small sips of water"
        ],
        "yoga": [
            "Rest",
            "avoid strong odours"
        ],
        "keywords": [
            "loss of appetite",
            "nausea/vomiting",
            "queasiness",
            "urge to vomit"
        ]
    },
    {
        "id": 15,
        "condition": "Food Poisoning",
        "dosha": "Pitta",
        "symptoms": [
            "Vomiting",
            "diarrhea",
            "abdominal cramps",
            "fever"
        ],
        "medicines": [
            "Kutajarishta + Bilva Churna"
        ],
        "ingredients": [
            "Kutaj",
            "Bilva",
            "Dhataki"
        ],
        "dosage": "15-20 ml twice daily after acute phase settles",
        "uses": "Antimicrobial, restores gut lining",
        "cautions": "Seek emergency care first if severe dehydration/high fever",
        "advantage": "Supports recovery of gut flora rather than only halting symptoms",
        "allopathic_medicine": "ORS + Antibiotics (if bacterial)",
        "allopathic_ingredients": [
            "Ciprofloxacin (in bacterial cases)"
        ],
        "allopathic_side_effects": "GI upset, tendon risk (rare), antibiotic resistance",
        "diet": [
            "ORS",
            "boiled water",
            "light diet post-recovery"
        ],
        "yoga": [
            "Rest",
            "hygiene practices going forward"
        ],
        "keywords": [
            "abdominal cramps",
            "diarrhea",
            "fever",
            "food poisoning",
            "vomiting"
        ]
    },
    {
        "id": 16,
        "condition": "Common Cold (Pratishyaya)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Runny nose",
            "sneezing",
            "mild fever",
            "congestion"
        ],
        "medicines": [
            "Sitopaladi Churna + Talisadi Churna"
        ],
        "ingredients": [
            "Sita (sugar candy)",
            "Vanshlochan",
            "Pippali",
            "Talisapatra"
        ],
        "dosage": "1-3 g with honey, 2-3 times daily",
        "uses": "Clears Kapha, eases congestion and cough",
        "cautions": "Diabetics should note sugar content; use sugar-free variant if available",
        "advantage": "Symptom relief without drowsiness typical of antihistamines",
        "allopathic_medicine": "Antihistamine + Paracetamol combo",
        "allopathic_ingredients": [
            "Chlorpheniramine",
            "Paracetamol"
        ],
        "allopathic_side_effects": "Drowsiness, dry mouth, liver load with paracetamol overuse",
        "diet": [
            "Warm fluids",
            "avoid cold/dairy at night"
        ],
        "yoga": [
            "Steam inhalation",
            "adequate rest"
        ],
        "keywords": [
            "common cold",
            "congestion",
            "mild fever",
            "pratishyaya",
            "runny nose",
            "sneezing"
        ]
    },
    {
        "id": 17,
        "condition": "Cough (Kasa)",
        "dosha": "Kapha",
        "symptoms": [
            "Persistent cough",
            "throat irritation",
            "mucus"
        ],
        "medicines": [
            "Talisadi Churna / Kantakari Avaleha"
        ],
        "ingredients": [
            "Talisapatra",
            "Pippali",
            "Kantakari",
            "Honey"
        ],
        "dosage": "3-6 g / 1-2 tsp avaleha twice daily",
        "uses": "Expectorant and soothing action on respiratory tract",
        "cautions": "Avoid Pippali-heavy formulas in high Pitta/acidity",
        "advantage": "Non-sedating expectorant vs codeine-based syrups",
        "allopathic_medicine": "Codeine-based cough syrup / Dextromethorphan",
        "allopathic_ingredients": [
            "Codeine",
            "Dextromethorphan"
        ],
        "allopathic_side_effects": "Drowsiness, dependency risk with codeine",
        "diet": [
            "Warm turmeric milk",
            "avoid cold drinks"
        ],
        "yoga": [
            "Steam inhalation",
            "throat gargles with warm salt water"
        ],
        "keywords": [
            "cough",
            "kasa",
            "mucus",
            "persistent cough",
            "throat irritation"
        ]
    },
    {
        "id": 18,
        "condition": "Bronchial Asthma (Tamaka Shwasa)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Wheezing",
            "breathlessness",
            "chest tightness"
        ],
        "medicines": [
            "Shwasa Kuthar Ras + Vasavaleha"
        ],
        "ingredients": [
            "Vasa (Adhatoda)",
            "Pippali",
            "Shringa Bhasma"
        ],
        "dosage": "1 tab twice daily / 1-2 tsp Vasavaleha twice daily, under supervision",
        "uses": "Bronchodilatory and Kapha-reducing action",
        "cautions": "Not a substitute for rescue inhalers in acute severe attack; needs pulmonologist co-management",
        "advantage": "Can reduce frequency of attacks with fewer systemic steroid effects when used long-term under guidance",
        "allopathic_medicine": "Inhaled corticosteroids + Bronchodilators (Salbutamol)",
        "allopathic_ingredients": [
            "Corticosteroids (Budesonide)",
            "Salbutamol"
        ],
        "allopathic_side_effects": "Oral thrush, tremors, long-term steroid effects on bone/adrenal axis",
        "diet": [
            "Avoid cold food/drinks",
            "dust exposure"
        ],
        "yoga": [
            "Pranayama (Anulom-Vilom)",
            "avoid known triggers"
        ],
        "keywords": [
            "breathlessness",
            "bronchial asthma",
            "chest tightness",
            "tamaka shwasa",
            "wheezing"
        ]
    },
    {
        "id": 19,
        "condition": "Bronchitis",
        "dosha": "Kapha",
        "symptoms": [
            "Productive cough",
            "chest congestion",
            "mild fever"
        ],
        "medicines": [
            "Sitopaladi Churna + Vasa Ghrita"
        ],
        "ingredients": [
            "Vasa",
            "Pippali",
            "Ghee",
            "Sitopaladi"
        ],
        "dosage": "3-6 g twice daily with honey",
        "uses": "Loosens mucus, soothes bronchial lining",
        "cautions": "Avoid Ghrita-based formulas in high cholesterol without guidance",
        "advantage": "Supports mucus clearance with fewer drowsiness effects",
        "allopathic_medicine": "Antibiotics (Azithromycin) if bacterial",
        "allopathic_ingredients": [
            "Azithromycin"
        ],
        "allopathic_side_effects": "GI upset, rare cardiac QT prolongation",
        "diet": [
            "Warm fluids",
            "avoid smoking/dust"
        ],
        "yoga": [
            "Steam inhalation",
            "breathing exercises"
        ],
        "keywords": [
            "bronchitis",
            "chest congestion",
            "mild fever",
            "productive cough"
        ]
    },
    {
        "id": 20,
        "condition": "Sinusitis",
        "dosha": "Kapha",
        "symptoms": [
            "Facial pain",
            "nasal block",
            "headache"
        ],
        "medicines": [
            "Shadbindu Taila (nasal drops) + Sitopaladi Churna"
        ],
        "ingredients": [
            "Sesame oil base",
            "herbal decoction",
            "Pippali"
        ],
        "dosage": "2 drops each nostril morning (Nasya); 3 g churna twice daily",
        "uses": "Clears sinus congestion via Nasya therapy",
        "cautions": "Nasya should be done on empty stomach and not right after food",
        "advantage": "Local drainage-based relief rather than only systemic decongestants",
        "allopathic_medicine": "Nasal decongestant sprays (Oxymetazoline)",
        "allopathic_ingredients": [
            "Oxymetazoline"
        ],
        "allopathic_side_effects": "Rebound congestion with prolonged use",
        "diet": [
            "Avoid cold/dairy",
            "warm fluids"
        ],
        "yoga": [
            "Steam inhalation",
            "Jala Neti (nasal rinse)"
        ],
        "keywords": [
            "facial pain",
            "headache",
            "nasal block",
            "sinusitis"
        ]
    },
    {
        "id": 21,
        "condition": "Allergic Rhinitis",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Sneezing bouts",
            "itchy nose/eyes",
            "watery discharge"
        ],
        "medicines": [
            "Sitopaladi Churna + Haridra Khand"
        ],
        "ingredients": [
            "Haridra (turmeric)",
            "Pippali",
            "Sita"
        ],
        "dosage": "3 g twice daily with honey",
        "uses": "Reduces hypersensitivity reaction, clears Kapha",
        "cautions": "Diabetics check sugar content in Haridra Khand",
        "advantage": "Fewer sedative effects than first-generation antihistamines",
        "allopathic_medicine": "Antihistamines (Cetirizine)",
        "allopathic_ingredients": [
            "Cetirizine"
        ],
        "allopathic_side_effects": "Drowsiness, dry mouth",
        "diet": [
            "Avoid known allergens",
            "dust",
            "cold exposure"
        ],
        "yoga": [
            "Jala Neti",
            "Pranayama"
        ],
        "keywords": [
            "allergic rhinitis",
            "itchy nose/eyes",
            "sneezing bouts",
            "watery discharge"
        ]
    },
    {
        "id": 22,
        "condition": "Tonsillitis",
        "dosha": "Kapha-Pitta",
        "symptoms": [
            "Sore throat",
            "swollen tonsils",
            "difficulty swallowing"
        ],
        "medicines": [
            "Khadiradi Vati + Yashtimadhu Churna"
        ],
        "ingredients": [
            "Khadira",
            "Yashtimadhu",
            "Pippali"
        ],
        "dosage": "1 lozenge dissolved slowly, 3-4 times daily",
        "uses": "Soothes throat, reduces inflammation",
        "cautions": "See physician if high fever/pus present (possible bacterial infection)",
        "advantage": "Local soothing action with minimal systemic exposure",
        "allopathic_medicine": "Antibiotics (Amoxicillin)",
        "allopathic_ingredients": [
            "Amoxicillin"
        ],
        "allopathic_side_effects": "Allergic reactions, GI upset, antibiotic resistance",
        "diet": [
            "Warm fluids",
            "avoid cold/fried food"
        ],
        "yoga": [
            "Warm salt-water gargles",
            "voice rest"
        ],
        "keywords": [
            "difficulty swallowing",
            "sore throat",
            "swollen tonsils",
            "tonsillitis"
        ]
    },
    {
        "id": 23,
        "condition": "Whooping Cough (Kaphaja Kasa in children)",
        "dosha": "Kapha",
        "symptoms": [
            "Severe bouts of coughing",
            "whoop sound",
            "vomiting after cough"
        ],
        "medicines": [
            "Vasavaleha (paediatric dose)"
        ],
        "ingredients": [
            "Vasa",
            "Pippali",
            "Honey base"
        ],
        "dosage": "As advised by paediatric vaidya based on age/weight",
        "uses": "Soothes airway, reduces cough severity",
        "cautions": "Requires medical supervision in infants; not a substitute for vaccination",
        "advantage": "Gentler on a child's system when combined with standard care",
        "allopathic_medicine": "Antibiotics (Azithromycin) + supportive care",
        "allopathic_ingredients": [
            "Azithromycin"
        ],
        "allopathic_side_effects": "GI upset, rare cardiac effects",
        "diet": [
            "Small frequent feeds",
            "avoid dust/smoke"
        ],
        "yoga": [
            "Rest",
            "humidified air",
            "isolation to prevent spread"
        ],
        "keywords": [
            "kaphaja kasa in children",
            "severe bouts of coughing",
            "vomiting after cough",
            "whoop sound",
            "whooping cough"
        ]
    },
    {
        "id": 24,
        "condition": "COPD (supportive care)",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Chronic breathlessness",
            "cough",
            "reduced exercise tolerance"
        ],
        "medicines": [
            "Shwasa Kuthar Ras + Chyawanprash"
        ],
        "ingredients": [
            "Pippali",
            "Vasa",
            "Amla-based Chyawanprash"
        ],
        "dosage": "1 tab twice daily; 1-2 tsp Chyawanprash daily",
        "uses": "Supports lung capacity and general immunity",
        "cautions": "Not a replacement for bronchodilators/oxygen therapy; needs pulmonologist co-management",
        "advantage": "Adjunct that may improve quality of life alongside standard therapy",
        "allopathic_medicine": "Bronchodilators + inhaled steroids",
        "allopathic_ingredients": [
            "Tiotropium",
            "Budesonide"
        ],
        "allopathic_side_effects": "Dry mouth, oral thrush, tremors",
        "diet": [
            "Warm",
            "light",
            "easily digestible food"
        ],
        "yoga": [
            "Pranayama",
            "graded breathing exercises"
        ],
        "keywords": [
            "chronic breathlessness",
            "copd",
            "cough",
            "reduced exercise tolerance"
        ]
    },
    {
        "id": 25,
        "condition": "Type 2 Diabetes (Madhumeha)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Excess thirst/urination",
            "fatigue",
            "slow wound healing"
        ],
        "medicines": [
            "Chandraprabha Vati + Vijaysar Kadha"
        ],
        "ingredients": [
            "Vijaysar (Pterocarpus marsupium)",
            "Guggulu",
            "Shilajit"
        ],
        "dosage": "2 tablets twice daily / 30 ml Vijaysar decoction twice daily",
        "uses": "Supports blood sugar regulation, improves metabolism",
        "cautions": "Must monitor blood glucose regularly; not a substitute for insulin in Type 1 or advanced Type 2",
        "advantage": "Can complement allopathic control with fewer hypoglycemia episodes when properly monitored",
        "allopathic_medicine": "Metformin / Sulfonylureas",
        "allopathic_ingredients": [
            "Metformin",
            "Glimepiride"
        ],
        "allopathic_side_effects": "GI upset, risk of hypoglycemia (sulfonylureas), B12 deficiency (metformin)",
        "diet": [
            "Low glycemic index diet",
            "bitter gourd",
            "fenugreek"
        ],
        "yoga": [
            "Daily walk 30-45 min",
            "weight management",
            "yoga"
        ],
        "keywords": [
            "excess thirst/urination",
            "fatigue",
            "madhumeha",
            "slow wound healing",
            "type 2 diabetes"
        ]
    },
    {
        "id": 26,
        "condition": "Obesity (Sthaulya)",
        "dosha": "Kapha-Medas",
        "symptoms": [
            "Excess body weight",
            "breathlessness on exertion",
            "fatigue"
        ],
        "medicines": [
            "Medohar Guggulu + Triphala Churna"
        ],
        "ingredients": [
            "Guggulu",
            "Triphala",
            "Vidanga"
        ],
        "dosage": "2 tablets twice daily / 3-5 g Triphala at bedtime",
        "uses": "Improves fat metabolism, supports digestion",
        "cautions": "Avoid in pregnancy/lactation without guidance; monitor thyroid alongside",
        "advantage": "Addresses metabolic imbalance rather than only appetite suppression",
        "allopathic_medicine": "Orlistat / GLP-1 agonists",
        "allopathic_ingredients": [
            "Orlistat"
        ],
        "allopathic_side_effects": "Oily stools, fat-soluble vitamin malabsorption",
        "diet": [
            "Low-fat",
            "high-fibre diet",
            "avoid processed sugar"
        ],
        "yoga": [
            "Daily exercise",
            "Surya Namaskar"
        ],
        "keywords": [
            "breathlessness on exertion",
            "excess body weight",
            "fatigue",
            "obesity",
            "sthaulya"
        ]
    },
    {
        "id": 27,
        "condition": "Hypothyroidism",
        "dosha": "Kapha",
        "symptoms": [
            "Fatigue",
            "weight gain",
            "cold intolerance",
            "hair loss"
        ],
        "medicines": [
            "Kanchnar Guggulu + Punarnava"
        ],
        "ingredients": [
            "Kanchnar",
            "Guggulu",
            "Punarnava",
            "Triphala"
        ],
        "dosage": "2 tablets twice daily after food",
        "uses": "Supports thyroid function and metabolism",
        "cautions": "Do not stop prescribed Levothyroxine without physician's advice; monitor TSH regularly",
        "advantage": "May be used as an adjunct to reduce dose-dependency over time under supervision",
        "allopathic_medicine": "Levothyroxine",
        "allopathic_ingredients": [
            "Levothyroxine (excess dose)"
        ],
        "allopathic_side_effects": "Palpitations, insomnia, bone density loss if over-dosed",
        "diet": [
            "Iodine-adequate diet",
            "avoid excess raw cruciferous vegetables"
        ],
        "yoga": [
            "Regular exercise",
            "stress management"
        ],
        "keywords": [
            "cold intolerance",
            "fatigue",
            "hair loss",
            "hypothyroidism",
            "weight gain"
        ]
    },
    {
        "id": 28,
        "condition": "Hyperthyroidism",
        "dosha": "Pitta",
        "symptoms": [
            "Weight loss",
            "palpitations",
            "heat intolerance",
            "tremors"
        ],
        "medicines": [
            "Kanchnar Guggulu (Pitta-balanced) + Brahmi"
        ],
        "ingredients": [
            "Kanchnar",
            "Brahmi",
            "Shatavari"
        ],
        "dosage": "As advised, generally 1-2 tablets twice daily",
        "uses": "Calms Pitta aggravation, supports gland balance",
        "cautions": "Needs concurrent endocrinologist monitoring; not for self-management of thyrotoxic crisis",
        "advantage": "Supportive/calming role alongside definitive medical treatment",
        "allopathic_medicine": "Methimazole / Beta blockers",
        "allopathic_ingredients": [
            "Methimazole"
        ],
        "allopathic_side_effects": "Liver toxicity (rare), agranulocytosis (rare but serious)",
        "diet": [
            "Cooling foods",
            "avoid excess caffeine"
        ],
        "yoga": [
            "Calming yoga",
            "adequate rest"
        ],
        "keywords": [
            "heat intolerance",
            "hyperthyroidism",
            "palpitations",
            "tremors",
            "weight loss"
        ]
    },
    {
        "id": 29,
        "condition": "High Cholesterol (Hyperlipidemia)",
        "dosha": "Kapha-Medas",
        "symptoms": [
            "Often asymptomatic",
            "fatigue",
            "xanthomas in severe cases"
        ],
        "medicines": [
            "Arjunarishta + Guggulu"
        ],
        "ingredients": [
            "Arjuna bark",
            "Guggulu",
            "Pippali"
        ],
        "dosage": "15-30 ml Arjunarishta twice daily / 1 tab Guggulu twice daily",
        "uses": "Supports lipid metabolism and heart health",
        "cautions": "Monitor lipid profile regularly; not a replacement for statins in high-risk cardiac patients",
        "advantage": "Cardio-protective action with fewer muscle-related side effects reported",
        "allopathic_medicine": "Statins (Atorvastatin)",
        "allopathic_ingredients": [
            "Atorvastatin"
        ],
        "allopathic_side_effects": "Muscle pain (myopathy), liver enzyme elevation",
        "diet": [
            "Low saturated fat diet",
            "more fibre"
        ],
        "yoga": [
            "Daily walk",
            "avoid sedentary lifestyle"
        ],
        "keywords": [
            "fatigue",
            "high cholesterol",
            "hyperlipidemia",
            "often asymptomatic",
            "xanthomas in severe cases"
        ]
    },
    {
        "id": 30,
        "condition": "Metabolic Syndrome",
        "dosha": "Kapha-Medas",
        "symptoms": [
            "Central obesity",
            "high BP",
            "high sugar",
            "high triglycerides"
        ],
        "medicines": [
            "Medohar Guggulu + Chandraprabha Vati"
        ],
        "ingredients": [
            "Guggulu",
            "Vijaysar",
            "Triphala"
        ],
        "dosage": "2 tablets each twice daily after food",
        "uses": "Multi-pronged correction of metabolic imbalance",
        "cautions": "Requires periodic monitoring of sugar, BP, and lipids",
        "advantage": "Addresses multiple risk factors together rather than one drug per parameter",
        "allopathic_medicine": "Combination therapy (Metformin + Statin + Antihypertensive)",
        "allopathic_ingredients": [
            "Multiple drug interactions possible"
        ],
        "allopathic_side_effects": "Cumulative side effect burden from polypharmacy",
        "diet": [
            "Low-carb",
            "low-fat",
            "high-fibre diet"
        ],
        "yoga": [
            "Daily 45 min exercise",
            "weight loss focus"
        ],
        "keywords": [
            "central obesity",
            "high bp",
            "high sugar",
            "high triglycerides",
            "metabolic syndrome"
        ]
    },
    {
        "id": 31,
        "condition": "Gout (Vatarakta)",
        "dosha": "Vata-Rakta",
        "symptoms": [
            "Sudden joint pain (often big toe)",
            "redness",
            "swelling"
        ],
        "medicines": [
            "Kaishore Guggulu + Punarnavadi Kadha"
        ],
        "ingredients": [
            "Guggulu",
            "Punarnava",
            "Triphala",
            "Guduchi"
        ],
        "dosage": "2 tablets twice daily / 30 ml decoction twice daily",
        "uses": "Reduces uric acid load, eases joint inflammation",
        "cautions": "Avoid purine-rich food; use cautiously with pre-existing kidney disease",
        "advantage": "Anti-inflammatory action without common NSAID gastric irritation",
        "allopathic_medicine": "NSAIDs (Colchicine, Allopurinol)",
        "allopathic_ingredients": [
            "Colchicine",
            "Allopurinol"
        ],
        "allopathic_side_effects": "GI upset, rare severe skin reactions with Allopurinol",
        "diet": [
            "Avoid red meat",
            "alcohol",
            "high-purine foods"
        ],
        "yoga": [
            "Rest during flare",
            "gentle joint mobility later"
        ],
        "keywords": [
            "gout",
            "redness",
            "sudden joint pain (often big toe)",
            "swelling",
            "vatarakta"
        ]
    },
    {
        "id": 32,
        "condition": "Polycystic Ovary Syndrome (PCOS)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Irregular periods",
            "weight gain",
            "acne",
            "excess hair growth"
        ],
        "medicines": [
            "Kanchnar Guggulu + Ashokarishta"
        ],
        "ingredients": [
            "Kanchnar",
            "Ashoka bark",
            "Shatavari"
        ],
        "dosage": "2 tablets twice daily / 15-30 ml Ashokarishta twice daily",
        "uses": "Regulates menstrual cycle, supports hormonal balance",
        "cautions": "Needs periodic hormonal panel monitoring; not a substitute for fertility treatment when needed",
        "advantage": "Addresses root metabolic-hormonal imbalance alongside symptom relief",
        "allopathic_medicine": "Oral contraceptives / Metformin",
        "allopathic_ingredients": [
            "Ethinylestradiol",
            "Metformin"
        ],
        "allopathic_side_effects": "Mood changes, clot risk (OCPs), GI upset (Metformin)",
        "diet": [
            "Low-glycemic diet",
            "avoid processed food"
        ],
        "yoga": [
            "Regular exercise",
            "weight management",
            "stress reduction"
        ],
        "keywords": [
            "acne",
            "excess hair growth",
            "irregular periods",
            "pcos",
            "polycystic ovary syndrome",
            "weight gain"
        ]
    },
    {
        "id": 33,
        "condition": "Low Immunity",
        "dosha": "Kapha-Vata-imbalance",
        "symptoms": [
            "Frequent infections",
            "fatigue",
            "slow recovery"
        ],
        "medicines": [
            "Chyawanprash + Guduchi Churna"
        ],
        "ingredients": [
            "Amla",
            "Guduchi",
            "Ashwagandha",
            "honey base"
        ],
        "dosage": "1-2 tsp Chyawanprash daily / 3-5 g Guduchi churna daily",
        "uses": "Broad immunomodulatory and rejuvenative action",
        "cautions": "Diabetics should choose sugar-free Chyawanprash variant",
        "advantage": "Builds baseline immunity rather than only treating acute infection",
        "allopathic_medicine": "Multivitamin supplements",
        "allopathic_ingredients": [
            "Synthetic vitamin/mineral excess"
        ],
        "allopathic_side_effects": "Rare toxicity with excess fat-soluble vitamins",
        "diet": [
            "Balanced diet rich in seasonal fruits/vegetables"
        ],
        "yoga": [
            "Adequate sleep",
            "regular moderate exercise"
        ],
        "keywords": [
            "fatigue",
            "frequent infections",
            "low immunity",
            "slow recovery"
        ]
    },
    {
        "id": 34,
        "condition": "Vitamin D Deficiency",
        "dosha": "Vata",
        "symptoms": [
            "Bone/muscle pain",
            "fatigue",
            "frequent illness"
        ],
        "medicines": [
            "Ashwagandha Churna + sunlight-based regimen"
        ],
        "ingredients": [
            "Ashwagandha",
            "Shatavari"
        ],
        "dosage": "3-5 g Ashwagandha churna with warm milk at bedtime",
        "uses": "Supports bone/muscle strength and vitality",
        "cautions": "Confirm deficiency via blood test before high-dose supplementation",
        "advantage": "Whole-herb nourishment vs isolated high-dose synthetic vitamin risk",
        "allopathic_medicine": "Vitamin D3 supplements (Cholecalciferol)",
        "allopathic_ingredients": [
            "Cholecalciferol (high-dose)"
        ],
        "allopathic_side_effects": "Hypercalcemia if over-supplemented",
        "diet": [
            "Dairy",
            "fortified foods",
            "mushrooms"
        ],
        "yoga": [
            "15-20 min morning sunlight exposure",
            "weight-bearing exercise"
        ],
        "keywords": [
            "bone/muscle pain",
            "fatigue",
            "frequent illness",
            "vitamin d deficiency"
        ]
    },
    {
        "id": 35,
        "condition": "Hypertension (Raktachaap Vriddhi)",
        "dosha": "Pitta-Vata",
        "symptoms": [
            "Headache",
            "dizziness",
            "high BP reading"
        ],
        "medicines": [
            "Sarpagandha Ghan Vati + Arjunarishta"
        ],
        "ingredients": [
            "Sarpagandha (Rauwolfia)",
            "Arjuna bark"
        ],
        "dosage": "1 tablet twice daily / 15-30 ml Arjunarishta twice daily",
        "uses": "Calms nervous system, supports heart and vessel tone",
        "cautions": "Sarpagandha can cause drowsiness/depression in sensitive individuals; monitor BP regularly",
        "advantage": "Fewer instances of dry cough/electrolyte disturbance seen with some allopathic classes",
        "allopathic_medicine": "ACE inhibitors / Beta blockers",
        "allopathic_ingredients": [
            "Enalapril",
            "Atenolol"
        ],
        "allopathic_side_effects": "Dry cough (ACE-I), fatigue, electrolyte imbalance",
        "diet": [
            "Low salt diet",
            "more potassium-rich food"
        ],
        "yoga": [
            "Daily walk",
            "Shavasana",
            "stress reduction"
        ],
        "keywords": [
            "dizziness",
            "headache",
            "high bp reading",
            "hypertension",
            "raktachaap vriddhi"
        ]
    },
    {
        "id": 36,
        "condition": "Hypotension",
        "dosha": "Vata",
        "symptoms": [
            "Dizziness",
            "fatigue",
            "fainting spells"
        ],
        "medicines": [
            "Ashwagandha Churna + Chyawanprash"
        ],
        "ingredients": [
            "Ashwagandha",
            "Amla",
            "Licorice"
        ],
        "dosage": "3-5 g twice daily with warm milk",
        "uses": "Improves stamina and vascular tone",
        "cautions": "Monitor BP if on other cardiac medication concurrently",
        "advantage": "Gradual, nourishing correction rather than stimulant-based short-term fix",
        "allopathic_medicine": "Fludrocortisone / increased salt & fluid",
        "allopathic_ingredients": [
            "Fludrocortisone"
        ],
        "allopathic_side_effects": "Fluid retention, potassium loss",
        "diet": [
            "Adequate salt and fluid intake",
            "small frequent meals"
        ],
        "yoga": [
            "Avoid sudden posture change",
            "gentle exercise"
        ],
        "keywords": [
            "dizziness",
            "fainting spells",
            "fatigue",
            "hypotension"
        ]
    },
    {
        "id": 37,
        "condition": "Angina (supportive care)",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Chest discomfort on exertion",
            "breathlessness"
        ],
        "medicines": [
            "Arjunarishta + Arjun Ksheerpak"
        ],
        "ingredients": [
            "Arjuna bark",
            "Milk decoction"
        ],
        "dosage": "15-30 ml twice daily after food, alongside cardiac care",
        "uses": "Strengthens heart muscle, supports circulation",
        "cautions": "Never a substitute for emergency cardiac care/nitrate therapy in acute angina",
        "advantage": "May support long-term heart health as an adjunct under cardiologist supervision",
        "allopathic_medicine": "Nitrates / Beta blockers",
        "allopathic_ingredients": [
            "Glyceryl trinitrate",
            "Metoprolol"
        ],
        "allopathic_side_effects": "Headache (nitrates), fatigue (beta blockers)",
        "diet": [
            "Low-fat",
            "low-salt heart-healthy diet"
        ],
        "yoga": [
            "Graded light exercise as advised",
            "stress management"
        ],
        "keywords": [
            "angina",
            "breathlessness",
            "chest discomfort on exertion"
        ]
    },
    {
        "id": 38,
        "condition": "Palpitations",
        "dosha": "Vata-Pitta",
        "symptoms": [
            "Rapid/irregular heartbeat sensation",
            "anxiety"
        ],
        "medicines": [
            "Brahmi Vati + Arjunarishta"
        ],
        "ingredients": [
            "Brahmi",
            "Jatamansi",
            "Arjuna"
        ],
        "dosage": "1 tablet twice daily / 15 ml Arjunarishta twice daily",
        "uses": "Calms nervous system, stabilizes heart rhythm perception",
        "cautions": "Rule out underlying arrhythmia with ECG before relying solely on herbal support",
        "advantage": "Calming, non-sedative approach for stress-linked palpitations",
        "allopathic_medicine": "Beta blockers",
        "allopathic_ingredients": [
            "Propranolol"
        ],
        "allopathic_side_effects": "Fatigue, cold extremities, masking of hypoglycemia symptoms",
        "diet": [
            "Avoid excess caffeine/alcohol"
        ],
        "yoga": [
            "Pranayama",
            "adequate sleep",
            "stress reduction"
        ],
        "keywords": [
            "anxiety",
            "palpitations",
            "rapid/irregular heartbeat sensation"
        ]
    },
    {
        "id": 39,
        "condition": "Varicose Veins",
        "dosha": "Vata-Rakta",
        "symptoms": [
            "Bulging veins",
            "leg heaviness",
            "aching"
        ],
        "medicines": [
            "Punarnavadi Guggulu + Manjishtha Churna"
        ],
        "ingredients": [
            "Punarnava",
            "Guggulu",
            "Manjishtha"
        ],
        "dosage": "2 tablets twice daily / 3 g Manjishtha churna daily",
        "uses": "Improves venous tone and circulation",
        "cautions": "Avoid prolonged standing; seek evaluation if ulceration develops",
        "advantage": "Supports vein health without the bruising risk of some procedures",
        "allopathic_medicine": "Compression therapy / Venotonic drugs",
        "allopathic_ingredients": [
            "Diosmin/Hesperidin combinations (generally mild)"
        ],
        "allopathic_side_effects": "GI discomfort in some users",
        "diet": [
            "Avoid excess salt",
            "stay hydrated"
        ],
        "yoga": [
            "Leg elevation",
            "walking",
            "avoid prolonged standing"
        ],
        "keywords": [
            "aching",
            "bulging veins",
            "leg heaviness",
            "varicose veins"
        ]
    },
    {
        "id": 40,
        "condition": "Atherosclerosis (supportive)",
        "dosha": "Kapha-Medas",
        "symptoms": [
            "Often silent",
            "fatigue",
            "chest discomfort in advanced stage"
        ],
        "medicines": [
            "Arjunarishta + Guggulu"
        ],
        "ingredients": [
            "Arjuna",
            "Guggulu",
            "Pippali"
        ],
        "dosage": "15-30 ml twice daily / 1 tab Guggulu twice daily",
        "uses": "Supports arterial wall health and lipid metabolism",
        "cautions": "Requires cardiology monitoring; not for use instead of prescribed anticoagulants",
        "advantage": "Adjunctive vascular support alongside standard risk-factor management",
        "allopathic_medicine": "Statins + Antiplatelets (Aspirin)",
        "allopathic_ingredients": [
            "Aspirin",
            "Atorvastatin"
        ],
        "allopathic_side_effects": "GI bleeding risk (aspirin), myopathy (statins)",
        "diet": [
            "Low saturated fat",
            "more fibre and omega-3 sources"
        ],
        "yoga": [
            "Regular aerobic exercise as advised"
        ],
        "keywords": [
            "atherosclerosis",
            "chest discomfort in advanced stage",
            "fatigue",
            "often silent"
        ]
    },
    {
        "id": 41,
        "condition": "Osteoarthritis (Sandhivata)",
        "dosha": "Vata",
        "symptoms": [
            "Joint pain",
            "stiffness",
            "reduced mobility"
        ],
        "medicines": [
            "Yograj Guggulu + Mahanarayan Taila"
        ],
        "ingredients": [
            "Guggulu",
            "Trikatu",
            "Sesame oil base for external use"
        ],
        "dosage": "2 tablets twice daily; oil for external massage",
        "uses": "Reduces joint Vata, lubricates and eases stiffness",
        "cautions": "Avoid vigorous massage on acutely inflamed joint",
        "advantage": "Improves mobility with fewer GI/kidney effects than long-term NSAID use",
        "allopathic_medicine": "NSAIDs (Diclofenac)",
        "allopathic_ingredients": [
            "Diclofenac"
        ],
        "allopathic_side_effects": "GI ulceration, kidney strain with long-term use",
        "diet": [
            "Warm",
            "unctuous (ghee-based) diet",
            "avoid cold/dry food"
        ],
        "yoga": [
            "Gentle joint mobility exercises",
            "warm oil massage"
        ],
        "keywords": [
            "joint pain",
            "osteoarthritis",
            "reduced mobility",
            "sandhivata",
            "stiffness"
        ]
    },
    {
        "id": 42,
        "condition": "Rheumatoid Arthritis (Amavata)",
        "dosha": "Vata-Kapha (Ama)",
        "symptoms": [
            "Symmetric joint swelling",
            "morning stiffness",
            "fatigue"
        ],
        "medicines": [
            "Simhanad Guggulu + Rasnasaptak Kadha"
        ],
        "ingredients": [
            "Guggulu",
            "Rasna",
            "Erandmool",
            "Trikatu"
        ],
        "dosage": "2 tablets twice daily / 30 ml decoction twice daily",
        "uses": "Digests Ama (toxins), reduces joint inflammation",
        "cautions": "Needs rheumatologist monitoring for disease progression (joint damage risk)",
        "advantage": "Targets underlying Ama toxin process alongside symptom relief",
        "allopathic_medicine": "DMARDs (Methotrexate) / NSAIDs",
        "allopathic_ingredients": [
            "Methotrexate"
        ],
        "allopathic_side_effects": "Liver toxicity, bone marrow suppression, needs regular blood monitoring",
        "diet": [
            "Light",
            "easily digestible",
            "avoid curd/cold food during flare"
        ],
        "yoga": [
            "Gentle stretching once inflammation subsides"
        ],
        "keywords": [
            "amavata",
            "fatigue",
            "morning stiffness",
            "rheumatoid arthritis",
            "symmetric joint swelling"
        ]
    },
    {
        "id": 43,
        "condition": "Chronic Back Pain / Sciatica (Gridhrasi)",
        "dosha": "Vata",
        "symptoms": [
            "Lower back pain radiating to leg",
            "numbness"
        ],
        "medicines": [
            "Yograj Guggulu + Dashmoolarishta"
        ],
        "ingredients": [
            "Guggulu",
            "Dashmool roots"
        ],
        "dosage": "2 tablets twice daily / 15-30 ml Dashmoolarishta twice daily",
        "uses": "Reduces Vata-driven nerve compression pain",
        "cautions": "Seek imaging if progressive weakness/loss of bladder control (red flag)",
        "advantage": "Combines internal and external (Basti/oil) therapy for root-level relief",
        "allopathic_medicine": "NSAIDs + Muscle relaxants (Diclofenac, Baclofen)",
        "allopathic_ingredients": [
            "Diclofenac",
            "Baclofen"
        ],
        "allopathic_side_effects": "GI irritation, drowsiness, dependency risk",
        "diet": [
            "Warm",
            "unctuous diet",
            "avoid cold exposure to back"
        ],
        "yoga": [
            "Gentle back-strengthening exercises",
            "avoid heavy lifting"
        ],
        "keywords": [
            "chronic back pain / sciatica",
            "gridhrasi",
            "lower back pain radiating to leg",
            "numbness"
        ]
    },
    {
        "id": 44,
        "condition": "Cervical Spondylosis",
        "dosha": "Vata",
        "symptoms": [
            "Neck stiffness",
            "pain radiating to shoulder/arm"
        ],
        "medicines": [
            "Mahanarayan Taila (external) + Yograj Guggulu"
        ],
        "ingredients": [
            "Sesame oil base",
            "Guggulu",
            "Trikatu"
        ],
        "dosage": "External massage daily; 2 tablets twice daily internally",
        "uses": "Eases neck stiffness, improves local circulation",
        "cautions": "Avoid vigorous neck movement during acute pain",
        "advantage": "Combines local and systemic care, less reliance on daily analgesics",
        "allopathic_medicine": "NSAIDs + Muscle relaxants",
        "allopathic_ingredients": [
            "Ibuprofen",
            "Thiocolchicoside"
        ],
        "allopathic_side_effects": "GI upset, muscle relaxant drowsiness",
        "diet": [
            "Warm diet",
            "avoid excessive screen-time neck posture"
        ],
        "yoga": [
            "Neck mobility exercises",
            "warm compress"
        ],
        "keywords": [
            "cervical spondylosis",
            "neck stiffness",
            "pain radiating to shoulder/arm"
        ]
    },
    {
        "id": 45,
        "condition": "Frozen Shoulder",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Shoulder stiffness",
            "restricted movement",
            "night pain"
        ],
        "medicines": [
            "Mahanarayan Taila + Yograj Guggulu"
        ],
        "ingredients": [
            "Sesame oil base",
            "Guggulu"
        ],
        "dosage": "External massage twice daily; 2 tablets Guggulu twice daily",
        "uses": "Improves joint mobility, reduces stiffness gradually",
        "cautions": "Combine with graded physiotherapy for best results",
        "advantage": "Gentle mobility-restoring approach vs steroid injection risks",
        "allopathic_medicine": "Intra-articular steroid injection / NSAIDs",
        "allopathic_ingredients": [
            "Triamcinolone (injection)"
        ],
        "allopathic_side_effects": "Local tissue atrophy, blood sugar spikes",
        "diet": [
            "Warm",
            "nourishing diet"
        ],
        "yoga": [
            "Guided shoulder mobility exercises (physiotherapy)"
        ],
        "keywords": [
            "frozen shoulder",
            "night pain",
            "restricted movement",
            "shoulder stiffness"
        ]
    },
    {
        "id": 46,
        "condition": "Osteoporosis",
        "dosha": "Vata-Asthi Kshaya",
        "symptoms": [
            "Bone fragility",
            "fracture risk",
            "back pain"
        ],
        "medicines": [
            "Ashwagandha Churna + Praval Pishti"
        ],
        "ingredients": [
            "Ashwagandha",
            "Praval Pishti (coral calcium)",
            "Shatavari"
        ],
        "dosage": "3-5 g Ashwagandha + 1 tsp Praval Pishti with milk daily",
        "uses": "Supports bone density and strength naturally",
        "cautions": "Ensure certified source for Bhasma/Pishti products; monitor calcium levels",
        "advantage": "Whole-mineral nourishment approach alongside standard calcium/vitamin D",
        "allopathic_medicine": "Bisphosphonates (Alendronate)",
        "allopathic_ingredients": [
            "Alendronate"
        ],
        "allopathic_side_effects": "Esophageal irritation, rare jaw osteonecrosis",
        "diet": [
            "Calcium and protein-rich diet",
            "dairy",
            "leafy greens"
        ],
        "yoga": [
            "Weight-bearing exercise",
            "sunlight exposure"
        ],
        "keywords": [
            "back pain",
            "bone fragility",
            "fracture risk",
            "osteoporosis"
        ]
    },
    {
        "id": 47,
        "condition": "Muscle Cramps",
        "dosha": "Vata",
        "symptoms": [
            "Sudden painful muscle contraction",
            "usually legs"
        ],
        "medicines": [
            "Ashwagandha Churna + Dashmool Kadha"
        ],
        "ingredients": [
            "Ashwagandha",
            "Dashmool roots"
        ],
        "dosage": "3-5 g at bedtime with warm milk",
        "uses": "Relaxes muscles, balances Vata",
        "cautions": "Rule out electrolyte imbalance if cramps are frequent/severe",
        "advantage": "Addresses Vata imbalance broadly rather than one-off symptomatic relief",
        "allopathic_medicine": "Quinine / Electrolyte supplements",
        "allopathic_ingredients": [
            "Quinine sulfate"
        ],
        "allopathic_side_effects": "Cinchonism (tinnitus, visual disturbance) with quinine",
        "diet": [
            "Adequate hydration",
            "potassium/magnesium-rich food"
        ],
        "yoga": [
            "Gentle stretching before sleep"
        ],
        "keywords": [
            "muscle cramps",
            "sudden painful muscle contraction",
            "usually legs"
        ]
    },
    {
        "id": 48,
        "condition": "Fibromyalgia (supportive)",
        "dosha": "Vata",
        "symptoms": [
            "Widespread pain",
            "fatigue",
            "sleep disturbance"
        ],
        "medicines": [
            "Ashwagandha Churna + Balarishta"
        ],
        "ingredients": [
            "Ashwagandha",
            "Bala",
            "Guduchi"
        ],
        "dosage": "3-5 g Ashwagandha twice daily / 15-30 ml Balarishta twice daily",
        "uses": "Improves stamina, reduces generalized Vata-driven pain",
        "cautions": "Chronic condition, pair with graded exercise and professional care",
        "advantage": "Fewer sedative/dependency concerns than some neuropathic pain drugs",
        "allopathic_medicine": "Pregabalin / Duloxetine",
        "allopathic_ingredients": [
            "Pregabalin",
            "Duloxetine"
        ],
        "allopathic_side_effects": "Weight gain, drowsiness, dependency potential",
        "diet": [
            "Warm",
            "grounding diet",
            "regular meal timing"
        ],
        "yoga": [
            "Gentle yoga",
            "adequate consistent sleep schedule"
        ],
        "keywords": [
            "fatigue",
            "fibromyalgia",
            "sleep disturbance",
            "widespread pain"
        ]
    },
    {
        "id": 49,
        "condition": "Sports Injury / Sprain",
        "dosha": "Vata-Rakta",
        "symptoms": [
            "Localized swelling",
            "pain",
            "restricted movement"
        ],
        "medicines": [
            "Mahanarayan Taila + Lakshadi Guggulu"
        ],
        "ingredients": [
            "Sesame oil base",
            "Laksha (lac)",
            "Guggulu"
        ],
        "dosage": "External application 2x daily; 2 tablets Lakshadi Guggulu twice daily",
        "uses": "Speeds tissue healing, reduces swelling",
        "cautions": "Use ice in first 24-48 hours for acute injury before heat-based oils",
        "advantage": "Supports natural tissue repair with fewer GI effects than long-term NSAID use",
        "allopathic_medicine": "NSAIDs (Ibuprofen) + RICE protocol",
        "allopathic_ingredients": [
            "Ibuprofen"
        ],
        "allopathic_side_effects": "GI irritation, delayed healing with prolonged NSAID use (per some studies)",
        "diet": [
            "Protein-adequate diet for tissue repair"
        ],
        "yoga": [
            "Rest initially",
            "then guided mobility exercises"
        ],
        "keywords": [
            "localized swelling",
            "pain",
            "restricted movement",
            "sports injury / sprain"
        ]
    },
    {
        "id": 50,
        "condition": "Insomnia (Anidra)",
        "dosha": "Vata",
        "symptoms": [
            "Difficulty falling/staying asleep",
            "daytime fatigue"
        ],
        "medicines": [
            "Ashwagandha Churna + Brahmi Vati"
        ],
        "ingredients": [
            "Ashwagandha",
            "Brahmi",
            "Jatamansi"
        ],
        "dosage": "3-5 g Ashwagandha with warm milk at bedtime; 1 Brahmi Vati twice daily",
        "uses": "Calms nervous system, promotes natural sleep",
        "cautions": "Avoid combining with sedative allopathic drugs without medical advice",
        "advantage": "Non-habit-forming compared with benzodiazepine dependency risk",
        "allopathic_medicine": "Benzodiazepines (Alprazolam) / Zolpidem",
        "allopathic_ingredients": [
            "Alprazolam",
            "Zolpidem"
        ],
        "allopathic_side_effects": "Dependency, next-day drowsiness, withdrawal symptoms",
        "diet": [
            "Avoid caffeine after afternoon",
            "light dinner"
        ],
        "yoga": [
            "Fixed sleep schedule",
            "Shavasana",
            "digital screen limit before bed"
        ],
        "keywords": [
            "anidra",
            "daytime fatigue",
            "difficulty falling/staying asleep",
            "insomnia"
        ]
    },
    {
        "id": 51,
        "condition": "Anxiety",
        "dosha": "Vata",
        "symptoms": [
            "Excess worry",
            "restlessness",
            "racing thoughts"
        ],
        "medicines": [
            "Brahmi Vati + Ashwagandha Churna"
        ],
        "ingredients": [
            "Brahmi",
            "Jatamansi",
            "Ashwagandha"
        ],
        "dosage": "1 tablet twice daily / 3-5 g churna daily",
        "uses": "Calms mind, reduces stress hormone response",
        "cautions": "Seek professional care for severe/persistent anxiety; not a substitute for therapy in clinical cases",
        "advantage": "Lower dependency risk than benzodiazepines for long-term use",
        "allopathic_medicine": "Benzodiazepines / SSRIs",
        "allopathic_ingredients": [
            "Alprazolam",
            "Sertraline"
        ],
        "allopathic_side_effects": "Dependency (benzo), initial nausea/sexual side effects (SSRIs)",
        "diet": [
            "Avoid excess caffeine",
            "regular meals"
        ],
        "yoga": [
            "Pranayama",
            "meditation",
            "regular physical activity"
        ],
        "keywords": [
            "anxiety",
            "excess worry",
            "racing thoughts",
            "restlessness"
        ]
    },
    {
        "id": 52,
        "condition": "Depression (mild, supportive)",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Low mood",
            "loss of interest",
            "fatigue"
        ],
        "medicines": [
            "Ashwagandha Churna + Brahmi Ghrita"
        ],
        "ingredients": [
            "Ashwagandha",
            "Brahmi",
            "Ghee base"
        ],
        "dosage": "3-5 g / 1 tsp Ghrita daily with milk, under guidance",
        "uses": "Supports mood and nervous system resilience",
        "cautions": "Not a replacement for professional mental health care in moderate-severe depression",
        "advantage": "Can be a gentler adjunct with fewer sexual/weight-gain side effects",
        "allopathic_medicine": "SSRIs (Fluoxetine)",
        "allopathic_ingredients": [
            "Fluoxetine"
        ],
        "allopathic_side_effects": "Sexual dysfunction, weight change, initial worsening of anxiety",
        "diet": [
            "Regular balanced meals",
            "avoid skipping food"
        ],
        "yoga": [
            "Sunlight exposure",
            "physical activity",
            "social engagement",
            "therapy"
        ],
        "keywords": [
            "depression",
            "fatigue",
            "loss of interest",
            "low mood"
        ]
    },
    {
        "id": 53,
        "condition": "Migraine (Ardhavabhedaka)",
        "dosha": "Pitta-Vata",
        "symptoms": [
            "One-sided throbbing headache",
            "nausea",
            "light sensitivity"
        ],
        "medicines": [
            "Sootshekhar Ras + Godanti Bhasma"
        ],
        "ingredients": [
            "Praval Pishti",
            "Godanti Bhasma",
            "Shankh Bhasma"
        ],
        "dosage": "1 tablet twice daily with honey, certified source only",
        "uses": "Cools Pitta, reduces headache frequency/intensity",
        "cautions": "Ensure Bhasma products are from GMP-certified manufacturers; avoid triggers",
        "advantage": "Preventive, Pitta-balancing approach vs purely abortive drug use",
        "allopathic_medicine": "Triptans (Sumatriptan) / NSAIDs",
        "allopathic_ingredients": [
            "Sumatriptan"
        ],
        "allopathic_side_effects": "Chest tightness, medication-overuse headache with frequent use",
        "diet": [
            "Avoid trigger foods (aged cheese",
            "caffeine excess)",
            "regular meals"
        ],
        "yoga": [
            "Adequate sleep",
            "stress management",
            "Shirodhara therapy"
        ],
        "keywords": [
            "ardhavabhedaka",
            "light sensitivity",
            "migraine",
            "nausea",
            "one-sided throbbing headache"
        ]
    },
    {
        "id": 54,
        "condition": "Tension Headache",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Dull band-like head pain",
            "neck tightness"
        ],
        "medicines": [
            "Godanti Bhasma + Brahmi Vati"
        ],
        "ingredients": [
            "Godanti Bhasma",
            "Brahmi"
        ],
        "dosage": "1 tablet twice daily, certified source",
        "uses": "Relieves head/neck tension, calms mind",
        "cautions": "Use certified Bhasma preparations only; avoid overuse",
        "advantage": "Fewer rebound-headache concerns than frequent analgesic use",
        "allopathic_medicine": "Paracetamol/NSAIDs",
        "allopathic_ingredients": [
            "Paracetamol (overuse)"
        ],
        "allopathic_side_effects": "Medication-overuse headache, liver load with frequent high dose",
        "diet": [
            "Adequate hydration",
            "regular meals"
        ],
        "yoga": [
            "Neck relaxation exercises",
            "adequate sleep"
        ],
        "keywords": [
            "dull band-like head pain",
            "neck tightness",
            "tension headache"
        ]
    },
    {
        "id": 55,
        "condition": "Memory Loss / Cognitive Decline",
        "dosha": "Vata",
        "symptoms": [
            "Forgetfulness",
            "reduced concentration"
        ],
        "medicines": [
            "Brahmi Ghrita + Ashwagandha Churna"
        ],
        "ingredients": [
            "Brahmi",
            "Shankhpushpi",
            "Ashwagandha",
            "Ghee"
        ],
        "dosage": "1 tsp Ghrita with milk daily; 3-5 g churna daily",
        "uses": "Nourishes nervous tissue, supports memory and focus",
        "cautions": "Not a cure for diagnosed dementia; use as supportive care alongside medical management",
        "advantage": "Nourishing, low-side-effect approach for age-related mild decline",
        "allopathic_medicine": "Donepezil (for diagnosed dementia)",
        "allopathic_ingredients": [
            "Donepezil"
        ],
        "allopathic_side_effects": "GI upset, bradycardia (slow heart rate)",
        "diet": [
            "Nuts",
            "ghee",
            "protein-adequate diet"
        ],
        "yoga": [
            "Mental exercises",
            "regular physical activity",
            "adequate sleep"
        ],
        "keywords": [
            "forgetfulness",
            "memory loss / cognitive decline",
            "reduced concentration"
        ]
    },
    {
        "id": 56,
        "condition": "Vertigo",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Spinning sensation",
            "imbalance",
            "nausea"
        ],
        "medicines": [
            "Brahmi Vati + Sootshekhar Ras"
        ],
        "ingredients": [
            "Brahmi",
            "Praval Pishti"
        ],
        "dosage": "1 tablet each twice daily",
        "uses": "Calms inner-ear related Vata disturbance",
        "cautions": "Rule out serious causes (BPPV, stroke) with medical evaluation first",
        "advantage": "Supportive calming role alongside vestibular rehabilitation",
        "allopathic_medicine": "Betahistine / Antihistamines (Meclizine)",
        "allopathic_ingredients": [
            "Meclizine"
        ],
        "allopathic_side_effects": "Drowsiness, dry mouth",
        "diet": [
            "Avoid sudden head movement triggers",
            "adequate hydration"
        ],
        "yoga": [
            "Vestibular rehab exercises as advised",
            "gentle yoga"
        ],
        "keywords": [
            "imbalance",
            "nausea",
            "spinning sensation",
            "vertigo"
        ]
    },
    {
        "id": 57,
        "condition": "Chronic Stress",
        "dosha": "Vata",
        "symptoms": [
            "Irritability",
            "fatigue",
            "poor sleep",
            "muscle tension"
        ],
        "medicines": [
            "Ashwagandha Churna + Brahmi Vati"
        ],
        "ingredients": [
            "Ashwagandha",
            "Brahmi",
            "Jatamansi"
        ],
        "dosage": "3-5 g / 1 tablet twice daily",
        "uses": "Adaptogenic support for stress resilience",
        "cautions": "Seek counselling for persistent/severe stress alongside herbal support",
        "advantage": "Builds resilience over time rather than only blunting symptoms acutely",
        "allopathic_medicine": "Benzodiazepines (short-term)",
        "allopathic_ingredients": [
            "Alprazolam"
        ],
        "allopathic_side_effects": "Dependency risk, sedation",
        "diet": [
            "Regular balanced meals",
            "avoid excess caffeine"
        ],
        "yoga": [
            "Meditation",
            "Pranayama",
            "regular exercise",
            "adequate sleep"
        ],
        "keywords": [
            "chronic stress",
            "fatigue",
            "irritability",
            "muscle tension",
            "poor sleep"
        ]
    },
    {
        "id": 58,
        "condition": "Epilepsy (supportive, adjunct only)",
        "dosha": "Vata",
        "symptoms": [
            "Recurrent seizures",
            "post-seizure confusion"
        ],
        "medicines": [
            "Brahmi Ghrita (as adjunct only",
            "under specialist supervision)"
        ],
        "ingredients": [
            "Brahmi",
            "Vacha",
            "Ghee base"
        ],
        "dosage": "As advised by specialist alongside prescribed anticonvulsants",
        "uses": "May support nervous system tone as an adjunct",
        "cautions": "MUST NOT replace anticonvulsant medication; abrupt withdrawal of allopathic drugs is dangerous",
        "advantage": "Potential adjunct role only, always under joint neurologist-vaidya supervision",
        "allopathic_medicine": "Anticonvulsants (Sodium Valproate, Phenytoin)",
        "allopathic_ingredients": [
            "Sodium Valproate",
            "Phenytoin"
        ],
        "allopathic_side_effects": "Liver toxicity, drowsiness, gum overgrowth (phenytoin)",
        "diet": [
            "Regular meal timing",
            "avoid sleep deprivation"
        ],
        "yoga": [
            "Strict medication adherence",
            "seizure-safety precautions"
        ],
        "keywords": [
            "epilepsy",
            "post-seizure confusion",
            "recurrent seizures"
        ]
    },
    {
        "id": 59,
        "condition": "Parkinson's Disease (supportive, adjunct only)",
        "dosha": "Vata",
        "symptoms": [
            "Tremor",
            "rigidity",
            "slowed movement"
        ],
        "medicines": [
            "Ashwagandha Churna + Mucuna pruriens (Kapikachhu)"
        ],
        "ingredients": [
            "Ashwagandha",
            "Kapikachhu (natural L-DOPA source)"
        ],
        "dosage": "As advised by specialist, alongside prescribed Levodopa therapy",
        "uses": "May support nervous system function as adjunct",
        "cautions": "Kapikachhu naturally contains L-DOPA, must coordinate dosing with neurologist to avoid overlap toxicity",
        "advantage": "Adjunct role studied for symptom support; not a replacement for Levodopa therapy",
        "allopathic_medicine": "Levodopa/Carbidopa",
        "allopathic_ingredients": [
            "Levodopa"
        ],
        "allopathic_side_effects": "Dyskinesia with long-term use, nausea, on-off fluctuations",
        "diet": [
            "Protein-timing consideration with Levodopa dosing (ask physician)"
        ],
        "yoga": [
            "Physiotherapy",
            "balance exercises"
        ],
        "keywords": [
            "parkinson's disease",
            "rigidity",
            "slowed movement",
            "tremor"
        ]
    },
    {
        "id": 60,
        "condition": "Eczema (Vicharchika)",
        "dosha": "Kapha-Pitta",
        "symptoms": [
            "Itchy",
            "red",
            "inflamed skin patches"
        ],
        "medicines": [
            "Khadirarishta + Mahamanjishthadi Kadha"
        ],
        "ingredients": [
            "Khadira",
            "Manjishtha",
            "Neem"
        ],
        "dosage": "15-30 ml Khadirarishta twice daily; 30 ml Kadha twice daily",
        "uses": "Blood-purifying and anti-inflammatory action",
        "cautions": "Avoid known food/contact triggers; patch-test topical oils first",
        "advantage": "Addresses underlying blood/skin imbalance vs only suppressing inflammation",
        "allopathic_medicine": "Topical corticosteroids",
        "allopathic_ingredients": [
            "Betamethasone (topical steroid)"
        ],
        "allopathic_side_effects": "Skin thinning, rebound flare on stopping",
        "diet": [
            "Avoid curd",
            "sour/fermented food",
            "allergenic food triggers"
        ],
        "yoga": [
            "Avoid scratching",
            "gentle moisturizing routine"
        ],
        "keywords": [
            "eczema",
            "inflamed skin patches",
            "itchy",
            "red",
            "vicharchika"
        ]
    },
    {
        "id": 61,
        "condition": "Psoriasis (Kitibha)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Thick scaly plaques",
            "itching",
            "redness"
        ],
        "medicines": [
            "Mahamanjishthadi Kadha + Khadirarishta"
        ],
        "ingredients": [
            "Manjishtha",
            "Khadira",
            "Neem",
            "Guduchi"
        ],
        "dosage": "30 ml Kadha twice daily; 15-30 ml Khadirarishta twice daily",
        "uses": "Detoxifies blood, reduces plaque formation gradually",
        "cautions": "Chronic condition, needs sustained, monitored treatment; avoid abrupt steroid withdrawal without plan",
        "advantage": "Fewer systemic immune-suppression concerns than biologics for milder cases",
        "allopathic_medicine": "Topical steroids / Methotrexate (severe cases)",
        "allopathic_ingredients": [
            "Methotrexate",
            "Clobetasol"
        ],
        "allopathic_side_effects": "Liver toxicity (Methotrexate), skin thinning (steroids)",
        "diet": [
            "Avoid alcohol",
            "sour/fermented foods"
        ],
        "yoga": [
            "Sun exposure in moderation",
            "stress reduction"
        ],
        "keywords": [
            "itching",
            "kitibha",
            "psoriasis",
            "redness",
            "thick scaly plaques"
        ]
    },
    {
        "id": 62,
        "condition": "Acne (Yauvanpidika)",
        "dosha": "Kapha-Pitta",
        "symptoms": [
            "Facial pimples",
            "blackheads",
            "oily skin"
        ],
        "medicines": [
            "Khadirarishta + Panchatikta Ghrita Guggulu"
        ],
        "ingredients": [
            "Khadira",
            "Neem",
            "Guggulu"
        ],
        "dosage": "15-30 ml twice daily; 2 tablets Guggulu twice daily",
        "uses": "Purifies blood, reduces oil/inflammation",
        "cautions": "Avoid picking lesions; consult if cystic/scarring acne",
        "advantage": "Gradual root-level correction with lower risk of skin thinning",
        "allopathic_medicine": "Topical retinoids / Isotretinoin",
        "allopathic_ingredients": [
            "Isotretinoin"
        ],
        "allopathic_side_effects": "Dry skin/lips, birth-defect risk in pregnancy, mood changes (rare)",
        "diet": [
            "Avoid oily/fried food",
            "more water and fibre"
        ],
        "yoga": [
            "Gentle cleansing routine",
            "avoid touching face"
        ],
        "keywords": [
            "acne",
            "blackheads",
            "facial pimples",
            "oily skin",
            "yauvanpidika"
        ]
    },
    {
        "id": 63,
        "condition": "Vitiligo (Shwitra)",
        "dosha": "Kapha-Vata-Pitta imbalance",
        "symptoms": [
            "White depigmented skin patches"
        ],
        "medicines": [
            "Khadirarishta + Bakuchi (Psoralea) oil (external)"
        ],
        "ingredients": [
            "Khadira",
            "Bakuchi",
            "Manjishtha"
        ],
        "dosage": "15-30 ml internally twice daily; oil applied externally with sun exposure as advised",
        "uses": "Supports gradual repigmentation with combined internal-external therapy",
        "cautions": "Bakuchi with sun exposure needs careful supervised timing to avoid burns",
        "advantage": "Long-term supportive approach; results are gradual, similar timeline to phototherapy",
        "allopathic_medicine": "Topical corticosteroids / Phototherapy (NB-UVB)",
        "allopathic_ingredients": [
            "Corticosteroids (topical)"
        ],
        "allopathic_side_effects": "Skin thinning with prolonged steroid use",
        "diet": [
            "Balanced nutritious diet"
        ],
        "yoga": [
            "Protected sun exposure as advised",
            "stress management"
        ],
        "keywords": [
            "shwitra",
            "vitiligo",
            "white depigmented skin patches"
        ]
    },
    {
        "id": 64,
        "condition": "Fungal Infection / Ringworm (Dadru)",
        "dosha": "Kapha-Pitta",
        "symptoms": [
            "Circular itchy rash with defined edges"
        ],
        "medicines": [
            "Khadirarishta + Neem oil (external)"
        ],
        "ingredients": [
            "Khadira",
            "Neem"
        ],
        "dosage": "15-30 ml internally twice daily; neem oil applied externally twice daily",
        "uses": "Antifungal and blood-purifying action",
        "cautions": "Maintain hygiene, avoid sharing towels/clothing during treatment",
        "advantage": "Lower risk of contact irritation compared with some strong topical antifungals",
        "allopathic_medicine": "Topical/Oral antifungals (Clotrimazole, Terbinafine)",
        "allopathic_ingredients": [
            "Terbinafine (oral)"
        ],
        "allopathic_side_effects": "Liver enzyme changes with oral antifungal use",
        "diet": [
            "Avoid excess sugar",
            "keep skin dry"
        ],
        "yoga": [
            "Loose cotton clothing",
            "good hygiene"
        ],
        "keywords": [
            "circular itchy rash with defined edges",
            "dadru",
            "fungal infection / ringworm"
        ]
    },
    {
        "id": 65,
        "condition": "Urticaria/Hives (Sheetapitta)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Sudden itchy raised welts on skin"
        ],
        "medicines": [
            "Sitopaladi Churna + Khadirarishta"
        ],
        "ingredients": [
            "Sitopaladi",
            "Khadira"
        ],
        "dosage": "3 g / 15 ml twice daily",
        "uses": "Calms allergic skin reaction, balances Kapha-Vata",
        "cautions": "Identify and avoid trigger allergen; seek care if breathing difficulty occurs",
        "advantage": "Fewer drowsiness effects than sedating antihistamines",
        "allopathic_medicine": "Antihistamines (Cetirizine, Levocetirizine)",
        "allopathic_ingredients": [
            "Cetirizine"
        ],
        "allopathic_side_effects": "Drowsiness, dry mouth",
        "diet": [
            "Avoid known allergenic foods",
            "cold exposure"
        ],
        "yoga": [
            "Loose clothing",
            "avoid overheating"
        ],
        "keywords": [
            "sheetapitta",
            "sudden itchy raised welts on skin",
            "urticaria/hives"
        ]
    },
    {
        "id": 66,
        "condition": "Dandruff",
        "dosha": "Kapha",
        "symptoms": [
            "Flaking scalp",
            "itching"
        ],
        "medicines": [
            "Neem oil / Bhringraj Taila (external) + Khadirarishta"
        ],
        "ingredients": [
            "Neem",
            "Bhringraj",
            "Khadira"
        ],
        "dosage": "Scalp massage 2-3 times weekly; 15 ml Khadirarishta twice daily",
        "uses": "Reduces scalp Kapha, controls fungal overgrowth",
        "cautions": "Patch test oil before full scalp application",
        "advantage": "Gentle scalp-nourishing action vs harsher medicated shampoo chemicals",
        "allopathic_medicine": "Antifungal shampoo (Ketoconazole)",
        "allopathic_ingredients": [
            "Ketoconazole (topical)"
        ],
        "allopathic_side_effects": "Scalp irritation, rare contact dermatitis",
        "diet": [
            "Reduce oily/sugary food"
        ],
        "yoga": [
            "Regular scalp hygiene",
            "stress reduction"
        ],
        "keywords": [
            "dandruff",
            "flaking scalp",
            "itching"
        ]
    },
    {
        "id": 67,
        "condition": "Hair Fall (Khalitya)",
        "dosha": "Vata-Pitta",
        "symptoms": [
            "Excess hair shedding",
            "thinning"
        ],
        "medicines": [
            "Bhringraj Taila (external) + Ashwagandha Churna"
        ],
        "ingredients": [
            "Bhringraj",
            "Amla",
            "Ashwagandha"
        ],
        "dosage": "Scalp oil massage 2-3x weekly; 3-5 g churna daily",
        "uses": "Strengthens hair root, nourishes scalp",
        "cautions": "Address underlying cause (thyroid, anemia, stress) alongside treatment",
        "advantage": "Nourishing approach with minimal systemic hormonal effects",
        "allopathic_medicine": "Minoxidil (topical) / Finasteride",
        "allopathic_ingredients": [
            "Finasteride"
        ],
        "allopathic_side_effects": "Sexual side effects (rare but reported), scalp irritation (Minoxidil)",
        "diet": [
            "Protein and iron-rich diet"
        ],
        "yoga": [
            "Stress management",
            "gentle hair care",
            "adequate sleep"
        ],
        "keywords": [
            "excess hair shedding",
            "hair fall",
            "khalitya",
            "thinning"
        ]
    },
    {
        "id": 68,
        "condition": "Premature Graying of Hair (Palitya)",
        "dosha": "Pitta",
        "symptoms": [
            "Early graying of hair"
        ],
        "medicines": [
            "Bhringraj Taila (external) + Amalaki Rasayana"
        ],
        "ingredients": [
            "Bhringraj",
            "Amalaki",
            "Neelini"
        ],
        "dosage": "Scalp massage regularly; 1 tsp Amalaki Rasayana daily",
        "uses": "Nourishes hair pigment-supporting tissue",
        "cautions": "Genetic/stress-related graying may have limited reversal, set realistic expectations",
        "advantage": "Nourishing, low-risk approach vs limited allopathic options for this condition",
        "allopathic_medicine": "No standard allopathic drug treatment (cosmetic dyeing is common alternative)",
        "allopathic_ingredients": [
            "Hair dye chemicals (PPD)"
        ],
        "allopathic_side_effects": "Allergic contact dermatitis from hair dye chemicals",
        "diet": [
            "Iron",
            "B12",
            "and copper-adequate diet"
        ],
        "yoga": [
            "Stress reduction",
            "adequate sleep"
        ],
        "keywords": [
            "early graying of hair",
            "palitya",
            "premature graying of hair"
        ]
    },
    {
        "id": 69,
        "condition": "Non-healing Wounds/Ulcers (Vrana)",
        "dosha": "Kapha-Pitta",
        "symptoms": [
            "Slow-healing skin breaks",
            "discharge"
        ],
        "medicines": [
            "Jatyadi Taila (external) + Triphala wash"
        ],
        "ingredients": [
            "Jati leaves",
            "Neem",
            "Turmeric",
            "Triphala decoction"
        ],
        "dosage": "External dressing daily with clean technique",
        "uses": "Promotes wound cleaning and healing",
        "cautions": "Diabetic/vascular ulcers need concurrent medical management; monitor for infection signs",
        "advantage": "Supports natural healing with antimicrobial herbal action",
        "allopathic_medicine": "Antibiotic dressings / Systemic antibiotics",
        "allopathic_ingredients": [
            "Various antibiotics (e.g.",
            "Cephalexin)"
        ],
        "allopathic_side_effects": "GI upset, antibiotic resistance risk",
        "diet": [
            "Protein and zinc-adequate diet for tissue repair"
        ],
        "yoga": [
            "Blood sugar control if diabetic",
            "wound hygiene"
        ],
        "keywords": [
            "discharge",
            "non-healing wounds/ulcers",
            "slow-healing skin breaks",
            "vrana"
        ]
    },
    {
        "id": 70,
        "condition": "Urinary Tract Infection (Mutrakrichra)",
        "dosha": "Pitta",
        "symptoms": [
            "Burning urination",
            "frequency",
            "lower abdominal pain"
        ],
        "medicines": [
            "Chandraprabha Vati + Gokshuradi Guggulu"
        ],
        "ingredients": [
            "Gokshura",
            "Guggulu",
            "Shilajit"
        ],
        "dosage": "2 tablets each twice daily with water",
        "uses": "Soothes urinary tract, mild diuretic and antimicrobial action",
        "cautions": "Seek medical care if fever/flank pain (possible kidney involvement)",
        "advantage": "Supports urinary tract health with fewer resistance concerns for mild recurrent cases",
        "allopathic_medicine": "Antibiotics (Nitrofurantoin, Ciprofloxacin)",
        "allopathic_ingredients": [
            "Ciprofloxacin",
            "Nitrofurantoin"
        ],
        "allopathic_side_effects": "GI upset, antibiotic resistance, tendon risk (rare)",
        "diet": [
            "Increase water intake",
            "avoid spicy food",
            "cranberry juice"
        ],
        "yoga": [
            "Good hygiene",
            "urinate after intercourse"
        ],
        "keywords": [
            "burning urination",
            "frequency",
            "lower abdominal pain",
            "mutrakrichra",
            "urinary tract infection"
        ]
    },
    {
        "id": 71,
        "condition": "Kidney Stones (Ashmari)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Severe flank pain",
            "blood in urine"
        ],
        "medicines": [
            "Gokshuradi Guggulu + Pashanabhedi Kadha"
        ],
        "ingredients": [
            "Gokshura",
            "Pashanabheda",
            "Varuna"
        ],
        "dosage": "2 tablets twice daily / 30 ml decoction twice daily",
        "uses": "Supports stone breakdown and passage, mild diuretic",
        "cautions": "Severe pain/large stones need urological evaluation; not for obstruction emergencies",
        "advantage": "May help smaller stones pass with fewer procedural risks when appropriate",
        "allopathic_medicine": "Alpha blockers (Tamsulosin) / Lithotripsy",
        "allopathic_ingredients": [
            "Tamsulosin"
        ],
        "allopathic_side_effects": "Dizziness, retrograde ejaculation (rare)",
        "diet": [
            "Increase water intake",
            "reduce oxalate-rich foods (spinach",
            "excess tea)"
        ],
        "yoga": [
            "Adequate hydration",
            "moderate physical activity"
        ],
        "keywords": [
            "ashmari",
            "blood in urine",
            "kidney stones",
            "severe flank pain"
        ]
    },
    {
        "id": 72,
        "condition": "Menstrual Irregularities / Dysmenorrhea",
        "dosha": "Vata-Pitta",
        "symptoms": [
            "Painful/irregular periods",
            "cramping"
        ],
        "medicines": [
            "Ashokarishta + Kumaryasava"
        ],
        "ingredients": [
            "Ashoka bark",
            "Kumari (Aloe vera)",
            "Shatavari"
        ],
        "dosage": "15-30 ml each twice daily after food",
        "uses": "Regulates cycle, eases menstrual cramping",
        "cautions": "Rule out fibroids/PCOS/endometriosis if severe or worsening symptoms",
        "advantage": "Hormonal-balance support with fewer clot-risk concerns than hormonal therapy",
        "allopathic_medicine": "NSAIDs (Mefenamic acid) / Oral contraceptives",
        "allopathic_ingredients": [
            "Mefenamic acid",
            "Ethinylestradiol"
        ],
        "allopathic_side_effects": "GI irritation (NSAIDs), clot risk (OCPs)",
        "diet": [
            "Warm nourishing food during periods",
            "avoid cold food"
        ],
        "yoga": [
            "Gentle yoga (Baddha Konasana)",
            "rest during heavy flow"
        ],
        "keywords": [
            "cramping",
            "menstrual irregularities / dysmenorrhea",
            "painful/irregular periods"
        ]
    },
    {
        "id": 73,
        "condition": "Leucorrhea (Shweta Pradara)",
        "dosha": "Kapha",
        "symptoms": [
            "Excess whitish vaginal discharge",
            "weakness"
        ],
        "medicines": [
            "Ashokarishta + Pushyanuga Churna"
        ],
        "ingredients": [
            "Ashoka bark",
            "Lodhra",
            "Amalaki"
        ],
        "dosage": "15-30 ml Ashokarishta twice daily; 3 g Churna twice daily",
        "uses": "Tones reproductive tract, reduces discharge",
        "cautions": "Rule out infection (fungal/bacterial) requiring targeted treatment",
        "advantage": "Addresses tissue tone/root cause alongside symptomatic relief",
        "allopathic_medicine": "Antifungal/antibacterial vaginal creams",
        "allopathic_ingredients": [
            "Clotrimazole",
            "Metronidazole"
        ],
        "allopathic_side_effects": "Local irritation, GI upset (oral metronidazole)",
        "diet": [
            "Avoid excess sugar",
            "maintain hygiene"
        ],
        "yoga": [
            "Cotton undergarments",
            "good genital hygiene"
        ],
        "keywords": [
            "excess whitish vaginal discharge",
            "leucorrhea",
            "shweta pradara",
            "weakness"
        ]
    },
    {
        "id": 74,
        "condition": "Female Infertility (supportive)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Difficulty conceiving",
            "irregular ovulation"
        ],
        "medicines": [
            "Phalasarpis Ghrita + Shatavari Churna"
        ],
        "ingredients": [
            "Shatavari",
            "Ashwagandha",
            "Ghee base"
        ],
        "dosage": "1 tsp Ghrita with milk; 3-5 g Shatavari churna daily, under guidance",
        "uses": "Nourishes reproductive tissue, supports hormonal balance",
        "cautions": "Coordinate with fertility specialist; time-sensitive cases need prompt medical evaluation",
        "advantage": "Nourishing, low-side-effect adjunct to standard fertility care",
        "allopathic_medicine": "Clomiphene / IVF protocols",
        "allopathic_ingredients": [
            "Clomiphene citrate"
        ],
        "allopathic_side_effects": "Mood changes, ovarian hyperstimulation risk",
        "diet": [
            "Iron and folate-rich diet",
            "adequate protein"
        ],
        "yoga": [
            "Stress reduction",
            "weight optimization",
            "regular gentle exercise"
        ],
        "keywords": [
            "difficulty conceiving",
            "female infertility",
            "irregular ovulation"
        ]
    },
    {
        "id": 75,
        "condition": "Male Infertility (supportive)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Low sperm count/motility"
        ],
        "medicines": [
            "Ashwagandha Churna + Shilajit"
        ],
        "ingredients": [
            "Ashwagandha",
            "Shilajit",
            "Kapikachhu"
        ],
        "dosage": "3-5 g Ashwagandha + 300-500 mg Shilajit daily, certified source",
        "uses": "Supports sperm health and vitality",
        "cautions": "Ensure Shilajit is purified/certified to avoid heavy-metal contamination",
        "advantage": "Whole-herb nourishing support with generally mild side-effect profile",
        "allopathic_medicine": "Clomiphene / Antioxidant supplements",
        "allopathic_ingredients": [
            "Clomiphene citrate (off-label use)"
        ],
        "allopathic_side_effects": "Mood changes, visual disturbances (rare)",
        "diet": [
            "Zinc and protein-rich diet",
            "avoid excess alcohol/smoking"
        ],
        "yoga": [
            "Regular moderate exercise",
            "stress reduction",
            "avoid overheating groin area"
        ],
        "keywords": [
            "low sperm count/motility",
            "male infertility"
        ]
    },
    {
        "id": 76,
        "condition": "Erectile Dysfunction",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Difficulty achieving/maintaining erection"
        ],
        "medicines": [
            "Ashwagandha Churna + Vridhivadhika Vati"
        ],
        "ingredients": [
            "Ashwagandha",
            "Kapikachhu",
            "Shilajit"
        ],
        "dosage": "3-5 g / 1-2 tablets daily, under guidance",
        "uses": "Supports vitality and circulation, reduces stress-linked ED",
        "cautions": "Rule out underlying cardiac/diabetic cause first; avoid combining with nitrates unsupervised",
        "advantage": "Addresses stamina/circulation broadly rather than only acting mechanically per dose",
        "allopathic_medicine": "PDE5 inhibitors (Sildenafil)",
        "allopathic_ingredients": [
            "Sildenafil"
        ],
        "allopathic_side_effects": "Headache, flushing, dangerous interaction with nitrates",
        "diet": [
            "Zinc-rich",
            "balanced diet",
            "limit alcohol"
        ],
        "yoga": [
            "Regular exercise",
            "stress management",
            "adequate sleep"
        ],
        "keywords": [
            "difficulty achieving/maintaining erection",
            "erectile dysfunction"
        ]
    },
    {
        "id": 77,
        "condition": "Menopause Symptoms",
        "dosha": "Vata-Pitta",
        "symptoms": [
            "Hot flashes",
            "mood swings",
            "irregular periods"
        ],
        "medicines": [
            "Ashokarishta + Shatavari Churna"
        ],
        "ingredients": [
            "Ashoka bark",
            "Shatavari",
            "Lodhra"
        ],
        "dosage": "15-30 ml twice daily; 3-5 g Churna twice daily",
        "uses": "Eases hormonal transition symptoms naturally",
        "cautions": "Discuss with physician if severe osteoporosis/cardiac risk present",
        "advantage": "Non-hormonal support avoids clot/cancer-risk concerns of HRT for many women",
        "allopathic_medicine": "Hormone Replacement Therapy (Estrogen)",
        "allopathic_ingredients": [
            "Estrogen/Progesterone combinations"
        ],
        "allopathic_side_effects": "Clot risk, breast tissue changes with long-term HRT",
        "diet": [
            "Calcium-rich diet",
            "phytoestrogen foods (soy",
            "flaxseed)"
        ],
        "yoga": [
            "Regular exercise",
            "stress management",
            "adequate sleep"
        ],
        "keywords": [
            "hot flashes",
            "irregular periods",
            "menopause symptoms",
            "mood swings"
        ]
    },
    {
        "id": 78,
        "condition": "Premature Ejaculation",
        "dosha": "Vata",
        "symptoms": [
            "Early ejaculation causing distress"
        ],
        "medicines": [
            "Ashwagandha Churna + Kapikachhu Churna"
        ],
        "ingredients": [
            "Ashwagandha",
            "Kapikachhu",
            "Shatavari"
        ],
        "dosage": "3-5 g each daily with milk, under guidance",
        "uses": "Supports nervous system control and stamina",
        "cautions": "Consider counselling if strongly anxiety-linked; address underlying cause",
        "advantage": "Non-topical, systemic support with fewer local numbing side effects",
        "allopathic_medicine": "Topical anesthetic creams / SSRIs (off-label)",
        "allopathic_ingredients": [
            "Lidocaine cream",
            "Dapoxetine"
        ],
        "allopathic_side_effects": "Reduced sensation (topical), nausea (Dapoxetine)",
        "diet": [
            "Zinc-rich diet",
            "avoid excess alcohol"
        ],
        "yoga": [
            "Stress reduction",
            "pelvic floor exercises",
            "counselling if needed"
        ],
        "keywords": [
            "early ejaculation causing distress",
            "premature ejaculation"
        ]
    },
    {
        "id": 79,
        "condition": "Urinary Incontinence",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Involuntary urine leakage"
        ],
        "medicines": [
            "Chandraprabha Vati + Gokshuradi Guggulu"
        ],
        "ingredients": [
            "Gokshura",
            "Shilajit",
            "Guggulu"
        ],
        "dosage": "2 tablets each twice daily",
        "uses": "Tones bladder musculature, reduces Vata-driven leakage",
        "cautions": "Rule out prostate enlargement/neurological cause first, especially in older adults",
        "advantage": "Tissue-toning approach as an adjunct to pelvic floor training",
        "allopathic_medicine": "Anticholinergics (Oxybutynin)",
        "allopathic_ingredients": [
            "Oxybutynin"
        ],
        "allopathic_side_effects": "Dry mouth, constipation, confusion in elderly",
        "diet": [
            "Adequate but timed fluid intake",
            "avoid excess caffeine"
        ],
        "yoga": [
            "Pelvic floor (Kegel) exercises",
            "bladder training"
        ],
        "keywords": [
            "involuntary urine leakage",
            "urinary incontinence"
        ]
    },
    {
        "id": 80,
        "condition": "Conjunctivitis (Netrabhishyanda)",
        "dosha": "Pitta-Kapha",
        "symptoms": [
            "Red",
            "itchy",
            "watery eyes",
            "discharge"
        ],
        "medicines": [
            "Triphala eye wash + Sootshekhar Ras (internal)"
        ],
        "ingredients": [
            "Triphala decoction",
            "Praval Pishti"
        ],
        "dosage": "Eye wash with cooled Triphala water 2x daily; 1 tab internal twice daily",
        "uses": "Soothes eye inflammation, reduces Pitta",
        "cautions": "Use only sterile, properly prepared Triphala water for eye wash to avoid contamination",
        "advantage": "Gentle soothing option though bacterial cases still need targeted antibiotic drops",
        "allopathic_medicine": "Antibiotic eye drops (Chloramphenicol)",
        "allopathic_ingredients": [
            "Chloramphenicol (topical)"
        ],
        "allopathic_side_effects": "Local irritation, rare blood dyscrasia with systemic exposure",
        "diet": [
            "Avoid spicy/fried food during flare"
        ],
        "yoga": [
            "Avoid touching eyes",
            "maintain hand hygiene"
        ],
        "keywords": [
            "conjunctivitis",
            "discharge",
            "itchy",
            "netrabhishyanda",
            "red",
            "watery eyes"
        ]
    },
    {
        "id": 81,
        "condition": "Ear Infection (Karnaroga)",
        "dosha": "Kapha",
        "symptoms": [
            "Ear pain",
            "discharge",
            "reduced hearing"
        ],
        "medicines": [
            "Karnapoorna with Bilva Taila (external ear drops) + Sitopaladi Churna"
        ],
        "ingredients": [
            "Bilva oil base",
            "Sitopaladi"
        ],
        "dosage": "2-3 drops in ear as advised; 3 g churna twice daily",
        "uses": "Reduces ear inflammation, clears Kapha congestion",
        "cautions": "Do not instill oil drops if eardrum perforation is suspected",
        "advantage": "Local, targeted relief with fewer systemic antibiotic-resistance concerns for mild cases",
        "allopathic_medicine": "Antibiotic ear drops / Oral antibiotics",
        "allopathic_ingredients": [
            "Ciprofloxacin ear drops",
            "Amoxicillin"
        ],
        "allopathic_side_effects": "Local irritation, antibiotic resistance with overuse",
        "diet": [
            "Warm fluids",
            "avoid cold exposure to ears"
        ],
        "yoga": [
            "Keep ears dry",
            "avoid inserting objects in ear"
        ],
        "keywords": [
            "discharge",
            "ear infection",
            "ear pain",
            "karnaroga",
            "reduced hearing"
        ]
    },
    {
        "id": 82,
        "condition": "Sore Throat / Pharyngitis",
        "dosha": "Kapha-Pitta",
        "symptoms": [
            "Throat pain",
            "difficulty swallowing",
            "hoarseness"
        ],
        "medicines": [
            "Khadiradi Vati + Yashtimadhu Churna"
        ],
        "ingredients": [
            "Khadira",
            "Yashtimadhu"
        ],
        "dosage": "1 lozenge dissolved 3-4x daily; 3 g churna with honey twice daily",
        "uses": "Soothes throat lining, reduces inflammation",
        "cautions": "See physician if high fever/white patches (possible bacterial infection)",
        "advantage": "Local soothing with minimal systemic drug exposure",
        "allopathic_medicine": "Antibiotics (Penicillin) if bacterial / Lozenges",
        "allopathic_ingredients": [
            "Penicillin V"
        ],
        "allopathic_side_effects": "Allergic reactions, GI upset",
        "diet": [
            "Warm fluids",
            "avoid cold/fried food"
        ],
        "yoga": [
            "Warm salt-water gargle",
            "voice rest"
        ],
        "keywords": [
            "difficulty swallowing",
            "hoarseness",
            "sore throat / pharyngitis",
            "throat pain"
        ]
    },
    {
        "id": 83,
        "condition": "Mouth Ulcers (Mukhapaka)",
        "dosha": "Pitta",
        "symptoms": [
            "Painful sores inside mouth"
        ],
        "medicines": [
            "Khadiradi Vati + Triphala mouth wash"
        ],
        "ingredients": [
            "Khadira",
            "Triphala decoction",
            "Yashtimadhu"
        ],
        "dosage": "Gargle with Triphala water 2x daily; dissolve 1 Khadiradi Vati as needed",
        "uses": "Cools Pitta, promotes ulcer healing",
        "cautions": "Avoid very hot/spicy food during active ulcers",
        "advantage": "Local soothing action with minimal systemic exposure",
        "allopathic_medicine": "Topical corticosteroid gel (Triamcinolone)",
        "allopathic_ingredients": [
            "Triamcinolone (topical)"
        ],
        "allopathic_side_effects": "Local tissue thinning with prolonged use",
        "diet": [
            "Avoid spicy",
            "sour",
            "hot food"
        ],
        "yoga": [
            "Maintain oral hygiene",
            "stress reduction"
        ],
        "keywords": [
            "mouth ulcers",
            "mukhapaka",
            "painful sores inside mouth"
        ]
    },
    {
        "id": 84,
        "condition": "Toothache / Gum Disease (Danta Roga)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Tooth pain",
            "bleeding/swollen gums"
        ],
        "medicines": [
            "Clove oil (Lavanga Taila) + Triphala mouth wash"
        ],
        "ingredients": [
            "Clove oil",
            "Triphala decoction"
        ],
        "dosage": "Apply clove oil locally as needed; gargle Triphala water twice daily",
        "uses": "Local analgesic and anti-inflammatory action, strengthens gums",
        "cautions": "Seek dental evaluation for underlying cavity/infection, herbal care is supportive, not curative for decay",
        "advantage": "Local, low-systemic-exposure relief compared with routine analgesic use",
        "allopathic_medicine": "NSAIDs (Ibuprofen) + Antibiotics if infected",
        "allopathic_ingredients": [
            "Ibuprofen",
            "Amoxicillin"
        ],
        "allopathic_side_effects": "GI irritation (NSAIDs), allergic reaction (antibiotics)",
        "diet": [
            "Avoid very sweet/cold/hot food triggers"
        ],
        "yoga": [
            "Regular brushing",
            "flossing",
            "dental check-ups"
        ],
        "keywords": [
            "bleeding/swollen gums",
            "danta roga",
            "tooth pain",
            "toothache / gum disease"
        ]
    },
    {
        "id": 85,
        "condition": "Fever (Jwara)",
        "dosha": "Tridosha (all three)",
        "symptoms": [
            "Raised body temperature",
            "body ache",
            "weakness"
        ],
        "medicines": [
            "Sudarshan Churna / Tribhuvankirti Ras"
        ],
        "ingredients": [
            "Kutki",
            "Chirayata",
            "Guduchi",
            "Sunthi"
        ],
        "dosage": "3 g churna twice daily / 1 tab Tribhuvankirti twice daily",
        "uses": "Reduces fever, supports immune response",
        "cautions": "Seek urgent care for very high fever, fever in infants, or fever >3 days",
        "advantage": "Supports the body's own fever response rather than only suppressing temperature",
        "allopathic_medicine": "Paracetamol / Ibuprofen",
        "allopathic_ingredients": [
            "Paracetamol (overdose risk)"
        ],
        "allopathic_side_effects": "Liver toxicity in overdose, GI irritation (Ibuprofen)",
        "diet": [
            "Light diet",
            "plenty of fluids"
        ],
        "yoga": [
            "Complete rest",
            "tepid sponging if very high fever"
        ],
        "keywords": [
            "body ache",
            "fever",
            "jwara",
            "raised body temperature",
            "weakness"
        ]
    },
    {
        "id": 86,
        "condition": "Anemia (Pandu Roga)",
        "dosha": "Vata-Pitta",
        "symptoms": [
            "Fatigue",
            "pallor",
            "breathlessness on exertion"
        ],
        "medicines": [
            "Punarnava Mandur + Dhatri Loha"
        ],
        "ingredients": [
            "Punarnava",
            "Loha Bhasma (iron)",
            "Amalaki"
        ],
        "dosage": "1-2 tablets twice daily after food, certified source",
        "uses": "Improves iron absorption and hemoglobin levels naturally",
        "cautions": "Ensure Loha Bhasma is from certified GMP source; monitor hemoglobin levels",
        "advantage": "Better gut tolerance in some individuals compared with standard ferrous salts",
        "allopathic_medicine": "Ferrous sulfate / Iron supplements",
        "allopathic_ingredients": [
            "Ferrous sulfate"
        ],
        "allopathic_side_effects": "Constipation, black stools, GI upset",
        "diet": [
            "Iron-rich diet (leafy greens",
            "jaggery",
            "dates)",
            "vitamin C for absorption"
        ],
        "yoga": [
            "Adequate rest",
            "gradual activity increase"
        ],
        "keywords": [
            "anemia",
            "breathlessness on exertion",
            "fatigue",
            "pallor",
            "pandu roga"
        ]
    },
    {
        "id": 87,
        "condition": "Chronic Fatigue Syndrome",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Persistent unexplained fatigue",
            "poor concentration"
        ],
        "medicines": [
            "Ashwagandha Churna + Chyawanprash"
        ],
        "ingredients": [
            "Ashwagandha",
            "Amla",
            "Shatavari"
        ],
        "dosage": "3-5 g / 1-2 tsp daily",
        "uses": "Adaptogenic support for energy and stamina",
        "cautions": "Rule out underlying thyroid/anemia/depression causes first",
        "advantage": "Gradual, sustainable energy support vs stimulant-based quick fixes",
        "allopathic_medicine": "Stimulant medications (off-label) / Supportive care",
        "allopathic_ingredients": [
            "Modafinil (off-label use)"
        ],
        "allopathic_side_effects": "Insomnia, headache, dependency concerns",
        "diet": [
            "Balanced regular meals",
            "adequate protein"
        ],
        "yoga": [
            "Graded exercise therapy",
            "consistent sleep schedule"
        ],
        "keywords": [
            "chronic fatigue syndrome",
            "persistent unexplained fatigue",
            "poor concentration"
        ]
    },
    {
        "id": 88,
        "condition": "Obesity-related Sleep Apnea (supportive)",
        "dosha": "Kapha",
        "symptoms": [
            "Loud snoring",
            "daytime sleepiness",
            "pauses in breathing"
        ],
        "medicines": [
            "Medohar Guggulu + Sitopaladi Churna"
        ],
        "ingredients": [
            "Guggulu",
            "Triphala",
            "Sitopaladi"
        ],
        "dosage": "2 tablets twice daily; 3 g churna twice daily",
        "uses": "Supports weight reduction and clears Kapha-linked airway congestion",
        "cautions": "Moderate-severe sleep apnea needs CPAP/medical evaluation, herbal care is adjunct only",
        "advantage": "Addresses contributing weight/Kapha factor alongside standard therapy",
        "allopathic_medicine": "CPAP therapy (device, not a drug) / weight-loss drugs",
        "allopathic_ingredients": [
            "GLP-1 agonists (if prescribed)"
        ],
        "allopathic_side_effects": "GI upset, rare pancreatitis risk with GLP-1 drugs",
        "diet": [
            "Low-fat",
            "low-calorie diet",
            "avoid late heavy meals"
        ],
        "yoga": [
            "Weight loss focus",
            "sleep position training",
            "side-sleeping"
        ],
        "keywords": [
            "daytime sleepiness",
            "loud snoring",
            "obesity-related sleep apnea",
            "pauses in breathing"
        ]
    },
    {
        "id": 89,
        "condition": "Chickenpox (Laghu Masurika) - supportive care",
        "dosha": "Pitta-Kapha",
        "symptoms": [
            "Itchy fluid-filled blisters",
            "fever"
        ],
        "medicines": [
            "Sitopaladi Churna + Neem leaf paste (external)"
        ],
        "ingredients": [
            "Sitopaladi",
            "Neem",
            "Guduchi"
        ],
        "dosage": "3 g twice daily; neem paste applied externally for itching",
        "uses": "Supports immune response, soothes skin lesions",
        "cautions": "Isolate to prevent spread; seek care if high fever/complications",
        "advantage": "Supportive symptom relief with gentle topical soothing action",
        "allopathic_medicine": "Antihistamines + Paracetamol (supportive) / Acyclovir in select cases",
        "allopathic_ingredients": [
            "Acyclovir"
        ],
        "allopathic_side_effects": "Kidney strain with inadequate hydration during acyclovir use",
        "diet": [
            "Light diet",
            "plenty of fluids"
        ],
        "yoga": [
            "Rest",
            "isolation",
            "loose cotton clothing",
            "trimmed nails to avoid scratching"
        ],
        "keywords": [
            "chickenpox  - supportive care",
            "fever",
            "itchy fluid-filled blisters",
            "laghu masurika"
        ]
    },
    {
        "id": 90,
        "condition": "Malaria (supportive/adjunct care)",
        "dosha": "Pitta-Kapha",
        "symptoms": [
            "Cyclical fever",
            "chills",
            "sweating"
        ],
        "medicines": [
            "Sudarshan Churna (adjunct only",
            "under medical supervision)"
        ],
        "ingredients": [
            "Kutki",
            "Chirayata",
            "Guduchi"
        ],
        "dosage": "As advised alongside confirmed antimalarial treatment",
        "uses": "Supports recovery and immune response as an adjunct",
        "cautions": "MUST be combined with confirmed antimalarial drug therapy, never used alone for malaria",
        "advantage": "Adjunct supportive role only; reduces general debility during recovery",
        "allopathic_medicine": "Antimalarials (Artemisinin-based combination therapy)",
        "allopathic_ingredients": [
            "Chloroquine",
            "Artemisinin combinations"
        ],
        "allopathic_side_effects": "GI upset, rare cardiac rhythm effects (Chloroquine)",
        "diet": [
            "Light",
            "nutritious diet",
            "plenty of fluids"
        ],
        "yoga": [
            "Complete rest",
            "mosquito-net use for prevention"
        ],
        "keywords": [
            "chills",
            "cyclical fever",
            "malaria",
            "sweating"
        ]
    },
    {
        "id": 91,
        "condition": "Dengue Fever (supportive care)",
        "dosha": "Pitta",
        "symptoms": [
            "High fever",
            "severe body ache",
            "low platelet count"
        ],
        "medicines": [
            "Papaya leaf extract + Giloy (Guduchi) juice"
        ],
        "ingredients": [
            "Carica papaya leaf",
            "Guduchi"
        ],
        "dosage": "As advised, typically 10-20 ml juice twice daily, alongside medical monitoring",
        "uses": "Traditionally used to support platelet recovery and immunity",
        "cautions": "Requires close medical monitoring of platelet count and hydration, not a substitute for hospital care in severe dengue",
        "advantage": "Widely used supportive adjunct in South Asia alongside standard fluid/monitoring protocol",
        "allopathic_medicine": "Supportive care (Paracetamol; AVOID Aspirin/NSAIDs in dengue)",
        "allopathic_ingredients": [
            "Aspirin/NSAIDs (contraindicated in dengue)"
        ],
        "allopathic_side_effects": "Increased bleeding risk if NSAIDs/aspirin used in dengue",
        "diet": [
            "Fluids",
            "light nutritious diet",
            "avoid fatty food"
        ],
        "yoga": [
            "Strict rest",
            "monitor for warning signs (bleeding",
            "severe pain)"
        ],
        "keywords": [
            "dengue fever",
            "high fever",
            "low platelet count",
            "severe body ache"
        ]
    },
    {
        "id": 92,
        "condition": "Typhoid Fever (supportive care)",
        "dosha": "Pitta-Kapha",
        "symptoms": [
            "Prolonged fever",
            "weakness",
            "abdominal discomfort"
        ],
        "medicines": [
            "Sudarshan Churna (adjunct) + light diet regimen"
        ],
        "ingredients": [
            "Kutki",
            "Chirayata",
            "Guduchi"
        ],
        "dosage": "As advised alongside confirmed antibiotic therapy",
        "uses": "Supports recovery and digestive strength during convalescence",
        "cautions": "MUST be combined with prescribed antibiotics, never used alone for confirmed typhoid",
        "advantage": "Adjunct supportive role improving digestive recovery post-illness",
        "allopathic_medicine": "Antibiotics (Ceftriaxone/Azithromycin)",
        "allopathic_ingredients": [
            "Ceftriaxone",
            "Azithromycin"
        ],
        "allopathic_side_effects": "GI upset, rare allergic reactions, antibiotic resistance",
        "diet": [
            "Light",
            "easily digestible",
            "boiled food and water"
        ],
        "yoga": [
            "Complete rest",
            "strict hygiene during recovery"
        ],
        "keywords": [
            "abdominal discomfort",
            "prolonged fever",
            "typhoid fever",
            "weakness"
        ]
    },
    {
        "id": 93,
        "condition": "Obesity-linked Hypertension (supportive)",
        "dosha": "Kapha-Pitta",
        "symptoms": [
            "High BP with excess body weight"
        ],
        "medicines": [
            "Sarpagandha Ghan Vati + Medohar Guggulu"
        ],
        "ingredients": [
            "Sarpagandha",
            "Guggulu",
            "Triphala"
        ],
        "dosage": "1-2 tablets each twice daily",
        "uses": "Combined BP control and weight-metabolism support",
        "cautions": "Monitor BP regularly; do not stop prescribed antihypertensives abruptly",
        "advantage": "Dual-action approach addressing linked root causes together",
        "allopathic_medicine": "ACE inhibitors + weight-loss drugs",
        "allopathic_ingredients": [
            "Enalapril",
            "Orlistat"
        ],
        "allopathic_side_effects": "Dry cough (ACE-I), oily stools (Orlistat)",
        "diet": [
            "Low salt",
            "low fat",
            "high fibre diet"
        ],
        "yoga": [
            "Daily exercise",
            "weight management",
            "stress reduction"
        ],
        "keywords": [
            "high bp with excess body weight",
            "obesity-linked hypertension"
        ]
    },
    {
        "id": 94,
        "condition": "Chronic Kidney Disease (supportive, early stage only)",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Fatigue",
            "swelling",
            "reduced urine output"
        ],
        "medicines": [
            "Punarnava Mandur + Gokshuradi Guggulu (only under nephrologist supervision)"
        ],
        "ingredients": [
            "Punarnava",
            "Gokshura",
            "Varuna"
        ],
        "dosage": "As specifically advised by a nephrology-aware vaidya only",
        "uses": "May support mild fluid balance and renal comfort in early stages",
        "cautions": "Many herbs are renally cleared, never self-medicate in CKD; requires strict nephrologist supervision",
        "advantage": "Potential adjunct role only in early-stage disease under strict joint supervision",
        "allopathic_medicine": "ACE inhibitors/ARBs, Phosphate binders",
        "allopathic_ingredients": [
            "Enalapril",
            "Sevelamer"
        ],
        "allopathic_side_effects": "Hyperkalemia risk (ACE-I/ARB), GI upset (phosphate binders)",
        "diet": [
            "Renal (protein/salt/potassium restricted) diet as advised by dietitian"
        ],
        "yoga": [
            "Strict fluid balance",
            "regular nephrology follow-up"
        ],
        "keywords": [
            "chronic kidney disease",
            "fatigue",
            "reduced urine output",
            "swelling"
        ]
    },
    {
        "id": 95,
        "condition": "Chronic Sinus Headache with Allergy",
        "dosha": "Kapha",
        "symptoms": [
            "Facial pressure",
            "headache",
            "nasal congestion"
        ],
        "medicines": [
            "Shadbindu Taila (Nasya) + Sitopaladi Churna"
        ],
        "ingredients": [
            "Sesame oil base",
            "Sitopaladi",
            "Pippali"
        ],
        "dosage": "Nasya 2 drops each nostril morning; 3 g churna twice daily",
        "uses": "Clears sinus Kapha, reduces headache frequency",
        "cautions": "Perform Nasya on empty stomach; avoid immediately after food",
        "advantage": "Local drainage-based prevention vs daily decongestant tablet reliance",
        "allopathic_medicine": "Decongestant + Antihistamine combo",
        "allopathic_ingredients": [
            "Pseudoephedrine",
            "Loratadine"
        ],
        "allopathic_side_effects": "Increased BP/heart rate (Pseudoephedrine), drowsiness",
        "diet": [
            "Avoid cold/dairy foods",
            "warm fluids"
        ],
        "yoga": [
            "Steam inhalation",
            "Jala Neti"
        ],
        "keywords": [
            "chronic sinus headache with allergy",
            "facial pressure",
            "headache",
            "nasal congestion"
        ]
    },
    {
        "id": 96,
        "condition": "Obesity-related Joint Pain (Knee)",
        "dosha": "Kapha-Vata",
        "symptoms": [
            "Knee pain aggravated by weight",
            "stiffness"
        ],
        "medicines": [
            "Yograj Guggulu + Medohar Guggulu"
        ],
        "ingredients": [
            "Guggulu",
            "Trikatu",
            "Triphala"
        ],
        "dosage": "2 tablets each twice daily after food",
        "uses": "Reduces joint load-related inflammation while supporting weight loss",
        "cautions": "Combine with physiotherapy and graded weight-bearing exercise",
        "advantage": "Dual benefit of joint support and metabolic correction vs single-target NSAID",
        "allopathic_medicine": "NSAIDs (Diclofenac) + weight-loss program",
        "allopathic_ingredients": [
            "Diclofenac"
        ],
        "allopathic_side_effects": "GI ulceration, kidney strain with long-term use",
        "diet": [
            "Low-calorie",
            "anti-inflammatory diet (turmeric",
            "ginger)"
        ],
        "yoga": [
            "Low-impact exercise (swimming",
            "cycling)",
            "weight reduction"
        ],
        "keywords": [
            "knee",
            "knee pain aggravated by weight",
            "obesity-related joint pain",
            "stiffness"
        ]
    },
    {
        "id": 97,
        "condition": "Diabetic Neuropathy (supportive)",
        "dosha": "Vata-Kapha",
        "symptoms": [
            "Tingling",
            "numbness",
            "burning in feet/hands"
        ],
        "medicines": [
            "Ashwagandha Churna + Rasnasaptak Kadha"
        ],
        "ingredients": [
            "Ashwagandha",
            "Rasna",
            "Guggulu"
        ],
        "dosage": "3-5 g churna twice daily; 30 ml decoction twice daily",
        "uses": "Supports nerve health, eases Vata-driven discomfort",
        "cautions": "Requires strict blood sugar control alongside, not a substitute for glycemic management",
        "advantage": "May reduce symptom burden with fewer sedative effects than some neuropathic drugs",
        "allopathic_medicine": "Pregabalin / Gabapentin",
        "allopathic_ingredients": [
            "Pregabalin",
            "Gabapentin"
        ],
        "allopathic_side_effects": "Drowsiness, weight gain, dizziness",
        "diet": [
            "Strict diabetic diet",
            "foot-safe footwear"
        ],
        "yoga": [
            "Daily foot inspection",
            "blood sugar control",
            "gentle exercise"
        ],
        "keywords": [
            "burning in feet/hands",
            "diabetic neuropathy",
            "numbness",
            "tingling"
        ]
    },
    {
        "id": 98,
        "condition": "Chronic Constipation in Elderly",
        "dosha": "Vata",
        "symptoms": [
            "Infrequent",
            "hard stools",
            "straining",
            "common with age"
        ],
        "medicines": [
            "Triphala Churna + Gandharva Haritaki"
        ],
        "ingredients": [
            "Amalaki",
            "Bibhitaki",
            "Haritaki"
        ],
        "dosage": "3-5 g Triphala at bedtime; 3-5 g Gandharva Haritaki as needed",
        "uses": "Gentle, non-habituating bowel regulation suited for elderly",
        "cautions": "Ensure adequate hydration; avoid in acute bowel obstruction",
        "advantage": "Gentler on elderly gut than stimulant laxatives with less cramping",
        "allopathic_medicine": "Stimulant laxatives (Senna) / Stool softeners",
        "allopathic_ingredients": [
            "Senna glycosides"
        ],
        "allopathic_side_effects": "Cramping, electrolyte imbalance with chronic use in elderly",
        "diet": [
            "High-fibre diet",
            "adequate fluids",
            "prunes/figs"
        ],
        "yoga": [
            "Regular gentle walking",
            "fixed toilet routine"
        ],
        "keywords": [
            "chronic constipation in elderly",
            "common with age",
            "hard stools",
            "infrequent",
            "straining"
        ]
    },
    {
        "id": 99,
        "condition": "Childhood Recurrent Cold & Cough",
        "dosha": "Kapha",
        "symptoms": [
            "Frequent cold",
            "cough",
            "mild fever in children"
        ],
        "medicines": [
            "Balchaturbhadra Churna (paediatric)"
        ],
        "ingredients": [
            "Pippali",
            "Sunthi",
            "Vacha",
            "Ativisha"
        ],
        "dosage": "As per paediatric vaidya dosing based on age/weight",
        "uses": "Boosts child's immunity, clears Kapha congestion",
        "cautions": "Always use age-appropriate paediatric dosing; consult paediatrician for infants",
        "advantage": "Gentle, non-drowsy option suited to a child's developing system",
        "allopathic_medicine": "Antihistamine + Paracetamol combo (paediatric)",
        "allopathic_ingredients": [
            "Chlorpheniramine (paediatric)"
        ],
        "allopathic_side_effects": "Drowsiness, rare paradoxical hyperactivity in children",
        "diet": [
            "Warm",
            "easily digestible food",
            "adequate fluids"
        ],
        "yoga": [
            "Adequate rest",
            "avoid cold exposure",
            "hand hygiene"
        ],
        "keywords": [
            "childhood recurrent cold & cough",
            "cough",
            "frequent cold",
            "mild fever in children"
        ]
    },
    {
        "id": 100,
        "condition": "Age-related Joint Stiffness (General Vata Disorders)",
        "dosha": "Vata",
        "symptoms": [
            "Generalized stiffness",
            "reduced flexibility with age"
        ],
        "medicines": [
            "Yograj Guggulu + Mahanarayan Taila"
        ],
        "ingredients": [
            "Guggulu",
            "Trikatu",
            "Sesame oil base"
        ],
        "dosage": "2 tablets twice daily; daily oil massage",
        "uses": "Improves mobility, nourishes joints and tissues gradually",
        "cautions": "Introduce exercise gradually; avoid vigorous massage on acutely inflamed joints",
        "advantage": "Supports long-term mobility with fewer cumulative GI/renal risks than daily NSAID use",
        "allopathic_medicine": "NSAIDs (long-term use in elderly)",
        "allopathic_ingredients": [
            "Diclofenac",
            "Ibuprofen"
        ],
        "allopathic_side_effects": "GI bleeding risk, kidney strain, cardiovascular risk with long-term NSAID use in elderly",
        "diet": [
            "Warm",
            "unctuous",
            "easily digestible diet"
        ],
        "yoga": [
            "Gentle daily mobility exercises",
            "warm oil self-massage (Abhyanga)"
        ],
        "keywords": [
            "age-related joint stiffness",
            "generalized stiffness",
            "reduced flexibility with age"
        ]
    }
]
