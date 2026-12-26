"""Knowledge base used by the *Explainability* card on the recommendation page.

Contents
--------
* HERBS        - one record per herb / mineral preparation / carrier that appears
                 in the dataset's "ingredients" lists (all 105 distinct strings
                 resolve through ``lookup_herb``).
* DOSHA_INFO   - qualities and balancing logic of Vata, Pitta and Kapha.
* parse_doshas - turns dataset strings such as "Kapha-Medas" or
                 "Apana Vata-Pitta" into a structured dict.

Wording is deliberately conservative ("traditionally used to...", "studied
for...").  Nothing here is a claim of cure; it explains *why* a formulation is
traditionally chosen.  Educational use only.
"""

import re

# ---------------------------------------------------------------------------
# Herb records
# ---------------------------------------------------------------------------
# Compact constructor so the table below stays readable.
def _h(key, display, botanical, typ, compounds, action, rasa_virya,
       dosha_effect, aliases=()):
    return {
        "key": key,
        "display": display,
        "botanical": botanical,
        "type": typ,
        "compounds": list(compounds),
        "action": action,
        "rasa_virya": rasa_virya,
        "dosha_effect": dosha_effect,
        "aliases": [key, display.lower(), *[a.lower() for a in aliases]],
    }


_HERB = "herb"
_MIN = "mineral/bhasma"
_CAR = "carrier/anupana"
_FORM = "formulation"

HERBS = [
    _h("ajwain", "Ajwain (carom seeds)", "Trachyspermum ammi", _HERB,
       ["thymol", "carvacrol", "gamma-terpinene"],
       "Traditionally used as a carminative; its thymol-rich oil is studied for easing gas and stimulating digestive secretions.",
       "Katu, tikta rasa; ushna virya",
       "Pacifies Vata and Kapha; may aggravate Pitta in excess", ["carom"]),
    _h("amalaki", "Amalaki (Indian gooseberry)", "Phyllanthus emblica", _HERB,
       ["vitamin C (ascorbic acid)", "gallic acid", "ellagic acid", "emblicanin-type tannins"],
       "A classical rasayana (rejuvenative); its tannins and vitamin C are studied for antioxidant and digestive-supportive effects.",
       "Amla (sour) predominant with five tastes except lavana; sheeta virya",
       "Pacifies all three doshas, especially Pitta", ["amla", "emblica", "amalaka", "indian gooseberry"]),
    _h("chyawanprash", "Chyawanprash", "", _FORM,
       ["vitamin C from amla", "tannins", "multi-herb polyphenols", "ghee and honey carrier"],
       "A classical amla-based jam traditionally taken to support immunity, respiratory comfort and general vitality.",
       "Madhura, amla rasa; sheeta-ushna balanced",
       "Pacifies Vata and Pitta; used cautiously when Kapha or Ama is high",
       ["amla-based chyawanprash", "chyavanprash"]),
    _h("arjuna", "Arjuna (bark)", "Terminalia arjuna", _HERB,
       ["arjunolic acid", "arjunetin", "tannins", "flavonoids"],
       "Traditionally used as a heart tonic (hridya); its triterpenoids and flavonoids are studied for supporting cardiac muscle and lipid balance.",
       "Kashaya rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["arjuna bark"]),
    _h("ashoka", "Ashoka (bark)", "Saraca asoca", _HERB,
       ["tannins", "catechin / epicatechin", "flavonoid glycosides"],
       "Traditionally used as a uterine tonic; astringent tannins are thought to help regulate menstrual flow.",
       "Kashaya, tikta rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["ashoka bark", "asoka"]),
    _h("ashwagandha", "Ashwagandha", "Withania somnifera", _HERB,
       ["withanolides (withaferin A, withanolide A)", "sitoindosides", "alkaloids"],
       "An adaptogenic rasayana traditionally used for strength and calm; withanolides are studied for modulating stress response and sleep quality.",
       "Tikta, katu, kashaya rasa; ushna virya",
       "Pacifies Vata and Kapha; may aggravate Pitta in excess"),
    _h("ativisha", "Ativisha", "Aconitum heterophyllum", _HERB,
       ["atisine-type alkaloids", "tannins", "starch"],
       "Traditionally used for digestion and fevers in children; unlike other aconites it is non-toxic at classical doses.",
       "Tikta, katu rasa; ushna virya",
       "Pacifies Pitta and Kapha"),
    _h("bakuchi", "Bakuchi", "Psoralea corylifolia", _HERB,
       ["psoralen", "isopsoralen", "bakuchiol"],
       "Traditionally used for skin pigmentation disorders; psoralens make skin photosensitive, so it needs professional supervision.",
       "Katu, tikta rasa; ushna virya",
       "Pacifies Kapha and Vata; may aggravate Pitta"),
    _h("bala", "Bala", "Sida cordifolia", _HERB,
       ["ephedrine-type alkaloids", "mucilage", "sterols"],
       "Traditionally a strengthening herb for nerves and muscles; contains ephedrine-like alkaloids, so it is used with care in heart conditions.",
       "Madhura rasa; sheeta virya",
       "Pacifies Vata and Pitta"),
    _h("bhallataka", "Bhallataka (marking nut)", "Semecarpus anacardium", _HERB,
       ["biflavonoids", "bhilawanols (irritant)", "phenolic lipids"],
       "Used only after classical detoxification (shodhana) for its heating, anti-Kapha action; raw nut is a skin irritant.",
       "Katu, tikta, kashaya rasa; ushna virya",
       "Pacifies Kapha and Vata; aggravates Pitta"),
    _h("bhringraj", "Bhringraj", "Eclipta prostrata (E. alba)", _HERB,
       ["wedelolactone", "demethylwedelolactone", "ecliptine"],
       "Traditionally used for hair and liver health; wedelolactone is studied for hepatoprotective and hair-growth-supportive effects.",
       "Katu, tikta rasa; ushna virya",
       "Pacifies Kapha and Vata"),
    _h("bhumyamalaki", "Bhumyamalaki", "Phyllanthus niruri / amarus", _HERB,
       ["phyllanthin", "hypophyllanthin", "flavonoids"],
       "Traditionally used for jaundice and liver conditions; its lignans are studied for liver-protective effects.",
       "Tikta, kashaya, madhura rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["bhumi amla", "bhumi amalaki"]),
    _h("bibhitaki", "Bibhitaki", "Terminalia bellirica", _HERB,
       ["gallic acid", "ellagic acid", "tannins", "beta-sitosterol"],
       "One of the three fruits of Triphala; traditionally used to clear Kapha from the respiratory tract and support digestion.",
       "Kashaya rasa; ushna virya",
       "Pacifies Kapha and Pitta", ["vibhitaki", "baheda"]),
    _h("bilva", "Bilva (bael)", "Aegle marmelos", _HERB,
       ["marmelosin", "aegeline", "tannins"],
       "Traditionally used for diarrhoea and gut inflammation; astringent tannins and marmelosin are studied for gut-soothing effects.",
       "Kashaya, tikta rasa; ushna virya",
       "Pacifies Vata and Kapha", ["bael", "aegle marmelos"]),
    _h("bilva-oil", "Bilva oil base", "Aegle marmelos in sesame oil", _CAR,
       ["bilva extractives", "sesame oil lipid carrier"],
       "Oil infused with bilva, traditionally used as ear drops or external application for Vata-type discomfort.",
       "Tikta, kashaya rasa; ushna virya",
       "Pacifies Vata and Kapha", ["bilva oil"]),
    _h("black-pepper", "Black pepper (Maricha)", "Piper nigrum", _HERB,
       ["piperine", "chavicine", "beta-caryophyllene"],
       "Traditionally used to kindle digestive fire; piperine is studied for enhancing absorption of other compounds (bioenhancer).",
       "Katu rasa; ushna virya",
       "Pacifies Kapha and Vata; may aggravate Pitta", ["maricha", "pepper", "kali mirch"]),
    _h("black-salt", "Black salt (Sauvarchala)", "", _MIN,
       ["sodium chloride", "sulphur-containing salts", "trace minerals"],
       "Traditionally used as a digestive; sulphur salts give its taste and mild carminative action.",
       "Lavana rasa; ushna virya",
       "Pacifies Vata and Kapha", ["kala namak", "sauvarchala"]),
    _h("brahmi", "Brahmi", "Bacopa monnieri", _HERB,
       ["bacosides A and B", "bacopasaponins", "brahmine alkaloid"],
       "A classical medhya rasayana (mind tonic); bacosides are studied for memory, attention and anxiety-modulating effects.",
       "Tikta, kashaya rasa; sheeta virya",
       "Pacifies Pitta and Vata; mild Kapha pacification"),
    _h("papaya-leaf", "Papaya leaf", "Carica papaya", _HERB,
       ["papain", "chymopapain", "carpaine", "flavonoids"],
       "Used in folk and supportive care in dengue; leaf extract is studied for effects on platelet counts, though evidence is preliminary.",
       "Tikta, kashaya rasa; ushna virya",
       "Pacifies Kapha and Vata", ["carica papaya leaf", "carica papaya", "papaya"]),
    _h("chirayata", "Chirayata", "Swertia chirayita", _HERB,
       ["amarogentin", "swertiamarin", "mangiferin"],
       "An intensely bitter herb traditionally used for fevers and liver support; its secoiridoids are studied for bitter-tonic and hepatoprotective effects.",
       "Tikta rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["chiretta"]),
    _h("chitraka", "Chitraka", "Plumbago zeylanica", _HERB,
       ["plumbagin"],
       "A strongly heating digestive stimulant (deepana) traditionally used in small doses; plumbagin is an irritant at higher doses.",
       "Katu rasa; ushna virya",
       "Pacifies Kapha and Vata; aggravates Pitta"),
    _h("clove-oil", "Clove oil", "Syzygium aromaticum", _HERB,
       ["eugenol", "eugenyl acetate", "beta-caryophyllene"],
       "Traditionally applied for toothache; eugenol has local anaesthetic and antimicrobial properties.",
       "Katu, tikta rasa; sheeta-ushna balanced",
       "Pacifies Kapha and Vata", ["clove", "lavanga"]),
    _h("cumin", "Cumin (Jeeraka)", "Cuminum cyminum", _HERB,
       ["cuminaldehyde", "gamma-terpinene", "p-cymene"],
       "A common carminative spice traditionally used to support digestion and reduce bloating.",
       "Katu, tikta rasa; ushna virya",
       "Pacifies Vata and Kapha; neutral to Pitta", ["jeera", "jeeraka"]),
    _h("dashmool", "Dashmool (ten roots)", "Group of ten roots (e.g. Aegle, Solanum, Tribulus)", _HERB,
       ["flavonoids", "alkaloids", "glycosides"],
       "A classical group of ten roots traditionally used to calm Vata, relieve pain and swelling, and support respiratory and joint comfort.",
       "Tikta, kashaya, madhura rasa; ushna virya",
       "Pacifies Vata and Kapha; Tridosha-balancing in combination",
       ["dashmool roots", "dashamoola", "dashmula"]),
    _h("dhataki", "Dhataki (flowers)", "Woodfordia fruticosa", _HERB,
       ["ellagitannins (woodfordins)", "quercetin glycosides", "tannins"],
       "Traditionally used as an astringent and fermentation aid (asava-arishta) and for diarrhoea and excess bleeding.",
       "Katu, kashaya rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["dhataki flowers", "dhataki flower"]),
    _h("erandmool", "Erandmool (castor root)", "Ricinus communis", _HERB,
       ["ricinine", "lupeol", "flavonoids"],
       "Traditionally used for Vata disorders of joints and lower back; thought to have anti-inflammatory and mild laxative effects.",
       "Madhura, katu, kashaya rasa; ushna virya",
       "Pacifies Vata and Kapha", ["eranda", "erandmula", "erand mool"]),
    _h("ghee", "Ghee (clarified butter)", "", _CAR,
       ["butyrate", "conjugated linoleic acid", "vitamins A and E", "lipid carrier"],
       "Used as a carrier (anupana) that delivers fat-soluble compounds and lubricates tissues; traditionally nourishing and Pitta-soothing.",
       "Madhura rasa; sheeta virya",
       "Pacifies Vata and Pitta; may increase Kapha", ["ghee base", "ghrita", "cow ghee"]),
    _h("ginger", "Ginger / Dry ginger (Sunthi)", "Zingiber officinale", _HERB,
       ["gingerols", "shogaols", "zingerone", "zingiberene"],
       "Traditionally used to kindle Agni and clear Ama; gingerols and shogaols are studied for anti-nausea and anti-inflammatory effects.",
       "Katu rasa; ushna virya",
       "Pacifies Vata and Kapha; may aggravate Pitta in excess",
       ["sunthi", "dry ginger", "sunthi (dry ginger)", "shunthi", "adrak", "nagara"]),
    _h("godanti-bhasma", "Godanti Bhasma", "", _MIN,
       ["calcium sulphate (calcined gypsum)", "mineral preparation"],
       "A calcined gypsum preparation traditionally used for fever, headache and heat; it is cooling in action.",
       "Kashaya, madhura rasa; sheeta virya",
       "Pacifies Pitta", ["godanti"]),
    _h("gokshura", "Gokshura", "Tribulus terrestris", _HERB,
       ["protodioscin", "furostanol saponins", "flavonoids"],
       "Traditionally used as a urinary and reproductive tonic (mutrala, vrishya); saponins are studied for diuretic and vitality-supportive effects.",
       "Madhura rasa; sheeta virya",
       "Pacifies Vata and Pitta", ["gokshuru", "tribulus"]),
    _h("guduchi", "Guduchi (Giloy)", "Tinospora cordifolia", _HERB,
       ["tinosporin", "berberine", "cordifolioside A", "arabinogalactan polysaccharides"],
       "A classical rasayana traditionally used for fevers and immunity; its polysaccharides and glycosides are studied for immune modulation.",
       "Tikta, kashaya rasa; ushna virya",
       "Pacifies all three doshas, especially Pitta", ["giloy", "amrita", "tinospora"]),
    _h("guggulu", "Guggulu", "Commiphora wightii", _HERB,
       ["guggulsterones (E and Z)", "myrrhanol", "oleo-gum resin"],
       "Traditionally used to scrape away excess Kapha and Medas (fat tissue); guggulsterones are studied for lipid-lowering and anti-inflammatory effects.",
       "Tikta, katu, kashaya rasa; ushna virya",
       "Pacifies Kapha and Vata; may aggravate Pitta", ["guggul", "shuddha guggulu"]),
    _h("haridra", "Turmeric (Haridra)", "Curcuma longa", _HERB,
       ["curcumin", "demethoxycurcumin", "ar-turmerone"],
       "Traditionally used for skin, wounds and inflammation; curcumin is widely studied for anti-inflammatory and antioxidant action.",
       "Tikta, katu rasa; ushna virya",
       "Pacifies Kapha and Pitta; neutral to Vata in moderation",
       ["turmeric", "haridra (turmeric)", "haldi", "curcuma"]),
    _h("haritaki", "Haritaki", "Terminalia chebula", _HERB,
       ["chebulagic acid", "chebulinic acid", "gallic acid", "tannins"],
       "Traditionally the foremost herb for Vata, supporting bowel regularity and gentle cleansing; tannins give a mild laxative-astringent action.",
       "Five tastes except lavana, kashaya predominant; ushna virya",
       "Pacifies all three doshas, especially Vata", ["harad", "terminalia chebula"]),
    _h("hing", "Hing (asafoetida)", "Ferula asafoetida", _HERB,
       ["ferulic acid esters", "sulphur-containing volatile oils", "umbelliferone"],
       "Traditionally used to relieve gas and colic; its volatile sulphur oils have carminative and antispasmodic effects.",
       "Katu rasa; ushna virya",
       "Pacifies Vata and Kapha; may aggravate Pitta", ["asafoetida", "hing (asafoetida)", "heeng"]),
    _h("honey", "Honey (Madhu)", "", _CAR,
       ["fructose and glucose", "enzymes", "phenolic acids and flavonoids"],
       "A classical carrier (anupana) that is scraping (lekhana) for Kapha and soothing for the throat; traditionally never heated.",
       "Madhura, kashaya rasa; ushna virya",
       "Pacifies Kapha; mild effect on Vata and Pitta", ["honey base", "madhu", "shahad"]),
    _h("jaggery", "Jaggery (Guda)", "", _CAR,
       ["sucrose", "trace iron and potassium", "molasses polyphenols"],
       "A traditional sweetener and carrier that also provides a little iron; counted as heating and nourishing.",
       "Madhura rasa; ushna virya",
       "Pacifies Vata; may increase Kapha and Pitta", ["guda", "gur"]),
    _h("jatamansi", "Jatamansi", "Nardostachys jatamansi", _HERB,
       ["jatamansone (valeranone)", "nardostachone", "sesquiterpenes"],
       "Traditionally used as a calming nervine for sleep and anxiety; its sesquiterpenes are studied for sedative and neuroprotective effects.",
       "Tikta, kashaya, madhura rasa; sheeta virya",
       "Pacifies all three doshas, especially Vata and Pitta", ["spikenard"]),
    _h("jati", "Jati leaves", "Jasminum grandiflorum", _HERB,
       ["secoiridoid glycosides", "flavonoids (rutin)", "terpenoids"],
       "Traditionally chewed or applied as a leaf preparation for mouth ulcers and wound healing, thanks to its astringent, soothing quality.",
       "Tikta, kashaya rasa; ushna virya",
       "Pacifies Kapha and Pitta", ["jati leaves", "jati patra", "jasmine leaves"]),
    _h("kanchnar", "Kanchnar", "Bauhinia variegata", _HERB,
       ["kaempferol glycosides", "tannins", "lupeol", "beta-sitosterol"],
       "Traditionally used for glandular swellings and thyroid-type disorders (granthi); flavonoids are studied for anti-inflammatory effects.",
       "Kashaya rasa; sheeta virya",
       "Pacifies Kapha and Pitta", ["kanchanar", "kachnar"]),
    _h("kantakari", "Kantakari", "Solanum virginianum (S. xanthocarpum)", _HERB,
       ["solasodine", "steroidal alkaloids", "carpesterol"],
       "A key herb in Dashmool; traditionally used to loosen phlegm and ease cough and wheezing.",
       "Katu, tikta rasa; ushna virya",
       "Pacifies Kapha and Vata; may aggravate Pitta", ["kantkari", "solanum xanthocarpum"]),
    _h("kapikachhu", "Kapikachhu", "Mucuna pruriens", _HERB,
       ["L-DOPA (levodopa)", "tryptamine-type alkaloids", "saponins"],
       "Traditionally used for nerve strength and tremor; seeds are a natural L-DOPA source, so use with medical supervision especially alongside other medicines.",
       "Madhura, tikta rasa; ushna virya",
       "Pacifies Vata; may aggravate Pitta",
       ["kapikachhu (natural l-dopa source)", "kaunch", "mucuna", "atmagupta"]),
    _h("kutki", "Kutki / Katuki", "Picrorhiza kurroa", _HERB,
       ["picrosides I and II", "kutkoside", "apocynin"],
       "An intensely bitter herb traditionally used for liver, skin and fever; picrosides are studied for liver-protective and anti-inflammatory effects.",
       "Tikta rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["katuki", "kutaki", "picrorhiza"]),
    _h("khadira", "Khadira", "Acacia catechu", _HERB,
       ["catechin", "epicatechin", "tannins", "quercetin"],
       "Traditionally used for skin conditions, wounds and mouth/throat health; astringent catechins draw tissue together and are antimicrobial.",
       "Tikta, kashaya rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["katha", "acacia catechu"]),
    _h("kumari", "Kumari (Aloe vera)", "Aloe barbadensis", _HERB,
       ["acemannan polysaccharides", "aloin (latex)", "aloe-emodin"],
       "The gel is traditionally used to cool and soothe skin and the gut; the latex is a stimulant laxative.",
       "Tikta, madhura rasa; sheeta virya",
       "Pacifies Pitta and Vata; mild Kapha pacification",
       ["kumari (aloe vera)", "aloe vera", "ghritkumari", "aloe"]),
    _h("kutaj", "Kutaj", "Holarrhena antidysenterica", _HERB,
       ["conessine", "kurchine", "steroidal alkaloids"],
       "Traditionally the leading herb for dysentery and chronic loose stools; alkaloids are studied for anti-amoebic and astringent effects.",
       "Tikta, kashaya rasa; sheeta virya",
       "Pacifies Pitta and Kapha",
       ["kutaj (holarrhena antidysenterica)", "kutaja", "holarrhena"]),
    _h("laksha", "Laksha (lac)", "Kerria lacca", _HERB,
       ["laccaic acids", "aleuritic acid", "resin and wax"],
       "A resin traditionally used for bone healing, wounds and cough; considered strengthening to bone and tissue.",
       "Tikta, kashaya rasa; sheeta virya",
       "Pacifies Kapha and Pitta", ["laksha (lac)", "lac", "lakh"]),
    _h("licorice", "Licorice (Yashtimadhu)", "Glycyrrhiza glabra", _HERB,
       ["glycyrrhizin", "liquiritin", "isoliquiritigenin"],
       "Traditionally used to soothe the throat and gastric lining; glycyrrhizin is studied for mucosal protection but can raise blood pressure with long use.",
       "Madhura rasa; sheeta virya",
       "Pacifies Vata and Pitta; may increase Kapha",
       ["yashtimadhu", "licorice (yashtimadhu)", "mulethi", "liquorice", "glycyrrhiza"]),
    _h("lodhra", "Lodhra", "Symplocos racemosa", _HERB,
       ["loturine", "colloturine", "tannins"],
       "Traditionally used for eye, skin and menstrual concerns; its astringent alkaloids and tannins reduce discharge and bleeding.",
       "Kashaya rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["lodh", "symplocos"]),
    _h("loha-bhasma", "Loha Bhasma (iron)", "", _MIN,
       ["processed iron oxides (calcined iron)", "mineral preparation"],
       "A calcined iron preparation traditionally used in pallor and weakness (Pandu); should only be used from reputable, tested sources.",
       "Madhura, kashaya rasa; sheeta-ushna balanced",
       "Pacifies Pitta and Kapha", ["loha bhasma", "iron bhasma"]),
    _h("manjishtha", "Manjishtha", "Rubia cordifolia", _HERB,
       ["rubiadin", "purpurin", "munjistin"],
       "A classical blood purifier (rakta shodhaka) traditionally used for skin conditions; anthraquinones are studied for anti-inflammatory effects.",
       "Madhura, tikta, kashaya rasa; ushna virya",
       "Pacifies Kapha and Pitta", ["manjistha", "indian madder", "rubia"]),
    _h("milk-decoction", "Milk decoction (Ksheerapaka)", "", _CAR,
       ["milk proteins (casein)", "calcium", "lipid carrier"],
       "A traditional vehicle in which herbs are boiled with milk to soften their bitterness and make them more nourishing.",
       "Madhura rasa; sheeta virya",
       "Pacifies Vata and Pitta; may increase Kapha", ["ksheerapaka", "milk"]),
    _h("mukta-shukti", "Mukta Shukti", "", _MIN,
       ["calcium carbonate (pearl-oyster shell)", "mineral preparation"],
       "A calcined pearl-oyster shell traditionally used as a cooling antacid-like preparation for acidity and heat.",
       "Madhura, kashaya rasa; sheeta virya",
       "Pacifies Pitta", ["mukta sukti", "muktashukti", "mukta shukti bhasma"]),
    _h("neelini", "Neelini", "Indigofera tinctoria", _HERB,
       ["indican precursors", "flavonoids", "tryptanthrin"],
       "Traditionally used in hair and skin preparations, notably for premature graying; modern evidence is limited.",
       "Tikta rasa; ushna virya",
       "Pacifies Kapha and Pitta", ["neeli", "indigo"]),
    _h("neem", "Neem", "Azadirachta indica", _HERB,
       ["nimbin", "nimbidin", "azadirachtin", "quercetin"],
       "Traditionally used for skin, blood purification and infections; its limonoids are studied for antimicrobial and anti-inflammatory effects.",
       "Tikta, kashaya rasa; sheeta virya",
       "Pacifies Pitta and Kapha; may aggravate Vata", ["nimba", "margosa"]),
    _h("palasha", "Palasha", "Butea monosperma", _HERB,
       ["butein", "butrin", "isobutrin", "palasonin (seed)"],
       "Traditionally used for worms (seeds), urinary complaints and skin; flower flavonoids are studied for antioxidant action.",
       "Katu, tikta, kashaya rasa; ushna virya",
       "Pacifies Kapha and Pitta", ["flame of the forest", "dhak"]),
    _h("pashanabheda", "Pashanabheda", "Bergenia ligulata", _HERB,
       ["bergenin", "gallic acid", "tannins"],
       "Traditionally used to help break and pass urinary stones; bergenin is studied for diuretic and stone-inhibiting effects.",
       "Tikta, kashaya rasa; sheeta virya",
       "Pacifies Kapha and Pitta", ["pashanbhed", "bergenia"]),
    _h("pippali", "Pippali (long pepper)", "Piper longum", _HERB,
       ["piperine", "piperlongumine", "essential oils"],
       "Traditionally used for cough, wheeze and low digestive fire; piperine is studied as a bioavailability enhancer.",
       "Katu rasa; anushna-sheeta (mild) virya, madhura vipaka",
       "Pacifies Kapha and Vata", ["long pepper", "pippli", "pipli"]),
    _h("praval-pishti", "Praval Pishti (coral calcium)", "", _MIN,
       ["calcium carbonate (coral)", "mineral preparation"],
       "A cooling coral-calcium preparation traditionally used for acidity, heat and bone/ calcium support.",
       "Madhura, kashaya rasa; sheeta virya",
       "Pacifies Pitta", ["praval pishti", "pravala", "praval", "coral calcium"]),
    _h("punarnava", "Punarnava", "Boerhavia diffusa", _HERB,
       ["punarnavine", "boeravinones", "potassium nitrate"],
       "Traditionally used as a diuretic for swelling and kidney comfort; boeravinones are studied for anti-inflammatory and diuretic effects.",
       "Madhura, tikta, kashaya rasa; ushna virya",
       "Pacifies Kapha and Vata; mild Pitta pacification", ["boerhavia"]),
    _h("rasna", "Rasna", "Pluchea lanceolata", _HERB,
       ["quercetin derivatives", "isorhamnetin", "triterpenoids"],
       "A classical anti-Vata herb for joint stiffness and pain; flavonoids are studied for anti-inflammatory effects.",
       "Tikta rasa; ushna virya",
       "Pacifies Vata and Kapha", ["rasana", "pluchea"]),
    _h("rock-salt", "Rock salt (Saindhava)", "", _MIN,
       ["sodium chloride", "trace minerals"],
       "Considered the mildest of salts, traditionally used to aid digestion and as a vehicle for herbs.",
       "Lavana, madhura rasa; sheeta virya",
       "Pacifies all three doshas in moderation", ["saindhava", "saindhav", "sendha namak"]),
    _h("sarpagandha", "Sarpagandha", "Rauwolfia serpentina", _HERB,
       ["reserpine", "ajmaline", "serpentine (indole alkaloids)"],
       "Traditionally used for restlessness, insomnia and raised blood pressure; reserpine is a potent alkaloid, so use only under supervision.",
       "Tikta rasa; ushna virya",
       "Pacifies Vata and Pitta", ["sarpagandha (rauwolfia)", "rauwolfia", "rauvolfia"]),
    _h("saunf", "Saunf (fennel)", "Foeniculum vulgare", _HERB,
       ["trans-anethole", "fenchone", "estragole"],
       "Traditionally chewed after meals as a gentle, cooling carminative; anethole is studied for antispasmodic effects on the gut.",
       "Madhura, katu rasa; sheeta virya",
       "Pacifies all three doshas, especially Pitta", ["fennel", "mishreya"]),
    _h("sesame-oil", "Sesame oil base (Tila taila)", "Sesamum indicum", _CAR,
       ["sesamin", "sesamolin", "oleic and linoleic acids", "lipid carrier"],
       "The classical oil base for external applications (abhyanga) and medicated oils; warming and penetrating, it is traditionally the best oil for Vata.",
       "Madhura, tikta, kashaya rasa; ushna virya",
       "Pacifies Vata; may aggravate Pitta in excess",
       ["sesame oil base for external use", "tila taila", "sesame oil", "til oil"]),
    _h("shankh-bhasma", "Shankh Bhasma", "", _MIN,
       ["calcium carbonate (conch shell)", "mineral preparation"],
       "A calcined conch-shell preparation traditionally used for acidity, digestion and as a calcium source.",
       "Katu rasa; sheeta virya",
       "Pacifies Pitta and Kapha", ["shankha bhasma", "shankh", "conch bhasma"]),
    _h("shankhpushpi", "Shankhpushpi", "Convolvulus pluricaulis", _HERB,
       ["convolvine", "scopoletin", "kaempferol"],
       "A medhya rasayana traditionally used for memory, calm and sleep; its flavonoids and alkaloids are studied for nootropic effects.",
       "Tikta rasa; sheeta virya",
       "Pacifies Vata and Pitta", ["shankhapushpi", "shankhpushpi"]),
    _h("shatavari", "Shatavari", "Asparagus racemosus", _HERB,
       ["shatavarins (steroidal saponins)", "racemosol", "flavonoids"],
       "Traditionally the foremost tonic for women's reproductive health and for Pitta; saponins are studied for hormone-modulating and gut-soothing effects.",
       "Madhura, tikta rasa; sheeta virya",
       "Pacifies Vata and Pitta; may increase Kapha", ["shatavar", "asparagus racemosus"]),
    _h("shilajit", "Shilajit", "", _MIN,
       ["fulvic acid", "dibenzo-alpha-pyrones", "humic substances"],
       "A mineral-rich exudate from Himalayan rock traditionally used for strength and urinary-metabolic support; must be well purified.",
       "Tikta, katu rasa; ushna virya",
       "Pacifies Kapha and Vata; may aggravate Pitta", ["shilajeet"]),
    _h("shringa-bhasma", "Shringa Bhasma", "", _MIN,
       ["calcium-rich calcined horn (calcium phosphate)", "mineral preparation"],
       "A calcined horn preparation traditionally used for cough, chest pain and breathing comfort; it is calcium-rich.",
       "Katu, madhura rasa; ushna virya",
       "Pacifies Kapha and Vata", ["shringa", "shrunga bhasma"]),
    _h("sita", "Sita (sugar candy)", "", _CAR,
       ["sucrose (crystalline)"],
       "Crystalline sugar candy used as a cooling, soothing sweetener and carrier, especially for throat and Pitta conditions.",
       "Madhura rasa; sheeta virya",
       "Pacifies Pitta and Vata; may increase Kapha",
       ["sita (sugar candy)", "sugar candy", "mishri", "khanda sharkara"]),
    _h("sitopaladi", "Sitopaladi", "", _FORM,
       ["sugar candy", "bamboo manna (vanshlochan)", "long pepper (piperine)", "cardamom and cinnamon volatile oils"],
       "A classical powder traditionally used for cough, throat irritation and mild fever with phlegm.",
       "Madhura, katu rasa; sheeta-ushna balanced",
       "Pacifies Kapha and Pitta", ["sitopaladi churna"]),
    _h("sugar", "Sugar (Sharkara)", "", _CAR,
       ["sucrose"],
       "Used in small quantities as a carrier or to cool the effects of Pitta-aggravating herbs; should be limited in diabetes.",
       "Madhura rasa; sheeta virya",
       "Pacifies Pitta and Vata; increases Kapha", ["sharkara", "cane sugar"]),
    _h("talisapatra", "Talisapatra", "Abies webbiana", _HERB,
       ["volatile terpenoids", "flavonoids", "tannins"],
       "Traditionally used for cough, breathlessness and poor appetite; considered to loosen phlegm and warm the chest.",
       "Tikta, madhura rasa; ushna virya",
       "Pacifies Kapha and Vata", ["talispatra", "talis patra"]),
    _h("trikatu", "Trikatu", "Zingiber + Piper nigrum + Piper longum", _FORM,
       ["piperine", "gingerols", "piperlongumine"],
       "A classical trio of ginger, black pepper and long pepper traditionally used to kindle digestion, clear Kapha and enhance the absorption of other herbs.",
       "Katu rasa; ushna virya",
       "Pacifies Kapha and Vata; may aggravate Pitta"),
    _h("triphala", "Triphala", "Amalaki + Bibhitaki + Haritaki", _FORM,
       ["gallic acid", "chebulinic acid", "ellagic acid", "vitamin C"],
       "A balanced blend of three fruits traditionally used as a gentle bowel regulator and rejuvenative; its polyphenols are studied for antioxidant and gut-supportive effects.",
       "Five tastes except lavana; mildly ushna virya",
       "Balances all three doshas (Tridoshahara)", ["triphala decoction", "triphala churna"]),
    _h("vacha", "Vacha", "Acorus calamus", _HERB,
       ["beta-asarone (limit exposure)", "acorenone", "eugenol"],
       "Traditionally used as a brain tonic and for speech and voice; beta-asarone is toxic at high doses so the dose must be professionally guided.",
       "Katu, tikta rasa; ushna virya",
       "Pacifies Vata and Kapha; may aggravate Pitta", ["calamus", "sweet flag", "bacha"]),
    _h("vanshlochan", "Vanshlochan (bamboo manna)", "Bambusa arundinacea", _MIN,
       ["silica-rich concretion (tabashir)", "trace minerals"],
       "A cooling silica-rich concretion from bamboo, traditionally used in cough, fever and as a tonic for the chest.",
       "Madhura, kashaya rasa; sheeta virya",
       "Pacifies Pitta and Vata", ["vamsha lochana", "vamshalochan", "tabashir"]),
    _h("varuna", "Varuna", "Crateva nurvala", _HERB,
       ["lupeol", "betulinic acid", "flavonoids (quercetin)", "saponins"],
       "Traditionally used for urinary stones and burning micturition; lupeol and betulinic acid are studied for diuretic and stone-inhibiting effects.",
       "Tikta, kashaya rasa; ushna virya",
       "Pacifies Kapha and Vata", ["varun", "crateva"]),
    _h("vasa", "Vasa (Adhatoda)", "Justicia adhatoda (Adhatoda vasica)", _HERB,
       ["vasicine", "vasicinone", "vasicinol"],
       "Traditionally the leading herb for cough and bronchial congestion; vasicine is the structural basis of modern expectorants such as bromhexine.",
       "Tikta, kashaya rasa; sheeta virya",
       "Pacifies Kapha and Pitta", ["vasa (adhatoda)", "adhatoda", "adusa", "malabar nut"]),
    _h("vidanga", "Vidanga", "Embelia ribes", _HERB,
       ["embelin", "quercitol", "christembine"],
       "Traditionally the main anthelmintic (krimighna) used for intestinal worms and skin parasites; embelin is studied for antiparasitic activity.",
       "Katu, kashaya rasa; ushna virya",
       "Pacifies Kapha and Vata", ["vaividang", "embelia"]),
    _h("vijaysar", "Vijaysar", "Pterocarpus marsupium", _HERB,
       ["pterostilbene", "marsupsin", "epicatechin"],
       "Traditionally used in Madhumeha (diabetes); heartwood extract and pterostilbene are studied for supporting healthy blood sugar levels.",
       "Kashaya, tikta rasa; ushna virya",
       "Pacifies Kapha and Pitta",
       ["vijaysar (pterocarpus marsupium)", "vijayasara", "pterocarpus", "indian kino"]),
    _h("herbal-decoction", "Herbal decoction (Kwatha)", "", _CAR,
       ["water-soluble herbal extractives"],
       "A water extract of the formulation's herbs, traditionally taken warm for faster absorption.",
       "Depends on herbs used; typically ushna virya",
       "Depends on herbs used; adjusted by the practitioner", ["kwatha", "kashaya", "decoction"]),
]

# ---------------------------------------------------------------------------
# Alias index and lookup
# ---------------------------------------------------------------------------
def _norm(text):
    return re.sub(r"\s+", " ", (text or "").strip().lower())


_ALIAS = {}
for _rec in HERBS:
    for _a in _rec["aliases"]:
        _ALIAS.setdefault(_norm(_a), _rec)
HERBS_BY_KEY = {r["key"]: r for r in HERBS}

_NOISE = re.compile(r"\b(for external use|external use|powder|churna)\b")


def lookup_herb(ingredient):
    """Return the herb record for an ingredient string from the dataset, or
    None. Case-insensitive; tolerates parentheticals and 'base' suffixes."""
    raw = _norm(ingredient)
    if not raw:
        return None
    if raw in _ALIAS:
        return _ALIAS[raw]
    outer = _norm(re.sub(r"\([^)]*\)", " ", raw))
    inner = [_norm(m) for m in re.findall(r"\(([^)]*)\)", raw)]
    candidates = [outer, *inner]
    for c in list(candidates):
        c2 = _norm(_NOISE.sub("", c))
        c3 = _norm(re.sub(r"\bbase\b", "", c2))
        candidates += [c2, c3]
    for c in candidates:
        if c in _ALIAS:
            return _ALIAS[c]
    return None


# ---------------------------------------------------------------------------
# Doshas
# ---------------------------------------------------------------------------
DOSHA_INFO = {
    "vata": {
        "name": "Vata",
        "elements": ["Air (Vayu)", "Space (Akasha)"],
        "qualities": ["dry", "light", "cold", "rough", "subtle", "mobile"],
        "seat": "Colon, pelvis, thighs, ears, bones and skin",
        "role": "Governs movement: breathing, circulation, nerve impulses, elimination and the mind's activity.",
        "imbalance_signs": ["dryness and constipation", "joint pain and stiffness", "anxiety and restlessness",
                            "light, broken sleep", "bloating and gas"],
        "balancing": "Favour warm, moist, unctuous, grounding foods, regular routines, warm oil massage and sufficient rest.",
        "mechanism": ("Vata is dry, light, cold and mobile, so remedies that are warm, unctuous and grounding "
                      "calm it. Herbs with ushna (heating) potency and madhura or amla taste, taken with ghee "
                      "or sesame oil, counter dryness and coldness, lubricate the gut and joints, and steady "
                      "erratic nerve and digestive activity."),
    },
    "pitta": {
        "name": "Pitta",
        "elements": ["Fire (Agni)", "Water (Jala)"],
        "qualities": ["hot", "sharp", "light", "oily", "liquid", "sour-smelling"],
        "seat": "Small intestine, stomach, liver, blood, eyes and skin",
        "role": "Governs transformation: digestion, metabolism, body heat, vision and intellect.",
        "imbalance_signs": ["heartburn and acidity", "inflamed or rash-prone skin", "irritability and anger",
                            "excess body heat or sweating", "loose stools"],
        "balancing": "Favour cooling, sweet, bitter and astringent foods, avoid excess spice, sour and fermented items, and make time for rest and calm.",
        "mechanism": ("Pitta is hot, sharp and liquid, so remedies that are cooling (sheeta virya) and have "
                      "bitter, sweet or astringent taste soothe it. Such herbs reduce excess heat and acid, "
                      "protect inflamed tissue and moderate over-active metabolism and the liver's workload."),
    },
    "kapha": {
        "name": "Kapha",
        "elements": ["Earth (Prithvi)", "Water (Jala)"],
        "qualities": ["heavy", "slow", "cool", "oily", "smooth", "stable"],
        "seat": "Chest, throat, head, stomach lining, joints and fat tissue",
        "role": "Governs structure and lubrication: stability, immunity, joint cushioning and moisture.",
        "imbalance_signs": ["congestion and mucus", "weight gain and sluggishness", "heaviness after meals",
                            "water retention", "lethargy and low motivation"],
        "balancing": "Favour light, warm, dry and spiced foods, regular vigorous activity and avoid heavy, oily, sweet or cold meals and daytime sleep.",
        "mechanism": ("Kapha is heavy, slow, cold and oily, so remedies that are light, heating and pungent or "
                      "bitter in taste counter it. Such herbs stimulate digestion, thin and clear mucus, "
                      "mobilise stagnant fluid and fat, and reduce the sense of heaviness."),
    },
}

_ORDER = ("vata", "pitta", "kapha")
_TISSUES = [("asthi kshaya", "asthi kshaya"), ("medas", "medas"), ("rakta", "rakta"), ("ama", "ama")]


def parse_doshas(dosha_str):
    """Parse the dataset 'dosha' field.

    >>> parse_doshas("Kapha-Medas")
    {'doshas': ['kapha'], 'tissue': 'medas', 'tridosha': False, 'subtype': None}
    """
    s = (dosha_str or "").lower()
    found = sorted(((s.find(d), d) for d in _ORDER if d in s))
    doshas = [d for _, d in found]
    tridosha = "tridosha" in s or len(doshas) == 3
    if tridosha and len(doshas) < 3:
        doshas = list(_ORDER)
    tissue = next((label for needle, label in _TISSUES
                   if re.search(r"\b" + re.escape(needle) + r"\b", s)), None)
    subtype = "apana vata" if "apana" in s else None
    return {"doshas": doshas, "tissue": tissue, "tridosha": tridosha, "subtype": subtype}


# ---------------------------------------------------------------------------
# Self test:  python data/herbs.py
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    import os
    import sys

    sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    from data.dataset import DATASET

    ings = sorted({i for d in DATASET for i in d["ingredients"]})
    missing = [i for i in ings if lookup_herb(i) is None]
    print(f"{len(ings)} distinct ingredients, unresolved: {missing}")
    assert not missing
    for t in ("Sunthi (dry ginger)", "Hing (asafoetida)", "honey base",
              "Sesame oil base for external use", "Praval Pishti (coral calcium)",
              "Loha Bhasma (iron)", "Triphala decoction", "Amla-based Chyawanprash"):
        r = lookup_herb(t)
        print(f"  {t!r:42} -> {r['display']} [{r['type']}]")
    for r in HERBS:
        assert len(r["compounds"]) >= 1 and r["action"] and r["rasa_virya"] and r["dosha_effect"], r["key"]
    ds = sorted({d["dosha"] for d in DATASET})
    print(f"{len(ds)} dosha strings")
    for d in ds:
        print(f"  {d!r:32} -> {parse_doshas(d)}")
        assert parse_doshas(d)["doshas"]
    print("herbs.py OK")
