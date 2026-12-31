// =========================================
// MedVaid — KBC (Kon Banega Chatur) Mode
// =========================================

const KBC_STORAGE_KEY = 'medvaid_kbc_data';
const KBC_MAX_DAILY = 3; // 24 hr ma 3 var j rami sakase

// Demo Case Data (Tame ahiya tamara nava cases 2, 3, 4, 5 umeri shako cho)
const kbcCases = [
  {
    id: 1,
    title: "Case 1: Acute Chest Pain",
    caseText: `A 58-year-old male with a 15-year history of hypertension and diabetes mellitus presents to the Emergency Department with severe, crushing retrosternal chest pain radiating to the left arm and jaw for the past 45 minutes. He is diaphoretic, anxious, and complains of nausea. 
    
Vitals: BP 90/60 mmHg, Pulse 112/min, RR 24/min, SpO2 94% on room air. 
ECG shows ST-segment elevation in leads II, III, and aVF. Troponin-I is elevated.`,
    questions: [
      { q: "1. What is the most likely diagnosis?", options: ["Anterior wall MI", "Inferior wall MI", "Pericarditis", "Pulmonary Embolism"], ans: 1, hint: "Leads II, III, and aVF represent the inferior wall of the heart." },
      { q: "2. Which coronary artery is most commonly occluded in this condition?", options: ["LAD", "Left Circumflex", "Right Coronary Artery (RCA)", "Diagonal branch"], ans: 2, hint: "RCA supplies the inferior wall in most patients." },
      { q: "3. Which vital sign indicates hemodynamic instability here?", options: ["SpO2 94%", "BP 90/60 mmHg", "RR 24/min", "Pulse 112/min"], ans: 1, hint: "Low blood pressure (hypotension) is a key sign of shock." },
      { q: "4. Which immediate medication should be chewed by the patient?", options: ["Paracetamol", "Aspirin 300mg", "Metformin", "Amlodipine"], ans: 1, hint: "Antiplatelet therapy is the first-line immediate drug." },
      { q: "5. Which drug should generally be AVOIDED in right ventricular involvement?", options: ["Aspirin", "Heparin", "Nitrates", "Oxygen"], ans: 2, hint: "It reduces preload severely and can crash BP further." },
      { q: "6. Which cardiac biomarker rises first (within 2-4 hours)?", options: ["Troponin-I", "CK-MB", "Myoglobin", "LDH"], ans: 2, hint: "It is early rising but least specific." },
      { q: "7. Classic radiation of pain in this patient is to the:", options: ["Right shoulder", "Left arm and jaw", "Lower back", "Epigastrium only"], ans: 1, hint: "Read the first line of the case carefully." },
      { q: "8. Best definitive treatment if available within 90 minutes?", options: ["Primary PCI", "Oral Beta-blockers", "Thrombolysis", "Observation"], ans: 0, hint: "Direct opening of the blocked artery in Cath lab." },
      { q: "9. Which comorbidity is NOT mentioned in the patient's history?", options: ["Hypertension", "Diabetes Mellitus", "Bronchial Asthma", "None of these"], ans: 2, hint: "Check the first sentence of the case." },
      { q: "10. High-sensitivity Troponin-I is primarily a marker of:", options: ["Liver injury", "Myocardial necrosis", "Renal failure", "Lung infection"], ans: 1, hint: "It indicates heart muscle cell death." }
    ]
  },
  {
    id: 2,
    title: "Case 2: Sudden Breathlessness",
    caseText: `A 24-year-old female with a history of childhood allergies presents with acute onset of wheezing, chest tightness, and severe shortness of breath after exposure to dust and cold air. She speaks in short phrases and is using accessory muscles of respiration.

Vitals: Pulse 118/min, RR 30/min, BP 124/80 mmHg, SpO2 91% on room air.
Auscultation reveals diffuse bilateral expiratory rhonchi (wheezing).`,
    questions: [
      { q: "1. What is the most likely diagnosis?", options: ["Acute Bronchial Asthma", "Pneumothorax", "Pulmonary Edema", "COPD"], ans: 0, hint: "Young female with childhood allergies and bilateral wheezing." },
      { q: "2. Which first-line drug provides rapid bronchodilation?", options: ["Oral Prednisolone", "Nebulized Salbutamol (SABA)", "Montelukast", "Theophylline"], ans: 1, hint: "Short-acting beta-2 agonist is the immediate rescue inhaler." },
      { q: "3. Bilateral expiratory wheezing is caused by:", options: ["Fluid in alveoli", "Airway narrowing & bronchospasm", "Pleural effusion", "Collapsed lung"], ans: 1, hint: "Smooth muscles around the bronchi constrict." },
      { q: "4. Which finding indicates a SEVERE asthma attack here?", options: ["Age 24 years", "BP 124/80 mmHg", "Speaking in short phrases", "History of dust allergy"], ans: 2, hint: "Difficulty completing full sentences shows respiratory distress." },
      { q: "5. Which additional drug is used in acute severe asthma to reduce inflammation?", options: ["Systemic Corticosteroids", "Aspirin", "Antibiotics", "Antihistamines"], ans: 0, hint: "It prevents late-phase airway inflammation." },
      { q: "6. Which trigger is mentioned in this patient's case?", options: ["Smoking", "Dust and cold air", "Beta-blockers", "Heavy meal"], ans: 1, hint: "Check the first sentence of the case." },
      { q: "7. Target SpO2 to maintain in acute asthma management?", options: ["80-84%", "85-88%", "93-95% or above", "75-80%"], ans: 2, hint: "Adequate oxygenation prevents hypoxia." },
      { q: "8. Which ominous sign indicates impending respiratory arrest?", options: ["Loud wheezing", "Silent chest", "Tachycardia", "Coughing"], ans: 1, hint: "No air movement means no sound on auscultation." },
      { q: "9. Which drug class is CONTRAINDICATED in asthma patients?", options: ["Beta-2 agonists", "Non-selective Beta-blockers", "Corticosteroids", "Anticholinergics"], ans: 1, hint: "They can block beta-2 receptors and worsen bronchospasm." },
      { q: "10. Which test confirms reversible airflow obstruction after stabilization?", options: ["Spirometry (FEV1)", "Chest X-ray", "ECG", "Troponin-I"], ans: 0, hint: "Measures lung function before and after a bronchodilator." }
    ]
  },
  {
    id: 3,
    title: "Case 3: Fatigue & Weight Gain",
    caseText: `A 38-year-old female presents with a 6-month history of progressive fatigue, unexplained weight gain of 7 kg, constipation, dry skin, and severe cold intolerance. She also complains of hair fall and irregular heavy menstrual bleeding.

Vitals: Pulse 54/min, BP 136/92 mmHg, Temp 36.1°C.
Blood tests: TSH is 28 mIU/L (High), Free T4 is 0.4 ng/dL (Low).`,
    questions: [
      { q: "1. What is the most likely diagnosis?", options: ["Hyperthyroidism", "Primary Hypothyroidism", "Cushing's Syndrome", "Diabetes Mellitus"], ans: 1, hint: "High TSH with low Free T4 points to underactive thyroid." },
      { q: "2. What is the most common autoimmune cause of this condition?", options: ["Graves' disease", "Hashimoto's thyroiditis", "De Quervain's thyroiditis", "Subacute thyroiditis"], ans: 1, hint: "Associated with anti-TPO antibodies." },
      { q: "3. Which vital sign is characteristically low in this patient?", options: ["Blood pressure", "Pulse rate (Bradycardia)", "Weight", "TSH"], ans: 1, hint: "Slow metabolism leads to a slower heart rate." },
      { q: "4. What is the standard first-line treatment?", options: ["Methimazole", "Propylthiouracil", "Levothyroxine (T4)", "Radioactive Iodine"], ans: 2, hint: "Synthetic thyroid hormone replacement." },
      { q: "5. Best time to take Levothyroxine tablet?", options: ["After dinner", "Empty stomach in the morning", "With milk", "With iron supplements"], ans: 1, hint: "Food and minerals reduce its absorption." },
      { q: "6. Which menstrual abnormality is mentioned in this case?", options: ["Amenorrhea", "Irregular heavy bleeding", "Mid-cycle pain", "None"], ans: 1, hint: "Check the last line of the first paragraph." },
      { q: "7. Severe, life-threatening complication of untreated hypothyroidism?", options: ["Thyroid storm", "Myxedema coma", "DKA", "Addisonian crisis"], ans: 1, hint: "Presents with hypothermia, bradycardia, and altered sensorium." },
      { q: "8. Why is TSH elevated in Primary Hypothyroidism?", options: ["Pituitary tumor", "Loss of negative feedback from low T4", "Excess iodine", "Liver failure"], ans: 1, hint: "Low T4 stimulates the pituitary to secrete more TSH." },
      { q: "9. Which skin change is classic for this condition?", options: ["Warm & moist skin", "Dry & coarse skin", "Excessive sweating", "Hyperpigmentation"], ans: 1, hint: "Decreased sweat and sebaceous gland activity." },
      { q: "10. When should TSH be rechecked after starting treatment?", options: ["Next day", "1 week", "6-8 weeks", "1 year"], ans: 2, hint: "It takes several weeks for TSH to reach a new steady state." }
    ]
  },
  {
    id: 4,
    title: "Case 4: Fever with Right Lower Abdominal Pain",
    caseText: `A 21-year-old male presents with pain starting around the umbilicus 18 hours ago, which has now shifted to the right lower quadrant (right iliac fossa). He has nausea, two episodes of vomiting, and loss of appetite.

Vitals: Temp 100.8°F, Pulse 98/min, BP 118/76 mmHg.
Examination: Tenderness and guarding at McBurney's point. WBC count is 15,200/µL with neutrophilia.`,
    questions: [
      { q: "1. What is the most likely diagnosis?", options: ["Acute Cholecystitis", "Acute Appendicitis", "Renal Colic", "Peptic Ulcer"], ans: 1, hint: "Periumbilical pain shifting to right iliac fossa is classic." },
      { q: "2. Where is McBurney's point located?", options: ["Left upper quadrant", "Junction of lateral 1/3 and medial 2/3 from ASIS to umbilicus", "Below the right costal margin", "Suprapubic region"], ans: 1, hint: "Classic landmark in the right iliac fossa." },
      { q: "3. Which sign is positive when pain occurs in RIF on pressing the LIF?", options: ["Murphy's sign", "Rovsing's sign", "Psoas sign", "Obturator sign"], ans: 1, hint: "Palpating the left side pushes gas toward the inflamed appendix." },
      { q: "4. Which WBC finding is noted in this case?", options: ["Leukopenia", "Neutrophilia (Leukocytosis)", "Eosinophilia", "Lymphocytosis"], ans: 1, hint: "Acute bacterial inflammation increases neutrophils." },
      { q: "5. Initial imaging of choice in young adults/children?", options: ["Chest X-ray", "Abdominal Ultrasound (USG)", "MRI Brain", "Barium meal"], ans: 1, hint: "Safe, fast, and avoids radiation." },
      { q: "6. Most common scoring system used for diagnosing appendicitis?", options: ["Glasgow Coma Scale", "Alvarado Score", "APGAR Score", "Wells Score"], ans: 1, hint: "Uses mnemonic MANTRELS." },
      { q: "7. Standard definitive treatment for uncomplicated acute appendicitis?", options: ["Appendectomy", "High-fiber diet", "Laxatives", "Insulin"], ans: 0, hint: "Surgical removal of the inflamed appendix." },
      { q: "8. Which symptom typically appears FIRST in classic appendicitis?", options: ["Diarrhea", "Anorexia / Periumbilical pain", "Jaundice", "Hematuria"], ans: 1, hint: "Loss of appetite and central abdominal pain." },
      { q: "9. What is a serious complication of delayed treatment?", options: ["Perforation & Peritonitis", "Cataract", "Pneumonia", "Osteoporosis"], ans: 0, hint: "Rupture of the appendix spreads infection in the abdomen." },
      { q: "10. What is the temperature of the patient?", options: ["98.6°F", "100.8°F", "104.2°F", "96.0°F"], ans: 1, hint: "Check the vitals line in the case." }
    ]
  },
  {
    id: 5,
    title: "Case 5: High Fever & Joint Pain",
    caseText: `A 29-year-old male presents with a 4-day history of high-grade fever, severe headache, pain behind the eyes (retro-orbital pain), and intense muscle and joint pains. He also noticed tiny red spots (petechiae) on his arms today.

Vitals: Temp 102.6°F, Pulse 108/min, BP 102/70 mmHg.
Labs: Platelets 52,000/µL, Hematocrit (PCV) rising, NS1 Antigen is Positive.`,
    questions: [
      { q: "1. What is the most likely diagnosis?", options: ["Malaria", "Dengue Fever", "Typhoid Fever", "Tuberculosis"], ans: 1, hint: "NS1 positive with retro-orbital pain and low platelets." },
      { q: "2. Which mosquito transmits this virus?", options: ["Female Anopheles", "Aedes aegypti", "Culex", "Sandfly"], ans: 1, hint: "Day-biting mosquito that breeds in clean stagnant water." },
      { q: "3. Which antipyretic is SAFE to give for fever here?", options: ["Aspirin", "Ibuprofen", "Paracetamol", "Diclofenac"], ans: 2, hint: "Avoid NSAIDs because they increase bleeding risk." },
      { q: "4. Tiny red spots on the skin caused by bleeding are called:", options: ["Petechiae", "Wheals", "Vesicles", "Pustules"], ans: 0, hint: "Indicates low platelet count (thrombocytopenia)." },
      { q: "5. Which lab finding indicates plasma leakage?", options: ["Low WBC", "Rising Hematocrit (PCV)", "Low Glucose", "High Sodium"], ans: 1, hint: "Fluid leaves vessels, concentrating red blood cells." },
      { q: "6. Classic pain behind the eyes is termed:", options: ["Photophobia", "Retro-orbital pain", "Diplopia", "Ptosis"], ans: 1, hint: "Mentioned directly in the first paragraph." },
      { q: "7. Which phase of dengue is associated with plasma leakage and shock?", options: ["Febrile phase", "Critical phase", "Recovery phase", "Prodromal phase"], ans: 1, hint: "Usually occurs around day 3-7 when fever drops." },
      { q: "8. Cornerstone of management in Dengue fever?", options: ["Oral/IV Fluid therapy & monitoring", "Routine antibiotics", "Steroids", "Surgery"], ans: 0, hint: "Hydration maintains blood pressure and organ perfusion." },
      { q: "9. What is the patient's platelet count in this case?", options: ["150,000/µL", "52,000/µL", "12,000/µL", "250,000/µL"], ans: 1, hint: "Check the Labs line." },
      { q: "10. Dengue virus belongs to which family?", options: ["Flaviviridae", "Retroviridae", "Herpesviridae", "Orthomyxoviridae"], ans: 0, hint: "Same family as Zika and Yellow fever viruses." }
    ]
  },
  {
    id: 6,
    title: 'Case 6: Polyuria & Altered Sensorium',
    caseText: `A 19-year-old female with Type 1 Diabetes Mellitus presents to the emergency department with nausea, vomiting, abdominal pain, and deep rapid breathing for 1 day. She missed her insulin doses for 2 days.

Vitals: Pulse 124/min, BP 96/60 mmHg, RR 32/min (deep, sighing), Temp 98.4°F
Labs: Blood glucose 480 mg/dL, Arterial pH 7.18, Urine ketones +++`,
    questions: [
      { q: "1. What is the most likely diagnosis?", o: ["Diabetic Ketoacidosis (DKA)", "Hypoglycemic coma", "HONK / HHS", "Uremic encephalopathy"], a: 0 },
      { q: "2. What is the name of the deep, rapid breathing pattern seen here?", o: ["Cheyne-Stokes respiration", "Kussmaul respiration", "Biot's respiration", "Apneustic breathing"], a: 1 },
      { q: "3. Which is the FIRST priority in emergency management?", o: ["IV Regular Insulin bolus", "IV Sodium Bicarbonate", "IV 0.9% Normal Saline (Fluid resuscitation)", "Oral Glucose"], a: 2 },
      { q: "4. Which electrolyte must be checked closely before starting insulin?", o: ["Calcium", "Magnesium", "Potassium", "Chloride"], a: 2 },
      { q: "5. What characteristic breath odor is commonly noted in this patient?", o: ["Fishy odor", "Fruity (acetone) odor", "Ammonia odor", "Fecal odor"], a: 1 },
      { q: "6. Which type of insulin is preferred for continuous IV infusion?", o: ["Glargine", "NPH", "Regular insulin", "Detemir"], a: 2 },
      { q: "7. Arterial pH of 7.18 indicates what acid-base disturbance?", o: ["Metabolic acidosis", "Metabolic alkalosis", "Respiratory alkalosis", "Normal pH"], a: 0 },
      { q: "8. What is the patient's blood glucose level on presentation?", o: ["280 mg/dL", "380 mg/dL", "480 mg/dL", "580 mg/dL"], a: 2 },
      { q: "9. Which serious complication can occur if blood glucose drops too rapidly in young patients?", o: ["Cerebral edema", "Pulmonary embolism", "Myocardial infarction", "Acute pancreatitis"], a: 0 },
      { q: "10. Which precipitating factor is mentioned in this case?", o: ["High-salt diet", "Missed insulin doses", "Heavy exercise", "Antibiotic allergy"], a: 1 }
    ]
  },
  {
    id: 7,
    title: 'Case 7: Headache, Fever & Neck Stiffness',
    caseText: `A 22-year-old college student presents with severe headache, high-grade fever, photophobia, and vomiting for 24 hours. He appears drowsy and confused.

Vitals: Temp 103°F, Pulse 116/min, BP 110/70 mmHg, RR 22/min
Examination: Marked neck stiffness (nuchal rigidity) and positive Kernig's sign.`,
    questions: [
      { q: "1. What is the most likely diagnosis?", o: ["Migraine", "Acute Bacterial Meningitis", "Tension headache", "Cluster headache"], a: 1 },
      { q: "2. Which classic triad is seen in this condition?", o: ["Fever, headache, neck stiffness", "Fever, cough, weight loss", "Pain, pallor, pulselessness", "Jaundice, fever, RUQ pain"], a: 0 },
      { q: "3. Which diagnostic test confirms the diagnosis?", o: ["Chest X-ray", "Lumbar puncture (CSF analysis)", "ECG", "Sputum AFB"], a: 1 },
      { q: "4. In bacterial meningitis, CSF typically shows:", o: ["Low neutrophils & high glucose", "High neutrophils & low glucose", "Normal WBC & high glucose", "Clear fluid with high glucose"], a: 1 },
      { q: "5. Positive Kernig's sign means pain/resistance on:", o: ["Neck rotation", "Extending the knee with hip flexed at 90°", "Deep inspiration", "Abdominal palpation"], a: 1 },
      { q: "6. Which sign involves involuntary flexion of the hips/knees when the neck is flexed?", o: ["Murphy's sign", "Brudzinski's sign", "Trousseau's sign", "Babinski's sign"], a: 1 },
      { q: "7. Which sensitivity to light is present in this patient?", o: ["Diplopia", "Photophobia", "Nyctalopia", "Myopia"], a: 1 },
      { q: "8. What is the most common bacterial cause in young adults living in hostels?", o: ["E. coli", "Neisseria meningitidis", "Clostridium tetani", "Salmonella typhi"], a: 1 },
      { q: "9. Which imaging is done before LP if raised intracranial pressure or focal deficit is suspected?", o: ["Abdominal USG", "Non-contrast CT Head", "X-ray Skull", "Barium swallow"], a: 1 },
      { q: "10. What is the patient's temperature?", o: ["100°F", "101°F", "102°F", "103°F"], a: 3 }
    ]
  },
  {
    id: 8,
    title: 'Case 8: Yellowish Eyes & Upper Abdominal Pain',
    caseText: `A 45-year-old obese female presents with severe right upper quadrant (RUQ) pain radiating to the right scapular region for 6 hours, associated with fever, chills, and yellowish discoloration of the eyes.

Vitals: Temp 102.2°F, Pulse 110/min, BP 104/68 mmHg, RR 22/min
Examination: Deep tenderness in RUQ with arrest of inspiration on palpation.`,
    questions: [
      { q: "1. What is the most likely diagnosis?", o: ["Acute Cholangitis", "Acute Gastritis", "Peptic Ulcer Disease", "Acute Appendicitis"], a: 0 },
      { q: "2. Fever, jaundice, and RUQ pain together form which classic triad?", o: ["Beck's triad", "Charcot's triad", "Virchow's triad", "Cushing's triad"], a: 1 },
      { q: "3. Which sign shows arrest of inspiration during RUQ palpation?", o: ["McBurney's sign", "Murphy's sign", "Rovsing's sign", "Psoas sign"], a: 1 },
      { q: "4. Adding altered mental status and shock to Charcot's triad is called:", o: ["Reynold's pentad", "Saint's triad", "Courvoisier's law", "Whipple's triad"], a: 0 },
      { q: "5. Which is the initial imaging modality of choice for suspected biliary stones?", o: ["Chest X-ray", "Ultrasound (USG) Abdomen", "Barium meal", "MRI Brain"], a: 1 },
      { q: "6. Classic radiation of biliary colic/cholecystitis pain goes to:", o: ["Left groin", "Right scapula / tip of right shoulder", "Left arm", "Umbilicus"], a: 1 },
      { q: "7. Which organism is most commonly implicated in ascending cholangitis?", o: ["E. coli", "Staphylococcus aureus", "Streptococcus pyogenes", "Mycobacterium tuberculosis"], a: 0 },
      { q: "8. First-line urgent biliary decompression procedure is:", o: ["ERCP", "Appendectomy", "Gastrectomy", "Splenectomy"], a: 0 },
      { q: "9. Which vital sign indicates fever in this patient?", o: ["Temp 102.2°F", "BP 104/68 mmHg", "RR 22/min", "Pulse 110/min"], a: 0 },
      { q: "10. Standard definitive surgery after stabilizing acute cholecystitis is:", o: ["Laparoscopic cholecystectomy", "Open nephrectomy", "Thyroidectomy", "Hernioplasty"], a: 0 }
    ]
  },
  {
    id: 9,
    title: 'Case 9: High BP & Headache in Late Pregnancy',
    caseText: `A 26-year-old primigravida at 34 weeks of gestation presents with severe headache, blurred vision, and epigastric pain for 4 hours. She has swelling over both feet and face.

Vitals: BP 164/112 mmHg, Pulse 94/min, RR 20/min
Labs: Urine dipstick shows Protein +++.`,
    questions: [
      { q: "1. What is the most likely diagnosis?", o: ["Gestational Diabetes", "Severe Pre-eclampsia", "Placenta Previa", "Hyperemesis Gravidarum"], a: 1 },
      { q: "2. Which drug is the drug of choice to prevent seizures (eclampsia) in this patient?", o: ["Phenytoin", "Diazepam", "Magnesium Sulfate (MgSO4)", "Phenobarbitone"], a: 2 },
      { q: "3. Which sign must be monitored closely to detect MgSO4 toxicity?", o: ["Patellar (knee-jerk) reflex & respiratory rate", "Pupil size", "Bowel sounds", "Skin turgor"], a: 0 },
      { q: "4. What is the antidote for Magnesium Sulfate toxicity?", o: ["Naloxone", "Calcium gluconate", "Atropine", "Protamine sulfate"], a: 1 },
      { q: "5. Which antihypertensive is commonly used safely in acute severe pregnancy hypertension?", o: ["ACE inhibitors (Enalapril)", "Labetalol", "ARBs (Losartan)", "Warfarin"], a: 1 },
      { q: "6. What is the patient's blood pressure on presentation?", o: ["140/90 mmHg", "150/100 mmHg", "164/112 mmHg", "180/120 mmHg"], a: 2 },
      { q: "7. Which triad characterizes HELLP syndrome?", o: ["Hemolysis, Elevated Liver enzymes, Low Platelets", "Headache, Edema, Low Protein", "Hypertension, Eclampsia, Low Potassium", "Hematuria, Enuresis, Low Pressure"], a: 0 },
      { q: "8. Pre-eclampsia is classically defined as new-onset hypertension and proteinuria after:", o: ["8 weeks", "12 weeks", "20 weeks", "36 weeks"], a: 2 },
      { q: "9. Which visual symptom is reported by the patient?", o: ["Color blindness", "Blurred vision", "Night blindness", "Ptosis"], a: 1 },
      { q: "10. What is the only definitive cure for severe pre-eclampsia?", o: ["High-salt diet", "Delivery of the baby and placenta", "Long-term bed rest only", "IV Antibiotics"], a: 1 }
    ]
  },
  {
    id: 10,
    title: 'Case 10: Barking Cough in a Toddler',
    caseText: `A 2-year-old boy is brought to the ER at night with a loud 'barking' cough, hoarseness of voice, and noisy breathing (inspiratory stridor) that worsens when he cries. He had a mild cold for 2 days.

Vitals: Temp 100.4°F, Pulse 128/min, RR 34/min, SpO2 94% on room air
Examination: Mild suprasternal retractions; no drooling.`,
    questions: [
      { q: "1. What is the most likely diagnosis?", o: ["Croup (Laryngotracheobronchitis)", "Bronchial Asthma", "Foreign body aspiration", "Pneumonia"], a: 0 },
      { q: "2. Which virus is the most common cause of Croup?", o: ["Parainfluenza virus", "Rotavirus", "Hepatitis A virus", "Varicella-zoster virus"], a: 0 },
      { q: "3. Which classic finding is seen on an AP neck X-ray in Croup?", o: ["Thumb sign", "Steeple sign", "Boot-shaped heart", "Double bubble sign"], a: 1 },
      { q: "4. Which noisy breathing sound is classic for upper airway obstruction in Croup?", o: ["Wheeze", "Inspiratory stridor", "Crackles", "Pleural rub"], a: 1 },
      { q: "5. Which corticosteroid is the cornerstone of treatment for Croup?", o: ["Dexamethasone", "Insulin", "Furosemide", "Metformin"], a: 0 },
      { q: "6. In moderate-to-severe Croup with stridor at rest, which nebulized drug gives rapid relief?", o: ["Nebulized Epinephrine", "Nebulized Saline only", "Nebulized Atropine", "Oral Aspirin"], a: 0 },
      { q: "7. Which serious bacterial condition must be differentiated by drooling, high fever, and tripod position?", o: ["Acute Epiglottitis", "Allergic Rhinitis", "Otitis Media", "Measles"], a: 0 },
      { q: "8. What is the child's oxygen saturation (SpO2) on room air?", o: ["88%", "91%", "94%", "99%"], a: 2 },
      { q: "9. Which characteristic cough is described in this case?", o: ["Whooping cough", "Barking cough", "Productive rusty cough", "Hemoptysis"], a: 1 },
      { q: "10. Which simple measure helps keep the child calm and reduces stridor worsening?", o: ["Keep the child comfortable with parents & avoid unnecessary agitation", "Forceful throat examination with tongue depressor", "Ice-cold water bath", "Chest physiotherapy"], a: 0 }
    ]
  }
  
  
  
];

// Save / Load KBC progress & 24 hr limit
function getKbcData() {
  let d = JSON.parse(localStorage.getItem(KBC_STORAGE_KEY));
  if (!d) {
    d = { unlockedLevel: 1, completedLevels: [], playsToday: 0, lastReset: Date.now() };
  }
  // 24 hr reset check
  if (Date.now() - d.lastReset > 24 * 60 * 60 * 1000) {
    d.playsToday = 0;
    d.lastReset = Date.now();
    saveKbcData(d);
  }
  return d;
}

function saveKbcData(d) {
  localStorage.setItem(KBC_STORAGE_KEY, JSON.stringify(d));
}

// Active Game State
let kbcState = {
  caseObj: null,
  currentQ: 0,
  userAnswers: [],
  lifelines: { fifty: false, extraTime: false, skip: false, hint: false },
  hiddenOptions: {},
  timer: null,
  timeLeft: 0
};

// 1. Open KBC Level Map Screen (With Custom Background Image & Zig-Zag Positions)
function openKbcMenu() {
  const data = getKbcData();
  const leftPlays = KBC_MAX_DAILY - data.playsToday;
  let old = document.getElementById('kbcModal');
  if (old) old.remove();

  const modal = document.createElement('div');
  modal.id = 'kbcModal';
  modal.style.cssText = `
    position:fixed; top:0; left:0; width:100%; height:100%;
    background:#0b132b; color:#fff; z-index:9999; overflow-y:auto;
    font-family:sans-serif; padding:12px; box-sizing:border-box;
  `;

// Automatic badha cases (koi positions array nahi!)
let levelsHtml = `
  <div style="display:grid; grid-template-columns: repeat(2, 1fr); gap:16px; padding:16px; overflow-y:auto; max-height:70vh;">
    ${kbcCases.map((c) => {
      const i = c.id;
      const isUnlocked = i <= data.unlockedLevel;
      const isDone = data.completedLevels.includes(i);

      const bgStyle = isDone
        ? 'background:rgba(22, 163, 74, 0.85); border:2px solid #4ade80;'
        : isUnlocked
        ? 'background:rgba(2, 132, 199, 0.45); border:2px solid #38bdf8;'
        : 'background:rgba(30, 41, 59, 0.7); border:2px solid #475569; opacity:0.6;';

      return `
        <button ${!isUnlocked ? 'disabled' : `onclick="startKbcCase(${i})"`}
          style="display:flex; flex-direction:column; align-items:center; justify-content:center; padding:18px 10px; border-radius:16px; color:#fff; cursor:pointer; ${bgStyle}">
          <span style="font-size:24px; font-weight:bold;">${i}</span>
          <span style="font-size:12px; margin-top:4px;">${isDone ? '✅ Done' : isUnlocked ? '▶ Play' : '🔒 Lock'}</span>
        </button>
      `;
    }).join('')}
  </div>
`;

    


  modal.innerHTML = `
    <div style="max-width:420px; margin:0 auto;">
      <!-- Top Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <button onclick="document.getElementById('kbcModal').remove()" style="background:#1e293b; color:#38bdf8; border:1px solid #38bdf8; padding:6px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">← Back</button>
        <div style="background:#1e293b; padding:6px 12px; border-radius:8px; font-size:12px; color:#facc15;">
          Attempts left (24h): <b>${leftPlays}/3</b>
        </div>
      </div>

      <h2 style="text-align:center; color:#38bdf8; margin:4px 0; font-size:19px;">🏆 KBC (Kon Banega Chatur)</h2>
      <p style="text-align:center; font-size:11.5px; color:#cbd5e1; margin:0 0 10px;">
        Reward per completed case: <b style="color:#facc15;">100 Coins</b> &amp; <b style="color:#38bdf8;">25 Diamonds</b>
      </p>

      <!-- Custom Background Map Container -->
      <div style="position:relative; width:100%; aspect-ratio:3/4; background:url('kbc_bg.png') center/cover no-repeat; border:2px solid #38bdf8; border-radius:16px; overflow:hidden; box-shadow:0 8px 25px rgba(0,0,0,0.6);">
        ${levelsHtml}
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// 2. Start Reading Phase (5 Min)
// Extra 1 Chance kharidva mate (30 Diamonds)
function buyExtraKbcChance() {
  if (typeof diamonds === 'undefined' || diamonds < 30) {
    alert("Tamari pase 30 Diamonds nathi!");
    return;
  }
  if (confirm("30 Diamonds kharch kari ne 1 Extra Chance levi che?")) {
    diamonds -= 30;
    const data = getKbcData();
    data.playsToday = Math.max(0, data.playsToday - 1);
    saveKbcData(data);
    if (typeof saveEconomy === 'function') saveEconomy();
    if (typeof ui === 'function') ui();
    alert("🎉 1 Extra Chance mali gai che!");
    openKbcMenu();
  }
}

// Case complete karya vagar seedho unlock karva mate (100 Diamonds)
function unlockKbcCaseWithDiamonds(caseId) {
  if (typeof diamonds === 'undefined' || diamonds < 100) {
    alert("Aa case unlock karva mate 100 Diamonds joie!");
    return;
  }
  if (confirm(`Case ${caseId} ne seedho kholva mate 100 Diamonds kharch karva che?`)) {
    diamonds -= 100;
    const data = getKbcData();
    if (data.unlockedLevel < caseId) data.unlockedLevel = caseId;
    saveKbcData(data);
    if (typeof saveEconomy === 'function') saveEconomy();
    if (typeof ui === 'function') ui();
    alert(`🔓 Case ${caseId} unlock thai gayo che!`);
    openKbcMenu();
  }
}

function startKbcCase(caseId) {
  const data = getKbcData();
    if (data.playsToday >= KBC_MAX_DAILY) {
    if (confirm("24 hr ni 3 chances puri thai gai che!\nShu tamare 30 Diamonds aapi ne 1 Extra Chance levi che?")) {
      buyExtraKbcChance();
    }
    return;
  }
  
  const caseObj = kbcCases.find(c => c.id === caseId);
  if (!caseObj) return;

  // Count attempt
  data.playsToday++;
  saveKbcData(data);

  kbcState = {
    caseObj,
    currentQ: 0,
    userAnswers: new Array(caseObj.questions.length).fill(null),
    lifelines: { fifty: false, extraTime: false, skip: false, hint: false },
    hiddenOptions: {},
    timer: null,
    timeLeft: 300 // 5 minutes
  };

  renderKbcReadingScreen();
}

function renderKbcReadingScreen() {
  const modal = document.getElementById('kbcModal');
  clearInterval(kbcState.timer);

  modal.innerHTML = `
    <div style="max-width:450px; margin:0 auto;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <h3 style="margin:0; color:#38bdf8;">${kbcState.caseObj.title}</h3>
        <div id="kbcTimerBox" style="background:#dc2626; padding:5px 10px; border-radius:8px; font-weight:bold; font-size:14px;">05:00</div>
      </div>

      <div style="background:#1e293b; border:1px solid #38bdf8; border-radius:12px; padding:15px; font-size:14px; line-height:1.6; white-space:pre-line; color:#f1f5f9;">
        ${kbcState.caseObj.caseText}
      </div>

      <p style="font-size:12px; color:#94a3b8; text-align:center; margin:12px 0;">
        Read the case carefully. You have 5 minutes. After that, 10 questions will appear.
      </p>

      <button onclick="startKbcQuestions()" style="width:100%; padding:12px; background:#38bdf8; color:#0f172a; border:none; border-radius:10px; font-weight:bold; font-size:16px;">
        Next → Start Questions
      </button>
    </div>
  `;

  kbcState.timer = setInterval(() => {
    kbcState.timeLeft--;
    updateTimerUI();
    if (kbcState.timeLeft <= 0) {
      clearInterval(kbcState.timer);
      startKbcQuestions();
    }
  }, 1000);
}

function updateTimerUI() {
  const box = document.getElementById('kbcTimerBox');
  if (!box) return;
  const m = String(Math.floor(kbcState.timeLeft / 60)).padStart(2, '0');
  const s = String(kbcState.timeLeft % 60).padStart(2, '0');
  box.innerText = `${m}:${s}`;
}

// 3. Questions Phase (Permanent Case on Top + 10 Qs)
function startKbcQuestions() {
  clearInterval(kbcState.timer);
  kbcState.timeLeft = 60; // 1 min per question
  renderKbcQuestionScreen();
}

function renderKbcQuestionScreen() {
  const modal = document.getElementById('kbcModal');
  const qIndex = kbcState.currentQ;
  const qObj = kbcState.caseObj.questions[qIndex];
  const hidden = kbcState.hiddenOptions[qIndex] || [];
  const selected = kbcState.userAnswers[qIndex];

  clearInterval(kbcState.timer);
  if (kbcState.timeLeft <= 0) kbcState.timeLeft = 60;

  let optionsHtml = qObj.options.map((opt, idx) => {
    if (hidden.includes(idx)) {
      return `<div style="padding:10px; margin:6px 0; border-radius:8px; background:#0f172a; color:#475569; border:1px dashed #334155;">— Removed (50-50) —</div>`;
    }
    const isSel = selected === idx;
    return `
      <div onclick="selectKbcOption(${idx})"
        style="padding:11px; margin:7px 0; border-radius:8px; cursor:pointer;
        background:${isSel ? '#0284c7' : '#1e293b'};
        border:1px solid ${isSel ? '#7dd3fc' : '#475569'}; font-size:14px;">
        <b>${['A','B','C','D'][idx]}.</b> ${opt}
      </div>
    `;
  }).join('');

  modal.innerHTML = `
    <div style="max-width:450px; margin:0 auto;">
      <!-- Top Bar -->
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span style="font-size:13px; color:#facc15;"><b>Q ${qIndex + 1} / ${kbcState.caseObj.questions.length}</b></span>
        <div id="kbcTimerBox" style="background:#dc2626; padding:4px 10px; border-radius:8px; font-weight:bold; font-size:13px;">01:00</div>
      </div>

      <!-- PERMANENT CASE BOX -->
      <div style="background:#1e293b; border:1px solid #38bdf8; border-radius:10px; padding:10px; font-size:12px; line-height:1.4; max-height:140px; overflow-y:auto; white-space:pre-line; color:#cbd5e1; margin-bottom:10px;">
        <b style="color:#38bdf8;">${kbcState.caseObj.title}:</b>\n${kbcState.caseObj.caseText}
      </div>

      <!-- 4 LIFELINES -->
      <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-bottom:10px;">
        <button onclick="useLifeline('fifty')" ${kbcState.lifelines.fifty ? 'disabled' : ''} style="padding:6px 2px; font-size:11px; border-radius:6px; border:none; background:${kbcState.lifelines.fifty ? '#334155' : '#f59e0b'}; color:#000; font-weight:bold;">50-50</button>
        <button onclick="useLifeline('extraTime')" ${kbcState.lifelines.extraTime ? 'disabled' : ''} style="padding:6px 2px; font-size:11px; border-radius:6px; border:none; background:${kbcState.lifelines.extraTime ? '#334155' : '#10b981'}; color:#000; font-weight:bold;">+1 Min</button>
        <button onclick="useLifeline('skip')" ${kbcState.lifelines.skip ? 'disabled' : ''} style="padding:6px 2px; font-size:11px; border-radius:6px; border:none; background:${kbcState.lifelines.skip ? '#334155' : '#38bdf8'}; color:#000; font-weight:bold;">Skip</button>
        <button onclick="useLifeline('hint')" ${kbcState.lifelines.hint ? 'disabled' : ''} style="padding:6px 2px; font-size:11px; border-radius:6px; border:none; background:${kbcState.lifelines.hint ? '#334155' : '#a855f7'}; color:#fff; font-weight:bold;">Hint</button>
      </div>

      <!-- QUESTION & OPTIONS -->
      <div style="background:#0f172a; border:1px solid #475569; border-radius:10px; padding:12px;">
        <div style="font-size:14.5px; font-weight:bold; margin-bottom:8px;">${qObj.q}</div>
        ${optionsHtml}
      </div>

      <!-- BACK / NEXT / SUBMIT -->
      <div style="display:flex; gap:10px; margin-top:12px;">
        <button onclick="prevKbcQ()" ${qIndex === 0 ? 'disabled' : ''} style="flex:1; padding:10px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff; font-weight:bold;">← Back</button>
        ${qIndex < kbcState.caseObj.questions.length - 1
          ? `<button onclick="nextKbcQ()" style="flex:1; padding:10px; border-radius:8px; border:none; background:#38bdf8; color:#0f172a; font-weight:bold;">Next →</button>`
          : `<button onclick="submitKbcCase()" style="flex:1; padding:10px; border-radius:8px; border:none; background:#22c55e; color:#0f172a; font-weight:bold;">Submit Case ✅</button>`
        }
      </div>
    </div>
  `;

  updateTimerUI();
  kbcState.timer = setInterval(() => {
    kbcState.timeLeft--;
    updateTimerUI();
    if (kbcState.timeLeft <= 0) {
      clearInterval(kbcState.timer);
      if (kbcState.currentQ < kbcState.caseObj.questions.length - 1) {
        nextKbcQ();
      } else {
        submitKbcCase();
      }
    }
  }, 1000);
}

function selectKbcOption(idx) {
  kbcState.userAnswers[kbcState.currentQ] = idx;
  renderKbcQuestionScreen();
}

function prevKbcQ() {
  if (kbcState.currentQ > 0) {
    kbcState.currentQ--;
    kbcState.timeLeft = 60;
    renderKbcQuestionScreen();
  }
}

function nextKbcQ() {
  if (kbcState.currentQ < kbcState.caseObj.questions.length - 1) {
    kbcState.currentQ++;
    kbcState.timeLeft = 60;
    renderKbcQuestionScreen();
  }
}

// 4. Lifelines (1 time use each)
function useLifeline(type) {
  if (kbcState.lifelines[type]) return;
  kbcState.lifelines[type] = true;

  const qIndex = kbcState.currentQ;
  const qObj = kbcState.caseObj.questions[qIndex];

  if (type === 'fifty') {
    const wrong = [0,1,2,3].filter(i => i !== qObj.ans);
    kbcState.hiddenOptions[qIndex] = wrong.slice(0, 2);
  } else if (type === 'extraTime') {
    kbcState.timeLeft += 60;
  } else if (type === 'hint') {
    alert("💡 HINT:\n" + (qObj.hint || "Read the case carefully."));
  } else if (type === 'skip') {
    if (qIndex < kbcState.caseObj.questions.length - 1) {
      kbcState.currentQ++;
      kbcState.timeLeft = 60;
    } else {
      alert("Aa last question che, have Submit button dabavo.");
    }
  }
  renderKbcQuestionScreen();
}

// 5. Submit & Final Result (No editing after submit)
function submitKbcCase() {
  clearInterval(kbcState.timer);
  const qs = kbcState.caseObj.questions;
  let correct = 0;

  let reviewHtml = qs.map((q, i) => {
    const userAns = kbcState.userAnswers[i];
    const isRight = userAns === q.ans;
    if (isRight) correct++;
    return `
      <div style="background:#1e293b; padding:10px; border-radius:8px; margin-bottom:8px; border-left:4px solid ${isRight ? '#22c55e' : '#ef4444'}; font-size:12.5px;">
        <b>${q.q}</b><br>
        Your Answer: <span style="color:${isRight ? '#4ade80' : '#f87171'};">${userAns !== null ? q.options[userAns] : 'Not Answered'}</span><br>
        Correct Answer: <span style="color:#4ade80;">${q.options[q.ans]}</span>
      </div>
    `;
  }).join('');

  // Unlock next case & give reward (100 Coins + 25 Diamonds)
  const data = getKbcData();
  const cId = kbcState.caseObj.id;
  let rewardMsg = '';
  if (!data.completedLevels.includes(cId)) {
    data.completedLevels.push(cId);
    if (data.unlockedLevel <= cId) data.unlockedLevel = cId + 1;
    saveKbcData(data);

    // Add to main game coins & diamonds if available
    if (typeof coins !== 'undefined') coins += 100;
    if (typeof diamonds !== 'undefined') diamonds += 25;
    if (typeof saveEconomy === 'function') saveEconomy();
    if (typeof ui === 'function') ui();
    rewardMsg = `<div style="background:#14532d; color:#86efac; padding:10px; border-radius:8px; text-align:center; margin-bottom:10px; font-weight:bold;">🎉 Case Complete! Reward: +100 Coins & +25 Diamonds!</div>`;
  }

  const modal = document.getElementById('kbcModal');
  modal.innerHTML = `
    <div style="max-width:450px; margin:0 auto;">
      <h2 style="text-align:center; color:#38bdf8;">📊 KBC Final Result</h2>
      <div style="text-align:center; font-size:20px; margin-bottom:10px;">
        Score: <b style="color:#4ade80;">${correct}</b> / ${qs.length}
      </div>
      ${rewardMsg}
      <div style="max-height:55vh; overflow-y:auto;">${reviewHtml}</div>
      <button onclick="openKbcMenu()" style="width:100%; margin-top:12px; padding:12px; background:#38bdf8; color:#0f172a; border:none; border-radius:10px; font-weight:bold; font-size:15px;">
        ← Back to KBC Levels
      </button>
    </div>
  `;
}
