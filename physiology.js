if (typeof timedSubjects !== 'undefined') {
  if (!timedSubjects["Physiology"]) timedSubjects["Physiology"] = {};

  // Physiology Level 4
  timedSubjects["Physiology"][4] = [
    {t:"Physiology (Lvl 4)", q:"Which wave of the JVP (jugular venous pulse) is caused by atrial contraction?", o:["a wave","c wave","v wave","x descent"], c:0, e:"The 'a wave' corresponds to right atrial contraction and is absent in atrial fibrillation."},
    {t:"Physiology (Lvl 4)", q:"Where is the primary site of bicarbonate (HCO3-) reabsorption in the nephron?", o:["Proximal convoluted tubule (PCT)","Loop of Henle","Distal convoluted tubule","Collecting duct"], c:0, e:"Approximately 80–90% of filtered bicarbonate is reabsorbed in the PCT."},
    {t:"Physiology (Lvl 4)", q:"Which respiratory center is primarily responsible for the basic rhythm of breathing?", o:["Pneumotaxic center","Apneustic center","Dorsal respiratory group (DRG)","Central chemoreceptors"], c:2, e:"The DRG in the medulla generates the basic inspiratory rhythm."},
    {t:"Physiology (Lvl 4)", q:"Which hormone is released from the heart in response to atrial stretch and promotes sodium excretion?", o:["Aldosterone","ADH","Atrial natriuretic peptide (ANP)","Renin"], c:2, e:"ANP causes vasodilation and natriuresis to lower blood volume and pressure."},
    {t:"Physiology (Lvl 4)", q:"Which phase of the cardiac cycle produces the first heart sound (S1)?", o:["Closure of semilunar valves","Closure of AV valves","Rapid ventricular filling","Atrial systole"], c:1, e:"S1 ('lub') is produced by the closure of the mitral and tricuspid (AV) valves."}
  ];

  // Physiology Level 5
  timedSubjects["Physiology"][5] = [
    {t:"Physiology (Lvl 5)", q:"Which cells in the pancreas secrete Glucagon?", o:["Beta cells","Alpha cells","Delta cells","F (PP) cells"], c:1, e:"Alpha cells secrete glucagon, beta cells secrete insulin, and delta cells secrete somatostatin."},
    {t:"Physiology (Lvl 5)", q:"The 'Frank-Starling law' of the heart states that stroke volume increases in response to an increase in:", o:["Afterload","Heart rate","End-diastolic volume (preload)","Vagal tone"], c:2, e:"Greater stretch of myocardial fibers (preload) leads to a more forceful contraction."},
    {t:"Physiology (Lvl 5)", q:"Which segment of the nephron is known as the 'diluting segment' because it is impermeable to water?", o:["Thin descending limb of Henle","Thick ascending limb of Henle","Proximal convoluted tubule","Collecting duct"], c:1, e:"The thick ascending limb actively reabsorbs Na-K-2Cl but is impermeable to water."},
    {t:"Physiology (Lvl 5)", q:"Which cranial nerve carries the afferent (sensory) limb of the carotid sinus baroreceptor reflex?", o:["Vagus nerve (CN X)","Glossopharyngeal nerve (CN IX)","Hypoglossal nerve (CN XII)","Accessory nerve (CN XI)"], c:1, e:"CN IX carries carotid sinus signals; CN X carries aortic arch baroreceptor signals."},
    {t:"Physiology (Lvl 5)", q:"Which substance is used clinically to accurately measure Glomerular Filtration Rate (GFR) because it is neither reabsorbed nor secreted?", o:["Urea","Glucose","Inulin","PAH"], c:2, e:"Inulin clearance equals the exact GFR; creatinine is commonly used as a practical estimate."}
  ];

  // Physiology Level 6
  timedSubjects["Physiology"][6] = [
    {t:"Physiology (Lvl 6)", q:"In the auditory system, which structure acts as the primary mechanical transducer converting sound vibrations into electrical signals?", o:["Tympanic membrane","Ossicles","Hair cells of the Organ of Corti","Eustachian tube"], c:2, e:"Deflection of stereocilia on hair cells opens mechanically gated K+ channels."},
    {t:"Physiology (Lvl 6)", q:"Which hormone directly stimulates the release of bile from the gallbladder into the duodenum?", o:["Secretin","Cholecystokinin (CCK)","Gastrin","Somatostatin"], c:1, e:"CCK causes gallbladder contraction and relaxation of the sphincter of Oddi."},
    {t:"Physiology (Lvl 6)", q:"The 'Bohr effect' describes the decreased affinity of hemoglobin for oxygen due to:", o:["Decreased pCO2","Increased pH","Increased pCO2 and decreased pH","Decreased temperature"], c:2, e:"Active tissues produce more CO2 and H+, shifting the curve right to unload more O2."},
    {t:"Physiology (Lvl 6)", q:"Which part of the eye's retina has the highest visual acuity and contains only cone photoreceptors?", o:["Optic disc","Fovea centralis","Peripheral retina","Ora serrata"], c:1, e:"The fovea centralis has a 1:1 ratio of cones to ganglion cells for sharpest color vision."},
    {t:"Physiology (Lvl 6)", q:"Which hypothalamic nucleus controls the circadian rhythm (biological clock)?", o:["Supraoptic nucleus","Paraventricular nucleus","Suprachiasmatic nucleus (SCN)","Arcuate nucleus"], c:2, e:"The SCN receives light input via the retinohypothalamic tract to regulate melatonin."}
  ];

  // Physiology Level 7
  timedSubjects["Physiology"][7] = [
    {t:"Physiology (Lvl 7)", q:"Which type of alveolar cell is responsible for the main gas exchange barrier?", o:["Type I pneumocyte","Type II pneumocyte","Club (Clara) cell","Alveolar macrophage"], c:0, e:"Type I pneumocytes are thin squamous cells that line ~95% of the alveolar surface for gas exchange."},
    {t:"Physiology (Lvl 7)", q:"The 'Hering-Breuer reflex' protects the lungs from overinflation and is mediated by stretch receptors via which nerve?", o:["Phrenic nerve","Vagus nerve (CN X)","Glossopharyngeal nerve (CN IX)","Intercostal nerves"], c:1, e:"Pulmonary stretch receptors send inhibitory signals through the vagus nerve to terminate inspiration."},
    {t:"Physiology (Lvl 7)", q:"Which ion channel is responsible for the rapid depolarization (Phase 0) of a ventricular myocyte action potential?", o:["Slow L-type Ca2+ channels","Fast voltage-gated Na+ channels","Delayed rectifier K+ channels","Funny (HCN) Na+ channels"], c:1, e:"Rapid opening of fast Na+ channels causes the steep upstroke of Phase 0 in ventricular muscle."},
    {t:"Physiology (Lvl 7)", q:"Which hormone increases renal excretion of phosphate while stimulating calcium reabsorption in the distal tubule?", o:["Calcitonin","Parathyroid hormone (PTH)","Aldosterone","ADH"], c:1, e:"PTH inhibits phosphate reabsorption in the PCT (phosphaturic effect) and promotes Ca2+ reabsorption in the DCT."},
    {t:"Physiology (Lvl 7)", q:"The 'migrating motor complex (MMC)' in the GI tract during fasting is primarily stimulated by which hormone?", o:["Gastrin","Secretin","Motilin","Somatostatin"], c:2, e:"Motilin clears residual food and bacteria between meals during the interdigestive state."}
  ];

  // Physiology Level 8
  timedSubjects["Physiology"][8] = [
    {t:"Physiology (Lvl 8)", q:"Which neurotransmitter is released by all preganglionic fibers in both the sympathetic and parasympathetic nervous systems?", o:["Norepinephrine","Acetylcholine (ACh)","Dopamine","Epinephrine"], c:1, e:"All preganglionic autonomic neurons release ACh, which acts on nicotinic receptors."},
    {t:"Physiology (Lvl 8)", q:"In the 'tubuloglomerular feedback' mechanism, which specialized cells sense the NaCl concentration in the thick ascending limb?", o:["Juxtaglomerular (JG) cells","Macula densa cells","Podocytes","Mesangial cells"], c:1, e:"Macula densa cells sense high NaCl delivery and trigger afferent arteriolar constriction to regulate GFR."},
    {t:"Physiology (Lvl 8)", q:"Which wave on a normal ECG represents ventricular repolarization?", o:["P wave","QRS complex","T wave","U wave"], c:2, e:"The T wave reflects ventricular repolarization; atrial repolarization is hidden within the QRS complex."},
    {t:"Physiology (Lvl 8)", q:"Damage to the cerebellar hemisphere typically causes motor deficits (like dysmetria and intention tremor) on which side of the body?", o:["Contralateral side","Ipsilateral side","Bilateral lower limbs only","Facial muscles only"], c:1, e:"The cerebellum controls the ipsilateral (same) side of the body due to double decussation of pathways."},
    {t:"Physiology (Lvl 8)", q:"Which coagulation factor is activated by Thrombomodulin-Thrombin complex to inhibit Factors Va and VIIIa?", o:["Protein C","Antithrombin III","Factor XIII","Plasmin"], c:0, e:"Activated Protein C (with cofactor Protein S) acts as a major natural anticoagulant by degrading Va and VIIIa."}
  ];

  // Physiology Level 9
  timedSubjects["Physiology"][9] = [
    {t:"Physiology (Lvl 9)", q:"The 'Haldane effect' describes the phenomenon where:", o:["High CO2 decreases O2 binding to hemoglobin","High O2 (oxygenation) decreases CO2 binding to hemoglobin in the lungs","Low pH shifts the curve left","2,3-BPG increases O2 affinity"], c:1, e:"In the lungs, binding of O2 to hemoglobin promotes the unloading of CO2 and H+ ions."},
    {t:"Physiology (Lvl 9)", q:"Which visual field defect results from a lesion at the optic chiasm (e.g., pituitary adenoma)?", o:["Homonymous hemianopia","Bitemporal hemianopia","Monocular blindness","Superior quadrantanopia"], c:1, e:"Compression of crossing nasal retinal fibers at the optic chiasm causes loss of both temporal visual fields."},
    {t:"Physiology (Lvl 9)", q:"Which part of the cardiac conduction system has the slowest conduction velocity, allowing time for ventricular filling?", o:["SA node","AV node","Bundle of His","Purkinje fibers"], c:1, e:"Slow conduction through the AV node causes the PR interval delay before ventricular systole."},
    {t:"Physiology (Lvl 9)", q:"In the 'countercurrent multiplier' system of the kidney, what is the maximum approximate osmolarity reached at the tip of the loop of Henle in the inner medulla?", o:["300 mOsm/L","600 mOsm/L","1200 mOsm/L","2400 mOsm/L"], c:2, e:"The medullary osmotic gradient builds from ~300 mOsm/L in the cortex up to ~1200 mOsm/L in the deep medulla."},
    {t:"Physiology (Lvl 9)", q:"Which hypothalamic hormone inhibits the release of Prolactin from the anterior pituitary?", o:["TRH","Somatostatin","Dopamine","GnRH"], c:2, e:"Dopamine (prolactin-inhibiting factor) from the arcuate nucleus tonically suppresses prolactin secretion."}
  ];
}
