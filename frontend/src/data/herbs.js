/**
 * Herb knowledge base used by the "Why this medicine?" explainability card.
 * Keys are lower-case search stems matched against the dataset ingredient names.
 * Compounds/actions summarise commonly cited phytochemistry and traditional
 * (Ayurvedic) action. They are educational summaries, not clinical claims.
 */
export const HERBS = {
  guggulu: { name: 'Guggulu', compounds: 'Guggulsterones (E & Z)', action: 'Scrapes excess fat (Lekhana), anti-inflammatory, supports healthy lipids', dosha: ['Vata ↓', 'Kapha ↓'] },
  ashwagandha: { name: 'Ashwagandha', compounds: 'Withanolides (withaferin A), alkaloids', action: 'Adaptogen: helps the body cope with stress, supports sleep and strength', dosha: ['Vata ↓', 'Kapha ↓'] },
  pippali: { name: 'Pippali (long pepper)', compounds: 'Piperine, piperlongumine', action: 'Warms digestion, opens the airways and boosts absorption of other herbs', dosha: ['Vata ↓', 'Kapha ↓'] },
  guduchi: { name: 'Guduchi (Giloy)', compounds: 'Tinosporaside, berberine, giloin', action: 'Immune modulator and fever reliever; supports detoxification', dosha: ['Tridoshic'] },
  shatavari: { name: 'Shatavari', compounds: 'Shatavarins (steroidal saponins)', action: 'Cooling tonic that soothes mucous membranes and supports female reproductive health', dosha: ['Vata ↓', 'Pitta ↓'] },
  khadira: { name: 'Khadira', compounds: 'Catechin, epicatechin, tannins', action: 'Blood purifier with astringent action on skin and mucosa', dosha: ['Kapha ↓', 'Pitta ↓'] },
  brahmi: { name: 'Brahmi', compounds: 'Bacosides A & B', action: 'Nerve tonic that supports memory, calm focus and restful sleep', dosha: ['Vata ↓', 'Pitta ↓'] },
  triphala: { name: 'Triphala', compounds: 'Gallic acid, chebulinic acid, vitamin C', action: 'Gentle bowel regulator and antioxidant for all three doshas', dosha: ['Tridoshic'] },
  neem: { name: 'Neem', compounds: 'Nimbin, nimbidin, azadirachtin', action: 'Bitter, cooling and antimicrobial; purifies blood and skin', dosha: ['Pitta ↓', 'Kapha ↓'] },
  'praval pishti': { name: 'Praval Pishti (coral calcium)', compounds: 'Calcium carbonate', action: 'Cooling calcium source that eases acidity and strengthens bone', dosha: ['Pitta ↓'] },
  trikatu: { name: 'Trikatu', compounds: 'Piperine, gingerols', action: 'Ginger + black pepper + long pepper: ignites Agni and clears Kapha', dosha: ['Kapha ↓', 'Vata ↓'] },
  shilajit: { name: 'Shilajit', compounds: 'Fulvic acid, dibenzo-α-pyrones', action: 'Mineral-rich rejuvenative for stamina and vitality', dosha: ['Kapha ↓', 'Vata ↓'] },
  sitopaladi: { name: 'Sitopaladi', compounds: 'Piperine, cardamom and cinnamon volatiles', action: 'Sweet-cooling expectorant that loosens phlegm', dosha: ['Kapha ↓', 'Pitta ↓'] },
  amla: { name: 'Amla (Amalaki)', compounds: 'Vitamin C, emblicanin, tannins', action: 'Cooling antioxidant rasayana that supports digestion and immunity', dosha: ['Pitta ↓'] },
  amalaki: { name: 'Amalaki (Amla)', compounds: 'Vitamin C, emblicanin, tannins', action: 'Cooling antioxidant rasayana that supports digestion and immunity', dosha: ['Pitta ↓'] },
  kutki: { name: 'Kutki', compounds: 'Kutkin, picroside I & II', action: 'Bitter liver stimulant that supports bile flow', dosha: ['Pitta ↓', 'Kapha ↓'] },
  punarnava: { name: 'Punarnava', compounds: 'Punarnavine, boeravinones', action: 'Diuretic and anti-inflammatory; reduces fluid retention', dosha: ['Kapha ↓', 'Vata ↓'] },
  haritaki: { name: 'Haritaki', compounds: 'Chebulagic acid, tannins', action: 'Mild laxative that moves Vata downward and cleanses the gut', dosha: ['Vata ↓'] },
  yashtimadhu: { name: 'Yashtimadhu (liquorice)', compounds: 'Glycyrrhizin, flavonoids', action: 'Soothes irritated throat, stomach and airways', dosha: ['Vata ↓', 'Pitta ↓'] },
  licorice: { name: 'Liquorice', compounds: 'Glycyrrhizin', action: 'Demulcent that coats and soothes mucous membranes', dosha: ['Vata ↓', 'Pitta ↓'] },
  vasa: { name: 'Vasa (Adhatoda)', compounds: 'Vasicine, vasicinone', action: 'Opens the bronchial tubes and helps expel phlegm', dosha: ['Kapha ↓', 'Pitta ↓'] },
  'ashoka': { name: 'Ashoka bark', compounds: 'Tannins, catechol, flavonoids', action: 'Uterine tonic traditionally used for menstrual balance', dosha: ['Pitta ↓', 'Vata ↓'] },
  jatamansi: { name: 'Jatamansi', compounds: 'Jatamansone, valeranone', action: 'Calming nervine that supports sleep', dosha: ['Vata ↓', 'Pitta ↓'] },
  manjishtha: { name: 'Manjishtha', compounds: 'Rubiadin, purpurin', action: 'Blood cleanser used for skin disorders', dosha: ['Pitta ↓', 'Kapha ↓'] },
  kapikachhu: { name: 'Kapikachhu', compounds: 'L-DOPA (levodopa)', action: 'Nerve tonic that supports dopamine pathways and vitality', dosha: ['Vata ↓'] },
  gokshura: { name: 'Gokshura', compounds: 'Protodioscin, saponins', action: 'Urinary tonic that supports kidney and bladder', dosha: ['Vata ↓', 'Pitta ↓'] },
  hing: { name: 'Hing (asafoetida)', compounds: 'Ferulic acid, sulphur volatiles', action: 'Carminative that relieves gas and spasm', dosha: ['Vata ↓', 'Kapha ↓'] },
  vidanga: { name: 'Vidanga', compounds: 'Embelin', action: 'Traditional anthelmintic (worm remover)', dosha: ['Kapha ↓'] },
  vacha: { name: 'Vacha', compounds: 'Asarone', action: 'Brain and speech tonic with a mild stimulating effect', dosha: ['Vata ↓', 'Kapha ↓'] },
  chitraka: { name: 'Chitraka', compounds: 'Plumbagin', action: 'Strong digestive stimulant', dosha: ['Kapha ↓', 'Vata ↓'] },
  sunthi: { name: 'Sunthi (dry ginger)', compounds: 'Gingerols, shogaols', action: 'Warms digestion; eases nausea and joint stiffness', dosha: ['Vata ↓', 'Kapha ↓'] },
  ginger: { name: 'Ginger', compounds: 'Gingerols, shogaols', action: 'Warms digestion; eases nausea and inflammation', dosha: ['Vata ↓', 'Kapha ↓'] },
  kanchnar: { name: 'Kanchnar', compounds: 'Flavonoids (quercetin, kaempferol)', action: 'Traditionally used for glandular and lymphatic swellings', dosha: ['Kapha ↓'] },
  arjuna: { name: 'Arjuna bark', compounds: 'Arjunolic acid, arjunetin, tannins', action: 'Classical heart tonic that supports circulation', dosha: ['Pitta ↓', 'Kapha ↓'] },
  bhringraj: { name: 'Bhringraj', compounds: 'Wedelolactone', action: 'Hair and liver tonic', dosha: ['Pitta ↓', 'Vata ↓'] },
  chirayata: { name: 'Chirayata', compounds: 'Swertiamarin, amarogentin', action: 'Bitter febrifuge that supports liver and digestion', dosha: ['Pitta ↓', 'Kapha ↓'] },
  ajwain: { name: 'Ajwain', compounds: 'Thymol', action: 'Carminative and mildly antimicrobial', dosha: ['Vata ↓', 'Kapha ↓'] },
  bibhitaki: { name: 'Bibhitaki', compounds: 'Gallic acid, ellagic acid', action: 'Clears phlegm and tones the gut', dosha: ['Kapha ↓'] },
  kutaj: { name: 'Kutaj', compounds: 'Conessine and related alkaloids', action: 'Astringent traditionally used for diarrhoea', dosha: ['Pitta ↓', 'Kapha ↓'] },
  sarpagandha: { name: 'Sarpagandha', compounds: 'Reserpine and related alkaloids', action: 'Traditionally used to settle high blood pressure and agitation', dosha: ['Vata ↓', 'Pitta ↓'] },
  haridra: { name: 'Haridra (turmeric)', compounds: 'Curcuminoids', action: 'Anti-inflammatory and blood purifier', dosha: ['Kapha ↓', 'Pitta ↓'] },
  turmeric: { name: 'Turmeric', compounds: 'Curcuminoids', action: 'Anti-inflammatory and blood purifier', dosha: ['Kapha ↓', 'Pitta ↓'] },
  vijaysar: { name: 'Vijaysar', compounds: 'Pterostilbene, marsupsin', action: 'Traditionally used to support healthy blood sugar', dosha: ['Kapha ↓'] },
  rasna: { name: 'Rasna', compounds: 'Flavonoids, volatile oil', action: 'Joint and nerve pain reliever', dosha: ['Vata ↓', 'Kapha ↓'] },
  dashmool: { name: 'Dashmool', compounds: 'Ten-root complex of glycosides and flavonoids', action: 'Classical anti-inflammatory for Vata disorders', dosha: ['Vata ↓'] },
  lodhra: { name: 'Lodhra', compounds: 'Symplocosine, tannins', action: 'Astringent used in women’s health and bleeding conditions', dosha: ['Pitta ↓', 'Kapha ↓'] },
  varuna: { name: 'Varuna', compounds: 'Lupeol, saponins', action: 'Traditionally used to break down urinary stones', dosha: ['Kapha ↓', 'Vata ↓'] },
  'black pepper': { name: 'Black pepper', compounds: 'Piperine', action: 'Kindles digestion and improves herb absorption', dosha: ['Kapha ↓', 'Vata ↓'] },
  cumin: { name: 'Cumin', compounds: 'Cuminaldehyde, thymol', action: 'Digestive aid and carminative', dosha: ['Tridoshic'] },
  bilva: { name: 'Bilva', compounds: 'Marmelosin, aegeline, tannins', action: 'Astringent for diarrhoea and dysentery', dosha: ['Kapha ↓', 'Vata ↓'] },
  talisapatra: { name: 'Talisapatra', compounds: 'Volatile oils and flavonoids', action: 'Relieves cough and improves appetite', dosha: ['Kapha ↓', 'Vata ↓'] },
  shankhpushpi: { name: 'Shankhpushpi', compounds: 'Convolvine, kaempferol', action: 'Memory and calming tonic', dosha: ['Vata ↓', 'Pitta ↓'] },
  bakuchi: { name: 'Bakuchi', compounds: 'Psoralen, bakuchiol', action: 'Used externally for skin pigmentation disorders', dosha: ['Kapha ↓'] },
  kantakari: { name: 'Kantakari', compounds: 'Solasodine, glycoalkaloids', action: 'Expectorant for dry and productive coughs', dosha: ['Kapha ↓', 'Vata ↓'] },
  bhasma: { name: 'Bhasma (calcined mineral)', compounds: 'Processed calcium / mineral compounds', action: 'Traditionally prepared mineral that supports bone, acid balance or head conditions', dosha: ['Pitta ↓'] },
  'sesame oil': { name: 'Sesame oil (Tila Taila)', compounds: 'Sesamin, lignans, linoleic acid', action: 'Warming carrier that pacifies Vata and nourishes tissues', dosha: ['Vata ↓'] },
  ghee: { name: 'Ghee', compounds: 'Butyric acid, fat-soluble vitamins', action: 'Carrier (anupana) that delivers herbs into deep tissues and cools Pitta', dosha: ['Vata ↓', 'Pitta ↓'] },
  honey: { name: 'Honey', compounds: 'Flavonoids, enzymes', action: 'Scraping, Kapha-reducing carrier for herbal powders', dosha: ['Kapha ↓'] },
  sugar: { name: 'Sugar / sugar candy', compounds: 'Sucrose', action: 'Sweet, cooling base that makes bitter herbs palatable and calms Pitta', dosha: ['Pitta ↓'] },
  jaggery: { name: 'Jaggery', compounds: 'Sucrose, iron, minerals', action: 'Traditional base and mild iron source', dosha: ['Vata ↓'] },
  chyawanprash: { name: 'Chyawanprash', compounds: 'Vitamin C-rich amla paste with 40+ herbs', action: 'Classical rejuvenative for lungs and immunity', dosha: ['Tridoshic'] },
  bala: { name: 'Bala', compounds: 'Alkaloids, mucilage', action: 'Strengthening tonic for muscles and nerves', dosha: ['Vata ↓', 'Pitta ↓'] },
  laksha: { name: 'Laksha (lac)', compounds: 'Laccaic acids, resins', action: 'Used for bone healing and fractures', dosha: ['Vata ↓'] },
  kumari: { name: 'Kumari (aloe)', compounds: 'Aloin, polysaccharides', action: 'Cooling tonic for liver, skin and menstrual health', dosha: ['Pitta ↓'] },
  vanshlochan: { name: 'Vanshlochan', compounds: 'Silica-rich bamboo manna', action: 'Cooling expectorant', dosha: ['Pitta ↓', 'Kapha ↓'] },
  palasha: { name: 'Palasha', compounds: 'Butein, palasonin', action: 'Traditional anthelmintic and astringent', dosha: ['Kapha ↓'] },
}

/** Fallback for any ingredient not listed above. */
export const GENERIC_HERB = { compounds: 'Complex of plant phytochemicals', action: 'Supports the formulation according to its classical taste (Rasa) and potency (Virya)', dosha: [] }

/** Plain-language profile of each dosha used in the "how it balances you" text. */
export const DOSHAS = {
  Vata: {
    elements: 'Air + Space', color: '#8b5f9f',
    qualities: 'dry, cold, light, mobile',
    imbalance: 'dryness, pain, stiffness, anxiety, irregular digestion and poor sleep',
    remedy: 'warm, moist, grounding and sweet-sour-salty qualities (ghee, sesame oil, warm cooked food)',
  },
  Pitta: {
    elements: 'Fire + Water', color: '#c9825f',
    qualities: 'hot, sharp, oily, light',
    imbalance: 'burning, inflammation, acidity, irritability and skin eruptions',
    remedy: 'cooling, sweet, bitter and astringent qualities (coconut water, bitter greens, ghee)',
  },
  Kapha: {
    elements: 'Earth + Water', color: '#527d49',
    qualities: 'heavy, cold, oily, slow',
    imbalance: 'congestion, heaviness, weight gain, lethargy and swelling',
    remedy: 'warming, light, pungent-bitter-astringent qualities (ginger, pepper, honey, movement)',
  },
}

/**
 * What the recommendation is believed to do in the body, per body-system category.
 * Phrased as traditional understanding plus the closest modern explanation.
 */
export const PHYSIOLOGY = {
  digestive: ['Rekindles Agni: stimulates digestive enzymes and bile flow so food is broken down fully.', 'Carminative and mildly spasmolytic herbs relax the gut wall and release trapped gas.', 'Reduces Ama (undigested residue) and supports a healthy gut lining and microbiome.'],
  liver: ['Bitter herbs stimulate bile secretion and support the liver’s detoxification pathways.', 'Antioxidant polyphenols help protect liver cells from oxidative stress.', 'Light diet and movement reduce fat accumulation (Medas) around the liver.'],
  respiratory: ['Expectorant herbs thin and loosen mucus so it can be cleared from the airways.', 'Bronchodilating alkaloids (e.g. vasicine) ease airflow in narrowed bronchi.', 'Warming spices improve circulation to the chest and reduce Kapha congestion.'],
  metabolic: ['Herbs such as fenugreek, guggulu and vijaysar support insulin sensitivity and healthy lipids.', 'Lekhana (scraping) action reduces excess fat tissue and sluggish metabolism.', 'Combined with exercise, the plan helps lower after-meal glucose and weight.'],
  heart: ['Arjuna and similar herbs support heart muscle tone and healthy blood vessels.', 'Calming nervines lower stress-driven heart rate and blood pressure.', 'Anti-inflammatory and lipid-supporting herbs reduce strain on the circulation.'],
  joints: ['Anti-inflammatory compounds (guggulsterones, curcuminoids, boswellic acids) reduce joint inflammation.', 'Warm oils and Vata-pacifying herbs improve lubrication and ease stiffness.', 'Calcium and mineral preparations support bone density.'],
  mind: ['Adaptogens such as ashwagandha help regulate the stress hormone cortisol.', 'Nervines (brahmi, jatamansi) calm over-active nerve signalling and promote restful sleep.', 'Slow breathing and meditation shift the body towards the parasympathetic “rest and digest” state.'],
  neuro: ['Brain-tonic herbs support nerve conduction, memory and circulation to the head.', 'Calming and cooling herbs reduce Pitta-type throbbing and light sensitivity.', 'Regular routine and nasal therapies keep Vata steady in the head.'],
  skin: ['Bitter blood-purifying herbs reduce internal inflammation that shows on the skin.', 'Antimicrobial actions (neem, khadira) control bacterial and fungal overgrowth.', 'Better digestion and cooling diet reduce toxin load (Ama) reaching the skin.'],
  hair: ['Scalp oils improve local circulation and nourish hair follicles.', 'Rasayana herbs supply antioxidants and minerals to hair and bone tissue.', 'Stress control reduces cortisol-related hair shedding.'],
  urinary: ['Diuretic herbs increase urine flow and help flush the urinary tract.', 'Cooling, antimicrobial herbs soothe burning and inflammation.', 'Lithotriptic herbs are traditionally used to help dissolve small stones.'],
  womens: ['Phytoestrogenic and uterine-tonic herbs (shatavari, ashoka) support hormonal balance.', 'Anti-inflammatory and antispasmodic action eases cramping.', 'Weight, stress and sleep regulation improve ovulatory rhythm.'],
  mens: ['Adaptogens and rasayanas support testosterone balance, stamina and stress resilience.', 'Mineral-rich tonics (shilajit) are traditionally used for vitality.', 'Exercise and sleep improve circulation and hormonal regulation.'],
  ent: ['Astringent and antimicrobial herbs reduce local infection and inflammation.', 'Warm gargles and washes soothe irritated mucosa.', 'Nasal and ear oils lubricate tissues and keep Kapha from stagnating.'],
  immunity: ['Immunomodulators (guduchi, amla, tulsi) strengthen the body’s own defence response.', 'Antipyretic and bitter herbs help the body manage fever and clear infection.', 'Good sleep, digestion and nutrition build Ojas, the reserve of immunity.'],
}
