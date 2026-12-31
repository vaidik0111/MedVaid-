// ==========================================
// MedVaid - Monthly Daily Quiz Questions
// January 2027 (465 Questions Total)
// ==========================================

const DAILY_YEAR = 2027;
const DAILY_MONTH = 1;
const DAILY_MONTH_NAME = "January 2027";

const dailyQuizData = {
  // DAY 1: General Medicine & Basics
  1: [
    { q: "1. What is the normal range of Serum Potassium?", options: ["2.5–3.0 mEq/L", "3.5–5.0 mEq/L", "5.5–6.5 mEq/L", "1.5–2.5 mEq/L"], ans: 1 },
    { q: "2. Which vitamin deficiency causes Scurvy?", options: ["Vitamin A", "Vitamin B1", "Vitamin C", "Vitamin D"], ans: 2 },
    { q: "3. Normal fasting blood glucose level is?", options: ["70–99 mg/dL", "110–140 mg/dL", "140–180 mg/dL", "40–60 mg/dL"], ans: 0 },
    { q: "4. Most common cause of community-acquired pneumonia?", options: ["E. coli", "Streptococcus pneumoniae", "Pseudomonas", "Klebsiella"], ans: 1 },
    { q: "5. Which hormone is secreted by Beta cells of pancreas?", options: ["Glucagon", "Insulin", "Somatostatin", "Cortisol"], ans: 1 },
    { q: "6. Classic triad of Wernicke encephalopathy includes ataxia, ophthalmoplegia, and?", options: ["Seizures", "Confusion", "Fever", "Bradycardia"], ans: 1 },
    { q: "7. Drug of choice for anaphylactic shock?", options: ["Dopamine", "Atropine", "Epinephrine (Adrenaline)", "Hydrocortisone"], ans: 2 },
    { q: "8. Which artery is most commonly occluded in inferior wall MI?", options: ["LAD", "LCX", "RCA", "Left Main"], ans: 2 },
    { q: "9. Normal adult resting respiratory rate is?", options: ["8–10/min", "12–20/min", "24–30/min", "30–40/min"], ans: 1 },
    { q: "10. Gold standard test for diagnosing Diabetes Mellitus (long-term control)?", options: ["Random Sugar", "HbA1c", "Urine Sugar", "Lipid Profile"], ans: 1 },
    { q: "11. Which organ produces Albumin?", options: ["Kidney", "Spleen", "Liver", "Pancreas"], ans: 2 },
    { q: "12. Koplik spots are pathognomonic of?", options: ["Mumps", "Measles", "Chickenpox", "Rubella"], ans: 1 },
    { q: "13. Normal serum sodium level is?", options: ["120–130 mEq/L", "135–145 mEq/L", "150–160 mEq/L", "110–120 mEq/L"], ans: 1 },
    { q: "14. Which deficiency causes Pellagra?", options: ["Thiamine (B1)", "Niacin (B3)", "Pyridoxine (B6)", "Folic Acid"], ans: 1 },
    { q: "15. Most sensitive marker for acute myocardial infarction?", options: ["CK-MB", "LDH", "Troponin I/T", "AST"], ans: 2 }
  ],

  // DAY 2: Surgery & Trauma
  2: [
    { q: "1. Most common cause of acute pancreatitis?", options: ["Trauma", "Gallstones", "Viral infection", "Hypercalcemia"], ans: 1 },
    { q: "2. McBurney's point is classically tender in?", options: ["Cholecystitis", "Acute Appendicitis", "Diverticulitis", "Pancreatitis"], ans: 1 },
    { q: "3. Murphy's sign is positive in?", options: ["Acute Cholecystitis", "Acute Gastritis", "Peptic Ulcer", "Appendicitis"], ans: 0 },
    { q: "4. Most common hernia in females?", options: ["Femoral", "Inguinal", "Umbilical", "Incisional"], ans: 1 },
    { q: "5. Which fluid is preferred initially in hemorrhagic shock?", options: ["D5W", "Ringer Lactate", "Albumin", "Mannitol"], ans: 1 },
    { q: "6. Courvoisier's law is related to?", options: ["Gallbladder palpability", "Liver size", "Spleen rupture", "Appendicular abscess"], ans: 0 },
    { q: "7. Rule of Nines is used to assess?", options: ["Fractures", "Burns surface area", "Head injury", "Shock severity"], ans: 1 },
    { q: "8. Glasgow Coma Scale (GCS) maximum score is?", options: ["10", "12", "15", "20"], ans: 2 },
    { q: "9. Most common site of peptic ulcer?", options: ["Fundus", "First part of Duodenum", "Jejunum", "Ileum"], ans: 1 },
    { q: "10. Virchow's triad includes stasis, hypercoagulability, and?", options: ["Hypotension", "Endothelial injury", "Vasoconstriction", "Anemia"], ans: 1 },
    { q: "11. Tension pneumothorax is treated immediately by?", options: ["Chest X-ray", "Needle decompression", "MRI", "Antibiotics"], ans: 1 },
    { q: "12. Most common type of shock in trauma patients?", options: ["Cardiogenic", "Hypovolemic", "Neurogenic", "Anaphylactic"], ans: 1 },
    { q: "13. Cullen's sign (periumbilical bruising) indicates?", options: ["Retroperitoneal hemorrhage", "Cystitis", "Hernia", "Appendicitis"], ans: 0 },
    { q: "14. Most common thyroid malignancy?", options: ["Follicular", "Medullary", "Papillary", "Anaplastic"], ans: 2 },
    { q: "15. Best initial imaging for suspected gallstones?", options: ["CT Scan", "MRI", "Ultrasound (USG)", "X-ray"], ans: 2 }
  ],

  // DAY 3: PSM (Community Medicine)
  3: [
    { q: "1. What is the gold standard for measuring infant mortality?", options: ["Deaths under 5 yrs", "Deaths under 1 yr per 1000 live births", "Deaths in 1 month", "Stillbirths"], ans: 1 },
    { q: "2. BCG vaccine is given by which route?", options: ["IM", "Subcutaneous", "Intradermal", "Oral"], ans: 2 },
    { q: "3. Which mosquito transmits Dengue?", options: ["Anopheles", "Culex", "Aedes aegypti", "Mansonia"], ans: 2 },
    { q: "4. Incubation period of Measles is approximately?", options: ["1–2 days", "10–14 days", "30–40 days", "60 days"], ans: 1 },
    { q: "5. Cold chain temperature for storing most vaccines at PHC?", options: ["-20°C", "+2°C to +8°C", "+10°C to +15°C", "Room temp"], ans: 1 },
    { q: "6. Denominator in Maternal Mortality Ratio (MMR)?", options: ["1,000 live births", "10,000 live births", "100,000 live births", "Total population"], ans: 2 },
    { q: "7. ORS osmolality (WHO reduced osmolarity) is?", options: ["311 mOsm/L", "245 mOsm/L", "180 mOsm/L", "400 mOsm/L"], ans: 1 },
    { q: "8. Anemia Mukt Bharat Abhiyaan expanded framework follows which strategy?", options: ["5×5×5", "6×6×6", "7×7×7", "4×4×4"], ans: 2 },
    { q: "9. Primary prevention includes?", options: ["Surgery", "Immunization", "Rehabilitation", "Screening"], ans: 1 },
    { q: "10. Screening for cancer cervix (Pap smear) is which level of prevention?", options: ["Primordial", "Primary", "Secondary", "Tertiary"], ans: 2 },
    { q: "11. Most common cause of under-5 mortality in India?", options: ["Road accidents", "Neonatal disorders / Prematurity", "Diabetes", "TB"], ans: 1 },
    { q: "12. Which day is celebrated as World Health Day?", options: ["1st December", "7th April", "24th March", "14th November"], ans: 1 },
    { q: "13. Vector for Japanese Encephalitis?", options: ["Aedes", "Culex", "Anopheles", "Sandfly"], ans: 1 },
    { q: "14. Sensitivity measures the ability of a test to identify?", options: ["True Negatives", "True Positives", "False Positives", "False Negatives"], ans: 1 },
    { q: "15. DOTS strategy is used for?", options: ["Malaria", "Tuberculosis", "HIV", "Leprosy"], ans: 1 }
  ],

  // DAY 4: FMT (Forensic Medicine & Toxicology)
  4: [
    { q: "1. What is the Kennedy Phenomenon in forensic medicine?", options: ["Rigor mortis change", "Iatrogenic alteration of a gunshot wound", "Hanging knot mark", "Carbon monoxide poisoning"], ans: 1 },
    { q: "2. Cherry-red discoloration of postmortem lividity is seen in?", options: ["Cyanide poisoning", "Carbon monoxide poisoning", "Arsenic poisoning", "Lead poisoning"], ans: 1 },
    { q: "3. First sign of putrefaction externally is greenish discoloration of?", options: ["Left iliac fossa", "Right iliac fossa", "Chest", "Neck"], ans: 1 },
    { q: "4. Antidote for Organophosphate poisoning?", options: ["Naloxone", "Atropine + Pralidoxime", "Flumazenil", "Vitamin K"], ans: 1 },
    { q: "5. Section of IPC (old) for medical negligence causing death?", options: ["302", "304A", "307", "320"], ans: 1 },
    { q: "6. Antidote for Opioid (Morphine) overdose?", options: ["Atropine", "Naloxone", "Protamine", "BAL"], ans: 1 },
    { q: "7. Rigor mortis usually starts appearing first in?", options: ["Lower limbs", "Involuntary muscles / Eyelids", "Fingers", "Abdomen"], ans: 1 },
    { q: "8. Blue line on gums (Burtonian line) is seen in?", options: ["Mercury poisoning", "Lead poisoning", "Arsenic poisoning", "Copper poisoning"], ans: 1 },
    { q: "9. McNaughten rule deals with?", options: ["Grievous hurt", "Criminal responsibility of insane", "Dying declaration", "Rape"], ans: 1 },
    { q: "10. Mees' lines on nails are characteristic of?", options: ["Lead poisoning", "Arsenic poisoning", "Iron deficiency", "Alcoholism"], ans: 1 },
    { q: "11. Most reliable method of personal identification?", options: ["Tattoo marks", "Dactylography (Fingerprints)", "Teeth", "Hair"], ans: 1 },
    { q: "12. Hydrostatic test is done to determine?", options: ["Time since death", "Whether infant was born alive", "Cause of drowning", "Blood group"], ans: 1 },
    { q: "13. Antidote for Paracetamol (Acetaminophen) toxicity?", options: ["Atropine", "N-acetylcysteine (NAC)", "Deferoxamine", "Flumazenil"], ans: 1 },
    { q: "14. Cooling of body after death is known as?", options: ["Rigor mortis", "Algor mortis", "Livor mortis", "Adipocere"], ans: 1 },
    { q: "15. Antidote for Benzodiazepine overdose?", options: ["Naloxone", "Flumazenil", "Methylene blue", "Ethanol"], ans: 1 }
  ],

  // DAY 5: Obstetrics & Gynaecology
  5: [
    { q: "1. Most common site of ectopic pregnancy?", options: ["Ovary", "Ampulla of Fallopian tube", "Cervix", "Isthmus"], ans: 1 },
    { q: "2. Normal duration of human pregnancy is approximately?", options: ["240 days", "280 days", "300 days", "210 days"], ans: 1 },
    { q: "3. Drug of choice for Eclampsia seizures?", options: ["Phenytoin", "Diazepam", "Magnesium Sulfate (MgSO4)", "Phenobarbitone"], ans: 2 },
    { q: "4. Chadwick's sign refers to bluish discoloration of?", options: ["Cervix and vagina", "Nipples", "Umbilicus", "Abdomen"], ans: 0 },
    { q: "5. Most common cause of Postpartum Hemorrhage (PPH)?", options: ["Retained placenta", "Uterine atony", "Cervical tear", "Coagulopathy"], ans: 1 },
    { q: "6. Naegele's rule is used to calculate?", options: ["Fetal weight", "Expected Date of Delivery (EDD)", "BP", "Pelvic size"], ans: 1 },
    { q: "7. Which hormone maintains corpus luteum in early pregnancy?", options: ["FSH", "LH", "hCG", "Prolactin"], ans: 2 },
    { q: "8. Most common presentation of fetus at term?", options: ["Breech", "Vertex (Cephalic)", "Shoulder", "Face"], ans: 1 },
    { q: "9. Partograph is used to monitor?", options: ["Antenatal growth", "Progress of labor", "Postpartum bleeding", "Newborn weight"], ans: 1 },
    { q: "10. First milk secreted after delivery rich in IgA?", options: ["Fore milk", "Hind milk", "Colostrum", "Mature milk"], ans: 2 },
    { q: "11. Most common benign tumor of uterus?", options: ["Endometrial polyp", "Fibroid (Leiomyoma)", "Adenomyosis", "Cyst"], ans: 1 },
    { q: "12. Normal amniotic fluid volume at term is about?", options: ["200 mL", "800–1000 mL", "2500 mL", "100 mL"], ans: 1 },
    { q: "13. Hegar's sign is softening of?", options: ["Cervix", "Lower uterine segment (Isthmus)", "Fundus", "Vagina"], ans: 1 },
    { q: "14. Screening test for cervical cancer?", options: ["Mammography", "Pap smear", "CA-125", "Hysteroscopy"], ans: 1 },
    { q: "15. Emergency contraception (Levonorgestrel) is most effective within?", options: ["24–72 hours", "7 days", "14 days", "1 month"], ans: 0 }
  ],
    // DAY 6: Pediatrics
  6: [
    { q: "1. Normal birth weight of a healthy term Indian newborn is?", options: ["1.5–2.0 kg", "2.5–3.5 kg", "4.0–5.0 kg", "1.0–1.5 kg"], ans: 1 },
    { q: "2. At what age does a child typically double their birth weight?", options: ["2 months", "5 months", "12 months", "18 months"], ans: 1 },
    { q: "3. APGAR score is assessed at?", options: ["1 and 5 minutes", "10 and 20 minutes", "1 and 2 hours", "24 hours"], ans: 0 },
    { q: "4. Most common cause of diarrhea in children worldwide?", options: ["E. coli", "Rotavirus", "Salmonella", "Giardia"], ans: 1 },
    { q: "5. Vitamin A first dose given at 9 months with Measles vaccine is?", options: ["50,000 IU", "1,00,000 IU", "2,00,000 IU", "10,000 IU"], ans: 1 },
    { q: "6. Classic triad of Congenital Rubella Syndrome includes cataract, deafness, and?", options: ["PDA", "Cleft palate", "Hydrocephalus", "Club foot"], ans: 0 },
    { q: "7. Which fontanelle closes first in an infant?", options: ["Anterior", "Posterior", "Mastoid", "Sphenoid"], ans: 1 },
    { q: "8. Barking cough and inspiratory stridor in a child suggests?", options: ["Asthma", "Croup (Laryngotracheobronchitis)", "Bronchiolitis", "Foreign body"], ans: 1 },
    { q: "9. Most common cyanotic congenital heart disease in infants?", options: ["VSD", "ASD", "Tetralogy of Fallot (TOF)", "PDA"], ans: 2 },
    { q: "10. Drug of choice for Kawasaki disease?", options: ["Steroids", "IVIG + Aspirin", "Amoxicillin", "Paracetamol"], ans: 1 },
    { q: "11. Koplik spots appear on the buccal mucosa opposite which teeth?", options: ["Canines", "Incisors", "Upper 2nd molars", "Lower premolars"], ans: 2 },
    { q: "12. Normal heart rate of a newborn at rest is?", options: ["60–80/min", "80–100/min", "120–160/min", "180–200/min"], ans: 2 },
    { q: "13. Exclusive breastfeeding is recommended for the first?", options: ["3 months", "6 months", "9 months", "12 months"], ans: 1 },
    { q: "14. Boot-shaped heart on chest X-ray is classically seen in?", options: ["TGA", "Tetralogy of Fallot", "TAPVC", "Coarctation of aorta"], ans: 1 },
    { q: "15. Most common cause of acute epiglottitis in unvaccinated children?", options: ["Staph aureus", "Haemophilus influenzae type b (Hib)", "RSV", "Pneumococcus"], ans: 1 }
  ],

  // DAY 7: Ophthalmology & ENT
  7: [
    { q: "1. Normal intraocular pressure (IOP) range is?", options: ["5–10 mmHg", "10–21 mmHg", "25–35 mmHg", "40–50 mmHg"], ans: 1 },
    { q: "2. Most common cause of blindness in India?", options: ["Glaucoma", "Cataract", "Refractive error", "Diabetic retinopathy"], ans: 1 },
    { q: "3. Bitot's spots on conjunctiva are due to deficiency of?", options: ["Vitamin B12", "Vitamin A", "Vitamin C", "Vitamin D"], ans: 1 },
    { q: "4. Cherry-red spot in the macula is classically seen in?", options: ["CRVO", "CRAO", "Retinal detachment", "Cataract"], ans: 1 },
    { q: "5. Snellen chart is used to test?", options: ["Color vision", "Visual acuity", "Intraocular pressure", "Visual field"], ans: 1 },
    { q: "6. Most common site of epistaxis (Kiesselbach's plexus) is in?", options: ["Little's area", "Roof of nose", "Posterior choana", "Inferior turbinate"], ans: 0 },
    { q: "7. Rinne test is negative (BC > AC) in?", options: ["Normal ear", "Conductive hearing loss", "Sensorineural hearing loss", "Vertigo"], ans: 1 },
    { q: "8. Most common cause of acute otitis media in children?", options: ["Pseudomonas", "Streptococcus pneumoniae", "E. coli", "Candida"], ans: 1 },
    { q: "9. Meniere's disease triad includes vertigo, tinnitus, and?", options: ["Otalgia", "Fluctuating sensorineural hearing loss", "Otorrhea", "Facial palsy"], ans: 1 },
    { q: "10. Quinsy is another name for?", options: ["Acute tonsillitis", "Peritonsillar abscess", "Retropharyngeal abscess", "Pharyngitis"], ans: 1 },
    { q: "11. Argyll Robertson pupil is classically seen in?", options: ["Diabetes", "Neurosyphilis", "Glaucoma", "Cataract"], ans: 1 },
    { q: "12. Most common organism causing otomycosis (fungal ear infection)?", options: ["Candida albicans", "Aspergillus niger", "Mucor", "Cryptococcus"], ans: 1 },
    { q: "13. Ishihara plates are used to test?", options: ["Visual acuity", "Color blindness", "Depth perception", "Night blindness"], ans: 1 },
    { q: "14. Safe type of CSOM involves perforation of?", options: ["Pars flaccida", "Pars tensa (central)", "Attic", "Marginal"], ans: 1 },
    { q: "15. Most common intraocular tumor in children?", options: ["Melanoma", "Retinoblastoma", "Glioma", "Lymphoma"], ans: 1 }
  ],

  // DAY 8: Orthopaedics & Dermatology
  8: [
    { q: "1. Colles' fracture is a fracture of the?", options: ["Proximal radius", "Distal radius with dorsal displacement", "Distal ulna", "Scaphoid"], ans: 1 },
    { q: "2. Most common bone fractured in the human body?", options: ["Femur", "Clavicle", "Tibia", "Radius"], ans: 1 },
    { q: "3. Trendelenburg test is positive in weakness of?", options: ["Quadriceps", "Gluteus medius", "Hamstrings", "Gastrocnemius"], ans: 1 },
    { q: "4. Wrist drop is caused by injury to which nerve?", options: ["Ulnar nerve", "Median nerve", "Radial nerve", "Axillary nerve"], ans: 2 },
    { q: "5. Carpal tunnel syndrome is due to compression of?", options: ["Ulnar nerve", "Radial nerve", "Median nerve", "Musculocutaneous nerve"], ans: 2 },
    { q: "6. Most common site of avascular necrosis (AVN)?", options: ["Head of humerus", "Head of femur", "Scaphoid", "Talus"], ans: 1 },
    { q: "7. Auspitz sign (pinpoint bleeding on removing scale) is seen in?", options: ["Eczema", "Psoriasis", "Lichen planus", "Pemphigus"], ans: 1 },
    { q: "8. Nikolsky sign is positive in?", options: ["Psoriasis", "Pemphigus vulgaris", "Tinea corporis", "Scabies"], ans: 1 },
    { q: "9. Causative organism of Scabies?", options: ["Pediculus humanus", "Sarcoptes scabiei", "Tinea capitis", "Candida"], ans: 1 },
    { q: "10. Herald patch is classically seen in?", options: ["Psoriasis", "Pityriasis rosea", "Tinea versicolor", "Lichen planus"], ans: 1 },
    { q: "11. Most common type of leprosy in India?", options: ["Lepromatous", "Borderline", "Tuberculoid", "Indeterminate"], ans: 2 },
    { q: "12. Wood's lamp shows coral-red fluorescence in?", options: ["Tinea capitis", "Erythrasma", "Vitiligo", "Psoriasis"], ans: 1 },
    { q: "13. Slapped cheek appearance in children is seen in?", options: ["Measles", "Erythema infectiosum (Fifth disease)", "Rubella", "Scarlet fever"], ans: 1 },
    { q: "14. Foot drop occurs due to injury to which nerve?", options: ["Tibial nerve", "Common peroneal nerve", "Femoral nerve", "Obturator nerve"], ans: 1 },
    { q: "15. Bamboo spine on X-ray is characteristic of?", options: ["Rheumatoid arthritis", "Ankylosing spondylitis", "Osteoarthritis", "Gout"], ans: 1 }
  ],

  // DAY 9: Psychiatry, Anaesthesia & Radiology
  9: [
    { q: "1. Drug of choice for Bipolar Disorder (acute mania & prophylaxis)?", options: ["Fluoxetine", "Lithium", "Diazepam", "Haloperidol"], ans: 1 },
    { q: "2. Most common hallucination in Schizophrenia?", options: ["Visual", "Auditory", "Olfactory", "Tactile"], ans: 1 },
    { q: "3. Extrapyramidal side effects (EPS) are most common with?", options: ["Clozapine", "Haloperidol", "Fluoxetine", "Lithium"], ans: 1 },
    { q: "4. Drug of choice for Obsessive-Compulsive Disorder (OCD)?", options: ["SSRIs (Fluoxetine)", "Lithium", "Diazepam", "Phenytoin"], ans: 0 },
    { q: "5. Minimum duration of symptoms required to diagnose Major Depressive Disorder?", options: ["1 week", "2 weeks", "1 month", "6 months"], ans: 1 },
    { q: "6. Most common local anesthetic used in routine minor surgery?", options: ["Bupivacaine", "Lignocaine (Lidocaine)", "Procaine", "Tetracaine"], ans: 1 },
    { q: "7. Mallampati grading is used to assess?", options: ["Pain level", "Airway / Intubation difficulty", "Blood loss", "Depth of anesthesia"], ans: 1 },
    { q: "8. Drug of choice for Malignant Hyperthermia?", options: ["Atropine", "Dantrolene", "Adrenaline", "Succinylcholine"], ans: 1 },
    { q: "9. Which muscle relaxant is depolarizing?", options: ["Vecuronium", "Atracurium", "Succinylcholine", "Rocuronium"], ans: 2 },
    { q: "10. First-line imaging for suspected acute stroke (to rule out hemorrhage)?", options: ["MRI Brain", "NCCT Head", "Carotid Doppler", "Skull X-ray"], ans: 1 },
    { q: "11. String sign on Barium meal follow-through is seen in?", options: ["Ulcerative colitis", "Crohn's disease", "Appendicitis", "Diverticulosis"], ans: 1 },
    { q: "12. Sunburst appearance on bone X-ray is classically seen in?", options: ["Ewing's sarcoma", "Osteosarcoma", "Osteomyelitis", "Giant cell tumor"], ans: 1 },
    { q: "13. Air under the diaphragm on erect chest X-ray indicates?", options: ["Pleural effusion", "Pneumoperitoneum (Hollow viscus perforation)", "Pneumothorax", "Ascites"], ans: 1 },
    { q: "14. Most common ionizing radiation unit for absorbed dose?", options: ["Becquerel", "Gray (Gy)", "Sievert", "Curie"], ans: 1 },
    { q: "15. Which gas cylinder is colored blue (shoulders white) in anaesthesia?", options: ["Oxygen", "Nitrous oxide", "Carbon dioxide", "Nitrogen"], ans: 1 }
  ],

  // DAY 10: Homoeopathy & Clinical Mix
  10: [
    { q: "1. Who is the founder of Homoeopathy?", options: ["James Tyler Kent", "Samuel Hahnemann", "Constantine Hering", "William Boericke"], ans: 1 },
    { q: "2. The first edition of Organon of Medicine was published in?", options: ["1796", "1810", "1833", "1842"], ans: 1 },
    { q: "3. Which miasm is considered the fundamental cause of most chronic diseases?", options: ["Syphilis", "Sycosis", "Psora", "Tubercular"], ans: 2 },
    { q: "4. According to Hering's Law of Cure, symptoms disappear from?", options: ["Below upward", "Above downward & within outward", "Outside inward", "Recent to oldest last"], ans: 1 },
    { q: "5. Remedy indicated for burning pains better by warm applications & restlessness?", options: ["Pulsatilla", "Arsenicum album", "Sulphur", "Apis mellifica"], ans: 1 },
    { q: "6. Remedy characterized by thirstlessness, mild/weeping disposition, better in open air?", options: ["Bryonia", "Pulsatilla", "Nux vomica", "Belladonna"], ans: 1 },
    { q: "7. Remedy aggravated by slightest motion, better by pressure and lying on painful side?", options: ["Rhus tox", "Bryonia alba", "Arnica", "Chamomilla"], ans: 1 },
    { q: "8. Remedy ameliorated by continued motion, aggravated on first motion & damp weather?", options: ["Bryonia", "Rhus toxicodendron", "Aconite", "Belladonna"], ans: 1 },
    { q: "9. Acute remedy for sudden onset of high fever with dry skin, throbbing carotids, red face?", options: ["Gelsemium", "Belladonna", "Bryonia", "Sulphur"], ans: 1 },
    { q: "10. Common name of Aconitum napellus is?", options: ["Deadly nightshade", "Monkshood", "Poison ivy", "Wind flower"], ans: 1 },
    { q: "11. Remedy known as the 'King of Antipsorics'?", options: ["Nux vomica", "Sulphur", "Lycopodium", "Calcarea carb"], ans: 1 },
    { q: "12. Which potency scale uses 1:99 dilution ratio?", options: ["Decimal (X)", "Centesimal (C)", "50 Millesimal (LM)", "Mother tincture"], ans: 1 },
    { q: "13. Remedy indicated for injury to soft tissues with sore, bruised feeling?", options: ["Hypericum", "Arnica montana", "Ruta", "Symphytum"], ans: 1 },
    { q: "14. 'Fear of death' with sudden intense anxiety is a keynote of?", options: ["Gelsemium", "Aconitum napellus", "Pulsatilla", "Natrum mur"], ans: 1 },
    { q: "15. Remedy classically used for nerve injuries (crushed fingers, toes)?", options: ["Arnica", "Hypericum perforatum", "Calendula", "Ledum pal"], ans: 1 }
  ],
    // DAY 11: Anatomy & Physiology
  11: [
    { q: "1. Total number of cranial nerves in humans?", options: ["10 pairs", "12 pairs", "14 pairs", "31 pairs"], ans: 1 },
    { q: "2. Which cranial nerve supplies the majority of extraocular muscles?", options: ["Trochlear (IV)", "Oculomotor (III)", "Abducens (VI)", "Optic (II)"], ans: 1 },
    { q: "3. Pacemaker of the human heart is?", options: ["AV node", "SA node", "Purkinje fibers", "Bundle of His"], ans: 1 },
    { q: "4. Normal adult resting cardiac output is approximately?", options: ["2 L/min", "5 L/min", "10 L/min", "12 L/min"], ans: 1 },
    { q: "5. Functional unit of the kidney is?", options: ["Neuron", "Nephron", "Alveolus", "Hepatocyte"], ans: 1 },
    { q: "6. Largest artery in the human body?", options: ["Pulmonary artery", "Aorta", "Carotid artery", "Femoral artery"], ans: 1 },
    { q: "7. Which part of the brain controls balance and coordination?", options: ["Cerebrum", "Cerebellum", "Medulla", "Thalamus"], ans: 1 },
    { q: "8. Normal arterial blood pH range is?", options: ["7.15–7.25", "7.35–7.45", "7.55–7.65", "6.80–7.00"], ans: 1 },
    { q: "9. Lifespan of a normal human RBC is about?", options: ["30 days", "60 days", "120 days", "180 days"], ans: 2 },
    { q: "10. Which valve separates the left atrium and left ventricle?", options: ["Tricuspid", "Mitral (Bicuspid)", "Aortic", "Pulmonary"], ans: 1 },
    { q: "11. Smallest bone in the human body is?", options: ["Malleus", "Incus", "Stapes", "Hyoid"], ans: 2 },
    { q: "12. Which hormone is released by the posterior pituitary?", options: ["TSH", "ACTH", "ADH (Vasopressin)", "GH"], ans: 2 },
    { q: "13. Normal GFR (Glomerular Filtration Rate) in a healthy adult?", options: ["50 mL/min", "125 mL/min", "200 mL/min", "300 mL/min"], ans: 1 },
    { q: "14. Which cells produce surfactant in the lungs?", options: ["Type I pneumocytes", "Type II pneumocytes", "Macrophages", "Goblet cells"], ans: 1 },
    { q: "15. Oxygen is primarily carried in blood bound to?", options: ["Plasma", "Hemoglobin", "Albumin", "Platelets"], ans: 1 }
  ],

  // DAY 12: Pathology & Microbiology
  12: [
    { q: "1. Hallmark of acute inflammation is?", options: ["Fibrosis", "Vasodilation & neutrophil infiltration", "Granuloma", "Lymphocytes"], ans: 1 },
    { q: "2. Reed-Sternberg cells are pathognomonic of?", options: ["Non-Hodgkin Lymphoma", "Hodgkin Lymphoma", "Multiple Myeloma", "ALL"], ans: 1 },
    { q: "3. Which stain is used to detect Mycobacterium tuberculosis?", options: ["Gram stain", "Ziehl-Neelsen (Acid-fast) stain", "PAS stain", "India ink"], ans: 1 },
    { q: "4. Most common type of necrosis seen in tuberculosis?", options: ["Coagulative", "Liquefactive", "Caseous", "Fat necrosis"], ans: 2 },
    { q: "5. Auer rods are classically seen in?", options: ["CML", "AML", "CLL", "ALL"], ans: 1 },
    { q: "6. Causative organism of Syphilis?", options: ["Neisseria gonorrhoeae", "Treponema pallidum", "Chlamydia", "H. ducreyi"], ans: 1 },
    { q: "7. Which immunoglobulin crosses the placenta?", options: ["IgA", "IgM", "IgG", "IgE"], ans: 2 },
    { q: "8. Philadelphia chromosome t(9;22) is associated with?", options: ["AML", "CML", "Hodgkin lymphoma", "Burkitt lymphoma"], ans: 1 },
    { q: "9. Negri bodies in brain tissue are diagnostic of?", options: ["Rabies", "Herpes", "Polio", "Measles"], ans: 0 },
    { q: "10. Which bacteria is the most common cause of UTI?", options: ["Staph aureus", "E. coli", "Pseudomonas", "Proteus"], ans: 1 },
    { q: "11. First antibody to appear in acute infection?", options: ["IgG", "IgM", "IgA", "IgD"], ans: 1 },
    { q: "12. Starry-sky appearance on histology is seen in?", options: ["Burkitt lymphoma", "Follicular lymphoma", "Hodgkin lymphoma", "CLL"], ans: 0 },
    { q: "13. Widal test is used for the diagnosis of?", options: ["Malaria", "Typhoid fever", "Dengue", "Tuberculosis"], ans: 1 },
    { q: "14. Bence Jones proteins in urine are classically seen in?", options: ["Leukemia", "Multiple Myeloma", "Lymphoma", "Anemia"], ans: 1 },
    { q: "15. Which virus causes Infectious Mononucleosis?", options: ["CMV", "Epstein-Barr Virus (EBV)", "HIV", "HSV"], ans: 1 }
  ],

  // DAY 13: Pharmacology & Therapeutics
  13: [
    { q: "1. First-line drug for Type 2 Diabetes Mellitus?", options: ["Insulin", "Metformin", "Glimepiride", "Pioglitazone"], ans: 1 },
    { q: "2. Which anti-TB drug causes red-orange discoloration of urine?", options: ["Isoniazid", "Rifampicin", "Ethambutol", "Pyrazinamide"], ans: 1 },
    { q: "3. Which anti-TB drug is associated with optic neuritis?", options: ["Rifampicin", "Ethambutol", "Isoniazid", "Streptomycin"], ans: 1 },
    { q: "4. Vitamin B6 (Pyridoxine) is given with Isoniazid to prevent?", options: ["Hepatitis", "Peripheral neuropathy", "Optic neuritis", "Gout"], ans: 1 },
    { q: "5. Antidote for Heparin overdose?", options: ["Vitamin K", "Protamine sulfate", "Atropine", "Naloxone"], ans: 1 },
    { q: "6. Antidote for Warfarin overdose?", options: ["Protamine", "Vitamin K", "Flumazenil", "NAC"], ans: 1 },
    { q: "7. Drug of choice for status epilepticus initially?", options: ["Phenytoin", "IV Lorazepam / Diazepam", "Valproate", "Carbamazepine"], ans: 1 },
    { q: "8. Dry cough is a classic side effect of?", options: ["Beta-blockers", "ACE inhibitors (Enalapril/Ramipril)", "CCBs", "Diuretics"], ans: 1 },
    { q: "9. Which diuretic is potassium-sparing?", options: ["Furosemide", "Spironolactone", "Hydrochlorothiazide", "Mannitol"], ans: 1 },
    { q: "10. Drug of choice for Trigeminal Neuralgia?", options: ["Gabapentin", "Carbamazepine", "Aspirin", "Morphine"], ans: 1 },
    { q: "11. Most common side effect of Aspirin?", options: ["Rash", "Gastric irritation / Bleeding", "Renal failure", "Cough"], ans: 1 },
    { q: "12. Which drug is used in acute gout attack?", options: ["Allopurinol", "Colchicine / NSAIDs", "Febuxostat", "Probenecid"], ans: 1 },
    { q: "13. Beta-blocker that is contraindicated in bronchial asthma?", options: ["Atenolol", "Propranolol (non-selective)", "Metoprolol", "Bisoprolol"], ans: 1 },
    { q: "14. Drug of choice for Methicillin-resistant Staph aureus (MRSA)?", options: ["Amoxicillin", "Vancomycin", "Cefixime", "Azithromycin"], ans: 1 },
    { q: "15. Gray baby syndrome is caused by which antibiotic?", options: ["Penicillin", "Chloramphenicol", "Gentamicin", "Doxycycline"], ans: 1 }
  ],

  // DAY 14: General Medicine (Cardiology & Pulmonology)
  14: [
    { q: "1. Classic triad of Cardiac Tamponade (Beck's triad) includes hypotension, JVD, and?", options: ["Loud S1", "Muffled heart sounds", "Bradycardia", "Fever"], ans: 1 },
    { q: "2. ST-elevation in leads II, III, and aVF indicates MI of which wall?", options: ["Anterior", "Inferior", "Lateral", "Septal"], ans: 1 },
    { q: "3. Most common cause of Secondary Hypertension?", options: ["Pheochromocytoma", "Renal parenchymal disease", "Cushing's", "Hyperthyroidism"], ans: 1 },
    { q: "4. Curschmann's spirals in sputum are seen in?", options: ["TB", "Bronchial Asthma", "COPD", "Pneumonia"], ans: 1 },
    { q: "5. Most common cause of COPD?", options: ["Air pollution", "Cigarette smoking", "Alpha-1 antitrypsin def", "Asthma"], ans: 1 },
    { q: "6. Water-hammer (collapsing) pulse is classic for?", options: ["Mitral stenosis", "Aortic regurgitation", "Aortic stenosis", "Mitral regurgitation"], ans: 1 },
    { q: "7. Drug of choice for acute bronchial asthma attack?", options: ["Oral steroids", "Inhaled Salbutamol (SABA)", "Montelukast", "Theophylline"], ans: 1 },
    { q: "8. Pulsus paradoxus is classically seen in?", options: ["Aortic stenosis", "Cardiac tamponade / Severe asthma", "Heart block", "Hypertension"], ans: 1 },
    { q: "9. Ghon focus is a primary lesion of?", options: ["Pneumonia", "Tuberculosis", "Lung cancer", "Sarcoidosis"], ans: 1 },
    { q: "10. Pink puffers refers to patients with?", options: ["Chronic bronchitis", "Emphysema", "Asthma", "Bronchiectasis"], ans: 1 },
    { q: "11. Blue bloaters refers to patients with?", options: ["Emphysema", "Chronic bronchitis", "Pneumonia", "Pulmonary fibrosis"], ans: 1 },
    { q: "12. Most common arrhythmia in clinical practice?", options: ["Ventricular tachycardia", "Atrial fibrillation", "SVT", "Heart block"], ans: 1 },
    { q: "13. First-line diagnostic test for pulmonary embolism (stable patient)?", options: ["Chest X-ray", "CT Pulmonary Angiography (CTPA)", "ECG", "Sputum test"], ans: 1 },
    { q: "14. Kerley B lines on chest X-ray indicate?", options: ["Pneumothorax", "Pulmonary edema", "Asthma", "Emphysema"], ans: 1 },
    { q: "15. Gold standard test to confirm Bronchial Asthma reversibility?", options: ["Chest X-ray", "Spirometry with bronchodilator", "ABG", "CT Chest"], ans: 1 }
  ],

  // DAY 15: General Medicine (Endocrinology & Neurology)
  15: [
    { q: "1. Classic symptom of Hypothyroidism?", options: ["Weight loss", "Weight gain & cold intolerance", "Heat intolerance", "Palpitations"], ans: 1 },
    { q: "2. Graves' disease is characterized by?", options: ["High TSH, Low T3/T4", "Low TSH, High T3/T4", "Normal TSH", "Low T3/T4"], ans: 1 },
    { q: "3. Drug of choice for Hypothyroidism?", options: ["Methimazole", "Levothyroxine", "Propylthiouracil", "Iodine"], ans: 1 },
    { q: "4. Most common cause of Cushing's syndrome?", options: ["Adrenal tumor", "Exogenous steroid use", "Pituitary adenoma", "Lung cancer"], ans: 1 },
    { q: "5. Chvostek's and Trousseau's signs are seen in?", options: ["Hypercalcemia", "Hypocalcemia", "Hyperkalemia", "Hypokalemia"], ans: 1 },
    { q: "6. Classic triad of Parkinson's disease includes tremor, rigidity, and?", options: ["Ataxia", "Bradykinesia", "Paralysis", "Seizures"], ans: 1 },
    { q: "7. Drug of choice for Parkinson's disease?", options: ["Haloperidol", "Levodopa + Carbidopa", "Lithium", "Phenytoin"], ans: 1 },
    { q: "8. Bell's palsy involves which cranial nerve?", options: ["Trigeminal (V)", "Facial (VII)", "Glossopharyngeal (IX)", "Vagus (X)"], ans: 1 },
    { q: "9. Most common cause of subarachnoid hemorrhage (non-traumatic)?", options: ["Hypertension", "Berry aneurysm rupture", "Tumor", "Trauma"], ans: 1 },
    { q: "10. Autoimmune disease causing fatigable muscle weakness (ptosis)?", options: ["Multiple sclerosis", "Myasthenia gravis", "GBS", "Stroke"], ans: 1 },
    { q: "11. Ascending symmetrical weakness following GI infection suggests?", options: ["Myasthenia", "Guillain-Barré Syndrome (GBS)", "Parkinson's", "Stroke"], ans: 1 },
    { q: "12. Most common cause of Addison's disease in developing countries?", options: ["Autoimmune", "Tuberculosis", "Cancer", "Trauma"], ans: 1 },
    { q: "13. Bronze pigmentation of skin and hypotension is seen in?", options: ["Cushing's", "Addison's disease", "Graves' disease", "Diabetes"], ans: 1 },
    { q: "14. Acute management of hyperkalemia with ECG changes?", options: ["Oral K+", "IV Calcium Gluconate", "Furosemide only", "Water"], ans: 1 },
    { q: "15. Kussmaul breathing is classically seen in?", options: ["Asthma", "Diabetic Ketoacidosis (DKA)", "Stroke", "Heart failure"], ans: 1 }
  ],
    // DAY 16: Gastroenterology & Hepatology
  16: [
    { q: "1. Most common cause of peptic ulcer disease (excluding NSAIDs)?", options: ["Stress", "Helicobacter pylori", "Smoking", "Alcohol"], ans: 1 },
    { q: "2. Spider angiomas and palmar erythema are classic signs of?", options: ["Acute Gastritis", "Chronic Liver Disease (Cirrhosis)", "Appendicitis", "Cholecystitis"], ans: 1 },
    { q: "3. Asterixis (flapping tremor) is classically seen in?", options: ["Peptic ulcer", "Hepatic encephalopathy", "Pancreatitis", "Appendicitis"], ans: 1 },
    { q: "4. Most common cause of acute viral hepatitis in adults in India?", options: ["HAV", "HEV", "HBV", "HCV"], ans: 1 },
    { q: "5. Which hepatitis virus is primarily transmitted feco-orally and has high mortality in pregnancy?", options: ["Hepatitis B", "Hepatitis C", "Hepatitis E", "Hepatitis D"], ans: 2 },
    { q: "6. Charcot's triad for acute cholangitis includes fever, jaundice, and?", options: ["Vomiting", "Right upper quadrant pain", "Diarrhea", "Ascites"], ans: 1 },
    { q: "7. Serum Ascites Albumin Gradient (SAAG) ≥ 1.1 g/dL indicates?", options: ["Tuberculosis", "Portal hypertension", "Malignancy", "Pancreatitis"], ans: 1 },
    { q: "8. Most common site of carcinoid tumor in the GI tract?", options: ["Stomach", "Appendix", "Esophagus", "Rectum"], ans: 1 },
    { q: "9. Bird-beak appearance on barium swallow is classic for?", options: ["GERD", "Achalasia cardia", "Esophageal cancer", "Zenker diverticulum"], ans: 1 },
    { q: "10. First-line treatment for uncomplicated H. pylori infection?", options: ["Metronidazole alone", "Triple therapy (PPI + 2 antibiotics)", "Antacids", "Surgery"], ans: 1 },
    { q: "11. Kayser-Fleischer rings in the cornea are seen in?", options: ["Hemochromatosis", "Wilson's disease", "Cirrhosis", "Jaundice"], ans: 1 },
    { q: "12. Most common cause of lower GI bleeding in elderly?", options: ["Ulcer", "Diverticulosis", "Hemorrhoids", "Appendicitis"], ans: 1 },
    { q: "13. Lead-pipe appearance of colon on barium enema is seen in?", options: ["Crohn's disease", "Ulcerative colitis", "Colon cancer", "IBS"], ans: 1 },
    { q: "14. Grey Turner's sign (flank bruising) indicates?", options: ["Acute cholecystitis", "Severe hemorrhagic pancreatitis", "Cystitis", "Hernia"], ans: 1 },
    { q: "15. Most sensitive lab test for acute pancreatitis?", options: ["Serum amylase", "Serum lipase", "ALT", "Bilirubin"], ans: 1 }
  ],

  // DAY 17: Nephrology & Urology
  17: [
    { q: "1. Classic triad of Nephrotic syndrome includes proteinuria, hypoalbuminemia, and?", options: ["Hematuria", "Edema (with hyperlipidemia)", "Hypertension", "Oliguria"], ans: 1 },
    { q: "2. Most common cause of Nephrotic syndrome in children?", options: ["FSGS", "Minimal Change Disease", "Membranous", "IgA nephropathy"], ans: 1 },
    { q: "3. Most common type of kidney stone?", options: ["Uric acid", "Calcium oxalate", "Struvite", "Cystine"], ans: 1 },
    { q: "4. Staghorn calculus in the renal pelvis is usually made of?", options: ["Calcium oxalate", "Struvite (Magnesium ammonium phosphate)", "Uric acid", "Cystine"], ans: 1 },
    { q: "5. Most common cause of Chronic Kidney Disease (CKD) worldwide?", options: ["Polycystic kidney", "Diabetes Mellitus", "Glomerulonephritis", "Kidney stones"], ans: 1 },
    { q: "6. RBC casts in urine are classically seen in?", options: ["Nephrotic syndrome", "Nephritic syndrome (Glomerulonephritis)", "UTI", "Diabetes"], ans: 1 },
    { q: "7. Best initial imaging to evaluate renal colic (suspected stone)?", options: ["MRI", "Non-contrast CT KUB", "IVP", "Barium enema"], ans: 1 },
    { q: "8. Most common cause of Benign Prostatic Hyperplasia (BPH) symptom?", options: ["Hematuria", "Urinary hesitancy & weak stream", "Flank pain", "Fever"], ans: 1 },
    { q: "9. Muddy brown granular casts in urine indicate?", options: ["Acute Tubular Necrosis (ATN)", "UTI", "Nephrotic syndrome", "Normal urine"], ans: 0 },
    { q: "10. Drug of choice for acute urinary retention due to BPH (medical)?", options: ["Furosemide", "Alpha-blockers (Tamsulosin)", "Antibiotics", "Aspirin"], ans: 1 },
    { q: "11. Most common site of impaction for a ureteric stone?", options: ["Proximal ureter", "Vesicoureteric junction (VUJ)", "Mid ureter", "Renal pelvis"], ans: 1 },
    { q: "12. Kimmelstiel-Wilson nodules on renal biopsy are pathognomonic of?", options: ["Lupus nephritis", "Diabetic nephropathy", "IgA nephropathy", "Minimal change"], ans: 1 },
    { q: "13. Normal daily urine output in a healthy adult is approximately?", options: ["200–400 mL", "1000–2000 mL", "4000–5000 mL", "5000+ mL"], ans: 1 },
    { q: "14. Testicular torsion presents with sudden severe pain and absent?", options: ["Knee jerk", "Cremasteric reflex", "Babinski sign", "Pulse"], ans: 1 },
    { q: "15. Most common organism causing acute pyelonephritis?", options: ["Staph aureus", "E. coli", "Proteus", "Pseudomonas"], ans: 1 }
  ],

  // DAY 18: Hematology & Immunology
  18: [
    { q: "1. Most common type of anemia worldwide?", options: ["Megaloblastic", "Iron deficiency anemia", "Aplastic", "Hemolytic"], ans: 1 },
    { q: "2. Microcytic hypochromic anemia with low ferritin suggests?", options: ["B12 deficiency", "Iron deficiency anemia", "Folate deficiency", "Thalassemia"], ans: 1 },
    { q: "3. Hypersegmented neutrophils on peripheral smear are seen in?", options: ["Iron deficiency", "Megaloblastic anemia (B12/Folate)", "Sickle cell", "Aplastic anemia"], ans: 1 },
    { q: "4. Most common inherited bleeding disorder?", options: ["Hemophilia A", "von Willebrand disease", "Hemophilia B", "DIC"], ans: 1 },
    { q: "5. Hemophilia A is due to deficiency of which clotting factor?", options: ["Factor IX", "Factor VIII", "Factor VII", "Factor X"], ans: 1 },
    { q: "6. Hemophilia B (Christmas disease) is due to deficiency of?", options: ["Factor VIII", "Factor IX", "Factor XI", "Factor V"], ans: 1 },
    { q: "7. Best single lab test to confirm Iron Deficiency Anemia?", options: ["Hb", "Serum Ferritin", "TIBC", "Reticulocyte count"], ans: 1 },
    { q: "8. Schistocytes (fragmented RBCs) on blood smear suggest?", options: ["Iron deficiency", "Microangiopathic hemolytic anemia / DIC", "Thalassemia", "Polycythemia"], ans: 1 },
    { q: "9. Type I hypersensitivity reaction is mediated by?", options: ["IgG", "IgE", "IgM", "T-cells"], ans: 1 },
    { q: "10. Universal blood donor (RBC) group is?", options: ["AB positive", "O negative", "O positive", "A negative"], ans: 1 },
    { q: "11. Universal blood recipient group is?", options: ["O negative", "AB positive", "A positive", "B positive"], ans: 1 },
    { q: "12. Normal platelet count in adults is?", options: ["50,000–1,00,000", "1,50,000–4,50,000 /µL", "5,00,000–8,00,000", "10,000–50,000"], ans: 1 },
    { q: "13. Which vitamin is essential for synthesis of clotting factors II, VII, IX, X?", options: ["Vitamin C", "Vitamin K", "Vitamin D", "Vitamin E"], ans: 1 },
    { q: "14. Sickle cell anemia is caused by a point mutation substituting glutamate with?", options: ["Lysine", "Valine", "Alanine", "Glycine"], ans: 1 },
    { q: "15. Most common cause of Vitamin B12 deficiency anemia?", options: ["Poor diet", "Pernicious anemia (lack of intrinsic factor)", "Bleeding", "Infection"], ans: 1 }
  ],

  // DAY 19: Homoeopathic Materia Medica & Organon
  19: [
    { q: "1. Remedy known as 'Vegetable Mercury' or 'Constitutional Sulphur'?", options: ["Nux vomica", "Sulphur", "Calcarea carb", "Silicea"], ans: 1 },
    { q: "2. Remedy indicated for chilly patients who sweat profusely on the head at night?", options: ["Sulphur", "Calcarea carbonica", "Pulsatilla", "Apis"], ans: 1 },
    { q: "3. Which remedy has 'desire for salt' and 'mapped tongue'?", options: ["Lycopodium", "Natrum muriaticum", "Ignatia", "Sepia"], ans: 1 },
    { q: "4. Acute remedy for shock/grief with sighing and contradictory symptoms?", options: ["Aconite", "Ignatia amara", "Arsenicum", "Bryonia"], ans: 1 },
    { q: "5. Remedy with 'stinging burning pains' better by cold applications, thirstless?", options: ["Arsenicum", "Apis mellifica", "Rhus tox", "Cantharis"], ans: 1 },
    { q: "6. Classic remedy for urinary tract infection with severe burning before/during/after urination?", options: ["Berberis", "Cantharis", "Sarsaparilla", "Nux vomica"], ans: 1 },
    { q: "7. Remedy indicated for ailments from overwork, rich food, stimulants, irritable temperament?", options: ["Pulsatilla", "Nux vomica", "Phosphorus", "Sepia"], ans: 1 },
    { q: "8. Lycopodium clavatum complaints characteristically aggravate between?", options: ["12–2 AM", "4–8 PM", "6–10 AM", "10–12 PM"], ans: 1 },
    { q: "9. Which edition of Organon introduced the 50-Millesimal (LM) potency scale?", options: ["4th edition", "5th edition", "6th edition", "1st edition"], ans: 2 },
    { q: "10. 'Similia Similibus Curentur' means?", options: ["Opposites cure opposites", "Like cures like", "Nature cures all", "Small doses heal"], ans: 1 },
    { q: "11. Remedy used for bone fractures to promote callus formation?", options: ["Arnica", "Symphytum officinale", "Hypericum", "Ledum"], ans: 1 },
    { q: "12. Puncture wounds (nails, insect stings) with coldness of affected part better by cold?", options: ["Hypericum", "Ledum palustre", "Calendula", "Arnica"], ans: 1 },
    { q: "13. Remedy indicated for clean incised wounds and antiseptic dressing?", options: ["Arnica", "Calendula officinalis", "Ruta", "Rhus tox"], ans: 1 },
    { q: "14. 'Indifference to loved ones' with bearing-down sensation in pelvis suggests?", options: ["Pulsatilla", "Sepia", "Natrum mur", "Lachesis"], ans: 1 },
    { q: "15. Gelsemium sempervirens is classically characterized by the 3 Ds: Dizziness, Drowsiness, and?", options: ["Dryness", "Dullness (trembling)", "Delirium", "Diarrhea"], ans: 1 }
  ],

  // DAY 20: Clinical Case Mix (Rapid Fire)
  20: [
    { q: "1. A 45-year-old man has crushing chest pain radiating to left arm. First immediate drug?", options: ["Paracetamol", "Chewable Aspirin 300/325 mg", "Omeprazole", "Amoxicillin"], ans: 1 },
    { q: "2. A child presents with 'whooping' cough. Causative organism?", options: ["E. coli", "Bordetella pertussis", "Staph aureus", "RSV"], ans: 1 },
    { q: "3. Pregnant woman at 32 weeks with BP 160/110 and proteinuria 3+. Diagnosis?", options: ["Gestational HTN", "Severe Preeclampsia", "Eclampsia", "Chronic HTN"], ans: 1 },
    { q: "4. Patient with sudden severe headache ('thunderclap'). Most urgent test?", options: ["Skull X-ray", "NCCT Head", "EEG", "Fundoscopy"], ans: 1 },
    { q: "5. Diabetic patient unconscious with blood sugar 38 mg/dL. Immediate treatment?", options: ["Insulin", "IV Dextrose (D25/D50)", "Metformin", "Normal saline"], ans: 1 },
    { q: "6. A smoker has hemoptysis, weight loss, and hilar mass. Most likely diagnosis?", options: ["Asthma", "Bronchogenic carcinoma", "Pneumonia", "Bronchitis"], ans: 1 },
    { q: "7. Young female with malar (butterfly) rash and joint pain. Best screening test?", options: ["RF", "ANA (Antinuclear antibody)", "CBC", "ESR"], ans: 1 },
    { q: "8. Patient presents with fever, neck stiffness, and photophobia. Diagnosis?", options: ["Migraine", "Acute Meningitis", "Sinusitis", "Stroke"], ans: 1 },
    { q: "9. Rice-water stools in severe watery diarrhea indicate?", options: ["Amoebiasis", "Cholera (Vibrio cholerae)", "Typhoid", "Giardiasis"], ans: 1 },
    { q: "10. Targetoid (bull's-eye) skin lesion after tick bite indicates?", options: ["Scabies", "Lyme disease (Erythema migrans)", "Psoriasis", "Eczema"], ans: 1 },
    { q: "11. Patient with sudden unilateral calf swelling and pain after long flight. Diagnosis?", options: ["Cellulitis", "Deep Vein Thrombosis (DVT)", "Varicose veins", "Sprain"], ans: 1 },
    { q: "12. Severe burning epigastric pain relieved by eating suggests?", options: ["Gastric ulcer", "Duodenal ulcer", "Pancreatitis", "Appendicitis"], ans: 1 },
    { q: "13. A boy has 'currant jelly' stools and abdominal mass. Most likely diagnosis?", options: ["Appendicitis", "Intussusception", "Gastroenteritis", "Hernia"], ans: 1 },
    { q: "14. Fever with relative bradycardia (Faget's sign) is classically seen in?", options: ["Malaria", "Typhoid fever", "Cholera", "Pneumonia"], ans: 1 },
    { q: "15. Sudden painless loss of vision in one eye with pale retina and cherry-red spot?", options: ["Glaucoma", "CRAO (Central Retinal Artery Occlusion)", "Cataract", "Conjunctivitis"], ans: 1 }
  ],
    // DAY 21: General Surgery (GI & Breast)
  21: [
    { q: "1. Most common site of breast carcinoma?", options: ["Lower inner quadrant", "Upper outer quadrant", "Upper inner quadrant", "Lower outer quadrant"], ans: 1 },
    { q: "2. Peau d'orange appearance of breast skin is due to blockage of?", options: ["Arteries", "Subdermal lymphatics", "Veins", "Milk ducts"], ans: 1 },
    { q: "3. Most common benign breast lump in young women (<30 yrs)?", options: ["Cyst", "Fibroadenoma", "Lipoma", "Phyllodes tumor"], ans: 1 },
    { q: "4. Most common cause of small bowel obstruction in adults?", options: ["Hernia", "Post-operative adhesions", "Tumor", "Volvulus"], ans: 1 },
    { q: "5. Coffee-bean sign on abdominal X-ray is classically seen in?", options: ["Intussusception", "Sigmoid volvulus", "Appendicitis", "Perforation"], ans: 1 },
    { q: "6. Most common complication of Meckel's diverticulum in children?", options: ["Obstruction", "Painless GI bleeding", "Perforation", "Cancer"], ans: 1 },
    { q: "7. Rule of 2s applies to which congenital anomaly?", options: ["Pyloric stenosis", "Meckel's diverticulum", "Hirschsprung's disease", "Intussusception"], ans: 1 },
    { q: "8. Most common cause of upper GI bleeding?", options: ["Esophageal varices", "Peptic ulcer disease", "Mallory-Weiss tear", "Gastritis"], ans: 1 },
    { q: "9. Triple assessment for breast lump includes clinical exam, imaging, and?", options: ["MRI", "FNAC / Core biopsy", "CT Scan", "PET Scan"], ans: 1 },
    { q: "10. Most common site of gastric carcinoma?", options: ["Fundus", "Antrum / Pylorus", "Cardia", "Greater curvature"], ans: 1 },
    { q: "11. Olive-shaped abdominal mass in a 4-week-old infant with projectile vomiting?", options: ["Intussusception", "Hypertrophic pyloric stenosis", "Appendicitis", "Hernia"], ans: 1 },
    { q: "12. Most common hernia overall in both males and females?", options: ["Femoral", "Inguinal", "Umbilical", "Incisional"], ans: 1 },
    { q: "13. Goodsall's rule is used in the evaluation of?", options: ["Hemorrhoids", "Fistula-in-ano", "Anal fissure", "Pilonidal sinus"], ans: 1 },
    { q: "14. Sentinel node biopsy is commonly performed in staging of?", options: ["Appendicitis", "Breast cancer & Melanoma", "Gallstones", "Peptic ulcer"], ans: 1 },
    { q: "15. Most common cause of acute cholecystitis?", options: ["Tumor", "Gallstone obstructing cystic duct", "Infection", "Trauma"], ans: 1 }
  ],

  // DAY 22: Infectious Diseases (PSM & Medicine)
  22: [
    { q: "1. Most common cause of severe malaria worldwide?", options: ["P. vivax", "P. falciparum", "P. malariae", "P. ovale"], ans: 1 },
    { q: "2. Drug of choice for Chloroquine-resistant P. falciparum malaria?", options: ["Chloroquine", "ACT (Artemisinin-based Combination Therapy)", "Primaquine alone", "Quinine only"], ans: 1 },
    { q: "3. Tourniquet test (Hess test) is commonly positive in?", options: ["Malaria", "Dengue fever", "Typhoid", "Cholera"], ans: 1 },
    { q: "4. Blackwater fever is a severe complication of?", options: ["Typhoid", "Falciparum malaria", "Dengue", "Kala-azar"], ans: 1 },
    { q: "5. Vector for Kala-azar (Visceral Leishmaniasis)?", options: ["Anopheles", "Sandfly (Phlebotomus)", "Tsetse fly", "Aedes"], ans: 1 },
    { q: "6. Rose spots on the abdomen in the 2nd week of fever suggest?", options: ["Dengue", "Typhoid fever", "Measles", "Chickenpox"], ans: 1 },
    { q: "7. Drug of choice for Typhoid fever (multi-drug resistant)?", options: ["Ampicillin", "Ceftriaxone / Azithromycin", "Chloramphenicol", "Metronidazole"], ans: 1 },
    { q: "8. Most common opportunistic infection in HIV/AIDS in India?", options: ["PCP pneumonia", "Tuberculosis", "Candidiasis", "Toxoplasmosis"], ans: 1 },
    { q: "9. CD4 count below which PCP prophylaxis is initiated in HIV?", options: ["500", "200 cells/µL", "350", "100"], ans: 1 },
    { q: "10. Lockjaw (trismus) and risus sardonicus are classic for?", options: ["Rabies", "Tetanus", "Botulism", "Meningitis"], ans: 1 },
    { q: "11. Dewdrop on a rose petal rash is classic for?", options: ["Measles", "Varicella (Chickenpox)", "Rubella", "Smallpox"], ans: 1 },
    { q: "12. Post-exposure prophylaxis (PEP) for rabies includes wound washing, vaccine, and (for Cat III)?", options: ["Antibiotics", "Rabies Immunoglobulin (RIG)", "Steroids", "Tetanus only"], ans: 1 },
    { q: "13. Most common cause of bacterial meningitis in adults?", options: ["Listeria", "Streptococcus pneumoniae", "E. coli", "H. influenzae"], ans: 1 },
    { q: "14. Classical triad of infectious mononucleosis: fever, pharyngitis, and?", options: ["Rash", "Lymphadenopathy", "Jaundice", "Diarrhea"], ans: 1 },
    { q: "15. Drug of choice for Syphilis?", options: ["Ciprofloxacin", "Benzathine Penicillin G", "Azithromycin", "Metronidazole"], ans: 1 }
  ],

  // DAY 23: Obstetrics (Complications & Labor)
  23: [
    { q: "1. Painless vaginal bleeding in the third trimester suggests?", options: ["Abruptio placentae", "Placenta previa", "Vasa previa", "Uterine rupture"], ans: 1 },
    { q: "2. Painful vaginal bleeding with tense, tender uterus in 3rd trimester suggests?", options: ["Placenta previa", "Abruptio placentae", "Cervical polyp", "Ectopic"], ans: 1 },
    { q: "3. Drug of choice for induction/augmentation of labor?", options: ["Ergometrine", "Oxytocin", "Magnesium sulfate", "Nifedipine"], ans: 1 },
    { q: "4. Which antihypertensive is first-line in pregnancy (safe)?", options: ["ACE inhibitors", "Labetalol / Methyldopa", "ARBs", "Atenolol"], ans: 1 },
    { q: "5. Most common cause of maternal mortality in India?", options: ["Sepsis", "Postpartum Hemorrhage (PPH)", "Hypertension", "Obstructed labor"], ans: 1 },
    { q: "6. First stage of labor ends with?", options: ["Engagement", "Full cervical dilatation (10 cm)", "Delivery of baby", "Delivery of placenta"], ans: 1 },
    { q: "7. Lochia rubra lasts for how many days postpartum?", options: ["1–4 days", "5–9 days", "10–15 days", "20–30 days"], ans: 0 },
    { q: "8. Most common site of physiological anemia in pregnancy is due to?", options: ["Blood loss", "Hemodilution (plasma volume rises > RBCs)", "Infection", "Kidney failure"], ans: 1 },
    { q: "9. Rh-negative mother with Rh-positive fetus receives Anti-D immunoglobulin at?", options: ["12 weeks", "28 weeks & within 72 hrs of delivery", "20 weeks only", "36 weeks only"], ans: 1 },
    { q: "10. Bishop score is used to assess?", options: ["Fetal distress", "Favorability of cervix for induction", "Pelvic size", "Placenta position"], ans: 1 },
    { q: "11. Most common type of twin pregnancy?", options: ["Monozygotic", "Dizygotic", "Conjoined", "Monochorionic"], ans: 1 },
    { q: "12. Normal fetal heart rate (FHR) range is?", options: ["80–110 bpm", "110–160 bpm", "170–200 bpm", "60–90 bpm"], ans: 1 },
    { q: "13. Shoulder dystocia is initially managed by which maneuver?", options: ["Fundal pressure", "McRoberts maneuver", "Forceps", "Vacuum"], ans: 1 },
    { q: "14. Quickening (first fetal movement felt by mother) in primigravida occurs at?", options: ["10–12 weeks", "18–20 weeks", "26–28 weeks", "32 weeks"], ans: 1 },
    { q: "15. Hyperemesis gravidarum is commonly associated with elevated levels of?", options: ["Progesterone", "hCG", "Oxytocin", "Insulin"], ans: 1 }
  ],

  // DAY 24: Gynaecology & Contraception
  24: [
    { q: "1. Classic triad of Polycystic Ovary Syndrome (PCOS) / Rotterdam criteria includes ovulatory dysfunction, polycystic ovaries, and?", options: ["Obesity", "Hyperandrogenism", "Diabetes", "Anemia"], ans: 1 },
    { q: "2. Most effective reversible contraceptive method?", options: ["Condom", "IUCD (Copper-T) / Implant", "OCP", "Calendar method"], ans: 1 },
    { q: "3. Which infection produces fishy odor with 'clue cells' on wet mount?", options: ["Candidiasis", "Bacterial vaginosis (Gardnerella)", "Trichomoniasis", "Gonorrhea"], ans: 1 },
    { q: "4. Strawberry cervix is classically seen in?", options: ["Candidiasis", "Trichomoniasis", "Bacterial vaginosis", "Chlamydia"], ans: 1 },
    { q: "5. Curdy white vaginal discharge with intense itching suggests?", options: ["Trichomoniasis", "Vulvovaginal candidiasis", "BV", "Gonorrhea"], ans: 1 },
    { q: "6. Most common cause of post-menopausal bleeding?", options: ["Cervical cancer", "Endometrial atrophy", "Endometrial cancer", "Fibroid"], ans: 1 },
    { q: "7. Drug of choice for medical management of Endometriosis (pain)?", options: ["Antibiotics", "NSAIDs / Combined OCPs / Progestins", "Clomiphene", "Insulin"], ans: 1 },
    { q: "8. Most common site of Endometriosis?", options: ["Fallopian tube", "Ovary (Chocolate cyst)", "Cervix", "Vagina"], ans: 1 },
    { q: "9. Which virus is the primary cause of cervical cancer?", options: ["HSV-2", "HPV (Types 16 & 18)", "HIV", "CMV"], ans: 1 },
    { q: "10. First-line drug for ovulation induction in PCOS?", options: ["Metformin", "Letrozole / Clomiphene citrate", "Estrogen", "Progesterone"], ans: 1 },
    { q: "11. Copper-T 380A is effective for how many years?", options: ["3 years", "5 years", "10 years", "1 year"], ans: 2 },
    { q: "12. Most common ovarian tumor in young women?", options: ["Serous cystadenoma", "Mature cystic teratoma (Dermoid cyst)", "Dysgerminoma", "Krukenberg"], ans: 1 },
    { q: "13. Contraindication for Combined Oral Contraceptive Pills (OCPs)?", options: ["Acne", "History of DVT / Thrombosis", "Dysmenorrhea", "Anemia"], ans: 1 },
    { q: "14. Primary amenorrhea is defined as absence of menarche by age (without secondary sexual characteristics)?", options: ["12 years", "14 years (16 with SSC)", "18 years", "20 years"], ans: 1 },
    { q: "15. Most common cause of Pelvic Inflammatory Disease (PID)?", options: ["E. coli", "Chlamydia trachomatis & N. gonorrhoeae", "Candida", "HSV"], ans: 1 }
  ],

  // DAY 25: Homoeopathy (Repertory & Pharmacy)
  25: [
    { q: "1. Who wrote the famous 'Repertory of the Homoeopathic Materia Medica'?", options: ["Boenninghausen", "James Tyler Kent", "Boger", "Clarke"], ans: 1 },
    { q: "2. Kent's Repertory is arranged from?", options: ["Particulars to Generals", "Generals to Particulars", "Head to Foot", "Alphabetical only"], ans: 1 },
    { q: "3. Which chapter comes FIRST in Kent's Repertory?", options: ["Head", "Mind", "Vertigo", "Generalities"], ans: 1 },
    { q: "4. The process of preparing homoeopathic potencies by serial dilution and succussion is called?", options: ["Trituration", "Potentization (Dynamization)", "Maceration", "Percolation"], ans: 1 },
    { q: "5. Solid insoluble drug substances are potentized initially by?", options: ["Succussion", "Trituration", "Distillation", "Filtration"], ans: 1 },
    { q: "6. Vehicle used in preparing liquid homoeopathic dilutions?", options: ["Distilled water only", "Dispensing alcohol (Rectified spirit)", "Glycerin", "Olive oil"], ans: 1 },
    { q: "7. Dilution ratio in the Decimal (X) potency scale?", options: ["1:99", "1:9", "1:50000", "1:1000"], ans: 1 },
    { q: "8. Boenninghausen's Therapeutic Pocket Book (BTBP) is based on the doctrine of?", options: ["Mind first", "Grand generalization / Complete symptom", "Keynotes", "Clinical diagnosis"], ans: 1 },
    { q: "9. Drug proving in Homoeopathy is conducted on?", options: ["Animals", "Healthy human beings", "Sick patients", "Cadavers"], ans: 1 },
    { q: "10. Minimum dose in Homoeopathy means?", options: ["Zero dose", "Smallest dose sufficient to cure without unnecessary aggravation", "Maximum tolerable dose", "Mother tincture"], ans: 1 },
    { q: "11. Remedy known for 'worse after sleep' and 'left-sided complaints'?", options: ["Lycopodium", "Lachesis mutus", "Sulphur", "Pulsatilla"], ans: 1 },
    { q: "12. Which remedy has 'sensation as if a band or hoop around the head'?", options: ["Belladonna", "Carbolic acid / Anacardium", "Bryonia", "Aconite"], ans: 1 },
    { q: "13. Remedy indicated for right-sided throat pain going to left?", options: ["Lachesis", "Lycopodium", "Belladonna", "Apis"], ans: 1 },
    { q: "14. Remedy indicated for left-sided throat pain going to right?", options: ["Lycopodium", "Lachesis", "Rhus tox", "Bryonia"], ans: 1 },
    { q: "15. Author of 'Organon of Medicine' is?", options: ["Kent", "Dr. Samuel Hahnemann", "Boericke", "Allen"], ans: 1 }
  ],
    // DAY 26: Biochemistry & Nutrition
  26: [
    { q: "1. Deficiency of Vitamin D in children causes?", options: ["Scurvy", "Rickets", "Beriberi", "Pellagra"], ans: 1 },
    { q: "2. Deficiency of Vitamin D in adults causes?", options: ["Rickets", "Osteomalacia", "Scurvy", "Night blindness"], ans: 1 },
    { q: "3. Which vitamin is essential for coagulation factor synthesis?", options: ["Vitamin A", "Vitamin K", "Vitamin E", "Vitamin B12"], ans: 1 },
    { q: "4. Beriberi is caused by deficiency of?", options: ["Vitamin B2", "Thiamine (Vitamin B1)", "Vitamin B6", "Vitamin C"], ans: 1 },
    { q: "5. The three Ds of Pellagra are Dermatitis, Diarrhea, and?", options: ["Deafness", "Dementia", "Diabetes", "Dyspnea"], ans: 1 },
    { q: "6. Most abundant protein in the human body?", options: ["Albumin", "Collagen", "Hemoglobin", "Keratin"], ans: 1 },
    { q: "7. Which lipoprotein is known as 'Good Cholesterol'?", options: ["LDL", "HDL", "VLDL", "Chylomicrons"], ans: 1 },
    { q: "8. End product of purine metabolism in humans?", options: ["Urea", "Uric acid", "Creatinine", "Ammonia"], ans: 1 },
    { q: "9. Which enzyme is deficient in G6PD deficiency leading to hemolysis?", options: ["Hexokinase", "Glucose-6-phosphate dehydrogenase", "Pyruvate kinase", "Lactase"], ans: 1 },
    { q: "10. Kwashiorkor is primarily characterized by deficiency of?", options: ["Calories only", "Protein (with edema)", "Vitamins", "Iron"], ans: 1 },
    { q: "11. Marasmus is primarily due to severe deficiency of?", options: ["Protein only", "Total calories & protein (no edema)", "Vitamin A", "Iodine"], ans: 1 },
    { q: "12. Which mineral deficiency causes endemic goiter?", options: ["Iron", "Iodine", "Calcium", "Zinc"], ans: 1 },
    { q: "13. Normal serum total cholesterol level (desirable)?", options: ["<200 mg/dL", "250–300 mg/dL", ">300 mg/dL", "400 mg/dL"], ans: 0 },
    { q: "14. Which vitamin helps in the absorption of non-heme iron?", options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"], ans: 1 },
    { q: "15. Main site of gluconeogenesis in the body?", options: ["Muscle", "Liver", "Brain", "Heart"], ans: 1 }
  ],

  // DAY 27: Emergency Medicine & Critical Care
  27: [
    { q: "1. Standard chest compression rate during adult CPR?", options: ["60–80/min", "100–120/min", "140–160/min", "80–90/min"], ans: 1 },
    { q: "2. Compression-to-ventilation ratio in single-rescuer adult CPR?", options: ["15:2", "30:2", "5:1", "10:1"], ans: 1 },
    { q: "3. Which rhythm is shockable (defibrillation indicated)?", options: ["Asystole", "Ventricular Fibrillation (VF) / Pulseless VT", "PEA", "Sinus bradycardia"], ans: 1 },
    { q: "4. First-line drug given in cardiac arrest (asystole/PEA)?", options: ["Atropine", "Epinephrine (Adrenaline) 1 mg IV", "Amiodarone", "Lidocaine"], ans: 1 },
    { q: "5. Drug of choice for symptomatic bradycardia?", options: ["Adrenaline", "Atropine", "Adenosine", "Digoxin"], ans: 1 },
    { q: "6. Drug of choice for stable SVT (Supraventricular Tachycardia)?", options: ["Atropine", "Adenosine (rapid IV push)", "Amiodarone", "Dopamine"], ans: 1 },
    { q: "7. Parkland formula is used to calculate fluid requirement in?", options: ["Trauma", "Burns", "DKA", "Dehydration"], ans: 1 },
    { q: "8. Fluid of choice in Diabetic Ketoacidosis (DKA) initially?", options: ["D5W", "0.9% Normal Saline", "Albumin", "Mannitol"], ans: 1 },
    { q: "9. First step in ABCDE trauma assessment?", options: ["Breathing", "Airway with cervical spine control", "Circulation", "Disability"], ans: 1 },
    { q: "10. GCS score of 8 or less indicates the need for?", options: ["Discharge", "Airway protection (Intubation)", "MRI only", "Observation"], ans: 1 },
    { q: "11. Classic sign of raised intracranial pressure (Cushing's triad)?", options: ["Hypotension, tachycardia, tachypnea", "Hypertension, bradycardia, irregular respiration", "Fever, rash, stiffness", "Hypotension, JVD, muffled sounds"], ans: 1 },
    { q: "12. Most common cause of reversible cardiac arrest (5 H's & 5 T's) in trauma?", options: ["Hyperkalemia", "Hypovolemia / Tension pneumothorax", "Hypothermia", "Thrombosis"], ans: 1 },
    { q: "13. Normal capillary refill time (CRT) in healthy individuals?", options: ["<2 seconds", "5 seconds", "10 seconds", "4–6 seconds"], ans: 0 },
    { q: "14. Pulse oximetry (SpO2) target in normal healthy patients?", options: ["80–85%", "94–99%", "70–80%", "85–88%"], ans: 1 },
    { q: "15. Antidote for Beta-blocker overdose?", options: ["Atropine", "Glucagon", "Naloxone", "Flumazenil"], ans: 1 }
  ],

  // DAY 28: Preventive & Social Medicine (Epidemiology)
  28: [
    { q: "1. Ratio of new cases occurring in a defined population over a time period?", options: ["Prevalence", "Incidence", "Attack rate", "Case fatality rate"], ans: 1 },
    { q: "2. Total number of existing cases (old + new) at a point in time?", options: ["Incidence", "Prevalence", "Mortality rate", "Relative risk"], ans: 1 },
    { q: "3. Which study design is best to calculate Incidence?", options: ["Case-control study", "Cohort study", "Cross-sectional study", "Case series"], ans: 1 },
    { q: "4. Odds Ratio (OR) is calculated in which study design?", options: ["Cohort", "Case-control study", "RCT", "Cross-sectional"], ans: 1 },
    { q: "5. Relative Risk (RR) is calculated in which study design?", options: ["Case-control", "Cohort study", "Cross-sectional", "Ecological"], ans: 1 },
    { q: "6. Gold standard study design to test efficacy of a new drug?", options: ["Case-control", "Randomized Controlled Trial (RCT)", "Cohort", "Case report"], ans: 1 },
    { q: "7. Specificity measures the ability of a test to correctly identify?", options: ["True Positives", "True Negatives", "False Positives", "False Negatives"], ans: 1 },
    { q: "8. Disease constantly present in a geographic area is called?", options: ["Epidemic", "Endemic", "Pandemic", "Sporadic"], ans: 1 },
    { q: "9. An epidemic that spreads across multiple countries or continents?", options: ["Endemic", "Pandemic", "Sporadic", "Outbreak"], ans: 1 },
    { q: "10. Iceberg phenomenon of disease represents?", options: ["Visible cases only", "Subclinical / undiagnosed cases submerged below clinical ones", "Mortality rate", "Vaccination rate"], ans: 1 },
    { q: "11. Time interval between entry of infectious agent and appearance of first symptom?", options: ["Generation time", "Incubation period", "Serial interval", "Window period"], ans: 1 },
    { q: "12. Time interval between infection and ability to detect antibodies in blood (HIV)?", options: ["Incubation period", "Window period", "Latent period", "Serial interval"], ans: 1 },
    { q: "13. Best measure of central tendency for skewed data?", options: ["Mean", "Median", "Mode", "Standard deviation"], ans: 1 },
    { q: "14. Level of prevention aimed at limiting disability and restoring function?", options: ["Primary", "Tertiary", "Secondary", "Primordial"], ans: 1 },
    { q: "15. Health education against starting smoking in children is which prevention?", options: ["Primary", "Primordial", "Secondary", "Tertiary"], ans: 1 }
  ],

  // DAY 29: Orthopedics & Rheumatology
  29: [
    { q: "1. Classic site of morning stiffness lasting >1 hour?", options: ["Osteoarthritis", "Rheumatoid arthritis", "Gout", "Fracture"], ans: 1 },
    { q: "2. Heberden's nodes (DIP joints) are classically seen in?", options: ["Rheumatoid arthritis", "Osteoarthritis", "Gout", "Psoriatic arthritis"], ans: 1 },
    { q: "3. Most common joint affected in acute gout (Podagra)?", options: ["Knee", "1st Metatarsophalangeal (big toe) joint", "Wrist", "Elbow"], ans: 1 },
    { q: "4. Negatively birefringent needle-shaped crystals in joint fluid?", options: ["Pseudogout (CPPD)", "Gout (Monosodium urate)", "OA", "RA"], ans: 1 },
    { q: "5. Most common cause of osteomyelitis overall?", options: ["E. coli", "Staphylococcus aureus", "Pseudomonas", "Streptococcus"], ans: 1 },
    { q: "6. Classic triad of Reiter's syndrome (Reactive arthritis): arthritis, urethritis, and?", options: ["Pneumonia", "Conjunctivitis", "Rash", "Diarrhea"], ans: 1 },
    { q: "7. Most specific antibody test for Rheumatoid Arthritis?", options: ["ANA", "Anti-CCP antibody", "RF", "ESR"], ans: 1 },
    { q: "8. Most common site of fracture in osteoporotic elderly patients?", options: ["Skull", "Hip (Neck of femur) / Spine / Wrist", "Tibia", "Clavicle"], ans: 1 },
    { q: "9. Gold standard test to diagnose Osteoporosis?", options: ["X-ray", "DEXA scan", "CT scan", "MRI"], ans: 1 },
    { q: "10. Compartment syndrome earliest and most reliable clinical sign?", options: ["Pulselessness", "Pain out of proportion to injury / on passive stretch", "Pallor", "Paralysis"], ans: 1 },
    { q: "11. Treatment of acute compartment syndrome?", options: ["Cast application", "Emergency fasciotomy", "Ice pack", "Antibiotics"], ans: 1 },
    { q: "12. Most common benign bone tumor?", options: ["Osteosarcoma", "Osteochondroma", "Giant cell tumor", "Chondroma"], ans: 1 },
    { q: "13. Soap-bubble appearance on X-ray of epiphysis is classic for?", options: ["Osteosarcoma", "Giant cell tumor (Osteoclastoma)", "Ewing's sarcoma", "Osteomyelitis"], ans: 1 },
    { q: "14. Onion-skin appearance on X-ray of diaphysis suggests?", options: ["Osteosarcoma", "Ewing's sarcoma", "Giant cell tumor", "Rickets"], ans: 1 },
    { q: "15. Pott's disease refers to tuberculosis of the?", options: ["Knee", "Spine", "Hip", "Wrist"], ans: 1 }
  ],

  // DAY 30: Homoeopathic Clinical Case Application
  30: [
    { q: "1. Patient with dry, teasing cough worse at night, better by sitting up; remedy?", options: ["Bryonia", "Hyoscyamus / Drosera", "Belladonna", "Aconite"], ans: 1 },
    { q: "2. Child extremely irritable during dentition, wants to be carried, one cheek red & hot, other pale?", options: ["Pulsatilla", "Chamomilla", "Calcarea carb", "Belladonna"], ans: 1 },
    { q: "3. Profuse, painless, watery yellow-green diarrhea early morning driving patient out of bed?", options: ["Arsenicum", "Podophyllum / Aloe", "Sulphur", "China"], ans: 1 },
    { q: "4. Severe vertigo worse on closing eyes, trembling, heavy eyelids (flu-like)?", options: ["Aconite", "Gelsemium", "Belladonna", "Bryonia"], ans: 1 },
    { q: "5. Remedy indicated for 'sprains and strains of tendons and periosteum'?", options: ["Arnica", "Ruta graveolens", "Hypericum", "Calendula"], ans: 1 },
    { q: "6. Acute tonsillitis with dark red/bluish appearance, stinging pain, thirstless?", options: ["Belladonna", "Apis mellifica", "Hepar sulph", "Lachesis"], ans: 1 },
    { q: "7. Remedy indicated for boils/abscesses with extreme sensitivity to touch & cold (splinter-like pain)?", options: ["Silicea", "Hepar sulphuris", "Belladonna", "Sulphur"], ans: 1 },
    { q: "8. Remedy used to hasten suppuration and expel foreign bodies (splinters)?", options: ["Arnica", "Silicea", "Calendula", "Ledum"], ans: 1 },
    { q: "9. Severe spasmodic dysmenorrhea relieved by warmth and bending double?", options: ["Pulsatilla", "Magnesia phosphorica / Colocynthis", "Belladonna", "Sepia"], ans: 1 },
    { q: "10. Morning sickness of pregnancy with persistent nausea not relieved by vomiting?", options: ["Nux vomica", "Ipecacuanha", "Pulsatilla", "Sepia"], ans: 1 },
    { q: "11. Post-surgical gas pain / bloated abdomen not relieved by belching or passing flatus?", options: ["Lycopodium", "Carbo vegetabilis / China", "Nux vomica", "Pulsatilla"], ans: 1 },
    { q: "12. Classical remedy for motion sickness (seasickness/car sickness) with vertigo?", options: ["Arnica", "Cocculus indicus", "Nux vomica", "Ipecac"], ans: 1 },
    { q: "13. Remedy with 'hunger at 11 AM' and burning soles of feet at night?", options: ["Calcarea carb", "Sulphur", "Lycopodium", "Pulsatilla"], ans: 1 },
    { q: "14. Acute coryza with profuse bland nasal discharge and acrid lachrymation?", options: ["Allium cepa", "Euphrasia", "Arsenicum", "Nux vomica"], ans: 1 },
    { q: "15. Acute coryza with profuse acrid nasal discharge and bland lachrymation?", options: ["Euphrasia", "Allium cepa", "Pulsatilla", "Gelsemium"], ans: 1 }
  ],

  // DAY 31: Grand Finale (High-Yield Mix)
  31: [
    { q: "1. Universal emergency antidote for most swallowed poisons?", options: ["Milk", "Activated Charcoal", "Water", "Vinegar"], ans: 1 },
    { q: "2. Most common cause of reversible blindness worldwide?", options: ["Glaucoma", "Cataract", "AMD", "Trachoma"], ans: 1 },
    { q: "3. Which organ has the highest regenerative capacity?", options: ["Heart", "Liver", "Brain", "Kidney"], ans: 1 },
    { q: "4. Normal adult resting blood pressure (optimal)?", options: ["<120/80 mmHg", "140/90 mmHg", "130/85 mmHg", "100/60 mmHg"], ans: 0 },
    { q: "5. Most common blood group in India?", options: ["AB positive", "O positive / B positive", "O negative", "AB negative"], ans: 1 },
    { q: "6. Which vitamin is synthesized by skin on exposure to sunlight?", options: ["Vitamin A", "Vitamin D", "Vitamin C", "Vitamin E"], ans: 1 },
    { q: "7. Classic triad of Meningitis includes fever, neck stiffness, and?", options: ["Cough", "Altered mental status / Headache", "Diarrhea", "Jaundice"], ans: 1 },
    { q: "8. Most common cause of death globally (WHO)?", options: ["Cancer", "Ischemic Heart Disease", "Road accidents", "Diabetes"], ans: 1 },
    { q: "9. Which cranial nerve is responsible for sense of smell?", options: ["Optic (II)", "Olfactory (I)", "Oculomotor (III)", "Trigeminal (V)"], ans: 1 },
    { q: "10. Normal adult body temperature (oral) in Celsius?", options: ["35.0°C", "37.0°C (98.6°F)", "38.5°C", "39.0°C"], ans: 1 },
    { q: "11. First vaccine ever discovered (by Edward Jenner)?", options: ["Polio", "Smallpox", "Rabies", "BCG"], ans: 1 },
    { q: "12. Which blood cell is responsible for clotting?", options: ["RBC", "Platelets (Thrombocytes)", "WBC", "Macrophages"], ans: 1 },
    { q: "13. Most common site of fertilization in humans?", options: ["Uterus", "Ampulla of Fallopian tube", "Ovary", "Cervix"], ans: 1 },
    { q: "14. Normal adult hemoglobin (Hb) in males?", options: ["9–11 g/dL", "13–17 g/dL", "18–22 g/dL", "10–12 g/dL"], ans: 1 },
    { q: "15. Congratulations! You completed January 2027 Daily Quiz. Ready for February?", options: ["Yes!", "100% Ready!", "Bring it on!", "All of the above"], ans: 3 }
  ]
};
