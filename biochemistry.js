if (typeof timedSubjects !== 'undefined') {
  if (!timedSubjects["Biochemistry"]) timedSubjects["Biochemistry"] = {};

  // Biochemistry Level 4
  timedSubjects["Biochemistry"][4] = [
    {t:"Biochemistry (Lvl 4)", q:"Which enzyme is rate-limiting in Cholesterol synthesis?", o:["HMG-CoA synthase","HMG-CoA reductase","Squalene synthase","Mevalonate kinase"], c:1, e:"HMG-CoA reductase is the rate-limiting enzyme and is inhibited by Statins."},
    {t:"Biochemistry (Lvl 4)", q:"Which lipoprotein is responsible for 'reverse cholesterol transport' from tissues back to the liver?", o:["Chylomicrons","VLDL","LDL","HDL"], c:3, e:"HDL removes excess cholesterol from peripheral tissues and transports it back to the liver."},
    {t:"Biochemistry (Lvl 4)", q:"The Cori cycle involves the transport of which molecule from skeletal muscle to the liver?", o:["Alanine","Lactate","Pyruvate","Glucose-6-phosphate"], c:1, e:"Lactate produced by anaerobic glycolysis in muscle travels to the liver for gluconeogenesis."},
    {t:"Biochemistry (Lvl 4)", q:"Which vitamin is required as a coenzyme for transamination reactions (e.g., ALT, AST)?", o:["Thiamine (B1)","Riboflavin (B2)","Pyridoxine (B6)","Cobalamin (B12)"], c:2, e:"Pyridoxal phosphate (PLP, active form of Vitamin B6) is essential for transamination."},
    {t:"Biochemistry (Lvl 4)", q:"Which amino acid is the precursor for the synthesis of Serotonin and Melatonin?", o:["Tyrosine","Tryptophan","Histidine","Phenylalanine"], c:1, e:"Tryptophan is converted to serotonin, melatonin, and niacin (Vitamin B3)."}
  ];

  // Biochemistry Level 5
  timedSubjects["Biochemistry"][5] = [
    {t:"Biochemistry (Lvl 5)", q:"Which enzyme deficiency causes Von Gierke disease (Type I glycogen storage disease)?", o:["Muscle phosphorylase","Glucose-6-phosphatase","Branching enzyme","Debranching enzyme"], c:1, e:"Deficiency of Glucose-6-phosphatase causes severe fasting hypoglycemia and lactic acidosis."},
    {t:"Biochemistry (Lvl 5)", q:"In McArdle disease (Type V glycogen storage disease), which enzyme is deficient?", o:["Liver phosphorylase","Muscle phosphorylase","Lysosomal alpha-glucosidase","Glucose-6-phosphatase"], c:1, e:"Muscle glycogen phosphorylase deficiency leads to painful muscle cramps during exercise."},
    {t:"Biochemistry (Lvl 5)", q:"Which DNA repair mechanism is defective in Xeroderma Pigmentosum?", o:["Mismatch repair","Base excision repair","Nucleotide excision repair","Non-homologous end joining"], c:2, e:"Defect in nucleotide excision repair prevents removal of UV-induced thymine dimers."},
    {t:"Biochemistry (Lvl 5)", q:"Which apolipoprotein acts as an activator of Lipoprotein Lipase (LPL)?", o:["Apo A-I","Apo B-48","Apo C-II","Apo E"], c:2, e:"Apo C-II activates LPL to hydrolyze triglycerides in chylomicrons and VLDL."},
    {t:"Biochemistry (Lvl 5)", q:"Which enzyme is inhibited by Fluoride in blood collection tubes to prevent glycolysis?", o:["Hexokinase","Phosphofructokinase-1","Enolase","Pyruvate kinase"], c:2, e:"Sodium fluoride inhibits Enolase in the glycolytic pathway, preserving blood glucose levels."}
  ];

  // Biochemistry Level 6
  timedSubjects["Biochemistry"][6] = [
    {t:"Biochemistry (Lvl 6)", q:"Which enzyme deficiency causes Classic Galactosemia?", o:["Galactokinase","Galactose-1-phosphate uridyltransferase (GALT)","Aldolase B","Fructokinase"], c:1, e:"GALT deficiency leads to toxic accumulation of galactose-1-phosphate in the liver, brain, and lens."},
    {t:"Biochemistry (Lvl 6)", q:"Which intermediate of the TCA cycle inhibits Phosphofructokinase-1 (PFK-1)?", o:["Succinate","Fumarate","Citrate","Malate"], c:2, e:"High citrate levels signal abundant energy and inhibit PFK-1 to slow down glycolysis."},
    {t:"Biochemistry (Lvl 6)", q:"Which amino acid is strictly ketogenic (cannot be converted to glucose)?", o:["Alanine","Valine","Leucine","Serine"], c:2, e:"Leucine and Lysine are purely ketogenic amino acids."},
    {t:"Biochemistry (Lvl 6)", q:"Acute intermittent porphyria (AIP) is caused by a deficiency of which enzyme?", o:["ALA synthase","Porphobilinogen (PBG) deaminase","Ferrochelatase","Uroporphyrinogen decarboxylase"], c:1, e:"PBG deaminase deficiency causes the classic triad of abdominal pain, neuropathy, and psychiatric symptoms."},
    {t:"Biochemistry (Lvl 6)", q:"Which type of enzyme inhibition increases Km without changing Vmax?", o:["Non-competitive","Competitive","Uncompetitive","Irreversible"], c:1, e:"Competitive inhibitors compete for the active site, increasing apparent Km while Vmax stays the same."}
  ];

  // Biochemistry Level 7
  timedSubjects["Biochemistry"][7] = [
    {t:"Biochemistry (Lvl 7)", q:"Which enzyme is deficient in Lesch-Nyhan syndrome?", o:["Adenosine deaminase","HGPRT","Xanthine oxidase","PRPP synthetase"], c:1, e:"HGPRT deficiency leads to severe hyperuricemia, gout, and self-mutilation."},
    {t:"Biochemistry (Lvl 7)", q:"Which vitamin is required as a cofactor for Pyruvate dehydrogenase (PDH) and Alpha-ketoglutarate dehydrogenase?", o:["Thiamine (B1)","Vitamin C","Vitamin D","Vitamin K"], c:0, e:"These dehydrogenase complexes require 5 cofactors: B1, B2, B3, B5, and Lipoic acid."},
    {t:"Biochemistry (Lvl 7)", q:"Which amino acid is responsible for the 'biuret reaction' used to detect proteins?", o:["Proline","Tyrosine","Peptide bonds (all amino acids)","Tryptophan"], c:2, e:"The biuret test detects the presence of peptide bonds (at least two peptide bonds) in proteins."},
    {t:"Biochemistry (Lvl 7)", q:"In Niemann-Pick disease, which lipid accumulates in lysosomes due to Sphingomyelinase deficiency?", o:["Glucocerebroside","Sphingomyelin","Ganglioside GM2","Ceramide trihexoside"], c:1, e:"Sphingomyelinase deficiency causes sphingomyelin accumulation, leading to hepatosplenomegaly and cherry-red macula."},
    {t:"Biochemistry (Lvl 7)", q:"Which compound acts as the main methyl donor in most biochemical methylation reactions?", o:["Folate (THF)","S-adenosylmethionine (SAM)","Biotin","Acetyl-CoA"], c:1, e:"SAM is formed from ATP and Methionine and serves as the universal methyl group donor."}
  ];

  // Biochemistry Level 8
  timedSubjects["Biochemistry"][8] = [
    {t:"Biochemistry (Lvl 8)", q:"Which enzyme deficiency causes Tay-Sachs disease?", o:["Beta-glucocerebrosidase","Hexosaminidase A","Alpha-galactosidase A","Sphingomyelinase"], c:1, e:"Hexosaminidase A deficiency causes GM2 ganglioside accumulation with a cherry-red spot on the macula and no hepatosplenomegaly."},
    {t:"Biochemistry (Lvl 8)", q:"Which type of RNA contains the anticodon loop that pairs with mRNA codons during translation?", o:["mRNA","rRNA","tRNA","snRNA"], c:2, e:"Transfer RNA (tRNA) carries specific amino acids and matches codons via its anticodon loop."},
    {t:"Biochemistry (Lvl 8)", q:"A deficiency of which enzyme causes Hereditary Orotic Aciduria?", o:["Carbamoyl phosphate synthetase II","UMP synthase","Ornithine transcarbamylase","Dihydroorotase"], c:1, e:"UMP synthase deficiency leads to megaloblastic anemia unresponsive to B12/folate and excessive orotic acid in urine."},
    {t:"Biochemistry (Lvl 8)", q:"Which ketone body is produced first and cannot be measured by the standard urine nitroprusside (Rothera's) test?", o:["Acetoacetate","Acetone","Beta-hydroxybutyrate","Pyruvate"], c:2, e:"Rothera's test detects acetoacetate and acetone, not beta-hydroxybutyrate."},
    {t:"Biochemistry (Lvl 8)", q:"Which enzyme of the HMP shunt (pentose phosphate pathway) is rate-limiting and generates NADPH?", o:["Transketolase","Glucose-6-phosphate dehydrogenase (G6PD)","6-phosphogluconate dehydrogenase","Transaldolase"], c:1, e:"G6PD protects RBCs from oxidative stress by generating NADPH to keep glutathione reduced."}
  ];

  // Biochemistry Level 9
  timedSubjects["Biochemistry"][9] = [
    {t:"Biochemistry (Lvl 9)", q:"In Zellweger syndrome, which cellular organelle is defective or absent?", o:["Lysosome","Peroxisome","Golgi apparatus","Mitochondria"], c:1, e:"Peroxisomal biogenesis disorder leading to accumulation of very-long-chain fatty acids (VLCFAs)."},
    {t:"Biochemistry (Lvl 9)", q:"Which enzyme is deficient in Phenylketonuria (PKU), causing elevated phenylalanine levels?", o:["Tyrosinase","Phenylalanine hydroxylase","Homogentisate oxidase","Branched-chain alpha-ketoacid dehydrogenase"], c:1, e:"Deficiency of phenylalanine hydroxylase (or its cofactor BH4) leads to intellectual disability and a musty body odor."},
    {t:"Biochemistry (Lvl 9)", q:"Which vitamin deficiency leads to Wernicke-Korsakoff syndrome and causes decreased RBC transketolase activity?", o:["Niacin (B3)","Thiamine (B1)","Pyridoxine (B6)","Folate (B9)"], c:1, e:"Thiamine (B1) is essential for transketolase in the HMP shunt; activity is measured to diagnose deficiency."},
    {t:"Biochemistry (Lvl 9)", q:"Which enzyme converts Arachidonic acid into Prostaglandins and Thromboxanes?", o:["Lipoxygenase (LOX)","Cyclooxygenase (COX)","Phospholipase A2","Aromatase"], c:1, e:"COX-1 and COX-2 are the targets of NSAIDs like aspirin and ibuprofen."},
    {t:"Biochemistry (Lvl 9)", q:"In the fasting state, which hormone activates Hormone-Sensitive Lipase (HSL) in adipose tissue?", o:["Insulin","Glucagon","Aldosterone","ADH"], c:1, e:"Glucagon and epinephrine stimulate HSL to break down triglycerides into free fatty acids and glycerol."}
  ];
}
