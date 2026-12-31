if (typeof timedSubjects !== 'undefined') {
  timedSubjects["Radiology"] = {
    1: [
      { t: "Imaging Basics", q: "Which imaging modality uses ionizing radiation and produces cross-sectional images?", options: ["CT Scan", "MRI", "Ultrasound (USG)", "Doppler"], ans: 0, exp: "MRI and Ultrasound do NOT use ionizing radiation, making them safer in pregnancy and children." },
      { t: "Imaging Basics", q: "Which imaging modality is the first-line, safest choice for evaluating a fetus in pregnancy?", options: ["Ultrasound (USG)", "CT Scan", "X-ray", "PET Scan"], ans: 0, exp: "USG uses high-frequency sound waves with no radiation risk." },
      { t: "Chest Radiology", q: "Air bronchogram sign on a Chest X-ray is classically seen in:", options: ["Lobar Pneumonia (consolidation)", "Pneumothorax", "Pleural effusion", "Normal lung"], ans: 0, exp: "Air-filled bronchi become visible against surrounding opacified alveoli." },
      { t: "Chest Radiology", q: "Meniscus sign (blunting of the costophrenic angle with a curved fluid level) indicates:", options: ["Pleural effusion", "Pneumothorax", "Consolidation", "Atelectasis"], ans: 0, exp: "Requires ~200-300 mL of fluid to blunt the CP angle on an erect PA chest X-ray." },
      { t: "Radiation Safety", q: "ALARA principle in radiology stands for:", options: ["As Low As Reasonably Achievable", "As Large As Required Always", "All Levels Are Radiation Approved", "Always Limit All Radiology"], ans: 0, exp: "Guides radiation protection using Time, Distance, and Shielding." }
    ],
    2: [
      { t: "Chest Radiology", q: "Deep sulcus sign on a supine Chest X-ray in an ICU/trauma patient suggests:", options: ["Pneumothorax", "Pleural effusion", "Pneumonia", "Pulmonary edema"], ans: 0, exp: "Air collects anteriorly and inferiorly, deepening the costophrenic sulcus." },
      { t: "Chest Radiology", q: "Bat-wing (butterfly) appearance with Kerley B lines on Chest X-ray indicates:", options: ["Pulmonary edema (Congestive Heart Failure)", "Pneumothorax", "Tuberculosis", "Asthma"], ans: 0, exp: "Kerley B lines are short horizontal lines at lung bases indicating interstitial edema." },
      { t: "Chest Radiology", q: "Hampton's hump and Westermark sign on Chest X-ray are associated with:", options: ["Pulmonary Embolism (PE)", "Lung cancer", "Pneumonia", "Emphysema"], ans: 0, exp: "CT Pulmonary Angiography (CTPA) is the gold standard for diagnosing PE." },
      { t: "Abdominal Radiology", q: "Best X-ray view to detect free air under the diaphragm (pneumoperitoneum)?", options: ["Erect Chest X-ray (PA view)", "Supine abdominal X-ray", "Lateral skull X-ray", "KUB X-ray"], ans: 0, exp: "Can detect as little as 1-2 mL of free intraperitoneal air." },
      { t: "Abdominal Radiology", q: "Multiple air-fluid levels with dilated central bowel loops ('step-ladder' pattern) suggest:", options: ["Small bowel obstruction", "Large bowel obstruction", "Appendicitis", "Gallstones"], ans: 0, exp: "Valvulae conniventes cross the entire lumen in small bowel; haustra are partial in colon." }
    ],
    3: [
      { t: "Neuroradiology", q: "Investigation of choice (first-line) for suspected acute stroke to rule out hemorrhage?", options: ["Non-Contrast CT (NCCT) Head", "MRI Brain with contrast", "Skull X-ray", "Ultrasound"], ans: 0, exp: "NCCT rapidly detects acute blood (hyperdense/white); MRI DWI is most sensitive for early ischemia." },
      { t: "Neuroradiology", q: "Hyperdense 'biconvex' (lens-shaped) collection on CT Head that does NOT cross suture lines:", options: ["Epidural (Extradural) Hematoma", "Subdural Hematoma", "Subarachnoid Hemorrhage", "Normal brain"], ans: 0, exp: "Typically due to middle meningeal artery rupture." },
      { t: "Neuroradiology", q: "Hyperdense 'crescent-shaped' (concave) collection on CT Head that crosses suture lines:", options: ["Acute Subdural Hematoma (SDH)", "Epidural Hematoma", "Brain abscess", "Hydrocephalus"], ans: 0, exp: "Results from tearing of bridging cortical veins." },
      { t: "Neuroradiology", q: "Star-shaped hyperdensity in the basal cisterns and Sylvian fissures on NCCT Head:", options: ["Subarachnoid Hemorrhage (SAH)", "Epidural hematoma", "Ischemic stroke", "Meningioma"], ans: 0, exp: "Most commonly due to rupture of a Berry aneurysm." },
      { t: "MRI Basics", q: "On a standard T2-weighted MRI of the brain, CSF appears:", options: ["Bright (hyperintense / white)", "Dark (hypointense / black)", "Grey", "Invisible"], ans: 0, exp: "Remember 'WW2': Water is White on T2. On T1, CSF is dark and fat is bright." }
    ],
    4: [
      { t: "GI Radiology", q: "Apple-core lesion on a Barium Enema is classic for:", options: ["Colorectal carcinoma", "Ulcerative colitis", "Crohn's disease", "Volvulus"], ans: 0, exp: "Indicates annular constricting mass narrowing the colonic lumen." },
      { t: "GI Radiology", q: "Lead-pipe appearance (loss of haustrations) on Barium Enema indicates:", options: ["Chronic Ulcerative Colitis", "Crohn's disease", "Diverticulosis", "Colon cancer"], ans: 0, exp: "String sign of Kantor (terminal ileum narrowing) is classic for Crohn's disease." },
      { t: "GI Radiology", q: "Bird-beak (rat-tail) appearance on Barium Swallow suggests:", options: ["Achalasia Cardia", "Esophageal cancer", "Zenker's diverticulum", "Hiatus hernia"], ans: 0, exp: "Esophageal manometry is the gold standard for confirming achalasia." },
      { t: "GI Radiology", q: "Thumbprinting sign on abdominal X-ray indicates:", options: ["Ischemic colitis (mucosal edema)", "Volvulus", "Gallstones", "Renal stones"], ans: 0, exp: "Thickened haustral folds indenting the air-filled colonic lumen." },
      { t: "Hepatobiliary", q: "Best imaging modality to evaluate the biliary tree and pancreatic duct non-invasively?", options: ["MRCP (Magnetic Resonance Cholangiopancreatography)", "CT Abdomen", "X-ray Abdomen", "ERCP"], ans: 0, exp: "MRCP is diagnostic; ERCP is mainly reserved for therapeutic intervention (e.g., stone removal)." }
    ],
    5: [
      { t: "Uroradiology", q: "Gold standard imaging investigation for acute renal/ureteric colic (kidney stones)?", options: ["Non-Contrast CT (NCCT) KUB", "Ultrasound KUB", "X-ray KUB", "IVP"], ans: 0, exp: "Detects almost all stones including radiolucent uric acid stones." },
      { t: "Uroradiology", q: "Cobra-head (adder-head) sign on Intravenous Pyelogram (IVP) indicates:", options: ["Ureterocele", "Horseshoe kidney", "Renal stone", "Bladder cancer"], ans: 0, exp: "Cystic dilatation of the distal intravesical ureter." },
      { t: "Uroradiology", q: "Flower-vase appearance of the ureters on IVP is seen in:", options: ["Horseshoe kidney", "Polycystic kidney", "Renal agenesis", "Hydronephrosis"], ans: 0, exp: "Inferior poles of both kidneys are fused across the midline." },
      { t: "Breast Imaging", q: "Gold standard screening modality for Breast Cancer in women aged > 40 years?", options: ["Mammography", "Ultrasound Breast", "CT Chest", "Thermography"], ans: 0, exp: "BIRADS score (0-6) standardizes mammography reporting." },
      { t: "Musculoskeletal", q: "Sunburst periosteal reaction and Codman's triangle on bone X-ray suggest:", options: ["Osteosarcoma", "Ewing's sarcoma", "Giant cell tumor", "Simple bone cyst"], ans: 0, exp: "Ewing's sarcoma shows an 'onion-skin' periosteal reaction." }
    ],
    6: [
      { t: "Contrast Media", q: "Most common severe adverse reaction to iodinated IV contrast media?", options: ["Anaphylactoid reaction / Contrast-Induced Nephropathy (CIN)", "Pulmonary embolism", "Bone fracture", "Hair loss"], ans: 0, exp: "Always check serum creatinine/eGFR before giving IV contrast; hydrate the patient." },
      { t: "Contrast Media", q: "Gadolinium-based MRI contrast in severe renal failure (eGFR < 30) risks:", options: ["Nephrogenic Systemic Fibrosis (NSF)", "Acute pancreatitis", "Stroke", "Hypoglycemia"], ans: 0, exp: "Macrocyclic gadolinium agents carry a much lower risk." },
      { t: "CT Physics", q: "Hounsfield Unit (HU) of pure Water on a CT scan is:", options: ["0 HU", "-1000 HU", "+1000 HU", "+50 HU"], ans: 0, exp: "Air is -1000 HU; Fat is -50 to -100 HU; Cortical bone is +1000 HU." },
      { t: "Ultrasound", q: "Acoustic shadowing behind an echogenic structure in the gallbladder on USG indicates:", options: ["Gallstone (calculus)", "Polyp", "Sludge", "Tumor"], ans: 0, exp: "Sludge and polyps do NOT cast a posterior acoustic shadow." },
      { t: "Nuclear Medicine", q: "Most commonly used radiotracer in PET-CT scanning for oncology?", options: ["18F-FDG (Fluorodeoxyglucose)", "Technetium-99m", "Iodine-131", "Thallium-201"], ans: 0, exp: "Accumulates in metabolically active malignant cells." }
    ],
    7: [
      { t: "Chest Radiology", q: "Boot-shaped heart (Coeur en sabot) on Chest X-ray is classic for:", options: ["Tetralogy of Fallot (TOF)", "PDA", "VSD", "ASD"], ans: 0, exp: "Due to right ventricular hypertrophy causing an upturned cardiac apex." },
      { t: "Chest Radiology", q: "Snowman (Figure-of-8) heart on Chest X-ray indicates:", options: ["TAPVC (Total Anomalous Pulmonary Venous Connection)", "TGA", "TOF", "Coarctation of aorta"], ans: 0, exp: "Egg-on-a-string appearance is seen in Transposition of Great Arteries (TGA)." },
      { t: "Chest Radiology", q: "Water-bottle heart appearance on Chest X-ray suggests:", options: ["Large Pericardial Effusion", "Mitral stenosis", "Tetralogy of Fallot", "Pneumothorax"], ans: 0, exp: "Symmetric globular enlargement of the cardiac silhouette." },
      { t: "Abdominal Radiology", q: "String of pearls sign on erect abdominal X-ray represents:", options: ["Small bowel obstruction (air trapped in valvulae conniventes)", "Gallstones", "Free air", "Renal calculi"], ans: 0, exp: "Gas bubbles trapped between fluid-filled folds of small intestine." },
      { t: "Interventional", q: "Seldinger technique is widely used in interventional radiology for:", options: ["Percutaneous vascular/catheter access (guidewire method)", "Taking chest X-rays", "Reading MRI", "Radiation shielding"], ans: 0, exp: "Needle puncture → guidewire insertion → needle removal → catheter placement." }
    ],
    8: [
      { t: "Radiotherapy", q: "Brachytherapy refers to radiation therapy where:", options: ["The radiation source is placed inside or directly next to the tumor", "Radiation comes from a machine far away", "Only chemotherapy is given", "Heat is used"], ans: 0, exp: "Commonly used in cervical cancer and prostate cancer." },
      { t: "Radiation Safety", q: "Most radiosensitive phase of the cell cycle?", options: ["G2 / M phase (Mitosis)", "S phase", "G0 phase", "Early G1 phase"], ans: 0, exp: "S phase is generally the most radioresistant phase." },
      { t: "Radiation Safety", q: "Standard personal dosimeter worn by radiology staff to measure cumulative radiation exposure?", options: ["TLD badge (Thermoluminescent Dosimeter)", "Stethoscope", "Pulse oximeter", "Thermometer"], ans: 0, exp: "Worn at chest level (or under the lead apron)." },
      { t: "Neuroradiology", q: "Ring-enhancing lesion in the brain on contrast CT/MRI can be remembered by 'MAGICAL DR', including:", options: ["Metastasis, Abscess, Glioblastoma, Toxoplasmosis", "Normal brain", "Migraine", "Simple concussion"], ans: 0, exp: "In India, Neurocysticercosis and Tuberculoma are very common causes." },
      { t: "Musculoskeletal", q: "Rugger-jersey spine on lateral X-ray is classically seen in:", options: ["Hyperparathyroidism (renal osteodystrophy)", "Osteoporosis", "Ankylosing spondylitis", "TB spine"], ans: 0, exp: "Alternating bands of sclerosis at vertebral endplates." }
    ],
    9: [
      { t: "Chest Radiology", q: "Ground-glass opacity (GGO) with crazy-paving pattern on HRCT Chest is classically seen in:", options: ["Pulmonary Alveolar Proteinosis (and viral pneumonia like COVID-19)", "Pneumothorax", "Simple asthma", "Pleural effusion"], ans: 0, exp: "Thickened interlobular septa superimposed on ground-glass opacities." },
      { t: "Vascular", q: "Gold standard investigation for diagnosing Aortic Dissection in a hemodynamically stable patient?", options: ["CT Angiography (CTA) of Chest/Abdomen", "Plain Chest X-ray", "ECG", "Ultrasound"], ans: 0, exp: "Bedside TEE (Transesophageal Echocardiography) is used in unstable patients." },
      { t: "Pediatric Radiology", q: "Target (doughnut) sign on abdominal ultrasound in an infant confirms:", options: ["Intussusception", "Appendicitis", "Pyloric stenosis", "Renal stone"], ans: 0, exp: "Telescoping of one bowel segment into another (typically ileocolic)." },
      { t: "Neuroradiology", q: "Dural tail sign on contrast-enhanced MRI brain is classic for:", options: ["Meningioma", "Glioblastoma", "Acoustic neuroma", "Pituitary adenoma"], ans: 0, exp: "Extra-axial, well-circumscribed, homogeneously enhancing tumor." },
      { t: "Radiation Safety", q: "Minimum lead apron thickness recommended for standard diagnostic fluoroscopy/radiology?", options: ["0.5 mm lead equivalent", "5 mm", "0.01 mm", "2 cm"], ans: 0, exp: "Attenuates over 95% of scattered X-rays." }
    ]
  };
}
