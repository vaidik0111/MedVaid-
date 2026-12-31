 const rawQuestions = [
  {
    id: "psm_001",
    subject: "PSM",
    q: "Incubation period of measles is typically:",
    options: ["3–5 days", "10–14 days", "21–28 days", "6–8 weeks"],
    answer: 1,
  },
  {
    id: "anat_001",
    subject: "Anatomy",
    q: "Which nerve is most commonly injured in a mid-shaft humeral fracture?",
    options: ["Median nerve", "Ulnar nerve", "Radial nerve", "Axillary nerve"],
    answer: 2,
  },
    { id: "psm_002", subject: "PSM", q: "Which indicator is most sensitive for measuring recent changes in community health status?", options: ["Crude birth rate", "Infant mortality rate", "Crude death rate", "Life expectancy at birth"], answer: 1 },
  { id: "psm_003", subject: "PSM", q: "Secondary prevention of cervical cancer is best achieved by:", options: ["HPV vaccination", "Pap smear screening", "Hysterectomy", "Health education alone"], answer: 1 },
  { id: "psm_004", subject: "PSM", q: "Cold chain temperature for polio vaccine at PHC level is:", options: ["-20°C", "2°C to 8°C", "15°C to 25°C", "0°C to -5°C"], answer: 1 },
  { id: "psm_005", subject: "PSM", q: "Quarantine period for yellow fever is:", options: ["3 days", "6 days", "14 days", "21 days"], answer: 1 },
  { id: "psm_006", subject: "PSM", q: "Which curve represents cumulative frequency distribution?", options: ["Histogram", "Frequency polygon", "Ogive", "Scatter plot"], answer: 2 },
  { id: "psm_007", subject: "PSM", q: "Primary vector for dengue fever is:", options: ["Anopheles stephensi", "Culex quinquefasciatus", "Aedes aegypti", "Mansonia"], answer: 2 },

  { id: "anat_002", subject: "Anatomy", q: "Carpal tunnel contains how many tendons/structures?", options: ["7", "8", "9", "10"], answer: 2 },
  { id: "anat_003", subject: "Anatomy", q: "Erb-Duchenne palsy involves injury to which nerve roots?", options: ["C5–C6", "C7–C8", "C8–T1", "T1–T2"], answer: 0 },
  { id: "anat_004", subject: "Anatomy", q: "Which structure passes through the foramen ovale?", options: ["Maxillary nerve", "Mandibular nerve", "Optic nerve", "Facial nerve"], answer: 1 },
  { id: "anat_005", subject: "Anatomy", q: "Blood supply to the SA node most commonly arises from:", options: ["Left anterior descending artery", "Circumflex artery", "Right coronary artery", "Posterior descending artery"], answer: 2 },
  { id: "anat_006", subject: "Anatomy", q: "Klumpke paralysis affects:", options: ["Shoulder abduction", "Intrinsic hand muscles", "Elbow flexion", "Forearm supination"], answer: 1 },
  { id: "anat_007", subject: "Anatomy", q: "Which muscle is the chief flexor of the hip?", options: ["Rectus femoris", "Psoas major", "Sartorius", "Gluteus medius"], answer: 1 },

  { id: "phys_001", subject: "Physiology", q: "Pacemaker potential of SA node is mainly due to:", options: ["Fast Na+ influx", "Funny (If) Na+ current", "K+ efflux", "Cl- influx"], answer: 1 },
  { id: "phys_002", subject: "Physiology", q: "Surfactant is produced by:", options: ["Type I pneumocytes", "Type II pneumocytes", "Alveolar macrophages", "Clara cells"], answer: 1 },
  { id: "phys_003", subject: "Physiology", q: "Normal glomerular filtration rate (GFR) in adult males is approx:", options: ["60 mL/min", "90 mL/min", "125 mL/min", "180 mL/min"], answer: 2 },
  { id: "phys_004", subject: "Physiology", q: "Which hormone increases calcium absorption from the gut?", options: ["Calcitonin", "Parathyroid hormone", "Calcitriol (1,25-DHCC)", "Aldosterone"], answer: 2 },
  { id: "phys_005", subject: "Physiology", q: "Bohr effect describes shift of Hb-O2 curve due to:", options: ["Decrease in temperature", "Increase in CO2 / H+", "Decrease in 2,3-BPG", "Increase in pH"], answer: 1 },
  { id: "phys_006", subject: "Physiology", q: "Resting membrane potential of typical mammalian neuron is closest to:", options: ["-30 mV", "-50 mV", "-70 mV", "-90 mV"], answer: 2 },

  { id: "path_001", subject: "Pathology", q: "Caseous necrosis is classically seen in:", options: ["Myocardial infarction", "Tuberculosis", "Acute pancreatitis", "Cerebral ischemia"], answer: 1 },
  { id: "path_002", subject: "Pathology", q: "Reed-Sternberg cells are characteristic of:", options: ["Burkitt lymphoma", "Hodgkin lymphoma", "Chronic myeloid leukemia", "Multiple myeloma"], answer: 1 },
  { id: "path_003", subject: "Pathology", q: "Most common site of atherosclerosis in the aorta is:", options: ["Ascending aorta", "Arch of aorta", "Abdominal aorta", "Thoracic aorta"], answer: 2 },
  { id: "path_004", subject: "Pathology", q: "Russell bodies represent accumulation of:", options: ["Glycogen", "Immunoglobulins", "Melanin", "Hemosiderin"], answer: 1 },
  { id: "path_005", subject: "Pathology", q: "Which stain is specific for amyloid?", options: ["PAS", "Congo red", "Ziehl-Neelsen", "Prussian blue"], answer: 1 },
  { id: "path_006", subject: "Pathology", q: "Warthin-Finkeldey giant cells are seen in:", options: ["Measles", "Mumps", "Rabies", "CMV"], answer: 0 },
  { id: "path_007", subject: "Pathology", q: "Philadelphia chromosome is translocation:", options: ["t(8;14)", "t(9;22)", "t(15;17)", "t(14;18)"], answer: 1 },
  
  { subject: "Biochemistry", q: "Rate-limiting enzyme of glycolysis is:", options: ["Hexokinase", "Phosphofructokinase-1", "Pyruvate kinase", "Aldolase"], answer: 1 },
  { subject: "Biochemistry", q: "Vitamin B12 deficiency leads to accumulation of:", options: ["Homocysteine only", "Methylmalonic acid and homocysteine", "Orotic acid", "Formiminoglutamic acid"], answer: 1 },
  { subject: "Biochemistry", q: "Cofactor required for transamination reactions is:", options: ["Thiamine pyrophosphate", "Pyridoxal phosphate (B6)", "Biotin", "Folate"], answer: 1 },
  { subject: "Biochemistry", q: "Which enzyme is deficient in McArdle disease?", options: ["Hepatic phosphorylase", "Muscle glycogen phosphorylase", "Debranching enzyme", "Glucose-6-phosphatase"], answer: 1 },
  { subject: "Biochemistry", q: "Primary site of urea synthesis is:", options: ["Kidney", "Liver", "Brain", "Muscle"], answer: 1 },
  { subject: "Biochemistry", q: "Lesch-Nyhan syndrome is due to deficiency of:", options: ["Adenosine deaminase", "HGPRT", "Xanthine oxidase", "PRPP synthetase"], answer: 1 },

  { subject: "Pharmacology", q: "Antidote for acetaminophen (paracetamol) overdose is:", options: ["Naloxone", "N-acetylcysteine", "Atropine", "Flumazenil"], answer: 1 },
  { subject: "Pharmacology", q: "Mechanism of action of aspirin is irreversible inhibition of:", options: ["Lipoxygenase", "Cyclooxygenase (COX-1 & COX-2)", "Phospholipase A2", "Thromboxane synthase"], answer: 1 },
  { subject: "Pharmacology", q: "Drug of choice for anaphylactic shock is:", options: ["Hydrocortisone", "Chlorpheniramine", "Epinephrine (IM)", "Dopamine"], answer: 2 },
  { subject: "Pharmacology", q: "Which antihypertensive is contraindicated in pregnancy?", options: ["Labetalol", "Methyldopa", "Enalapril (ACE inhibitor)", "Nifedipine"], answer: 2 },
  { subject: "Pharmacology", q: "Ototoxicity is a classic adverse effect of:", options: ["Penicillin G", "Gentamicin", "Azithromycin", "Ceftriaxone"], answer: 1 },
  { subject: "Pharmacology", q: "Warfarin acts by inhibiting:", options: ["Antithrombin III", "Vitamin K epoxide reductase", "Factor Xa directly", "Plasminogen"], answer: 1 },

  { subject: "Microbiology", q: "Acid-fast bacilli are stained using:", options: ["Gram stain", "Ziehl-Neelsen stain", "Albert stain", "India ink"], answer: 1 },
  { subject: "Microbiology", q: "Most common cause of bacterial meningitis in neonates is:", options: ["Neisseria meningitidis", "Group B Streptococcus", "Haemophilus influenzae", "Pseudomonas"], answer: 1 },
  { subject: "Microbiology", q: "Negri bodies are seen in:", options: ["Polio", "Rabies", "Japanese encephalitis", "Dengue"], answer: 1 },
  { subject: "Microbiology", q: "Comma-shaped motile Gram-negative rod is:", options: ["Campylobacter", "Vibrio cholerae", "Helicobacter", "Shigella"], answer: 1 },
  { subject: "Microbiology", q: "Optochin sensitivity differentiates:", options: ["S. aureus from S. epidermidis", "S. pneumoniae from viridans streptococci", "S. pyogenes from S. agalactiae", "Enterococcus from Streptococcus"], answer: 1 },
  { subject: "Microbiology", q: "Which fungus shows budding yeast with pseudohyphae on cornmeal agar?", options: ["Cryptococcus neoformans", "Candida albicans", "Aspergillus fumigatus", "Histoplasma"], answer: 1 },

  { subject: "Medicine", q: "Gold standard investigation for diagnosis of pulmonary embolism is:", options: ["Chest X-ray", "CT pulmonary angiography", "ECG", "D-dimer alone"], answer: 1 },
  { subject: "Medicine", q: "Kussmaul breathing is classically seen in:", options: ["Asthma", "Diabetic ketoacidosis", "Pneumothorax", "COPD"], answer: 1 },
  { subject: "Medicine", q: "Most common cause of community-acquired pneumonia is:", options: ["Mycoplasma pneumoniae", "Streptococcus pneumoniae", "Klebsiella", "Legionella"], answer: 1 },
  { subject: "Medicine", q: "Charcot triad is associated with:", options: ["Acute pancreatitis", "Acute cholangitis", "Acute cholecystitis", "Liver abscess"], answer: 1 },
  { subject: "Medicine", q: "First-line therapy for acute gouty arthritis includes:", options: ["Allopurinol", "NSAIDs / colchicine", "Febuxostat", "Probenecid"], answer: 1 },
  { subject: "Medicine", q: "Beck triad indicates:", options: ["Tension pneumothorax", "Cardiac tamponade", "Aortic dissection", "Myocarditis"], answer: 1 },
  { subject: "Medicine", q: "Troponin I begins to rise after myocardial infarction in:", options: ["30 minutes", "3–6 hours", "24 hours", "48 hours"], answer: 1 },
  //   { subject: "Surgery", q: "Most common cause of intestinal obstruction in adults with prior abdominal surgery is:", options: ["Volvulus", "Adhesions", "Intussusception", "Hernia"], answer: 1 },
  { subject: "Surgery", q: "Courvoisier law states that a palpable, painless gallbladder is unlikely to be due to:", options: ["Periampullary carcinoma", "Gallstones", "Pancreatic head tumor", "Cholangiocarcinoma"], answer: 1 },
  { subject: "Surgery", q: "McBurney point is located at:", options: ["Left lower quadrant", "Junction of lateral 1/3 and medial 2/3 of ASIS-umbilicus line", "Right costal margin", "Mid-clavicular line"], answer: 1 },
  { subject: "Surgery", q: "Initial management of tension pneumothorax is:", options: ["Chest X-ray first", "Immediate needle decompression", "CT chest", "Oral antibiotics"], answer: 1 },
  { subject: "Surgery", q: "Most common type of thyroid carcinoma is:", options: ["Follicular", "Papillary", "Medullary", "Anaplastic"], answer: 1 },
  { subject: "Surgery", q: "Grey Turner sign indicates retroperitoneal hemorrhage in:", options: ["Flanks", "Periumbilical region", "Groin", "Epigastrium"], answer: 0 },

  { subject: "OBG", q: "Drug of choice for prevention and control of eclamptic seizures is:", options: ["Diazepam", "Magnesium sulfate", "Phenytoin", "Labetalol"], answer: 1 },
  { subject: "OBG", q: "Chadwick sign is bluish discoloration of:", options: ["Cervix and vagina", "Nipples", "Abdominal striae", "Labia majora"], answer: 0 },
  { subject: "OBG", q: "Most common cause of postpartum hemorrhage (PPH) is:", options: ["Cervical tear", "Uterine atony", "Retained placenta", "Coagulopathy"], answer: 1 },
  { subject: "OBG", q: "Rotterdam criteria are used for diagnosing:", options: ["Endometriosis", "PCOS", "Fibroids", "PID"], answer: 1 },
  { subject: "OBG", q: "Recommended daily folic acid dose to prevent neural tube defects before conception is:", options: ["0.1 mg", "0.4 mg", "2.0 mg", "5.0 mg"], answer: 1 },
  { subject: "OBG", q: "Active management of third stage of labor includes:", options: ["Uterotonic after delivery", "Fundal massage before delivery", "Delayed cord clamping for 1 hour", "Routine manual removal"], answer: 0 },

  { subject: "Pediatrics", q: "APGAR score is assessed at:", options: ["1 and 5 minutes", "5 and 15 minutes", "Birth and 24 hours", "10 and 30 minutes"], answer: 0 },
  { subject: "Pediatrics", q: "Most common congenital heart defect is:", options: ["ASD", "VSD", "PDA", "Tetralogy of Fallot"], answer: 1 },
  { subject: "Pediatrics", q: "First sign of puberty in boys is usually:", options: ["Pubic hair", "Testicular enlargement", "Voice change", "Axillary hair"], answer: 1 },
  { subject: "Pediatrics", q: "Failure of meconium passage in first 48 hours suggests:", options: ["Pyloric stenosis", "Hirschsprung disease", "Celiac disease", "Intussusception"], answer: 1 },
  { subject: "Pediatrics", q: "Rickets in children is primarily due to deficiency of:", options: ["Vitamin A", "Vitamin D", "Vitamin E", "Vitamin K"], answer: 1 },
  { subject: "Pediatrics", q: "Kernicterus is caused by toxicity of:", options: ["Conjugated bilirubin", "Unconjugated bilirubin", "Uric acid", "Ammonia"], answer: 1 },

  { subject: "FMT", q: "Rigor mortis typically begins in which muscles first?", options: ["Lower limbs", "Eyelids and jaw", "Trunk", "Hands"], answer: 1 },
  { subject: "FMT", q: "Pugilistic attitude is seen in death due to:", options: ["Electrocution", "Burns", "Drowning", "Hanging"], answer: 1 },
  { subject: "FMT", q: "Cherry-red postmortem lividity is characteristic of poisoning by:", options: ["Organophosphates", "Carbon monoxide", "Arsenic", "Opioids"], answer: 1 },
  { subject: "FMT", q: "Diaphragmatic contour sign on radiograph is associated with:", options: ["Drowning", "Hanging", "Strangulation", "Smothering"], answer: 0 },
  { subject: "FMT", q: "Under Bharatiya Nyaya Sanhita (BNS), culpable homicide not amounting to murder is dealt with under:", options: ["Section 100", "Section 105", "Section 304A (old IPC)", "Section 120"], answer: 1 },
  { subject: "FMT", q: "Cadaveric spasm differs from rigor mortis because it:", options: ["Starts after 24 hours", "Occurs immediately at death without relaxation", "Disappears in 2 hours", "Only affects legs"], answer: 1 },
  { subject: "FMT", q: "Pin-point pupils are classically seen in poisoning with:", options: ["Atropine", "Opioids / organophosphates", "Cocaine", "Amphetamines"], answer: 1 },
 { subject: "Ophthalmology", q: "Most common cause of preventable blindness worldwide is:", options: ["Glaucoma", "Cataract", "Trachoma", "Diabetic retinopathy"], answer: 1 },
  { subject: "Ophthalmology", q: "Kayser-Fleischer ring is deposited in:", options: ["Conjunctiva", "Descemet membrane of cornea", "Lens capsule", "Retina"], answer: 1 },
  { subject: "Ophthalmology", q: "Argyll Robertson pupil shows:", options: ["Accommodation-pupillary dissociation", "Fixed dilated pupil", "Marcus Gunn sign", "Relative afferent defect"], answer: 0 },
  { subject: "Ophthalmology", q: "Cherry-red spot at the macula is seen in:", options: ["Central retinal vein occlusion", "Central retinal artery occlusion", "Retinitis pigmentosa", "Keratoconus"], answer: 1 },
  { subject: "Ophthalmology", q: "Most common orbital tumor in children is:", options: ["Retinoblastoma", "Capillary hemangioma", "Rhabdomyosarcoma", "Meningioma"], answer: 1 },

  { subject: "ENT", q: "Little's area is located in:", options: ["Posterior nasal septum", "Anterior-inferior nasal septum", "Lateral nasal wall", "Nasopharynx"], answer: 1 },
  { subject: "ENT", q: "Rinne test positive (AC > BC) in a deaf ear indicates:", options: ["Conductive hearing loss", "Sensorineural hearing loss", "Normal hearing", "Mixed loss"], answer: 1 },
  { subject: "ENT", q: "Trotter triad is associated with:", options: ["Laryngeal carcinoma", "Nasopharyngeal carcinoma", "Maxillary sinusitis", "Otosclerosis"], answer: 1 },
  { subject: "ENT", q: "Most common organism causing acute otitis media is:", options: ["Pseudomonas aeruginosa", "Streptococcus pneumoniae", "Staphylococcus aureus", "Moraxella"], answer: 1 },
  { subject: "ENT", q: "Quincy refers to:", options: ["Retropharyngeal abscess", "Peritonsillar abscess", "Parapharyngeal abscess", "Ludwig angina"], answer: 1 },

  { subject: "Dermatology", q: "Auspitz sign is characteristic of:", options: ["Lichen planus", "Psoriasis", "Pemphigus vulgaris", "Scabies"], answer: 1 },
  { subject: "Dermatology", q: "Wickham striae are seen in:", options: ["Psoriasis", "Lichen planus", "Pityriasis rosea", "Vitiligo"], answer: 1 },
  { subject: "Dermatology", q: "Nikolsky sign is positive in:", options: ["Bullous pemphigoid", "Pemphigus vulgaris", "Dermatitis herpetiformis", "Erythema multiforme"], answer: 1 },
  { subject: "Dermatology", q: "Burrows are classic lesions of:", options: ["Pediculosis", "Scabies", "Tinea corporis", "Molluscum contagiosum"], answer: 1 },
  { subject: "Dermatology", q: "Herald patch precedes generalized eruption in:", options: ["Psoriasis", "Pityriasis rosea", "Secondary syphilis", "Lupus erythematosus"], answer: 1 },

  { subject: "Psychiatry", q: "Lithium therapy requires regular monitoring of:", options: ["Liver enzymes only", "Serum lithium, TSH, and renal function", "Lipid profile", "Uric acid"], answer: 1 },
  { subject: "Psychiatry", q: "Delirium is best distinguished from dementia by:", options: ["Chronic onset", "Acute onset and fluctuating consciousness", "Absence of hallucinations", "Normal EEG"], answer: 1 },
  { subject: "Psychiatry", q: "First-line pharmacotherapy for panic disorder is:", options: ["Haloperidol", "SSRIs", "Carbamazepine", "Methylphenidate"], answer: 1 },
  { subject: "Psychiatry", q: "Flight of ideas is classically seen in:", options: ["Major depression", "Mania", "Obsessive-compulsive disorder", "Anorexia nervosa"], answer: 1 },
  { subject: "Psychiatry", q: "Neuroleptic malignant syndrome is treated urgently with:", options: ["Atropine", "Dantrolene / bromocriptine", "Flumazenil", "Naloxone"], answer: 1 },

  { subject: "Ortho", q: "Dinner-fork deformity is characteristic of:", options: ["Smith fracture", "Colles fracture", "Monteggia fracture", "Galeazzi fracture"], answer: 1 },
  { subject: "Ortho", q: "Most common site of avascular necrosis (AVN) after femoral neck fracture is:", options: ["Trochanter", "Femoral head", "Acetabulum", "Neck base"], answer: 1 },
  { subject: "Ortho", q: "Trendelenburg sign is positive in weakness of:", options: ["Gluteus maximus", "Gluteus medius", "Quadriceps", "Hamstrings"], answer: 1 },
  { subject: "Ortho", q: "Thomas test is used to detect:", options: ["ACL tear", "Fixed flexion deformity of hip", "Meniscal injury", "Rotator cuff tear"], answer: 1 },
  { subject: "Ortho", q: "Codman triangle on X-ray is classically associated with:", options: ["Osteoid osteoma", "Osteosarcoma", "Giant cell tumor", "Enchondroma"], answer: 1 },
  { subject: "Ortho", q: "Most commonly injured ligament of the knee is:", options: ["PCL", "ACL", "LCL", "Arcuate ligament"], answer: 1 },
વધુ questions (100+) આ જ format માં ઉમેરો
];
export const FRIEND_QUESTION_BANK = rawQuestions.map((item, index) => ({
  ...item,
  id: item.id || `${(item.subject || "q").toLowerCase()}_${String(index + 1).padStart(4, "0")}`,
}));

const sessionUsedIds = new Set();

export function markQuestionsUsed(ids = []) {
  for (const id of ids) sessionUsedIds.add(id);
}

export function clearSessionUsedQuestions() {
  sessionUsedIds.clear();
}

export function pickFriendQuestions({
  questionBank = FRIEND_QUESTION_BANK,
  count = 10,
  subject = null,
  excludeIds = [],
}) {
  const pool = subject
    ? questionBank.filter((q) => q.subject === subject)
    : [...questionBank];

  const blocked = new Set([...sessionUsedIds, ...excludeIds]);

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const fresh = shuffle(pool.filter((q) => !blocked.has(q.id)));
  const rematchFallback = shuffle(
    pool.filter((q) => !sessionUsedIds.has(q.id) && blocked.has(q.id))
  );
  const lastResort = shuffle(pool.filter((q) => sessionUsedIds.has(q.id)));

  return [...fresh, ...rematchFallback, ...lastResort].slice(0, count);
}
