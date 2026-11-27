/* =========================================================
   罕见病数据导航 — 共享逻辑
   术语表只用于中文→英文检索词转换，不含任何临床数据
   ========================================================= */

const TERMS = [
  {cn:"21-羟化酶缺乏症",al:"先天性肾上腺皮质增生症",en:"21-Hydroxylase Deficiency",g:"CYP21A2",c:"内分泌",d:1},
  {cn:"白化病",al:"眼皮肤白化病",en:"Albinism",g:"TYR",c:"皮肤",d:1},
  {cn:"Alport综合征",al:"奥尔波特综合征",en:"Alport Syndrome",g:"COL4A5",c:"肾脏",d:1},
  {cn:"肌萎缩侧索硬化",al:"渐冻症",en:"Amyotrophic Lateral Sclerosis",g:"SOD1",c:"神经",d:1},
  {cn:"Angelman氏症候群",al:"天使综合征",en:"Angelman Syndrome",g:"UBE3A",c:"神经",d:1},
  {cn:"精氨酸酶缺乏症",al:"",en:"Arginase Deficiency",g:"ARG1",c:"代谢",d:1},
  {cn:"热纳综合征",al:"窒息性胸腔失养症",en:"Asphyxiating Thoracic Dystrophy (Jeune Syndrome)",g:"IFT80",c:"骨骼",d:1},
  {cn:"非典型溶血性尿毒症",al:"aHUS",en:"Atypical Hemolytic Uremic Syndrome",g:"CFH",c:"血液",d:1},
  {cn:"自身免疫性脑炎",al:"",en:"Autoimmune Encephalitis",g:"",c:"神经",d:1},
  {cn:"自身免疫性垂体炎",al:"",en:"Autoimmune Hypophysitis",g:"",c:"内分泌",d:1},
  {cn:"自身免疫性胰岛素受体病",al:"B型胰岛素抵抗",en:"Autoimmune Insulin Receptor Disease",g:"INSR",c:"内分泌",d:1},
  {cn:"β-酮硫解酶缺乏症",al:"",en:"Beta-Ketothiolase Deficiency",g:"ACAT1",c:"代谢",d:1},
  {cn:"生物素酶缺乏症",al:"",en:"Biotinidase Deficiency",g:"BTD",c:"代谢",d:1},
  {cn:"心脏离子通道病",al:"",en:"Cardiac Ion Channelopathies",g:"KCNQ1",c:"心血管",d:1},
  {cn:"原发性肉碱缺乏症",al:"",en:"Primary Carnitine Deficiency",g:"SLC22A5",c:"代谢",d:1},
  {cn:"Castleman病",al:"",en:"Castleman Disease",g:"",c:"免疫",d:1},
  {cn:"腓骨肌萎缩症",al:"CMT",en:"Charcot-Marie-Tooth Disease",g:"PMP22",c:"肌肉",d:1},
  {cn:"瓜氨酸血症",al:"",en:"Citrullinemia",g:"ASS1",c:"代谢",d:1},
  {cn:"先天性肾上腺发育不良",al:"",en:"Congenital Adrenal Hypoplasia",g:"NR0B1",c:"内分泌",d:1},
  {cn:"先天性高胰岛素性低血糖血症",al:"",en:"Congenital Hyperinsulinemic Hypoglycemia",g:"ABCC8",c:"内分泌",d:1},
  {cn:"先天性肌无力综合征",al:"CMS",en:"Congenital Myasthenic Syndrome",g:"CHRNE",c:"肌肉",d:1},
  {cn:"先天性肌强直",al:"非营养不良性肌强直",en:"Congenital Myotonia",g:"CLCN1",c:"肌肉",d:1},
  {cn:"先天性脊柱侧弯",al:"",en:"Congenital Scoliosis",g:"",c:"骨骼",d:1},
  {cn:"冠状动脉扩张病",al:"",en:"Coronary Artery Ectasia",g:"",c:"心血管",d:1},
  {cn:"先天性纯红细胞再生障碍性贫血",al:"Diamond-Blackfan贫血",en:"Diamond-Blackfan Anemia",g:"RPS19",c:"血液",d:1},
  {cn:"Erdheim-Chester病",al:"",en:"Erdheim-Chester Disease",g:"BRAF",c:"肿瘤",d:1},
  {cn:"法布雷病",al:"法布里病",en:"Fabry Disease",g:"GLA",c:"代谢",d:1},
  {cn:"家族性地中海热",al:"FMF",en:"Familial Mediterranean Fever",g:"MEFV",c:"免疫",d:1},
  {cn:"范可尼贫血",al:"",en:"Fanconi Anemia",g:"FANCA",c:"血液",d:1},
  {cn:"半乳糖血症",al:"",en:"Galactosemia",g:"GALT",c:"代谢",d:1},
  {cn:"戈谢病",al:"高雪病",en:"Gaucher Disease",g:"GBA1",ga:"GBA",c:"代谢",d:1},
  {cn:"全身型重症肌无力",al:"重症肌无力",en:"Generalized Myasthenia Gravis",g:"",c:"肌肉",d:1},
  {cn:"Gitelman综合征",al:"",en:"Gitelman Syndrome",g:"SLC12A3",c:"肾脏",d:1},
  {cn:"戊二酸血症I型",al:"",en:"Glutaric Acidemia Type I",g:"GCDH",c:"代谢",d:1},
  {cn:"糖原累积病",al:"GSD",en:"Glycogen Storage Disease",g:"G6PC1",ga:"G6PC",c:"代谢",d:1},
  {cn:"血友病",al:"",en:"Hemophilia",g:"F8",c:"血液",d:1},
  {cn:"肝豆状核变性",al:"威尔逊病",en:"Wilson Disease",g:"ATP7B",c:"代谢",d:1},
  {cn:"遗传性血管性水肿",al:"HAE",en:"Hereditary Angioedema",g:"SERPING1",c:"免疫",d:1},
  {cn:"遗传性大疱性表皮松解症",al:"EB",en:"Hereditary Epidermolysis Bullosa",g:"COL7A1",c:"皮肤",d:1},
  {cn:"遗传性果糖不耐受症",al:"",en:"Hereditary Fructose Intolerance",g:"ALDOB",c:"代谢",d:1},
  {cn:"遗传性低镁血症",al:"",en:"Hereditary Hypomagnesemia",g:"TRPM6",c:"肾脏",d:1},
  {cn:"遗传性多发脑梗死性痴呆",al:"CADASIL",en:"CADASIL",g:"NOTCH3",c:"神经",d:1},
  {cn:"遗传性痉挛性截瘫",al:"HSP",en:"Hereditary Spastic Paraplegia",g:"SPAST",c:"神经",d:1},
  {cn:"全羧化酶合成酶缺乏症",al:"",en:"Holocarboxylase Synthetase Deficiency",g:"HLCS",c:"代谢",d:1},
  {cn:"同型半胱氨酸血症",al:"",en:"Homocysteinemia",g:"CBS",c:"代谢",d:1},
  {cn:"纯合子家族性高胆固醇血症",al:"HoFH",en:"Homozygous Familial Hypercholesterolemia",g:"LDLR",c:"代谢",d:1},
  {cn:"亨廷顿舞蹈病",al:"亨廷顿病",en:"Huntington Disease",g:"HTT",c:"神经",d:1},
  {cn:"HHH综合征",al:"",en:"HHH Syndrome",g:"SLC25A15",c:"代谢",d:1},
  {cn:"高苯丙氨酸血症",al:"",en:"Hyperphenylalaninemia",g:"PAH",c:"代谢",d:1},
  {cn:"低碱性磷酸酶血症",al:"",en:"Hypophosphatasia",g:"ALPL",c:"骨骼",d:1},
  {cn:"低磷性佝偻病",al:"XLH",en:"Hypophosphatemic Rickets",g:"PHEX",c:"代谢",d:1},
  {cn:"特发性心肌病",al:"",en:"Idiopathic Cardiomyopathy",g:"MYH7",c:"心血管",d:1},
  {cn:"特发性低促性腺激素性性腺功能减退症",al:"IHH",en:"Idiopathic Hypogonadotropic Hypogonadism",g:"",c:"内分泌",d:1},
  {cn:"特发性肺动脉高压",al:"IPAH",en:"Idiopathic Pulmonary Arterial Hypertension",g:"BMPR2",c:"心血管",d:1},
  {cn:"特发性肺纤维化",al:"IPF",en:"Idiopathic Pulmonary Fibrosis",g:"",c:"呼吸",d:1},
  {cn:"IgG4相关性疾病",al:"",en:"IgG4-Related Disease",g:"",c:"免疫",d:1},
  {cn:"先天性胆汁酸合成障碍",al:"",en:"Inborn Errors of Bile Acid Synthesis",g:"",c:"代谢",d:1},
  {cn:"异戊酸血症",al:"",en:"Isovaleric Acidemia",g:"IVD",c:"代谢",d:1},
  {cn:"卡尔曼综合征",al:"",en:"Kallmann Syndrome",g:"ANOS1",c:"内分泌",d:1},
  {cn:"朗格汉斯组织细胞增生症",al:"LCH",en:"Langerhans Cell Histiocytosis",g:"BRAF",c:"肿瘤",d:1},
  {cn:"莱伦氏综合征",al:"",en:"Laron Syndrome",g:"GHR",c:"内分泌",d:1},
  {cn:"Leber遗传性视神经病变",al:"LHON",en:"Leber Hereditary Optic Neuropathy",g:"MT-ND4",c:"感官",d:1},
  {cn:"长链3-羟酰基辅酶A脱氢酶缺乏症",al:"LCHAD缺乏",en:"Long Chain 3-Hydroxyacyl-CoA Dehydrogenase Deficiency",g:"HADHA",c:"代谢",d:1},
  {cn:"淋巴管肌瘤病",al:"LAM",en:"Lymphangioleiomyomatosis",g:"TSC1",c:"呼吸",d:1},
  {cn:"赖氨酸尿蛋白不耐受症",al:"",en:"Lysinuric Protein Intolerance",g:"SLC7A7",c:"代谢",d:1},
  {cn:"溶酶体酸性脂肪酶缺乏症",al:"",en:"Lysosomal Acid Lipase Deficiency",g:"LIPA",c:"代谢",d:1},
  {cn:"枫糖尿症",al:"MSUD",en:"Maple Syrup Urine Disease",g:"BCKDHA",c:"代谢",d:1},
  {cn:"马凡综合征",al:"马方综合征",en:"Marfan Syndrome",g:"FBN1",c:"骨骼",d:1},
  {cn:"McCune-Albright综合征",al:"",en:"McCune-Albright Syndrome",g:"GNAS",c:"内分泌",d:1},
  {cn:"中链酰基辅酶A脱氢酶缺乏症",al:"MCAD缺乏",en:"Medium Chain Acyl-CoA Dehydrogenase Deficiency",g:"ACADM",c:"代谢",d:1},
  {cn:"甲基丙二酸血症",al:"MMA",en:"Methylmalonic Acidemia",g:"MMUT",ga:"MUT",c:"代谢",d:1},
  {cn:"线粒体脑肌病",al:"MELAS",en:"Mitochondrial Encephalomyopathy",g:"MT-TL1",c:"神经",d:1},
  {cn:"黏多糖贮积症",al:"MPS",en:"Mucopolysaccharidosis",g:"IDUA",c:"代谢",d:1},
  {cn:"多灶性运动神经病",al:"MMN",en:"Multifocal Motor Neuropathy",g:"",c:"神经",d:1},
  {cn:"多种酰基辅酶A脱氢酶缺乏症",al:"MADD",en:"Multiple Acyl-CoA Dehydrogenase Deficiency",g:"ETFDH",c:"代谢",d:1},
  {cn:"多发性硬化",al:"MS",en:"Multiple Sclerosis",g:"",c:"神经",d:1},
  {cn:"多系统萎缩",al:"MSA",en:"Multiple System Atrophy",g:"",c:"神经",d:1},
  {cn:"肌强直性营养不良",al:"强直性肌营养不良",en:"Myotonic Dystrophy",g:"DMPK",c:"肌肉",d:1},
  {cn:"N-乙酰谷氨酸合成酶缺乏症",al:"NAGS缺乏",en:"NAGS Deficiency",g:"NAGS",c:"代谢",d:1},
  {cn:"新生儿糖尿病",al:"",en:"Neonatal Diabetes Mellitus",g:"KCNJ11",c:"内分泌",d:1},
  {cn:"视神经脊髓炎",al:"NMOSD",en:"Neuromyelitis Optica",g:"AQP4",c:"神经",d:1},
  {cn:"尼曼匹克病",al:"",en:"Niemann-Pick Disease",g:"SMPD1",c:"代谢",d:1},
  {cn:"非综合征性耳聋",al:"遗传性耳聋",en:"Non-Syndromic Deafness",g:"GJB2",c:"感官",d:1},
  {cn:"Noonan综合征",al:"努南综合征",en:"Noonan Syndrome",g:"PTPN11",c:"骨骼",d:1},
  {cn:"鸟氨酸氨甲酰基转移酶缺乏症",al:"OTCD",en:"Ornithine Transcarbamylase Deficiency",g:"OTC",c:"代谢",d:1},
  {cn:"成骨不全症",al:"脆骨病",en:"Osteogenesis Imperfecta",g:"COL1A1",c:"骨骼",d:1},
  {cn:"帕金森病（青年型）",al:"早发型帕金森病",en:"Parkinson Disease (Young-onset)",g:"PRKN",c:"神经",d:1},
  {cn:"阵发性睡眠性血红蛋白尿",al:"PNH",en:"Paroxysmal Nocturnal Hemoglobinuria",g:"PIGA",c:"血液",d:1},
  {cn:"黑斑息肉综合征",al:"Peutz-Jeghers综合征",en:"Peutz-Jeghers Syndrome",g:"STK11",c:"消化",d:1},
  {cn:"苯丙酮尿症",al:"PKU",en:"Phenylketonuria",g:"PAH",c:"代谢",d:1},
  {cn:"POEMS综合征",al:"",en:"POEMS Syndrome",g:"",c:"血液",d:1},
  {cn:"卟啉病",al:"",en:"Porphyria",g:"HMBS",c:"代谢",d:1},
  {cn:"Prader-Willi综合征",al:"小胖威利综合征",en:"Prader-Willi Syndrome",g:"15q11-q13",c:"染色体",d:1},
  {cn:"原发性联合免疫缺陷",al:"SCID",en:"Primary Combined Immunodeficiency",g:"IL2RG",c:"免疫",d:1},
  {cn:"原发性遗传性肌张力不全",al:"DYT1",en:"Primary Hereditary Dystonia",g:"TOR1A",c:"神经",d:1},
  {cn:"原发性轻链型淀粉样变",al:"AL amyloidosis",en:"Primary Light Chain Amyloidosis",g:"",c:"血液",d:1},
  {cn:"进行性家族性肝内胆汁淤积症",al:"PFIC",en:"Progressive Familial Intrahepatic Cholestasis",g:"ATP8B1",c:"消化",d:1},
  {cn:"进行性肌营养不良",al:"DMD/BMD",en:"Progressive Muscular Dystrophy",g:"DMD",c:"肌肉",d:1},
  {cn:"丙酸血症",al:"",en:"Propionic Acidemia",g:"PCCA",c:"代谢",d:1},
  {cn:"肺泡蛋白沉积症",al:"PAP",en:"Pulmonary Alveolar Proteinosis",g:"CSF2RA",c:"呼吸",d:1},
  {cn:"肺囊性纤维化",al:"囊性纤维化",en:"Pulmonary Cystic Fibrosis",g:"CFTR",c:"呼吸",d:1},
  {cn:"视网膜色素变性症",al:"RP",en:"Retinitis Pigmentosa",g:"RHO",c:"感官",d:1},
  {cn:"视网膜母细胞瘤",al:"RB",en:"Retinoblastoma",g:"RB1",c:"肿瘤",d:1},
  {cn:"重症先天性粒细胞缺乏症",al:"SCN",en:"Severe Congenital Neutropenia",g:"ELANE",c:"血液",d:1},
  {cn:"婴儿严重肌阵挛性癫痫",al:"Dravet综合征",en:"Dravet Syndrome",g:"SCN1A",c:"神经",d:1},
  {cn:"镰刀型细胞贫血病",al:"镰状细胞贫血",en:"Sickle Cell Disease",g:"HBB",c:"血液",d:1},
  {cn:"Silver-Russell综合征",al:"",en:"Silver-Russell Syndrome",g:"11p15",c:"染色体",d:1},
  {cn:"谷固醇血症",al:"",en:"Sitosterolemia",g:"ABCG5",c:"代谢",d:1},
  {cn:"脊髓延髓肌萎缩症",al:"肯尼迪病",en:"Spinal and Bulbar Muscular Atrophy",g:"AR",c:"肌肉",d:1},
  {cn:"脊髓性肌萎缩症",al:"SMA",en:"Spinal Muscular Atrophy",g:"SMN1",c:"肌肉",d:1},
  {cn:"脊髓小脑性共济失调",al:"SCA",en:"Spinocerebellar Ataxia",g:"ATXN3",c:"神经",d:1},
  {cn:"系统性硬化症",al:"硬皮病",en:"Systemic Sclerosis",g:"",c:"风湿",d:1},
  {cn:"四氢生物蝶呤缺乏症",al:"BH4缺乏症",en:"Tetrahydrobiopterin Deficiency",g:"PTS",c:"代谢",d:1},
  {cn:"结节性硬化症",al:"结节性硬化",en:"Tuberous Sclerosis Complex",g:"TSC1",c:"神经",d:1},
  {cn:"原发性酪氨酸血症",al:"酪氨酸血症I型",en:"Tyrosinemia",g:"FAH",c:"代谢",d:1},
  {cn:"极长链酰基辅酶A脱氢酶缺乏症",al:"VLCAD缺乏",en:"Very Long Chain Acyl-CoA Dehydrogenase Deficiency",g:"ACADVL",c:"代谢",d:1},
  {cn:"威廉姆斯综合征",al:"Williams综合征",en:"Williams Syndrome",g:"7q11.23",c:"染色体",d:1},
  {cn:"湿疹血小板减少伴免疫缺陷综合征",al:"Wiskott-Aldrich综合征",en:"Wiskott-Aldrich Syndrome",g:"WAS",c:"免疫",d:1},
  {cn:"X-连锁无丙种球蛋白血症",al:"XLA",en:"X-linked Agammaglobulinemia",g:"BTK",c:"免疫",d:1},
  {cn:"X-连锁肾上腺脑白质营养不良",al:"ALD",en:"X-linked Adrenoleukodystrophy",g:"ABCD1",c:"神经",d:1},
  {cn:"X-连锁淋巴增生症",al:"XLP",en:"X-linked Lymphoproliferative Disease",g:"SH2D1A",c:"免疫",d:1},
  {cn:"软骨发育不全",al:"ACH",en:"Achondroplasia",g:"FGFR3",c:"骨骼",d:1},
  {cn:"获得性血友病",al:"",en:"Acquired Hemophilia",g:"",c:"血液",d:1},
  {cn:"肢端肥大症",al:"",en:"Acromegaly",g:"",c:"内分泌",d:1},
  {cn:"成人斯蒂尔病",al:"AOSD",en:"Adult-onset Still Disease",g:"",c:"风湿",d:1},
  {cn:"Alagille综合征",al:"",en:"Alagille Syndrome",g:"JAG1",c:"消化",d:1},
  {cn:"α-1-抗胰蛋白酶缺乏症",al:"AATD",en:"Alpha-1-Antitrypsin Deficiency",g:"SERPINA1",c:"呼吸",d:1},
  {cn:"ANCA相关性血管炎",al:"AAV",en:"ANCA-Associated Vasculitis",g:"",c:"风湿",d:1},
  {cn:"Bardet-Biedl综合征",al:"BBS",en:"Bardet-Biedl Syndrome",g:"BBS1",c:"肾脏",d:1},
  {cn:"白塞病",al:"贝赫切特综合征",en:"Behcet Disease",g:"",c:"风湿",d:1},
  {cn:"蓝色橡皮疱样痣",al:"BRBNS",en:"Blue Rubber Bleb Nevus Syndrome",g:"TEK",c:"皮肤",d:1},
  {cn:"CDKL5缺乏症",al:"",en:"CDKL5 Deficiency Disorder",g:"CDKL5",c:"神经",d:1},
  {cn:"无脉络膜症",al:"",en:"Choroideremia",g:"CHM",c:"感官",d:1},
  {cn:"慢性炎性脱髓鞘性多发性神经根神经病",al:"CIDP",en:"Chronic Inflammatory Demyelinating Polyneuropathy",g:"",c:"肌肉",d:1},
  {cn:"肾透明细胞肉瘤",al:"",en:"Clear Cell Sarcoma of Kidney",g:"",c:"肿瘤",d:1},
  {cn:"冷凝集素病",al:"CAD",en:"Cold Agglutinin Disease",g:"",c:"血液",d:1},
  {cn:"先天性胆道闭锁",al:"",en:"Congenital Biliary Atresia",g:"",c:"消化",d:1},
  {cn:"先天性凝血因子VII缺乏症",al:"",en:"Congenital Factor VII Deficiency",g:"F7",c:"血液",d:1},
  {cn:"冷吡啉相关周期性综合征",al:"CAPS",en:"Cryopyrin-Associated Periodic Syndrome",g:"NLRP3",c:"免疫",d:1},
  {cn:"皮肤神经内分泌癌",al:"梅克尔细胞癌",en:"Merkel Cell Carcinoma",g:"",c:"肿瘤",d:1},
  {cn:"皮肤T细胞淋巴瘤",al:"CTCL",en:"Cutaneous T-Cell Lymphoma",g:"",c:"肿瘤",d:1},
  {cn:"胱氨酸贮积症",al:"",en:"Cystinosis",g:"CTNS",c:"代谢",d:1},
  {cn:"隆突性皮肤纤维肉瘤",al:"DFSP",en:"Dermatofibrosarcoma Protuberans",g:"COL1A1-PDGFB",c:"肿瘤",d:1},
  {cn:"嗜酸性粒细胞性胃肠炎",al:"",en:"Eosinophilic Gastroenteritis",g:"",c:"消化",d:1},
  {cn:"上皮样肉瘤",al:"",en:"Epithelioid Sarcoma",g:"",c:"肿瘤",d:1},
  {cn:"面肩肱型肌营养不良症",al:"FSHD",en:"Facioscapulohumeral Muscular Dystrophy",g:"DUX4",c:"肌肉",d:1},
  {cn:"家族性噬血细胞淋巴组织细胞增生症",al:"FHL",en:"Familial Hemophagocytic Lymphohistiocytosis",g:"PRF1",c:"免疫",d:1},
  {cn:"家族性腺瘤性息肉病",al:"FAP",en:"Familial Adenomatous Polyposis",g:"APC",c:"消化",d:1},
  {cn:"进行性骨化性纤维发育不良",al:"FOP",en:"Fibrodysplasia Ossificans Progressiva",g:"ACVR1",c:"骨骼",d:1},
  {cn:"脆性X综合征",al:"",en:"Fragile X Syndrome",g:"FMR1",c:"神经",d:1},
  {cn:"神经节苷脂贮积症",al:"",en:"Gangliosidosis",g:"GLB1",c:"代谢",d:1},
  {cn:"胃肠胰神经内分泌肿瘤",al:"GEP-NEN",en:"Gastroenteropancreatic Neuroendocrine Neoplasm",g:"",c:"肿瘤",d:1},
  {cn:"胃肠间质瘤",al:"GIST",en:"Gastrointestinal Stromal Tumor",g:"KIT",c:"肿瘤",d:1},
  {cn:"泛发性脓疱型银屑病",al:"GPP",en:"Generalized Pustular Psoriasis",g:"IL36RN",c:"皮肤",d:1},
  {cn:"遗传性甲状旁腺功能减退症",al:"",en:"Genetic Hypoparathyroidism",g:"CASR",c:"内分泌",d:1},
  {cn:"巨细胞动脉炎",al:"",en:"Giant Cell Arteritis",g:"",c:"风湿",d:1},
  {cn:"骨巨细胞瘤",al:"",en:"Giant Cell Tumor of Bone",g:"H3-3A",c:"肿瘤",d:1},
  {cn:"血小板无力症",al:"",en:"Glanzmann Thrombasthenia",g:"ITGA2B",c:"血液",d:1},
  {cn:"胶质母细胞瘤",al:"GBM",en:"Glioblastoma",g:"",c:"肿瘤",d:1},
  {cn:"高林综合征",al:"Gorlin综合征",en:"Gorlin Syndrome",g:"PTCH1",c:"肿瘤",d:1},
  {cn:"化脓性汗腺炎",al:"",en:"Hidradenitis Suppurativa",g:"",c:"皮肤",d:1},
  {cn:"早老症",al:"Hutchinson-Gilford早老症",en:"Hutchinson-Gilford Progeria Syndrome",g:"LMNA",c:"皮肤",d:1},
  {cn:"炎性肌纤维母细胞瘤",al:"IMT",en:"Inflammatory Myofibroblastic Tumor",g:"ALK",c:"肿瘤",d:1},
  {cn:"Leber先天性黑矇",al:"LCA",en:"Leber Congenital Amaurosis",g:"CEP290",c:"感官",d:1},
  {cn:"Lennox-Gastaut综合征",al:"LGS",en:"Lennox-Gastaut Syndrome",g:"",c:"神经",d:1},
  {cn:"角膜缘干细胞缺乏症",al:"",en:"Limbal Stem Cell Deficiency",g:"",c:"感官",d:1},
  {cn:"恶性高热",al:"",en:"Malignant Hyperthermia",g:"RYR1",c:"肌肉",d:1},
  {cn:"恶性胸膜间皮瘤",al:"",en:"Malignant Pleural Mesothelioma",g:"BAP1",c:"肿瘤",d:1},
  {cn:"黑色素瘤",al:"",en:"Melanoma",g:"BRAF",c:"肿瘤",d:1},
  {cn:"异染性脑白质营养不良",al:"MLD",en:"Metachromatic Leukodystrophy",g:"ARSA",c:"神经",d:1},
  {cn:"单基因非综合征性肥胖",al:"",en:"Monogenic Non-Syndromic Obesity",g:"MC4R",c:"内分泌",d:1},
  {cn:"多发性内分泌腺瘤病",al:"MEN",en:"Multiple Endocrine Neoplasia",g:"MEN1",c:"内分泌",d:1},
  {cn:"发作性睡病",al:"",en:"Narcolepsy",g:"",c:"神经",d:1},
  {cn:"神经母细胞瘤",al:"",en:"Neuroblastoma",g:"ALK",c:"肿瘤",d:1},
  {cn:"神经纤维瘤病",al:"NF",en:"Neurofibromatosis",g:"NF1",c:"神经",d:1},
  {cn:"神经元蜡样脂褐质沉积症",al:"NCL",en:"Neuronal Ceroid Lipofuscinosis",g:"CLN3",c:"神经",d:1},
  {cn:"神经营养性角膜炎",al:"",en:"Neurotrophic Keratitis",g:"",c:"感官",d:1},
  {cn:"骨肉瘤",al:"",en:"Osteosarcoma",g:"",c:"肿瘤",d:1},
  {cn:"天疱疮",al:"",en:"Pemphigus",g:"",c:"皮肤",d:1},
  {cn:"新生儿持续肺动脉高压",al:"PPHN",en:"Persistent Pulmonary Hypertension of the Newborn",g:"",c:"心血管",d:1},
  {cn:"嗜铬细胞瘤",al:"",en:"Pheochromocytoma",g:"SDHB",c:"内分泌",d:1},
  {cn:"PIK3CA相关过度生长综合征",al:"PROS",en:"PIK3CA-Related Overgrowth Spectrum",g:"PIK3CA",c:"其他",d:1},
  {cn:"真性红细胞增多症",al:"PV",en:"Polycythaemia Vera",g:"JAK2",c:"血液",d:1},
  {cn:"原发性胆汁性胆管炎",al:"PBC",en:"Primary Biliary Cholangitis",g:"",c:"消化",d:1},
  {cn:"原发性生长激素缺乏症",al:"",en:"Primary Growth Hormone Deficiency",g:"GH1",c:"内分泌",d:1},
  {cn:"原发性胰岛素样生长因子-1缺乏症",al:"IGF-1缺乏",en:"Primary IGF-1 Deficiency",g:"IGF1",c:"内分泌",d:1},
  {cn:"原发性免疫缺陷",al:"PID",en:"Primary Immunodeficiency",g:"",c:"免疫",d:1},
  {cn:"原发性骨髓纤维化",al:"PMF",en:"Primary Myelofibrosis",g:"JAK2",c:"血液",d:1},
  {cn:"原发性硬化性胆管炎",al:"PSC",en:"Primary Sclerosing Cholangitis",g:"",c:"消化",d:1},
  {cn:"进行性纤维化性间质性肺疾病",al:"PF-ILD",en:"Progressive Fibrosing Interstitial Lung Disease",g:"",c:"呼吸",d:1},
  {cn:"复发性心包炎",al:"",en:"Recurrent Pericarditis",g:"",c:"心血管",d:1},
  {cn:"早产儿视网膜病",al:"ROP",en:"Retinopathy of Prematurity",g:"",c:"感官",d:1},
  {cn:"Rett综合征",al:"雷特综合征",en:"Rett Syndrome",g:"MECP2",c:"神经",d:1},
  {cn:"短肠综合征",al:"",en:"Short Bowel Syndrome",g:"",c:"消化",d:1},
  {cn:"全身型幼年特发性关节炎",al:"sJIA",en:"Systemic Juvenile Idiopathic Arthritis",g:"",c:"风湿",d:1},
  {cn:"系统性肥大细胞增多症",al:"SM",en:"Systemic Mastocytosis",g:"KIT",c:"血液",d:1},
  {cn:"大动脉炎",al:"多发性大动脉炎",en:"Takayasu Arteritis",g:"",c:"风湿",d:1},
  {cn:"腱鞘巨细胞瘤",al:"色素沉着绒毛结节性滑膜炎",en:"Tenosynovial Giant Cell Tumor",g:"CSF1",c:"肿瘤",d:1},
  {cn:"地中海贫血（重型）",al:"β地中海贫血",en:"Thalassemia Major",g:"HBB",c:"血液",d:1},
  {cn:"血栓性血小板减少性紫癜",al:"TTP",en:"Thrombotic Thrombocytopenic Purpura",g:"ADAMTS13",c:"血液",d:1},
  {cn:"转甲状腺素蛋白淀粉样变性",al:"ATTR淀粉样变",en:"Transthyretin Amyloidosis",g:"TTR",c:"代谢",d:1},
  {cn:"肿瘤坏死因子受体相关周期性综合征",al:"TRAPS",en:"TNF Receptor Associated Periodic Syndrome",g:"TNFRSF1A",c:"免疫",d:1},
  {cn:"肿瘤相关骨软化症",al:"TIO",en:"Tumor-Induced Osteomalacia",g:"FGF23",c:"代谢",d:1},
  {cn:"Von Hippel-Lindau综合征",al:"VHL综合征",en:"Von Hippel-Lindau Syndrome",g:"VHL",c:"肿瘤",d:1},
  {cn:"血管性血友病Ⅲ型",al:"VWD 3型",en:"Von Willebrand Disease Type 3",g:"VWF",c:"血液",d:1},
  {cn:"华氏巨球蛋白血症",al:"淋巴浆细胞淋巴瘤",en:"Waldenstrom Macroglobulinemia",g:"MYD88",c:"血液",d:1},
  {cn:"West综合征",al:"婴儿痉挛综合征",en:"West Syndrome",g:"",c:"神经",d:1},
  {cn:"早发型阿尔茨海默病",al:"家族性阿尔茨海默病",en:"Alzheimer Disease, Early-Onset",g:"APP",c:"神经",d:0},
  {cn:"额颞叶痴呆",al:"",en:"Frontotemporal Dementia",g:"MAPT",c:"神经",d:0},
  {cn:"进行性核上性麻痹",al:"",en:"Progressive Supranuclear Palsy",g:"MAPT",c:"神经",d:0},
  {cn:"皮质基底节变性",al:"",en:"Corticobasal Degeneration",g:"",c:"神经",d:0},
  {cn:"多巴反应性肌张力障碍",al:"Segawa病",en:"Dopa-Responsive Dystonia",g:"GCH1",c:"神经",d:0},
  {cn:"发作性运动诱发性运动障碍",al:"PKD",en:"Paroxysmal Kinesigenic Dyskinesia",g:"PRRT2",c:"神经",d:0},
  {cn:"MERRF综合征",al:"肌阵挛性癫痫伴破碎红纤维",en:"MERRF Syndrome",g:"MT-TK",c:"神经",d:0},
  {cn:"线粒体神经胃肠脑肌病",al:"MNGIE",en:"Mitochondrial Neurogastrointestinal Encephalomyopathy",g:"TYMP",c:"神经",d:0},
  {cn:"脑腱黄瘤病",al:"",en:"Cerebrotendinous Xanthomatosis",g:"CYP27A1",c:"神经",d:0},
  {cn:"生物素-硫胺素反应性基底节病",al:"",en:"Biotin-Thiamine-Responsive Basal Ganglia Disease",g:"SLC19A3",c:"神经",d:0},
  {cn:"遗传性癫痫伴热性惊厥附加症",al:"GEFS+",en:"Genetic Epilepsy with Febrile Seizures Plus",g:"SCN1A",c:"神经",d:0},
  {cn:"进行性肌阵挛癫痫",al:"",en:"Progressive Myoclonic Epilepsy",g:"CSTB",c:"神经",d:0},
  {cn:"神经棘红细胞增多症",al:"",en:"Neuroacanthocytosis",g:"VPS13A",c:"神经",d:0},
  {cn:"原发性家族性脑钙化",al:"Fahr病",en:"Primary Familial Brain Calcification",g:"SLC20A2",c:"神经",d:0},
  {cn:"消失性白质病",al:"VWM",en:"Vanishing White Matter Disease",g:"EIF2B5",c:"神经",d:0},
  {cn:"烟雾病",al:"",en:"Moyamoya Disease",g:"RNF213",c:"神经",d:0},
  {cn:"僵人综合征",al:"",en:"Stiff Person Syndrome",g:"",c:"神经",d:0},
  {cn:"急性播散性脑脊髓炎",al:"ADEM",en:"Acute Disseminated Encephalomyelitis",g:"",c:"神经",d:0},
  {cn:"横贯性脊髓炎",al:"",en:"Transverse Myelitis",g:"",c:"神经",d:0},
  {cn:"脊髓空洞症",al:"",en:"Syringomyelia",g:"",c:"神经",d:0},
  {cn:"遗传性感觉自主神经病",al:"HSAN",en:"Hereditary Sensory and Autonomic Neuropathy",g:"SPTLC1",c:"神经",d:0},
  {cn:"家族性自主神经功能异常",al:"FD",en:"Familial Dysautonomia",g:"ELP1",c:"神经",d:0},
  {cn:"发作性共济失调",al:"EA",en:"Episodic Ataxia",g:"CACNA1A",c:"神经",d:0},
  {cn:"眼阵挛-肌阵挛综合征",al:"OMS",en:"Opsoclonus-Myoclonus Syndrome",g:"",c:"神经",d:0},
  {cn:"抗NMDA受体脑炎",al:"",en:"Anti-NMDA Receptor Encephalitis",g:"",c:"神经",d:0},
  {cn:"桥本脑病",al:"",en:"Hashimoto Encephalopathy",g:"",c:"神经",d:0},
  {cn:"杆状体肌病",al:"",en:"Nemaline Myopathy",g:"NEB",c:"肌肉",d:0},
  {cn:"中央轴空病",al:"",en:"Central Core Disease",g:"RYR1",c:"肌肉",d:0},
  {cn:"Emery-Dreifuss肌营养不良",al:"EDMD",en:"Emery-Dreifuss Muscular Dystrophy",g:"EMD",c:"肌肉",d:0},
  {cn:"Merosin缺乏型先天性肌营养不良",al:"MDC1A",en:"Merosin-Deficient Congenital Muscular Dystrophy",g:"LAMA2",c:"肌肉",d:0},
  {cn:"Ullrich先天性肌营养不良",al:"UCMD",en:"Ullrich Congenital Muscular Dystrophy",g:"COL6A1",c:"肌肉",d:0},
  {cn:"Bethlem肌病",al:"",en:"Bethlem Myopathy",g:"COL6A1",c:"肌肉",d:0},
  {cn:"远端型肌病",al:"GNE肌病",en:"GNE Myopathy",g:"GNE",c:"肌肉",d:0},
  {cn:"眼咽型肌营养不良",al:"OPMD",en:"Oculopharyngeal Muscular Dystrophy",g:"PABPN1",c:"肌肉",d:0},
  {cn:"低钾性周期性麻痹",al:"",en:"Hypokalemic Periodic Paralysis",g:"CACNA1S",c:"肌肉",d:0},
  {cn:"先天性副肌强直",al:"",en:"Paramyotonia Congenita",g:"SCN4A",c:"肌肉",d:0},
  {cn:"麦卡德尔病",al:"糖原累积病V型",en:"McArdle Disease",g:"PYGM",c:"肌肉",d:0},
  {cn:"CPT2缺乏症",al:"",en:"CPT2 Deficiency",g:"CPT2",c:"代谢",d:0},
  {cn:"包涵体肌炎",al:"IBM",en:"Inclusion Body Myositis",g:"",c:"肌肉",d:0},
  {cn:"Lambert-Eaton肌无力综合征",al:"LEMS",en:"Lambert-Eaton Myasthenic Syndrome",g:"",c:"肌肉",d:0},
  {cn:"皮肌炎",al:"",en:"Dermatomyositis",g:"",c:"风湿",d:0},
  {cn:"多发性肌炎",al:"",en:"Polymyositis",g:"",c:"风湿",d:0},
  {cn:"强直性肌营养不良2型",al:"DM2",en:"Myotonic Dystrophy Type 2",g:"CNBP",c:"肌肉",d:0},
  {cn:"先天性肌病",al:"",en:"Congenital Myopathy",g:"",c:"肌肉",d:0},
  {cn:"糖原累积病III型",al:"GSD III",en:"Glycogen Storage Disease Type III",g:"AGL",c:"代谢",d:0},
  {cn:"糖原累积病IV型",al:"GSD IV",en:"Glycogen Storage Disease Type IV",g:"GBE1",c:"代谢",d:0},
  {cn:"3-甲基巴豆酰辅酶A羧化酶缺乏症",al:"",en:"3-Methylcrotonyl-CoA Carboxylase Deficiency",g:"MCCC1",c:"代谢",d:0},
  {cn:"戊二酸血症II型",al:"",en:"Glutaric Acidemia Type II",g:"ETFDH",c:"代谢",d:0},
  {cn:"CPS1缺乏症",al:"氨甲酰磷酸合成酶I缺乏症",en:"CPS1 Deficiency",g:"CPS1",c:"代谢",d:0},
  {cn:"精氨酸琥珀酸尿症",al:"ASL缺乏症",en:"Argininosuccinic Aciduria",g:"ASL",c:"代谢",d:0},
  {cn:"高鸟氨酸血症",al:"",en:"Hyperornithinemia",g:"OAT",c:"代谢",d:0},
  {cn:"酪氨酸血症II型",al:"",en:"Tyrosinemia Type II",g:"TAT",c:"代谢",d:0},
  {cn:"组氨酸血症",al:"",en:"Histidinemia",g:"HAL",c:"代谢",d:0},
  {cn:"黏多糖贮积症IIIA型",al:"Sanfilippo A",en:"Mucopolysaccharidosis Type IIIA",g:"SGSH",c:"代谢",d:0},
  {cn:"黏多糖贮积症IIIB型",al:"Sanfilippo B",en:"Mucopolysaccharidosis Type IIIB",g:"NAGLU",c:"代谢",d:0},
  {cn:"黏多糖贮积症VI型",al:"Maroteaux-Lamy综合征",en:"Mucopolysaccharidosis Type VI",g:"ARSB",c:"代谢",d:0},
  {cn:"黏多糖贮积症VII型",al:"Sly综合征",en:"Mucopolysaccharidosis Type VII",g:"GUSB",c:"代谢",d:0},
  {cn:"黏脂贮积症III型",al:"假性Hurler多营养不良",en:"Mucolipidosis Type III",g:"GNPTAB",c:"代谢",d:0},
  {cn:"唾液酸贮积症",al:"",en:"Sialidosis",g:"NEU1",c:"代谢",d:0},
  {cn:"Wolman病",al:"",en:"Wolman Disease",g:"LIPA",c:"代谢",d:0},
  {cn:"胆固醇酯贮积症",al:"CESD",en:"Cholesteryl Ester Storage Disease",g:"LIPA",c:"代谢",d:0},
  {cn:"Refsum病",al:"植烷酸贮积症",en:"Refsum Disease",g:"PHYH",c:"代谢",d:0},
  {cn:"Zellweger谱系障碍",al:"脑肝肾综合征",en:"Zellweger Spectrum Disorder",g:"PEX1",c:"代谢",d:0},
  {cn:"Menkes病",al:"卷发综合征",en:"Menkes Disease",g:"ATP7A",c:"代谢",d:0},
  {cn:"遗传性血色病",al:"",en:"Hereditary Hemochromatosis",g:"HFE",c:"代谢",d:0},
  {cn:"Lesch-Nyhan综合征",al:"自毁容貌综合征",en:"Lesch-Nyhan Syndrome",g:"HPRT1",c:"代谢",d:0},
  {cn:"先天性糖基化障碍",al:"CDG",en:"Congenital Disorder of Glycosylation",g:"PMM2",c:"代谢",d:0},
  {cn:"无β脂蛋白血症",al:"",en:"Abetalipoproteinemia",g:"MTTP",c:"代谢",d:0},
  {cn:"Tangier病",al:"",en:"Tangier Disease",g:"ABCA1",c:"代谢",d:0},
  {cn:"家族性低β脂蛋白血症",al:"",en:"Familial Hypobetalipoproteinemia",g:"APOB",c:"代谢",d:0},
  {cn:"原发性高草酸尿症",al:"",en:"Primary Hyperoxaluria",g:"AGXT",c:"肾脏",d:0},
  {cn:"胱氨酸尿症",al:"",en:"Cystinuria",g:"SLC3A1",c:"肾脏",d:0},
  {cn:"肉碱棕榈酰转移酶I缺乏症",al:"CPT1缺乏",en:"Carnitine Palmitoyltransferase I Deficiency",g:"CPT1A",c:"代谢",d:0},
  {cn:"三功能蛋白缺乏症",al:"",en:"Trifunctional Protein Deficiency",g:"HADHA",c:"代谢",d:0},
  {cn:"亚甲基四氢叶酸还原酶缺乏症",al:"MTHFR缺乏",en:"MTHFR Deficiency",g:"MTHFR",c:"代谢",d:0},
  {cn:"肾性尿崩症",al:"",en:"Nephrogenic Diabetes Insipidus",g:"AVPR2",c:"内分泌",d:0},
  {cn:"假性甲状旁腺功能减退症",al:"PHP",en:"Pseudohypoparathyroidism",g:"GNAS",c:"内分泌",d:0},
  {cn:"先天性全身性脂肪营养不良",al:"Berardinelli-Seip综合征",en:"Congenital Generalized Lipodystrophy",g:"AGPAT2",c:"内分泌",d:0},
  {cn:"家族性部分性脂肪营养不良",al:"",en:"Familial Partial Lipodystrophy",g:"LMNA",c:"内分泌",d:0},
  {cn:"垂体柄中断综合征",al:"PSIS",en:"Pituitary Stalk Interruption Syndrome",g:"",c:"内分泌",d:0},
  {cn:"甲状腺激素抵抗综合征",al:"",en:"Thyroid Hormone Resistance Syndrome",g:"THRB",c:"内分泌",d:0},
  {cn:"17α-羟化酶缺乏症",al:"",en:"17-alpha-Hydroxylase Deficiency",g:"CYP17A1",c:"内分泌",d:0},
  {cn:"11β-羟化酶缺乏症",al:"",en:"11-beta-Hydroxylase Deficiency",g:"CYP11B1",c:"内分泌",d:0},
  {cn:"3β-羟类固醇脱氢酶缺乏症",al:"",en:"3-beta-Hydroxysteroid Dehydrogenase Deficiency",g:"HSD3B2",c:"内分泌",d:0},
  {cn:"丙酮酸激酶缺乏症",al:"",en:"Pyruvate Kinase Deficiency",g:"PKLR",c:"血液",d:0},
  {cn:"遗传性抗凝血酶缺乏症",al:"",en:"Hereditary Antithrombin Deficiency",g:"SERPINC1",c:"血液",d:0},
  {cn:"遗传性蛋白C缺乏症",al:"",en:"Hereditary Protein C Deficiency",g:"PROC",c:"血液",d:0},
  {cn:"遗传性蛋白S缺乏症",al:"",en:"Hereditary Protein S Deficiency",g:"PROS1",c:"血液",d:0},
  {cn:"凝血因子XI缺乏症",al:"血友病C",en:"Factor XI Deficiency",g:"F11",c:"血液",d:0},
  {cn:"凝血因子XIII缺乏症",al:"",en:"Factor XIII Deficiency",g:"F13A1",c:"血液",d:0},
  {cn:"中间型地中海贫血",al:"",en:"Thalassemia Intermedia",g:"HBB",c:"血液",d:0},
  {cn:"α地中海贫血",al:"",en:"Alpha-Thalassemia",g:"HBA1",c:"血液",d:0},
  {cn:"遗传性椭圆形红细胞增多症",al:"",en:"Hereditary Elliptocytosis",g:"SPTA1",c:"血液",d:0},
  {cn:"先天性红细胞生成性卟啉病",al:"Günther病",en:"Congenital Erythropoietic Porphyria",g:"UROS",c:"血液",d:0},
  {cn:"红细胞生成性原卟啉病",al:"",en:"Erythropoietic Protoporphyria",g:"FECH",c:"血液",d:0},
  {cn:"周期性中性粒细胞减少症",al:"",en:"Cyclic Neutropenia",g:"ELANE",c:"血液",d:0},
  {cn:"原发性血小板增多症",al:"ET",en:"Essential Thrombocythemia",g:"JAK2",c:"血液",d:0},
  {cn:"常见变异型免疫缺陷病",al:"CVID",en:"Common Variable Immunodeficiency",g:"",c:"免疫",d:0},
  {cn:"高IgM综合征",al:"",en:"Hyper-IgM Syndrome",g:"CD40LG",c:"免疫",d:0},
  {cn:"IPEX综合征",al:"",en:"IPEX Syndrome",g:"FOXP3",c:"免疫",d:0},
  {cn:"Omenn综合征",al:"",en:"Omenn Syndrome",g:"RAG1",c:"免疫",d:0},
  {cn:"慢性黏膜皮肤念珠菌病",al:"CMC",en:"Chronic Mucocutaneous Candidiasis",g:"STAT1",c:"免疫",d:0},
  {cn:"高IgE综合征",al:"Job综合征",en:"Hyper-IgE Syndrome",g:"STAT3",c:"免疫",d:0},
  {cn:"甲羟戊酸激酶缺乏症",al:"高IgD综合征",en:"Mevalonate Kinase Deficiency",g:"MVK",c:"免疫",d:0},
  {cn:"Blau综合征",al:"",en:"Blau Syndrome",g:"NOD2",c:"免疫",d:0},
  {cn:"PAPA综合征",al:"",en:"PAPA Syndrome",g:"PSTPIP1",c:"免疫",d:0},
  {cn:"SAVI综合征",al:"STING相关血管病",en:"SAVI Syndrome",g:"STING1",c:"免疫",d:0},
  {cn:"CANDLE综合征",al:"",en:"CANDLE Syndrome",g:"PSMB8",c:"免疫",d:0},
  {cn:"自身免疫性多内分泌综合征1型",al:"APS-1",en:"Autoimmune Polyendocrine Syndrome Type 1",g:"AIRE",c:"免疫",d:0},
  {cn:"血管型埃勒斯-当洛斯综合征",al:"vEDS",en:"Vascular Ehlers-Danlos Syndrome",g:"COL3A1",c:"心血管",d:0},
  {cn:"Brugada综合征",al:"",en:"Brugada Syndrome",g:"SCN5A",c:"心血管",d:0},
  {cn:"儿茶酚胺敏感性多形性室性心动过速",al:"CPVT",en:"Catecholaminergic Polymorphic Ventricular Tachycardia",g:"RYR2",c:"心血管",d:0},
  {cn:"短QT综合征",al:"",en:"Short QT Syndrome",g:"KCNH2",c:"心血管",d:0},
  {cn:"扩张型心肌病",al:"DCM",en:"Dilated Cardiomyopathy",g:"TTN",c:"心血管",d:0},
  {cn:"限制型心肌病",al:"",en:"Restrictive Cardiomyopathy",g:"",c:"心血管",d:0},
  {cn:"左心室心肌致密化不全",al:"LVNC",en:"Left Ventricular Noncompaction",g:"MYH7",c:"心血管",d:0},
  {cn:"家族性胸主动脉瘤",al:"",en:"Familial Thoracic Aortic Aneurysm",g:"ACTA2",c:"心血管",d:0},
  {cn:"主动脉瓣二叶畸形",al:"",en:"Bicuspid Aortic Valve",g:"NOTCH1",c:"心血管",d:0},
  {cn:"肺静脉闭塞病",al:"PVOD",en:"Pulmonary Veno-Occlusive Disease",g:"EIF2AK4",c:"心血管",d:0},
  {cn:"原发性纤毛运动障碍",al:"PCD",en:"Primary Ciliary Dyskinesia",g:"DNAH5",c:"呼吸",d:0},
  {cn:"Birt-Hogg-Dubé综合征",al:"",en:"Birt-Hogg-Dube Syndrome",g:"FLCN",c:"呼吸",d:0},
  {cn:"肺泡微结石症",al:"",en:"Pulmonary Alveolar Microlithiasis",g:"SLC34A2",c:"呼吸",d:0},
  {cn:"先天性膈疝",al:"",en:"Congenital Diaphragmatic Hernia",g:"",c:"呼吸",d:0},
  {cn:"常染色体隐性多囊肾病",al:"ARPKD",en:"Autosomal Recessive Polycystic Kidney Disease",g:"PKHD1",c:"肾脏",d:0},
  {cn:"Bartter综合征",al:"",en:"Bartter Syndrome",g:"SLC12A1",c:"肾脏",d:0},
  {cn:"Liddle综合征",al:"",en:"Liddle Syndrome",g:"SCNN1B",c:"肾脏",d:0},
  {cn:"激素抵抗型肾病综合征",al:"",en:"Steroid-Resistant Nephrotic Syndrome",g:"NPHS1",c:"肾脏",d:0},
  {cn:"指甲-髌骨综合征",al:"",en:"Nail-Patella Syndrome",g:"LMX1B",c:"肾脏",d:0},
  {cn:"多发性骨软骨瘤",al:"",en:"Multiple Osteochondromas",g:"EXT1",c:"骨骼",d:0},
  {cn:"骨硬化症",al:"石骨症",en:"Osteopetrosis",g:"CLCN7",c:"骨骼",d:0},
  {cn:"进行性假性类风湿性发育不良",al:"PPRD",en:"Progressive Pseudorheumatoid Dysplasia",g:"CCN6",ga:"WISP3",c:"骨骼",d:0},
  {cn:"纤维性结构不良",al:"骨纤维异常增殖症",en:"Fibrous Dysplasia",g:"GNAS",c:"骨骼",d:0},
  {cn:"Crouzon综合征",al:"颅面骨发育不全",en:"Crouzon Syndrome",g:"FGFR2",c:"骨骼",d:0},
  {cn:"Apert综合征",al:"尖头并指综合征",en:"Apert Syndrome",g:"FGFR2",c:"骨骼",d:0},
  {cn:"锁骨颅骨发育不全",al:"",en:"Cleidocranial Dysplasia",g:"RUNX2",c:"骨骼",d:0},
  {cn:"色素失禁症",al:"",en:"Incontinentia Pigmenti",g:"IKBKG",c:"皮肤",d:0},
  {cn:"先天性角化不良",al:"",en:"Dyskeratosis Congenita",g:"DKC1",c:"皮肤",d:0},
  {cn:"皮肤松弛症",al:"",en:"Cutis Laxa",g:"ELN",c:"皮肤",d:0},
  {cn:"掌跖角化症",al:"",en:"Palmoplantar Keratoderma",g:"KRT9",c:"皮肤",d:0},
  {cn:"少汗性外胚层发育不良",al:"",en:"Hypohidrotic Ectodermal Dysplasia",g:"EDA",c:"皮肤",d:0},
  {cn:"斑色鱼鳞病",al:"丑角鱼鳞病",en:"Harlequin Ichthyosis",g:"ABCA12",c:"皮肤",d:0},
  {cn:"X连锁视网膜劈裂症",al:"XLRS",en:"X-linked Retinoschisis",g:"RS1",c:"感官",d:0},
  {cn:"Stargardt病",al:"",en:"Stargardt Disease",g:"ABCA4",c:"感官",d:0},
  {cn:"Best病",al:"卵黄样黄斑营养不良",en:"Best Disease",g:"BEST1",c:"感官",d:0},
  {cn:"先天性白内障",al:"",en:"Congenital Cataract",g:"",c:"感官",d:0},
  {cn:"先天性青光眼",al:"",en:"Congenital Glaucoma",g:"CYP1B1",c:"感官",d:0},
  {cn:"常染色体显性视神经萎缩",al:"ADOA",en:"Autosomal Dominant Optic Atrophy",g:"OPA1",c:"感官",d:0},
  {cn:"Alström综合征",al:"",en:"Alstrom Syndrome",g:"ALMS1",c:"感官",d:0},
  {cn:"角膜营养不良",al:"",en:"Corneal Dystrophy",g:"TGFBI",c:"感官",d:0},
  {cn:"听神经病",al:"",en:"Auditory Neuropathy",g:"OTOF",c:"感官",d:0},
  {cn:"Pendred综合征",al:"",en:"Pendred Syndrome",g:"SLC26A4",c:"感官",d:0},
  {cn:"Li-Fraumeni综合征",al:"",en:"Li-Fraumeni Syndrome",g:"TP53",c:"肿瘤",d:0},
  {cn:"遗传性乳腺癌卵巢癌综合征",al:"HBOC",en:"Hereditary Breast and Ovarian Cancer Syndrome",g:"BRCA1",c:"肿瘤",d:0},
  {cn:"Lynch综合征",al:"遗传性非息肉病性结直肠癌",en:"Lynch Syndrome",g:"MLH1",c:"肿瘤",d:0},
  {cn:"遗传性平滑肌瘤病和肾细胞癌",al:"HLRCC",en:"Hereditary Leiomyomatosis and Renal Cell Cancer",g:"FH",c:"肿瘤",d:0},
  {cn:"髓母细胞瘤",al:"",en:"Medulloblastoma",g:"",c:"肿瘤",d:0},
  {cn:"副神经节瘤",al:"",en:"Paraganglioma",g:"SDHD",c:"肿瘤",d:0},
  {cn:"幼年性息肉病综合征",al:"",en:"Juvenile Polyposis Syndrome",g:"SMAD4",c:"肿瘤",d:0},
  {cn:"复发性多软骨炎",al:"",en:"Relapsing Polychondritis",g:"",c:"风湿",d:0},
  {cn:"结节性多动脉炎",al:"",en:"Polyarteritis Nodosa",g:"",c:"风湿",d:0},
  {cn:"显微镜下多血管炎",al:"MPA",en:"Microscopic Polyangiitis",g:"",c:"风湿",d:0},
  {cn:"肉芽肿性多血管炎",al:"韦格纳肉芽肿",en:"Granulomatosis with Polyangiitis",g:"",c:"风湿",d:0},
  {cn:"嗜酸性肉芽肿性多血管炎",al:"EGPA",en:"Eosinophilic Granulomatosis with Polyangiitis",g:"",c:"风湿",d:0},
  {cn:"抗合成酶综合征",al:"",en:"Antisynthetase Syndrome",g:"",c:"风湿",d:0},
  {cn:"Beckwith-Wiedemann综合征",al:"BWS",en:"Beckwith-Wiedemann Syndrome",g:"11p15",c:"染色体",d:0},
  {cn:"Wolf-Hirschhorn综合征",al:"4p缺失综合征",en:"Wolf-Hirschhorn Syndrome",g:"4p-",c:"染色体",d:0},
  {cn:"9p缺失综合征",al:"",en:"9p Deletion Syndrome",g:"9p-",c:"染色体",d:0},
  {cn:"15q11-q13重复综合征",al:"Dup15q",en:"Dup15q Syndrome",g:"15q11-q13",c:"染色体",d:0},
  {cn:"18q缺失综合征",al:"",en:"18q Deletion Syndrome",g:"18q-",c:"染色体",d:0},
  {cn:"超雌综合征",al:"三X综合征",en:"Triple X Syndrome",g:"47,XXX",c:"染色体",d:0},
  {cn:"47,XYY综合征",al:"",en:"47,XYY Syndrome",g:"47,XYY",c:"染色体",d:0},
  {cn:"遗传性胰腺炎",al:"",en:"Hereditary Pancreatitis",g:"PRSS1",c:"消化",d:0},
  {cn:"微绒毛包涵体病",al:"",en:"Microvillous Inclusion Disease",g:"MYO5B",c:"消化",d:0},
  {cn:"先天性簇状肠病",al:"",en:"Congenital Tufting Enteropathy",g:"EPCAM",c:"消化",d:0},
  {cn:"先天性氯化物腹泻",al:"",en:"Congenital Chloride Diarrhea",g:"SLC26A3",c:"消化",d:0},
  {cn:"杜氏肌营养不良",al:"DMD",en:"Duchenne Muscular Dystrophy",g:"DMD",c:"肌肉",d:0},
  {cn:"贝克肌营养不良",al:"BMD",en:"Becker Muscular Dystrophy",g:"DMD",c:"肌肉",d:0},
  {cn:"肢带型肌营养不良",al:"LGMD",en:"Limb-girdle Muscular Dystrophy",g:"CAPN3",c:"肌肉",d:0},
  {cn:"弗里德赖希共济失调",al:"FRDA",en:"Friedreich Ataxia",g:"FXN",c:"神经",d:0},
  {cn:"Leigh综合征",al:"亚急性坏死性脑脊髓病",en:"Leigh Syndrome",g:"SURF1",c:"神经",d:0},
  {cn:"亚历山大病",al:"",en:"Alexander Disease",g:"GFAP",c:"神经",d:0},
  {cn:"卡纳万病",al:"",en:"Canavan Disease",g:"ASPA",c:"神经",d:0},
  {cn:"Krabbe病",al:"克拉伯病",en:"Krabbe Disease",g:"GALC",c:"神经",d:0},
  {cn:"遗传性压力易感性周围神经病",al:"HNPP",en:"Hereditary Neuropathy with Liability to Pressure Palsies",g:"PMP22",c:"肌肉",d:0},
  {cn:"黏多糖贮积症I型",al:"MPS I",en:"Mucopolysaccharidosis Type I",g:"IDUA",c:"代谢",d:1},
  {cn:"黏多糖贮积症II型",al:"MPS II",en:"Mucopolysaccharidosis Type II",g:"IDS",c:"代谢",d:1},
  {cn:"黏脂贮积症II型",al:"I细胞病",en:"Mucolipidosis Type II",g:"GNPTAB",c:"代谢",d:0},
  {cn:"糖原累积病I型",al:"GSD I",en:"Glycogen Storage Disease Type I",g:"G6PC1",ga:"G6PC",c:"代谢",d:1},
  {cn:"庞贝病",al:"糖原累积病II型",en:"Pompe Disease",g:"GAA",c:"代谢",d:1},
  {cn:"先天性甲状腺功能减退症",al:"甲低",en:"Congenital Hypothyroidism",g:"TSHR",c:"内分泌",d:0},
  {cn:"多发性内分泌腺瘤病1型",al:"MEN1",en:"Multiple Endocrine Neoplasia Type 1",g:"MEN1",c:"内分泌",d:1},
  {cn:"多发性内分泌腺瘤病2型",al:"MEN2",en:"Multiple Endocrine Neoplasia Type 2",g:"RET",c:"内分泌",d:1},
  {cn:"血友病A",al:"甲型血友病",en:"Hemophilia A",g:"F8",c:"血液",d:1},
  {cn:"血友病B",al:"乙型血友病",en:"Hemophilia B",g:"F9",c:"血液",d:1},
  {cn:"血管性血友病",al:"VWD",en:"von Willebrand Disease",g:"VWF",c:"血液",d:0},
  {cn:"遗传性球形红细胞增多症",al:"",en:"Hereditary Spherocytosis",g:"ANK1",c:"血液",d:0},
  {cn:"葡萄糖-6-磷酸脱氢酶缺乏症",al:"蚕豆病",en:"Glucose-6-Phosphate Dehydrogenase Deficiency",g:"G6PD",c:"血液",d:0},
  {cn:"慢性肉芽肿病",al:"CGD",en:"Chronic Granulomatous Disease",g:"CYBB",c:"免疫",d:0},
  {cn:"严重联合免疫缺陷",al:"SCID",en:"Severe Combined Immunodeficiency",g:"IL2RG",c:"免疫",d:0},
  {cn:"自身免疫性淋巴细胞增生综合征",al:"ALPS",en:"Autoimmune Lymphoproliferative Syndrome",g:"FAS",c:"免疫",d:0},
  {cn:"Loeys-Dietz综合征",al:"",en:"Loeys-Dietz Syndrome",g:"TGFBR2",c:"心血管",d:0},
  {cn:"埃勒斯-当洛斯综合征",al:"皮肤弹性过度综合征",en:"Ehlers-Danlos Syndrome",g:"COL5A1",c:"骨骼",d:0},
  {cn:"遗传性出血性毛细血管扩张症",al:"HHT",en:"Hereditary Hemorrhagic Telangiectasia",g:"ENG",c:"心血管",d:0},
  {cn:"长QT综合征",al:"",en:"Long QT Syndrome",g:"KCNQ1",c:"心血管",d:0},
  {cn:"肥厚型心肌病",al:"HCM",en:"Hypertrophic Cardiomyopathy",g:"MYH7",c:"心血管",d:0},
  {cn:"致心律失常性右室心肌病",al:"ARVC",en:"Arrhythmogenic Right Ventricular Cardiomyopathy",g:"PKP2",c:"心血管",d:0},
  {cn:"常染色体显性多囊肾病",al:"ADPKD",en:"Autosomal Dominant Polycystic Kidney Disease",g:"PKD1",c:"肾脏",d:0},
  {cn:"肾单位肾痨",al:"",en:"Nephronophthisis",g:"NPHP1",c:"肾脏",d:0},
  {cn:"Dent病",al:"",en:"Dent Disease",g:"CLCN5",c:"肾脏",d:0},
  {cn:"假性软骨发育不全",al:"",en:"Pseudoachondroplasia",g:"COMP",c:"骨骼",d:0},
  {cn:"脊柱骨骺发育不良",al:"SED",en:"Spondyloepiphyseal Dysplasia",g:"COL2A1",c:"骨骼",d:0},
  {cn:"着色性干皮病",al:"XP",en:"Xeroderma Pigmentosum",g:"XPA",c:"皮肤",d:0},
  {cn:"先天性鱼鳞病",al:"",en:"Ichthyosis",g:"TGM1",c:"皮肤",d:0},
  {cn:"Usher综合征",al:"",en:"Usher Syndrome",g:"MYO7A",c:"感官",d:0},
  {cn:"无虹膜症",al:"",en:"Aniridia",g:"PAX6",c:"感官",d:0},
  {cn:"肾母细胞瘤",al:"Wilms瘤",en:"Wilms Tumor",g:"WT1",c:"肿瘤",d:0},
  {cn:"特纳综合征",al:"Turner综合征",en:"Turner Syndrome",g:"45,X",c:"染色体",d:0},
  {cn:"克氏综合征",al:"Klinefelter综合征",en:"Klinefelter Syndrome",g:"47,XXY",c:"染色体",d:0},
  {cn:"22q11.2缺失综合征",al:"DiGeorge综合征",en:"22q11.2 Deletion Syndrome",g:"22q11.2",c:"染色体",d:0},
  {cn:"猫叫综合征",al:"5p缺失综合征",en:"Cri-du-chat Syndrome",g:"5p-",c:"染色体",d:0},
  {cn:"先天性巨结肠",al:"Hirschsprung病",en:"Hirschsprung Disease",g:"RET",c:"消化",d:0},
  {cn:"神经纤维瘤病1型",al:"NF1",en:"Neurofibromatosis Type 1",g:"NF1",c:"神经",d:1},
  {cn:"神经纤维瘤病2型",al:"NF2",en:"Neurofibromatosis Type 2",g:"NF2",c:"神经",d:1},
  {cn:"黏多糖贮积症IVA型",al:"Morquio A",en:"Mucopolysaccharidosis Type IVA",g:"GALNS",c:"代谢",d:0},
  {cn:"急性间歇性卟啉病",al:"AIP",en:"Acute Intermittent Porphyria",g:"HMBS",c:"代谢",d:0},
];

const E = encodeURIComponent;

const SRC = {
  orphaH:  {n:"Orphanet 疾病库",d:"欧洲罕见病总览：患病率、遗传方式、ICD 映射、专家中心",u:()=>"https://www.orpha.net/en/disease",host:"orpha.net"},
  orpha:   {n:"Orphanet 详情",d:"按 ORPHAcode 直达该病的完整条目",u:id=>`https://www.orpha.net/en/disease/detail/${id}`,host:"orpha.net"},
  omimS:   {n:"OMIM 检索",d:"基因与表型的对应关系（MIM 编号），遗传学写作的基准",u:q=>`https://www.omim.org/search?search=${E(q)}`,host:"omim.org"},
  omimG:   {n:"OMIM 基因检索",d:"以基因符号反查其关联的全部表型条目",u:g=>`https://www.omim.org/search?search=${E(g)}&searchType=gene`,host:"omim.org"},
  omimE:   {n:"OMIM 条目",d:"直接打开该 MIM 编号的条目页",u:id=>`https://www.omim.org/entry/${id}`,host:"omim.org"},
  gr:      {n:"GeneReviews",d:"临床医生写的结构化综述：诊断标准、处理、遗传咨询",u:q=>`https://www.ncbi.nlm.nih.gov/books/?term=${E(q)}`,host:"ncbi.nlm.nih.gov"},
  clinvar: {n:"ClinVar",d:"变异位点的临床意义与提交者评审状态",u:g=>`https://www.ncbi.nlm.nih.gov/clinvar/?term=${E(g)}%5Bgene%5D`,host:"ncbi.nlm.nih.gov"},
  clingen:{n:"ClinGen",d:"基因-疾病因果关系的专家共识分级",u:g=>`https://search.clinicalgenome.org/kb/genes?q=${E(g)}`,host:"clinicalgenome.org"},
  lovd:    {n:"LOVD",d:"按基因分开的位点专用库，收录 ClinVar 之外的位点",u:g=>`https://www.lovd.nl/3.0/search?search=${E(g)}`,host:"lovd.nl"},
  hpoAnn:  {n:"HPO 表型谱",d:"该病的表型注释与报告频率（本站实时拉取）",u:id=>id?`phenotype.html?id=${E(id)}`:"phenotype.html",host:"本站 · 数据来自 HPO"},
  hpo:     {n:"HPO 术语",d:"表型本体的标准编号与定义",u:id=>`https://hpo.jax.org/browse/term/${id}`,host:"hpo.jax.org"},
  nord:    {n:"NORD",d:"面向患者的白话版疾病报告 + 患者组织名录",u:q=>`https://rarediseases.org/?s=${E(q)}`,host:"rarediseases.org"},
  gard:    {n:"GARD",d:"美国 NIH 的通俗条目，含可求助的研究与支持资源",u:()=>"https://rarediseases.info.nih.gov/diseases",host:"rarediseases.info.nih.gov"},
  mlp:     {n:"MedlinePlus Genetics",d:"最容易读懂的一档，适合向家人解释",u:()=>"https://medlineplus.gov/genetics/",host:"medlineplus.gov"},
  pubmed:  {n:"PubMed",d:"文献总库，可按语言/标题摘要限定检索",u:q=>`https://pubmed.ncbi.nlm.nih.gov/?term=${E(q)}`,host:"pubmed.ncbi.nlm.nih.gov"},
  pubmedCN:{n:"PubMed 中文文献",d:"限定中文语种的文献检索",u:q=>`https://pubmed.ncbi.nlm.nih.gov/?term=${E(q)}+AND+chinese%5Bla%5D`,host:"pubmed.ncbi.nlm.nih.gov"},
  uniprot: {n:"UniProt",d:"蛋白层面的功能与变异注释",u:g=>`https://www.uniprot.org/uniprotkb?query=${E(g)}`,host:"uniprot.org"},
  gnomad:  {n:"gnomAD",d:"人群等位基因频率，判断变异是否为常见多态",u:()=>"https://gnomad.broadinstitute.org/",host:"gnomad.broadinstitute.org"},
  decipher:{n:"DECIPHER",d:"染色体微缺失 / 微重复的病例库与 CNV 资源",u:q=>`https://www.deciphergenomics.org/search/patients?q=${E(q)}`,host:"deciphergenomics.org"}
};

/* 判断对照表里的 g 字段到底是基因符号、染色体区带还是核型 */
function gKind(g){
  if(!g) return "";
  const s = String(g).trim();
  if(!s) return "";
  if(/^\d{1,2}\s*,/.test(s)) return "kario";          // 45,X / 47,XXY
  if(/^\d{1,2}[pq]/i.test(s)) return "band";          // 5p- / 22q11.2 / 15q11-q13
  const parts = s.split("/").map(x=>x.trim()).filter(Boolean);
  if(parts.length && parts.every(p=>/^[A-Z][A-Z0-9\-]{0,14}$/.test(p))) return "gene";
  return "";
}

function card(key, url, opts){
  opts = opts || {};
  const s = SRC[key];
  return `<div class="lk ${opts.cls||""}">
    <a href="${url}" aria-label="${s.n}"></a>
    <div class="t"><b>${s.n}</b><em>${s.host}</em></div>
    <div class="d">${s.d}</div>
    <div class="go">打开 →</div>
  </div>`;
}
function group(title, cards){
  if(!cards.length) return "";
  return `<div class="grp"><div class="grp-title">${title}</div><div class="links">${cards.join("")}</div></div>`;
}
function norm(s){ return (s||"").toLowerCase().replace(/[\s\-_·、，,。.]/g,""); }

function findTerm(q){
  const nq = norm(q);
  if(!nq) return null;
  let hit = TERMS.find(t => norm(t.cn)===nq || (t.al && norm(t.al)===nq));
  if(hit) return hit;
  hit = TERMS.find(t => norm(t.en)===nq);
  if(hit) return hit;
  hit = TERMS.find(t => norm(t.cn).includes(nq) || (t.al && norm(t.al).includes(nq)));
  if(hit) return hit;
  hit = TERMS.find(t => norm(t.en).includes(nq));
  return hit || null;
}

function parseQuery(raw){
  const q = (raw||"").trim();
  if(!q) return null;
  let m;
  if((m = q.match(/^orpha\s*:?\s*(\d{1,6})$/i))) return {type:"orpha", id:m[1], raw:q};
  if((m = q.match(/^hp\s*:\s*(\d{7})$/i)))        return {type:"hp", id:"HP:"+m[1], raw:q};
  if((m = q.match(/^(?:omim\s*:?\s*)?(\d{6})$/i))) return {type:"mim", id:m[1], raw:q};
  if((m = q.match(/^(\d{1,5})$/)))                return {type:"num", id:m[1], raw:q};
  if(/^[A-Z][A-Z0-9]{1,9}$/.test(q)){
    const known = TERMS.some(t => (t.g && t.g.toUpperCase().split(/[\/,]/).map(x=>x.trim()).includes(q)) || (t.ga && t.ga.toUpperCase() === q));
    return {type:"gene", id:q, raw:q, known:known};
  }
  return {type:"text", raw:q, term:findTerm(q)};
}

/* =========================================================
   检索台实时概览 —— MyGene.info / MyDisease.info（均开放跨域）
   ========================================================= */
const LD_GF = "symbol,name,alias,genomic_pos,summary,entrezgene,MIM,hgnc,type_of_gene";
const GENE_TYPE_ZH = {
  "protein-coding":"蛋白编码", "protein_coding":"蛋白编码", pseudo:"假基因", "pseudo":"假基因",
  "biological-region":"生物学区域", "biological region":"生物学区域",
  "ncrna":"非编码 RNA", "ncRNA":"非编码 RNA", "non-coding RNA":"非编码 RNA",
  "rna":"RNA 基因", other:"其他", "unknown":"未标注"
};

function ldEsc(s){
  return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function ldChip(label, href, on){
  const cls = "ld-chip" + (on?" on":"");
  return href
    ? `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${ldEsc(label)}</a>`
    : `<span class="${cls}">${ldEsc(label)}</span>`;
}
function ldCard(title, source, body){
  return `<div class="ld-card"><div class="ld-h"><span>${title}</span><em>${source}</em></div><div class="ld-b">${body}</div></div>`;
}

/* 基因概览 */
async function ldGene(g){
  const url = `https://mygene.info/v3/query?q=symbol:${E(g)}&species=human&fields=${LD_GF}&size=1`;
  const r = await fetch(url);
  if(!r.ok) throw new Error("HTTP "+r.status);
  const h = ((await r.json()).hits || [])[0];
  if(!h) return ldCard(`基因概览 · ${g}`, "MYGENE", `<p class="err">MyGene.info 里没有找到 ${ldEsc(g)}。确认是否为人类基因符号（全大写），或该符号已更名。</p>`);

  let gp = h.genomic_pos || {};
  if(Array.isArray(gp)) gp = gp.find(x=>x && x.chr) || gp[0] || {};
  const chr = gp.chr, st = gp.start, en = gp.end;
  const pos = chr ? `chr${chr}: ${Number(st).toLocaleString("en-US")}–${Number(en).toLocaleString("en-US")}（${gp.strand===-1?"负链":"正链"}）` : "—";
  const aliases = (h.alias || []).filter(a=>a !== h.symbol).slice(0, 8);
  const mim = Array.isArray(h.MIM) ? h.MIM[0] : h.MIM;
  const typeZh = GENE_TYPE_ZH[h.type_of_gene] || GENE_TYPE_ZH[String(h.type_of_gene||"").toLowerCase()] || h.type_of_gene || "—";

  const rows = [
    ["全称", ldEsc(h.name || "—")],
    ["位置", ldEsc(pos)],
    ["基因类型", ldEsc(typeZh)],
    h.ensemblgene || gp.ensemblgene ? ["Ensembl", ldEsc(h.ensemblgene || gp.ensemblgene)] : null,
    h.entrezgene ? ["NCBI Gene", ldEsc(h.entrezgene)] : null,
    mim ? ["OMIM 基因号", ldEsc(mim)] : null,
    h.hgnc ? ["HGNC", ldEsc(h.hgnc)] : null
  ].filter(Boolean);

  const chips = [
    mim ? ldChip("OMIM "+mim, `https://www.omim.org/entry/${mim}`) : "",
    h.entrezgene ? ldChip("NCBI Gene", `https://www.ncbi.nlm.nih.gov/gene/${h.entrezgene}`) : "",
    (h.ensemblgene||gp.ensemblgene) ? ldChip("Ensembl", `https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=${h.ensemblgene||gp.ensemblgene}`) : "",
    ldChip("Monarch", `https://monarchinitiative.org/search?q=${E(g)}`),
    ldChip("gnomAD", `https://gnomad.broadinstitute.org/gene/${h.ensemblgene||gp.ensemblgene||g}`),
    chr ? ldChip("UCSC", `https://genome.ucsc.edu/cgi-bin/hgTracks?db=hg38&position=chr${chr}:${st}-${en}`) : "",
    ldChip("MGI 小鼠同源", `https://www.informatics.jax.org/searchtool/Search.do?query=${E(g)}`),
    ldChip("IMPC 表型", `https://www.mousephenotype.org/data/search?term=${E(g)}`)
  ].filter(Boolean).join("");

  return ldCard(
    `基因概览 · <code style="font-family:var(--mono);font-size:12px;color:var(--gold);font-weight:400">${ldEsc(h.symbol||g)}</code>`,
    "MYGENE.INFO · 实时",
    `<div class="ld-kv">${rows.map(([k,v])=>`<div class="k">${k}</div><div class="v">${v}</div>`).join("")}</div>
     ${aliases.length?`<div class="small">别名：${aliases.map(ldEsc).join(" · ")}</div>`:""}
     ${h.summary?`<details class="ld-det"><summary>基因功能摘要（NCBI Gene 原文，未翻译）</summary><p>${ldEsc(h.summary)}</p></details>`:""}
     <div class="ld-chips">${chips}</div>`
  );
}

/* HPO 表型条数与小样例（疾病概览用） */
function ldHpZh(id){
  if(typeof HP_ZH === "undefined") return "";
  return HP_ZH[String(parseInt(String(id).replace(/^HP:/,""), 10))] || "";
}
async function ldHpoLine(hpId){
  try{
    const r = await fetch(`https://ontology.jax.org/api/network/annotation/${encodeURIComponent(hpId)}`);
    if(!r.ok) return "";
    const d = await r.json();
    let all = [];
    if(Array.isArray(d)) all = d;
    else if(d && d.categories) all = Object.values(d.categories).flat();
    if(!all.length) return "";
    const sample = all.slice(0, 8).map(p => ldHpZh(p.id) || p.name).filter(Boolean);
    return `<div class="small" style="line-height:1.7">HPO 已收录 <b style="color:var(--green)">${all.length}</b> 条表型注释${sample.length?`，例如：${sample.map(ldEsc).join("、")}${all.length>sample.length?" 等":""}`:""}</div>`;
  }catch(e){ return ""; }
}

/* 疾病概览 */
async function ldDisease(q, p){
  const url = `https://mydisease.info/v1/query?q=${q}&fields=_id,mondo.label,mondo.definition,mondo.synonym,mondo.xrefs&size=5`;
  const r = await fetch(url);
  if(!r.ok) throw new Error("HTTP "+r.status);
  let hits = (await r.json()).hits || [];
  if(!hits.length) return "";
  // 优先选带 OMIM / Orphanet 交叉编号的条目
  const score = h => {
    const x = (h.mondo && h.mondo.xrefs) || {};
    return (x.omim?4:0) + (x.orphanet?3:0) + (x.gard?1:0);
  };
  hits = hits.slice().sort((a,b)=>score(b)-score(a));
  const h = hits[0], m = h.mondo || {}, x = m.xrefs || {};
  const omim = (x.omim||[])[0], orpha = (x.orphanet||[])[0], gard = (x.gard||[])[0];
  const mesh = (x.mesh||[])[0], icd = (x.icd10cm||[])[0];
  const syn = ((m.synonym||{}).exact || []).slice(0,6);
  const def = String(m.definition || "")
    .replace(/\s*[\(\[]\s*https?:\/\/[^\)\]]+[\)\]]/g, "")
    .replace(/\s*https?:\/\/\S+/g, "")
    .trim();

  const chips = [
    ldChip(h._id, `https://monarchinitiative.org/disease/${h._id}`, true),
    omim ? ldChip("OMIM "+omim, `https://www.omim.org/entry/${omim}`, true) : "",
    orpha ? ldChip("ORPHA:"+orpha, `https://www.orpha.net/en/disease/detail/${orpha}`, true) : "",
    (orpha||omim) ? ldChip("本站表型谱", `phenotype.html?id=${orpha?"ORPHA:"+orpha:"OMIM:"+omim}`) : "",
    mesh ? ldChip("MeSH "+mesh, `https://meshb.nlm.nih.gov/record/ui?ui=${mesh}`) : "",
    gard ? ldChip("GARD", `https://rarediseases.info.nih.gov/diseases?q=${E(gard)}`) : "",
    icd ? ldChip("ICD-10 "+icd, "") : "",
    ldChip("ClinGen", `https://search.clinicalgenome.org/kb/genes?q=${E(m.label||"")}`),
    ldChip("PubMed", `https://pubmed.ncbi.nlm.nih.gov/?term=${E('"'+ (m.label||p.raw) +'"')}`)
  ].filter(Boolean).join("");

  const hpId = orpha ? "ORPHA:" + orpha : (omim ? "OMIM:" + omim : "");
  const hpoLine = hpId ? await ldHpoLine(hpId) : "";

  return ldCard(
    `疾病概览 · ${ldEsc(m.label || p.raw)}`,
    "MYDISEASE.INFO / MONDO · 实时",
    `${x.omim||x.orphanet?'<div class="small" style="color:var(--green);font-weight:600">已通过 MONDO 交叉编号反查到精确入口，下面的直达链接比搜索式更准。</div>':""}
     ${def?`<div style="font-size:12.5px;color:var(--ink-2);line-height:1.75">${ldEsc(def)}</div>`:""}
     ${hpoLine}
     ${syn.length?`<div class="small">同义名：${syn.map(ldEsc).join(" · ")}</div>`:""}
     <div class="ld-chips">${chips}</div>`
  );
}

async function loadLiveDetail(p){
  const box = document.getElementById("liveDetail");
  if(!box) return;
  if(p.type === "hp"){ box.remove(); return; }

  let gene = "", disQ = "";
  if(p.type === "gene") gene = p.id;
  else if(p.type === "orpha" || p.type === "num") disQ = "mondo.xrefs.orphanet:" + p.id;
  else if(p.type === "mim") disQ = "mondo.xrefs.omim:" + p.id;
  else if(p.type === "text"){
    const en = p.term ? p.term.en : p.raw;
    disQ = '"' + en + '"';
    if(p.term && p.term.g && gKind(p.term.g) === "gene") gene = String(p.term.g).split("/")[0].trim();
  }

  const jobs = [];
  if(gene) jobs.push(ldGene(gene).catch(()=>""));
  if(disQ) jobs.push(ldDisease(disQ, p).catch(()=>""));
  if(!jobs.length){ box.remove(); return; }

  const parts = (await Promise.all(jobs)).filter(Boolean);
  if(!parts.length){
    box.innerHTML = `<div class="ld-skel">实时概览这次没取到（网络或接口限流）。下面的链接不依赖它，照常可用。</div>`;
    return;
  }
  box.innerHTML = parts.join("");
}

function render(raw){
  const box = document.getElementById("result");
  if(!box) return;
  const p = parseQuery(raw);
  if(!p){ box.innerHTML = `<div class="empty">请输入病名、基因或编号。</div>`; return; }
  let head = "", cards = [];

  if(p.type==="orpha" || p.type==="num"){
    head = `<div class="ident">
      <div class="ident-main">
        <div class="cn">ORPHA:${p.id}<span class="badge">ORPHA 编号</span></div>
        <div class="en">Orphanet 罕见病编号 · 由 Orphanet 统一分配与维护</div>
      </div>
      <div class="ident-meta">
        <div class="meta-i"><div class="k">建议先做</div><div class="v">打开 Orphanet 详情页核对病名</div></div>
        <div class="meta-i"><div class="k">表型谱</div><div class="v">可到表型谱页拉取</div></div>
      </div>
    </div>`;
    cards = [
      group("疾病总览", [ card("orpha", SRC.orpha.u(p.id)), card("hpoAnn", SRC.hpoAnn.u("ORPHA:"+p.id)) ]),
      group("文献", [ card("pubmed", SRC.pubmed.u("ORPHA"+p.id)) ])
    ];
    const ph = document.getElementById("phInput"); if(ph) ph.value = "";
  }
  else if(p.type==="mim"){
    head = `<div class="ident">
      <div class="ident-main">
        <div class="cn">OMIM ${p.id}<span class="badge">MIM 编号</span></div>
        <div class="en">Online Mendelian Inheritance in Man · Johns Hopkins 大学维护</div>
      </div>
      <div class="ident-meta">
        <div class="meta-i"><div class="k">编号性质</div><div class="v">6 位数字，可能是基因或表型</div></div>
        <div class="meta-i"><div class="k">表型谱</div><div class="v">可到表型谱页拉取</div></div>
      </div>
    </div>`;
    cards = [
      group("疾病总览", [ card("omimE", SRC.omimE.u(p.id)), card("hpoAnn", SRC.hpoAnn.u("OMIM:"+p.id)) ]),
      group("变异与文献", [
        card("clinvar", `https://www.ncbi.nlm.nih.gov/clinvar/?term=${p.id}%5BMIM%5D`),
        card("pubmed", SRC.pubmed.u(p.id))
      ])
    ];
  }
  else if(p.type==="hp"){
    const hz = (typeof HP_ZH !== "undefined" && HP_ZH[String(parseInt(p.id.slice(3),10))]) || "";
    head = `<div class="ident">
      <div class="ident-main">
        <div class="cn">${hz||p.id}<span class="badge">HPO 表型编号</span></div>
        <div class="en">${hz? p.id+" · ":""}Human Phenotype Ontology term</div>
      </div>
      <div class="ident-meta">
        <div class="meta-i"><div class="k">前缀</div><div class="v">HP = Human Phenotype</div></div>
        <div class="meta-i"><div class="k">用途</div><div class="v">标化病历中的症状描述</div></div>
      </div>
    </div>`;
    cards = [ group("表型本体", [ card("hpo", SRC.hpo.u(p.id)) ]) ];
  }
  else if(p.type==="gene"){
    const g = p.id;
    head = `<div class="ident">
      <div class="ident-main">
        <div class="cn">${g}<span class="badge ${p.known?"":"mut"}">${p.known?"已知致病基因":"按基因符号检索"}</span></div>
        <div class="en">Gene symbol · 按 HGNC 规范以大写表示人类基因</div>
      </div>
      <div class="ident-meta">
        <div class="meta-i"><div class="k">建议顺序</div><div class="v">ClinGen → ClinVar → OMIM</div></div>
        <div class="meta-i"><div class="k">注意</div><div class="v">符号大小写敏感</div></div>
      </div>
    </div>`;
    cards = [
      group("这个基因导致什么病", [
        card("omimG", SRC.omimG.u(g)),
        card("clingen", SRC.clingen.u(g)),
        card("gr", SRC.gr.u(g))
      ]),
      group("这个基因上的变异", [
        card("clinvar", SRC.clinvar.u(g)),
        card("lovd", SRC.lovd.u(g), {cls:"alt"}),
        card("gnomad", SRC.gnomad.u(g), {cls:"alt"})
      ]),
      group("蛋白与文献", [
        card("uniprot", SRC.uniprot.u(g)),
        card("pubmed", SRC.pubmed.u(g+"[gene]"))
      ])
    ];
  }
  else {
    const t = p.term;
    const en = t ? t.en : p.raw;
    const rawG = t && t.g ? String(t.g).trim() : "";
    const kind = gKind(rawG);
    const gene = kind === "gene" ? rawG.split("/")[0].trim() : rawG;
    head = `<div class="ident">
      <div class="ident-main">
        <div class="cn">${t ? t.cn : p.raw}<span class="badge ${t?"":"warn"}">${t?"已匹配中文术语":"未匹配，按原文检索"}</span></div>
        <div class="en">${en}</div>
        ${t?`<div class="small" style="margin-top:8px">所属系统：${t.c}${t.al?" · 别名："+t.al:""}${rawG?(kind==="gene"?" · 基因：":" · 染色体"+ (kind==="band"?"区带：":"核型："))+rawG:""}</div>`:
            `<div class="small" style="margin-top:8px">没有在这张 ${TERMS.length} 条的对照表里找到。若这是中文病名，建议先补一个英文名再检索。</div>`}
      </div>
      <div class="ident-meta">
        <div class="meta-i"><div class="k">英文检索词</div><div class="v">${en}</div></div>
        <div class="meta-i"><div class="k">${kind==="gene"?"致病基因":(kind?"染色体位置":"致病基因")}</div><div class="v">${gene || "—"}</div></div>
      </div>
    </div>`;
    cards.push(group("先看这个病是什么", [
      card("orphaH", SRC.orphaH.u()),
      card("omimS", SRC.omimS.u(en)),
      card("gr", SRC.gr.u(en)),
      card("nord", SRC.nord.u(en), {cls:"alt"}),
      card("gard", SRC.gard.u(), {cls:"alt"}),
      card("mlp", SRC.mlp.u(), {cls:"alt"})
    ]));
    if(gene && kind === "gene"){
      const clinvarURL = gene.includes("-")
        ? `https://www.ncbi.nlm.nih.gov/clinvar/?term=${E(gene)}`   // 融合基因：按文本检索，[gene] 限定会没有结果
        : SRC.clinvar.u(gene);
      cards.push(group("基因与变异（按 "+gene+"）", [
        card("clinvar", clinvarURL),
        card("clingen", SRC.clingen.u(gene)),
        card("lovd", SRC.lovd.u(gene)),
        card("uniprot", SRC.uniprot.u(gene))
      ]));
    }else if(gene && (kind === "band" || kind === "kario")){
      cards.push(group(`染色体${kind==="band"?"区带":"核型"}资源（按 ${gene}）`, [
        card("decipher", SRC.decipher.u(gene)),
        card("clinvar", `https://www.ncbi.nlm.nih.gov/clinvar/?term=${E(gene)}`),
        card("omimS", SRC.omimS.u(gene)),
        card("pubmed", SRC.pubmed.u(gene))
      ]));
    }
    cards.push(group("文献", [
      card("pubmed", SRC.pubmed.u(en)),
      card("pubmedCN", SRC.pubmedCN.u(en))
    ]));
  }

  const tip = (p.type==="orpha"||p.type==="mim")
    ? `<p class="note" style="margin-bottom:16px">编号已就绪。<a href="phenotype.html?id=${p.type==="orpha"?"ORPHA:":"OMIM:"}${p.id}">在表型谱浏览器中打开这个编号 →</a></p>`
    : (p.type==="text" && !p.term
        ? `<p class="note" style="margin-bottom:16px">未匹配到对照表条目，因此没有生成「按基因」的链接。这不影响检索——所有链接都直接用你输入的原文。</p>`
        : "");

  box.innerHTML = head + tip + cards.join("");

  const ident = box.querySelector(".ident");
  if(ident){
    ident.insertAdjacentHTML("afterend", `<div id="liveDetail" class="ld"><div class="ld-skel">正在向 MyGene.info 与 MyDisease.info 拉取实时概览…</div></div>`);
    loadLiveDetail(p);
  }
}

/* ---------- 检索台绑定 ---------- */
(function initSearch(){
  const input = document.getElementById("q");
  const btn = document.getElementById("btnSearch");
  const box = document.getElementById("result");
  if(input && btn && box){
    btn.addEventListener("click", ()=>{ render(input.value); });
    input.addEventListener("keydown", e=>{ if(e.key==="Enter") btn.click(); });
    document.querySelectorAll(".chip[data-q]").forEach(el=>{
      el.addEventListener("click", ()=>{ input.value = el.dataset.q; render(input.value); });
    });
    const param = new URLSearchParams(location.search).get("q");
    if(param){ input.value = param; render(param); }
  }
})();

/* ---------- 对照表渲染 ---------- */
(function initGlossary(){
  const body = document.getElementById("idxBody");
  if(!body) return;
  let curCat = "全部";

  let onlyCat = false;

  function renderIndex(){
    const kw = norm(document.getElementById("idxSearch").value);
    const rows = TERMS.filter(t=>{
      if(onlyCat && t.d!==1) return false;
      if(curCat!=="全部" && t.c!==curCat) return false;
      if(!kw) return true;
      return norm(t.cn).includes(kw) || norm(t.al||"").includes(kw) || norm(t.en).includes(kw) || norm(t.g||"").includes(kw) || norm(t.ga||"").includes(kw);
    });
    body.innerHTML = rows.length ? rows.map(t=>`
      <tr>
        <td class="name">${t.cn}${t.al?`<div class="small" style="font-weight:400;margin-top:1px;color:var(--ink-3)">${t.al}</div>`:""}</td>
        <td class="en">${t.en}</td>
        <td class="gene">${t.g||"<span class='small'>—</span>"}${t.ga?`<div class="small" style="font-weight:400;margin-top:1px;color:var(--ink-3)">旧 ${t.ga}</div>`:""}</td>
        <td><span class="tag">${t.c}</span></td>
        <td>${t.d===1?'<span class="tag y">目录</span>':'<span class="small" style="color:var(--ink-3)">—</span>'}</td>
        <td><a class="btn ghost mini" style="text-decoration:none;display:inline-block" href="search.html?q=${encodeURIComponent(t.cn)}">查</a></td>
      </tr>`).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--ink-3);padding:26px">没有匹配的条目</td></tr>`;
    return rows.length;
  }

  const chips = document.getElementById("idxCats");
  const ORDER = ["神经","肌肉","代谢","内分泌","血液","免疫","心血管","呼吸","肾脏","骨骼","皮肤","感官","肿瘤","风湿","染色体","消化","其他"];
  const present = new Set(TERMS.map(t=>t.c));
  const cats = ["全部", ...ORDER.filter(c=>present.has(c)), ...Array.from(present).filter(c=>!ORDER.includes(c))];
  chips.innerHTML = cats.map((c,i)=>
    `<button class="chip" data-cat="${c}" style="${i===0?"border-color:var(--green);color:var(--green);background:var(--green-soft)":""}">${c}</button>`
  ).join("");
  chips.querySelectorAll("[data-cat]").forEach(b=>{
    b.addEventListener("click", ()=>{
      curCat = b.dataset.cat;
      chips.querySelectorAll("[data-cat]").forEach(x=>{ x.style.borderColor=""; x.style.color=""; x.style.background=""; });
      b.style.borderColor="var(--green)"; b.style.color="var(--green)"; b.style.background="var(--green-soft)";
      renderIndex();
    });
  });
  const cnt = document.getElementById("idxCount");
  if(cnt) cnt.textContent = TERMS.length;
  const shown = document.getElementById("idxShown");
  const origRender = renderIndex;
  renderIndex = function(){
    const n = origRender();
    if(shown) shown.textContent = n;
  };
  const only = document.getElementById("idxOnlyCat");
  if(only){
    only.addEventListener("change", ()=>{ onlyCat = only.checked; renderIndex(); });
  }
  document.getElementById("idxSearch").addEventListener("input", renderIndex);
  renderIndex();
})();
