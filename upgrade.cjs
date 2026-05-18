/* one-shot upgrade — delete after run */
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'medData.js');
const src = fs.readFileSync(file, 'utf8');
const arrMatch = src.match(/const medData = (\[[\s\S]*\])\s*;?\s*$/);
if (!arrMatch) throw new Error('parse failed');
const old = eval(arrMatch[1]);

const CHAPTER = {
  Hematology: '血液免疫',
  Gastroenterology: '脾胃',
  Hepatology: '肝胆',
  Neurology: '神经',
  Cardiovascular: '心肺',
  Orthopedics: '骨髓',
  Urology: '泌尿生殖',
  Endocrinology: '内分泌',
  Pulmonology: '心肺',
  Immunology: '血液免疫',
  Dermatology: '感官皮肤',
  Anatomy: '基础词缀',
  Pharmacology: '基础词缀',
  Surgery: '基础词缀',
  Oncology: '基础词缀',
  Obstetrics: '泌尿生殖',
  Pediatrics: '基础词缀',
  Ophthalmology: '感官皮肤',
  ENT: '感官皮肤',
  General: '基础词缀',
};

function classifySystem(word, meaning, example) {
  const s = (word + meaning + example).toLowerCase();
  if (/肝|hepat|胆|chol|bili|icter|黄疸|胆汁|pancreat/.test(s)) return 'Gastroenterology';
  if (/胃|gastr|脾|splen|肠|enter|消化|peps|duoden|jejun|ileo|cec|sigmoid|rect|proct|periton|pylor|结肠/.test(s)) return 'Gastroenterology';
  if (/骨|oste|髓|chondr|关节|arthr|spondyl|myo|肌|stern|ili|ischi|maxill|brachi|dactyl|pod|dorsi|lumb|ten|tend|burs/.test(s)) return 'Orthopedics';
  if (/神经|neur|脑|encephal|cerebr|mening|精神|psych|gangli|gli/.test(s)) return 'Neurology';
  if (/心|card|肺|pulm|pneum|pne|呼吸|trache|bronch|thorac|alveol|pleur|aort|arteri/.test(s)) return /心|card|aort|arteri|thromb/.test(s) ? 'Cardiovascular' : 'Pulmonology';
  if (/血|hem|haem|emia|血管|angi|vas|静脉|phleb|ven|淋巴|lymph|thromb|plasm|erythr|leuk|immun|septic/.test(s)) return 'Hematology';
  if (/肾|nephr|ren|膀胱|cyst|vesic|尿|ur|ureter|urethr|子宫|hyster|uter|metr|卵巢|oophor|ovari|睾丸|orch|阴道|vagin|colp|salping|乳房|mamm|mast|gonad/.test(s)) return 'Urology';
  if (/甲状腺|thyr|肾上腺|adren|胰岛|insul|cortic/.test(s)) return 'Endocrinology';
  if (/眼|ophthalm|ocul|耳|ot|aur|鼻|nas|rhin|皮肤|derm|cut|齿|dent|odont/.test(s)) return 'Dermatology';
  if (/前|后|上|下|内|外|inter|intra|extra|sub|super|supra|ante|post|dorsi|anter|uni|bi|tri|semi|hemi|ambi|para|peri|retro|trans/.test(s)) return 'Anatomy';
  return 'General';
}

const DEEP = {
  'a-': {
    definition: '希腊语前缀 a-/an-（无、缺乏、否定），置于词根前表示缺失、减少或否定该结构/功能；常与血液、感觉、营养类词根连用。',
    history: '源自古希腊语 ἀ-（an- 在元音前），护理文书常见于 anemia（贫血）、apnea（呼吸暂停）、aphasia（失语）等否定性诊断表述。',
    commonWords: ['Anemia（贫血：a-无 + -emia血）', 'Apnea（呼吸暂停：a-无 + pne呼吸）', 'Aphagia（吞咽不能：a-无 + phag吞）'],
    clinical: '【内科/血液科】贫血（anemia）为 NCLEX 超高频：Hb 降低致乏力、苍白、心动过速；急性失血与慢性缺铁表现不同。产科/postpartum 大出血可致低血容量+贫血；儿科缺铁性贫血多见生长迟缓。',
    medication: '缺铁性贫血：Ferrous sulfate（硫酸亚铁）补铁；严重贫血/失血：Packed RBC transfusion（浓缩红细胞）；EPO（促红素）用于肾性贫血。',
    nursing: '监测 Hb/Hct、网织红细胞与出血征象（黑便、月经量、伤口渗血）；补铁时避与茶/钙同服，观察便秘/GI 不适；输血按双核对与反应监护（发热、荨麻疹、呼吸困难）。',
  },
  'an-': {
    definition: '与 a- 同义，在元音或 h 前多用 an-，表示“无、缺乏、不能”。',
    history: '拉丁化希腊否定前缀；NCLEX 题型常要求区分 an-（否定）与 anti-（对抗）。',
    commonWords: ['Anemia（贫血）', 'Anuria（无尿）', 'Analgesia（无痛：an-无 + alges痛）'],
    clinical: '无尿（anuria）提示急性肾损伤或尿路梗阻，尿量 <50 mL/24h 需紧急评估；贫血与术后/创伤失血密切相关，儿科营养性缺铁常见。',
    medication: 'Anuria/AKI：按病因利尿剂或停用肾毒性药（NSAIDs、氨基糖苷）；贫血依因补铁/输血/EPO。',
    nursing: '严格出入量与体重监测；留置导尿者确认通畅；贫血患者活动耐量评估+跌倒预防，输血监护同 a-。',
  },
  '-emia': {
    definition: '后缀 -emia 表示“血液状态/存在于血中”，前接词根描述血液成分异常（增多、减少或毒性物质）。',
    history: '希腊语 haima（血）；实验室报告与 NCLEX 必考：anemia、leukemia、septicemia、hyperglycemia（虽非典型血后缀但概念相通）。',
    commonWords: ['Anemia（贫血）', 'Leukemia（白血病）', 'Septicemia/Sepsis（败血症）', 'Hyperkalemia（高钾血症）'],
    clinical: '【内科/急诊/ICU】高钾血症可致致命心律失常；败血症需早期识别 SIRS/器官衰竭；白血病患儿出血/感染风险高；贫血贯穿外科失血与慢性病。',
    medication: 'Hyperkalemia：Calcium gluconate（心肌保护）、Insulin+Glucose、Kayexalate；Sepsis：广谱抗生素+液体复苏；Leukemia：化疗方案（如 ATRA 用于 APL）。',
    nursing: '电解质结果危急值立即报告；败血症监测乳酸、尿量、MAP；化疗患者中性粒细胞减少期严格保护性隔离与出血预防。',
  },
  'hem(at)-': {
    definition: '词根 hemat-/haem- 意为血液；构成血液学、红细胞/白细胞相关术语。',
    history: '希腊 haima；护理必会 hematuria、hemoglobin、hematocrit、hemoptysis 等。',
    commonWords: ['Hemoglobin（血红蛋白）', 'Hematuria（血尿）', 'Hemoptysis（咯血）'],
    clinical: '血尿提示泌尿系感染、结石或肿瘤；咯血需与呕血鉴别，量大时窒息风险；术后 Hgb 监测判断失血。',
    medication: 'GI/泌尿出血：Pantoprazole（PPI）；咯血严重：Tranexamic acid；贫血见 iron/ transfusion。',
    nursing: '观察出血量、颜色、生命体征；咯血患者患侧卧位防窒息；留取尿/痰标本送检前宣教。',
  },
  'haem(at)-': {
    definition: '英式拼写 hemat-，义同“血液”。',
    history: '与 hem(at)- 完全等价，国际试卷两种拼写均可能出现。',
    commonWords: ['Haemoglobin（血红蛋白）', 'Haematuria（血尿）', 'Haemorrhage（出血）'],
    clinical: '同 hem(at)-：出血、贫血、血栓与凝血障碍为护理评估核心。',
    medication: '同 hem(at)-。',
    nursing: '同 hem(at)-；注意英式/美式化验单缩写（Hb vs HGB）。',
  },
  'erythr(o)-': {
    definition: '词根 erythr- 表示红色，尤指红细胞/红细胞系。',
    history: '希腊 erythros（红）；与 -cyte 构成 erythrocyte。',
    commonWords: ['Erythrocyte（红细胞）', 'Erythropoietin（促红素）', 'Polycythemia（红细胞增多症）'],
    clinical: '肾性贫血因 EPO 不足；真性红细胞增多症血液黏稠，血栓风险↑；新生儿红细胞增多症需监测胆红素。',
    medication: 'Epoetin alfa（促红素）用于慢性肾病贫血；Polycythemia vera 可用 Hydroxyurea。',
    nursing: '促红素注射监测 Hb 上升过快致高血压/血栓；鼓励足量液体；观察头痛、红斑性肢痛症。',
  },
  'leuk(o)-': {
    definition: '词根 leuk- 表示白色，指白细胞或苍白。',
    history: '希腊 leukos；白血病、白细胞减少症为 NCLEX 重点。',
    commonWords: ['Leukocyte（白细胞）', 'Leukemia（白血病）', 'Leukopenia（白细胞减少）'],
    clinical: '化疗后 leukopenia 感染风险极高；白血病发热为急症；儿童 ALL 护理强调感染与出血双向防护。',
    medication: '化疗：Vincristine、Asparaginase（儿童 ALL 方案组成）；感染：Filgrastim（G-CSF）升白细胞。',
    nursing: '中性粒细胞<500 时保护性隔离、手卫生、避免生花/宠物；发热立即血培养并报告；避免肌注与直肠测温。',
  },
  '-cyte': {
    definition: '后缀 -cyte 表示细胞，前接词根说明细胞类型。',
    history: '希腊 kytos（细胞）；血细胞分类是化验单阅读基础。',
    commonWords: ['Erythrocyte（红细胞）', 'Leukocyte（白细胞）', 'Thrombocyte（血小板）'],
    clinical: '血小板减少（thrombocytopenia）致出血倾向；白细胞分类提示细菌/病毒感染；溶血时红细胞破坏↑。',
    medication: 'ITP：Prednisone、IVIG；严重出血：Platelet transfusion。',
    nursing: '血小板低避免创伤性操作（刷牙用软毛、禁抠鼻）；观察皮肤瘀斑、牙龈出血、黑便。',
  },
  '-penia': {
    definition: '后缀 -penia 表示“减少、缺乏”，多用于血细胞或精子数量减少。',
    history: '希腊 penia（贫困、缺乏）；与 -emia 组合区分“血中状态”与“数量减少”。',
    commonWords: ['Leukopenia（白细胞减少）', 'Thrombocytopenia（血小板减少）', 'Neutropenia（中性粒细胞减少）'],
    clinical: '化疗相关 neutropenia 是发热性中性粒细胞减少症（FN）高危；血小板减少可致颅内出血（极低时）。',
    medication: 'Filgrastim（G-CSF）；严重血小板减少：Platelet transfusion。',
    nursing: '每日口腔皮肤黏膜出血评估；发热按脓毒症路径处理；教育避免阿司匹林等抗血小板药（医嘱指导下）。',
  },
  'cardi(o)-': {
    definition: '词根 cardi- 表示心脏，构成心脏病学、心肌、心包等专业术语。',
    history: '希腊 kardia；心电图、肌钙蛋白、BNP 为心血管护理核心指标。',
    commonWords: ['Myocardial infarction（心肌梗死）', 'Cardiomyopathy（心肌病）', 'Pericarditis（心包炎）'],
    clinical: '【心内科/急诊】胸痛患者需鉴别 MI、主动脉夹层、肺栓塞；心衰患者液体潴留与呼吸困难；儿科先天性心脏病术前术后监护。',
    medication: 'ACS：Aspirin、Clopidogrel、Heparin、Nitroglycerin、Morphine（按医嘱）；心衰：Furosemide、Lisinopril、Metoprolol、Spironolactone。',
    nursing: '12 导联 ECG 时机、肌钙蛋白序列监测；心衰每日体重/出入量/I&O；硝酸甘油舌下含服坐位、头痛正常、低血压停药报告。',
  },
  'hyper-': {
    definition: '前缀 hyper- 表示“过多、高于正常、过度”。',
    history: '希腊 hyper；与 hypo- 对立，血压/血糖/血钾考点极高。',
    commonWords: ['Hypertension（高血压）', 'Hyperglycemia（高血糖）', 'Hyperkalemia（高钾血症）'],
    clinical: '高血压可致卒中、肾损害；DKA/HHS 高血糖危象；高钾致 Peaked T wave、室颤风险。',
    medication: 'HTN：Amlodipine、Lisinopril、Hydrochlorothiazide；高钾急救：Calcium gluconate、Insulin+Glucose。',
    nursing: '血压双上肢/体位测量规范；降糖药致低血糖教育；高钾限制高钾饮食、监测 ECG。',
  },
  'hyp(o)-': {
    definition: '前缀 hypo- 表示“过少、低于正常、不足”。',
    history: '希腊 hypo；低血压、低钠、低氧为 ICU 常见危急情况。',
    commonWords: ['Hypotension（低血压）', 'Hypoxia（缺氧）', 'Hypothyroidism（甲状腺功能减退）'],
    clinical: '休克早期代偿性心率↑；低氧血症发绀、意识改变；甲减怕冷、便秘、反射减慢。',
    medication: '休克：Norepinephrine、Normal saline 复苏；低氧：Oxygen therapy；甲减：Levothyroxine。',
    nursing: '低血压监测 MAP、尿量、乳酸；氧疗 SpO2 目标个体化；甲减服药空腹、不可自行停药。',
  },
  'brady-': {
    definition: '前缀 brady- 表示“缓慢”。',
    history: '希腊 bradys；心律与呼吸频率评估必考。',
    commonWords: ['Bradycardia（心动过缓）', 'Bradypnea（呼吸过缓）', 'Bradyarrhythmia（缓慢型心律失常）'],
    clinical: '窦性心动过缓可见于运动员或 β 阻滞剂；症状性心动过缓需阿托品/起搏；阿片过量致 bradypnea。',
    medication: 'Atropine（阿托品）用于症状性心动过缓；阿片拮抗：Naloxone。',
    nursing: '连接心电监护，记录心率与症状（晕厥、胸痛）；阿片镇静呼吸抑制时备好 Naloxone。',
  },
  'tachy-': {
    definition: '前缀 tachy- 表示“快速、加速”。',
    history: '希腊 tachys；与 brady- 对照记忆心律。',
    commonWords: ['Tachycardia（心动过速）', 'Tachypnea（呼吸急促）', 'Supraventricular tachycardia（室上性心动过速）'],
    clinical: '发热、失血、焦虑可致窦性心动过速；SVT 突发心悸；败血症/代谢性酸中毒常 tachypnea。',
    medication: 'SVT：Adenosine；心衰快室率：Metoprolol；发热：Acetaminophen。',
    nursing: '区分生理性 vs 病理性心率增快；监测血压防止快而不稳；呼吸急促评估血氧与血气。',
  },
  'thromb(o)-': {
    definition: '词根 thromb- 表示血栓、凝血块。',
    history: '希腊 thrombos；VTE、卒中、ACS 血栓机制为 NCLEX 重点。',
    commonWords: ['Thrombosis（血栓形成）', 'Deep vein thrombosis（深静脉血栓）', 'Thrombocytopenia（血小板减少）'],
    clinical: '【外科/妇产科】术后 DVT/PE 高危；长期卧床、口服避孕药、肿瘤患者风险↑；HIT 为肝素并发症。',
    medication: '预防/治疗：Heparin、Enoxaparin、Warfarin、Rivaroxaban；溶栓：Alteplase（STEMI/大面积 PE）。',
    nursing: '早期下床与弹力袜/间歇充气泵；出血与血栓双向观察；华法林 INR 监测、饮食维生素 K 稳定。',
  },
  'pneum(on)-': {
    definition: '词根 pneumon-/pneu- 表示肺或空气、呼吸相关。',
    history: '希腊 pneuma（气）；肺炎、气胸、呼吸衰竭为呼吸科核心。',
    commonWords: ['Pneumonia（肺炎）', 'Pneumothorax（气胸）', 'Pneumonia aspiration（吸入性肺炎）'],
    clinical: '【内科/儿科/老年科】社区获得性肺炎、呼吸机相关肺炎；COPD 急性加重；婴儿呼吸道合胞病毒（RSV）毛细支气管炎。',
    medication: 'Community-acquired pneumonia：Azithromycin、Ceftriaxone；COPD 加重：Albuterol、Ipratropium、Prednisone。',
    nursing: '体位引流与拍背、鼓励深呼吸咳嗽；SpO2 与血气；吸入药正确用法；隔离飞沫（结核/流感时）。',
  },
  'bronch(o)-': {
    definition: '词根 bronch- 表示支气管。',
    history: '希腊 bronchos；哮喘、支气管炎护理高频。',
    commonWords: ['Bronchitis（支气管炎）', 'Bronchodilator（支气管扩张剂）', 'Bronchoscopy（支气管镜）'],
    clinical: '哮喘急性发作喘息、呼气延长；慢性支气管炎 COPD 患者长期咳嗽咳痰；儿童哮鸣音夜间加重常见。',
    medication: 'Albuterol（沙丁胺醇）短效 β2 激动剂；Budesonide（布地奈德）吸入激素；Montelukast 口服。',
    nursing: '峰流速仪/吸入器宣教；急性发作坐位前倾、给氧；观察呼吸做功与沉默胸（危重）。',
  },
  '-pnea': {
    definition: '后缀 -pnea 表示呼吸模式或呼吸状况。',
    history: '希腊 pnein（呼吸）；与 a- 组合 apne 为呼吸暂停。',
    commonWords: ['Dyspnea（呼吸困难）', 'Apnea（呼吸暂停）', 'Tachypnea（呼吸急促）'],
    clinical: '呼吸困难是心衰、肺炎、哮喘、PE 共同表现；睡眠呼吸暂停与术后阿片相关 apne 需监护。',
    medication: 'Bronchospasm：Albuterol；心衰肺水肿：Furosemide、Nitroglycerin；PE：Anticoagulation。',
    nursing: '评估呼吸频率、节律、血氧、说话是否成句；高半卧位；必要时准备无创/有创通气支持。',
  },
  'pne-': {
    definition: '与 pneum- 同源缩写，表示呼吸、气。',
    history: '构成 dyspnea、apnea 等；机械通气参数 PEEP、FiO2 与临床 -pnea 评估互补。',
    commonWords: ['Dyspnea（呼吸困难）', 'Apnea（呼吸暂停）', 'Hyperpnea（过度通气）'],
    clinical: '同 -pnea；术后镇痛相关呼吸抑制为外科病房重点。',
    medication: '同 -pnea。',
    nursing: '同 -pnea；阿片术后监测呼吸频率与镇静评分（Pasero 量表）。',
  },
  'hepat(o)-': {
    definition: '词根 hepat- 表示肝脏。',
    history: '希腊 hēpar；肝功能、凝血因子合成、黄疸评估为护理重点。',
    commonWords: ['Hepatitis（肝炎）', 'Hepatomegaly（肝肿大）', 'Cirrhosis（肝硬化，常伴肝衰）'],
    clinical: '【消化/传染科】病毒性肝炎（A-E）、酒精性肝病、药物性肝损伤；肝硬化腹水、食管静脉曲张出血；新生儿黄疸鉴别生理性 vs 病理性。',
    medication: '慢性乙肝：Entecavir；自身免疫性肝炎：Prednisone；腹水：Spironolactone、Furosemide。',
    nursing: '监测 AST/ALT、胆红素、凝血酶原时间；腹水患者限钠、每日腹围/体重；意识改变警惕肝性脑病，限制蛋白（急性期医嘱）。',
  },
  'bili-': {
    definition: '词根 bili- 表示胆汁；与胆红素代谢密切相关。',
    history: '拉丁 bilis；黄疸、胆石、新生儿高胆红素为高频考点。',
    commonWords: ['Bilirubin（胆红素）', 'Hyperbilirubinemia（高胆红素血症）', 'Cholelithiasis（胆石）'],
    clinical: '梗阻性黄疸大便变浅、尿色深；新生儿光疗指征与核黄疸预防；胆绞痛与急性胆囊炎。',
    medication: '胆绞痛：Morphine+Atropine（解除括约肌痉挛，医嘱）；感染：Piperacillin-tazobactam；新生儿光疗配合。',
    nursing: '观察巩膜皮肤黄染、瘙痒抓痕；新生儿光疗护眼罩、监测体温水分；术后 T 管引流记录色量性状。',
  },
  'chol(e)-': {
    definition: '词根 chol- 表示胆汁；构成胆石、胆管、胆固醇相关词。',
    history: '希腊 cholē；胆总管结石可致胆管炎、胰腺炎。',
    commonWords: ['Cholelithiasis（胆石症）', 'Cholecystitis（胆囊炎）', 'Cholestasis（胆汁淤积）'],
    clinical: '【外科】Murphy 征阳性急性胆囊炎；Charcot 三联征（发热、黄疸、腹痛）提示胆管炎；ERCP 前后胰腺炎风险。',
    medication: '急性胆囊炎：Ceftriaxone + Metronidazole；术后镇痛：Ketorolac（肾功能允许）；熊去氧胆酸溶石（部分患者）。',
    nursing: 'NPO 至手术决定、IV 液体；术后早期下床防 DVT；观察淀粉酶（胰腺炎）、引流液胆汁漏。',
  },
  'gastr(o)-': {
    definition: '词根 gastr- 表示胃。',
    history: '希腊 gaster；消化性溃疡、胃炎、呕吐物性状评估常考。',
    commonWords: ['Gastritis（胃炎）', 'Gastroenteritis（胃肠炎）', 'Gastric ulcer（胃溃疡）'],
    clinical: '【内科/急诊】上消化道出血咖啡渣样呕吐物；幽门梗阻呕吐隔夜宿食；儿童胃肠炎脱水评估。',
    medication: 'Pantoprazole（PPI）；H. pylori 根除：Amoxicillin + Clarithromycin + PPI；止吐：Ondansetron。',
    nursing: '出血监测 Hgb、血压、大便隐血；NPO/胃肠减压；补液按脱水程度；儿童口服补液盐 ORS 优先。',
  },
  'enter(o)-': {
    definition: '词根 enter- 表示小肠或肠道（常泛指消化道）。',
    history: '希腊 enteron；肠炎、肠梗阻、造口护理为外科重点。',
    commonWords: ['Enteritis（肠炎）', 'Enterocolitis（小肠结肠炎，如 NEC）', 'Enteral nutrition（肠内营养）'],
    clinical: '坏死性小肠结肠炎（NEC）见于早产儿；C. diff 伪膜性肠炎腹泻；肠梗阻腹痛、腹胀、停止排气排便。',
    medication: 'C. diff：Vancomycin（口服）或 Fidaxomicin；NEC：NPO、广谱抗生素、可能手术。',
    nursing: '肠梗阻禁口服、胃肠减压、监测电解质；造口（stoma）周围皮肤保护与排泄物记录；肠内营养输注速度并发症（腹泻、误吸）。',
  },
  'nephr(o)-': {
    definition: '词根 nephr- 表示肾脏。',
    history: '希腊 nephros；尿量、肌酐、透析为肾科护理核心。',
    commonWords: ['Nephritis（肾炎）', 'Nephrotic syndrome（肾病综合征）', 'Nephrolithiasis（肾结石）'],
    clinical: '【肾内科/急诊】AKI 少尿、电解质紊乱；肾病综合征大量蛋白尿、水肿；肾结石绞痛、血尿。',
    medication: '高血压肾损害：ACEI/ARB（如 Lisinopril）；利尿：Furosemide；肾绞痛：Ketorolab、Hydration。',
    nursing: '严格 I&O、每日体重；水肿皮肤护理防破损；透析动静脉瘘侧肢体禁止采血/测血压；造影剂前后水化（医嘱）。',
  },
  'ren(o)-': {
    definition: '词根 ren- 为肾的拉丁语源，与 nephr- 同义。',
    history: 'renal 为最常用临床形容词；renal failure、renal calculi 试卷高频。',
    commonWords: ['Renal failure（肾衰竭）', 'Renal calculi（肾结石）', 'Renal dialysis（肾透析）'],
    clinical: '慢性肾病分期与并发症（贫血、骨病、水肿）；急性肾损伤分期与可逆因素；Contrast-induced nephropathy 预防。',
    medication: 'CKD 贫血：Epoetin alfa；高磷：Sevelamer；透析抗凝：Heparin。',
    nursing: '同 nephr(o)-；药物肾剂量调整（氨基糖苷、万古霉素监测浓度）。',
  },
  '-uria': {
    definition: '后缀 -uria 表示尿中含有某物质或尿量异常。',
    history: '希腊 ouron（尿）；实验室 urinalysis 为入院常规。',
    commonWords: ['Hematuria（血尿）', 'Proteinuria（蛋白尿）', 'Polyuria（多尿）', 'Oliguria（少尿）'],
    clinical: '【泌尿/内分泌/肾内】多尿见于 DM、尿崩；少尿提示 AKI/脱水；蛋白尿肾病综合征；尿路感染尿频尿急尿痛。',
    medication: 'DM：Insulin、Metformin；UTI：Nitrofurantoin、Trimethoprim-sulfamethoxazole；尿崩：Desmopressin。',
    nursing: '留取清洁中段尿标本；记录 24h 尿量；糖尿患者足部与血糖教育；导尿相关 CAUTI 预防。',
  },
  'ur(o)-': {
    definition: '词根 ur- 表示尿或泌尿系统。',
    history: '构成 urology、urinalysis；与 -uria 后缀配合理解化验单。',
    commonWords: ['Urology（泌尿外科学）', 'Urinary retention（尿潴留）', 'Uremia（尿毒症）'],
    clinical: '尿潴留术后/前列腺肥大常见；尿毒症尿素味呼吸、皮肤瘙痒、意识障碍。',
    medication: 'BPH：Tamsulosin；尿潴留：Catheterization（操作非药）；尿毒症高磷：Sevelamer。',
    nursing: '膀胱扫描/触诊评估潴留；导尿无菌技术；尿毒症皮肤护理与瘙痒缓解、限磷饮食教育。',
  },
  'cyst(o)-': {
    definition: '词根 cyst- 表示囊、膀胱（解剖语境下多指膀胱）。',
    history: '希腊 kystis；膀胱炎、神经源性膀胱、术后留置尿管护理常考。',
    commonWords: ['Cystitis（膀胱炎）', 'Neurogenic bladder（神经源性膀胱）', 'Polycystic kidney disease（多囊肾）'],
    clinical: '女性急性单纯性膀胱炎多见；导尿相关尿路感染；多囊肾家族史、高血压。',
    medication: 'Uncomplicated UTI：Nitrofurantoin；复杂 UTI：Ciprofloxacin（依药敏）；膀胱痉挛：Oxybutynin。',
    nursing: '鼓励饮水、完整服药；留置导尿每日尿道口护理、尽早拔管；尿培养送检时机宣教。',
  },
  'glomerul(o)-': {
    definition: '词根 glomerul- 表示肾小球。',
    history: '拉丁 glomerulus（小球）；肾小球滤过率 GFR 为肾功能指标。',
    commonWords: ['Glomerulonephritis（肾小球肾炎）', 'Glomerular filtration rate（肾小球滤过率）', 'Nephrotic syndrome（肾病综合征）'],
    clinical: '急性链球菌感染后肾炎（儿童血尿、水肿）；肾病综合征大量蛋白尿、低蛋白、高脂水肿。',
    medication: '肾病综合征：Prednisone 免疫抑制；高血压：ACEI（如 Lisinopril）减少蛋白尿。',
    nursing: '水肿限盐、测体重腹围；感染预防（免疫抑制）；皮肤完整性；血压与尿蛋白监测。',
  },
  '-itis': {
    definition: '后缀 -itis 表示炎症，前接器官/组织词根指明炎症部位。',
    history: '希腊 -itis；几乎全身各系统疾病名均含此后缀，NCLEX 必认。',
    commonWords: ['Gastritis（胃炎）', 'Meningitis（脑膜炎）', 'Arthritis（关节炎）', 'Cystitis（膀胱炎）'],
    clinical: '炎症局部红热肿痛功能障碍；全身感染征象发热、WBC↑；脑膜炎颈强直、光敏为急症。',
    medication: '细菌感染：依部位选 Antibiotics（如 Ceftriaxone 脑膜炎）；非感染性：NSAIDs、糖皮质激素（医嘱）。',
    nursing: '评估感染源与隔离措施；抗生素准时给药；脑膜炎接触隔离、监测颅内压征象（头痛、呕吐、意识）。',
  },
  '-osis': {
    definition: '后缀 -osis 多表示病态过程、异常状态或增生（非炎症）。',
    history: '希腊 -osis；与 -itis 区分：tuberculosis（结核）vs gastritis。',
    commonWords: ['Acidosis（酸中毒）', 'Thrombosis（血栓形成）', 'Psychosis（精神病性状态）'],
    clinical: '代谢性酸中毒呼吸深快（Kussmaul）；呼吸性酸中毒 COPD 潴留；精神病性症状需安全环境。',
    medication: 'Metabolic acidosis：Treat underlying cause + Sodium bicarbonate（重度）；Psychosis：Risperidone（非典型抗精神病药）。',
    nursing: '动脉血气解读与报告；酸中毒患者呼吸支持；精神病患环境安全、不刺激、建立信任沟通。',
  },
  'dys-': {
    definition: '前缀 dys- 表示“困难、异常、不良”，指功能受损而非完全缺失。',
    history: '希腊 dys；dyspnea、dysuria、dysphagia 为“症状词”超高频。',
    commonWords: ['Dyspnea（呼吸困难）', 'Dysuria（排尿困难/痛）', 'Dysphagia（吞咽困难）'],
    clinical: '吞咽困难误吸风险（卒中、老年）；排尿困难 BPH、UTI；呼吸困难多系统病因鉴别。',
    medication: 'Dysphagia 误吸风险：Thickened liquids、Speech therapy；BPH：Tamsulosin；哮喘：Albuterol。',
    nursing: '吞咽评估前禁 oral（未知时）；窒息急救体位；排尿疼痛留尿培养；呼吸窘迫抬高床头、给氧。',
  },
  '-ectomy': {
    definition: '后缀 -ectomy 表示手术切除某器官/结构。',
    history: '希腊 ektomē（切除）；围术期护理为外科 NCLEX 核心。',
    commonWords: ['Appendectomy（阑尾切除）', 'Cholecystectomy（胆囊切除）', 'Hysterectomy（子宫切除）'],
    clinical: '【外科/妇产】术后出血、感染、肠麻痹；阑尾炎穿孔腹膜炎；子宫切除阴道残端出血/血栓风险。',
    medication: '术后镇痛：Morphine PCA、Ketorolac；预防感染：Cefazolin；DVT 预防：Enoxaparin。',
    nursing: '术前 NPO、备皮、知情同意；术后早期活动、肺扩张、伤口观察；子宫切除阴道出血量与下肢血栓征象。',
  },
  'immun(o)-': {
    definition: '词根 immun- 表示免疫、免除（疾病）。',
    history: '拉丁 immunis；疫苗、自身免疫、免疫抑制治疗为现代护理重点。',
    commonWords: ['Immunization（免疫接种）', 'Immunodeficiency（免疫缺陷）', 'Autoimmune（自身免疫）'],
    clinical: 'HIV/AIDS 免疫抑制机会感染；器官移植排斥与免疫抑制；类风湿、SLE 自身免疫多系统受累。',
    medication: '自身免疫：Methotrexate、Hydroxychloroquine；移植：Tacrolimus、Mycophenolate；HIV：Tenofovir-based ART。',
    nursing: '活疫苗禁忌（免疫抑制/妊娠）；感染控制与手卫生；自身免疫系统性症状日记（关节、皮疹、发热）。',
  },
  'septic(o)-': {
    definition: '词根 septic- 表示腐败、脓毒、感染相关。',
    history: '希腊 sēptikos；Sepsis 3.0 定义为感染+器官功能障碍，NCLEX 极高频。',
    commonWords: ['Sepsis（脓毒症）', 'Septic shock（脓毒性休克）', 'Septicemia（败血症，旧称）'],
    clinical: '【急诊/ICU】感染源（肺、尿、腹腔、导管）+乳酸↑+低血压；儿童脓毒症识别延迟风险高。',
    medication: 'Hour-1 bundle：Broad-spectrum antibiotics（如 Piperacillin-tazobactam）、IV fluids、Vasopressors（Norepinephrine）。',
    nursing: '1 小时内抗生素与液体复苏；监测乳酸、尿量、血压；体温异常、寒战、意识改变立即报告。',
  },
  'insul-': {
    definition: '词根 insul- 表示岛（胰岛），胰岛素由此命名。',
    history: '拉丁 insula；糖尿病管理为慢性病护理重中之重。',
    commonWords: ['Insulin（胰岛素）', 'Insulin resistance（胰岛素抵抗）', 'Pancreatic islets（胰岛）'],
    clinical: '【内分泌/内科】1 型绝对缺乏、2 型抵抗；DKA 高血糖酮症酸中毒；低血糖出汗、震颤、意识障碍。',
    medication: 'Rapid：Lispro；Basal：Glargine；口服：Metformin、Glipizide；DKA：Regular insulin infusion。',
    nursing: '胰岛素注射部位轮换、勿复用针头；低血糖 15/15 法则（15g 糖，15 分钟复测）；术前 HOLD 长效胰岛素（医嘱）。',
  },
  'adren(o)-': {
    definition: '词根 adren- 表示肾上腺。',
    history: '拉丁 ad + ren；皮质/髓质激素功能分化是考点。',
    commonWords: ['Adrenal insufficiency（肾上腺皮质功能不全）', 'Cushing syndrome（库欣综合征）', 'Pheochromocytoma（嗜铬细胞瘤）'],
    clinical: 'Addison 危象低血压、高钾、皮肤色素沉着；库欣向心性肥胖、满月脸；嗜铬细胞瘤阵发性高血压头痛出汗。',
    medication: 'Addison：Hydrocortisone、Fludrocortisone；库欣：手术/ Mitotane；嗜铬：Phenoxybenzamine 术前 α 阻滞。',
    nursing: '应激剂量激素教育（Addison）；库欣骨折风险、血糖监测；嗜铬血压剧烈波动时静卧、避免按压腹部。',
  },
  'my(o)-': {
    definition: '词根 my- 表示肌肉（勿与 myel- 脊髓混淆）。',
    history: '希腊 mys；心肌、骨骼肌、肌酶指标相关。',
    commonWords: ['Myocardial infarction（心肌梗死）', 'Myopathy（肌病）', 'Myalgia（肌痛）'],
    clinical: '横纹肌溶解肌痛+深色尿+CK↑；他汀相关肌病；重症肌无力肌无力晨轻暮重。',
    medication: '横纹肌溶解：IV fluids；重症肌无力：Pyridostigmine、Immunoglobulin；他汀肌痛：停药换类。',
    nursing: '监测 CK、尿色；心梗患者绝对休息早期、逐步活动；肌无力患者吞咽与呼吸肌无力观察。',
  },
  'oste(o)-': {
    definition: '词根 oste- 表示骨。',
    history: '希腊 osteon；骨质疏松、骨折老年患者护理高频。',
    commonWords: ['Osteoporosis（骨质疏松）', 'Osteomyelitis（骨髓炎）', 'Fracture（骨折，常伴 oste- 术语）'],
    clinical: '【骨科/老年】髋部骨折卧床并发症（肺炎、血栓、压疮）；骨质疏松脆性骨折；儿童骨折生长板考虑。',
    medication: '骨质疏松：Alendronate、Calcium + Vitamin D；骨髓炎：Vancomycin + Cefepime（依培养）。',
    nursing: '骨折对齐与神经血管评估（5P）；抗凝与早期康复；骨质疏松防跌倒、居家安全宣教。',
  },
  'arthr(o)-': {
    definition: '词根 arthr- 表示关节。',
    history: '希腊 arthron；类风湿与骨关节炎护理差异大。',
    commonWords: ['Arthritis（关节炎）', 'Arthroplasty（关节成形术）', 'Rheumatoid arthritis（类风湿关节炎）'],
    clinical: '类风湿对称性小关节、晨僵>1h；骨关节炎负重关节、活动后痛；化脓性关节炎急症。',
    medication: 'RA：Methotrexate、Hydroxychloroquine、TNF inhibitors（如 Adalimumab）；痛风急性：Colchicine、Indomethacin。',
    nursing: '晨僵温热敷与适度活动；关节保护技术；生物制剂感染监测；术后关节置换体位与感染征象。',
  },
  'neur(o)-': {
    definition: '词根 neur- 表示神经、神经系统。',
    history: '希腊 neuron；卒中、癫痫、周围神经病变为神经科核心。',
    commonWords: ['Stroke（脑卒中，神经血管）', 'Neuropathy（神经病变）', 'Seizure（癫痫发作）'],
    clinical: '【神经/急诊】缺血性卒中 tPA 时间窗；出血性卒中血压控制；糖尿病周围神经病变足部护理；癫痫发作安全。',
    medication: 'Acute ischemic stroke：Alteplase（符合指征）；癫痫：Levetiracetam、Phenytoin；神经痛：Gabapentin。',
    nursing: '卒中 FAST 识别、溶栓后出血监测；癫痫发作时侧头防窒息、勿塞口；糖尿病足每日检查。',
  },
  'mening(o)-': {
    definition: '词根 mening- 表示脑膜。',
    history: '希腊 mēninx；细菌性脑膜炎儿童急症。',
    commonWords: ['Meningitis（脑膜炎）', 'Meningococcemia（脑膜炎球菌血症）', 'Meningioma（脑膜瘤）'],
    clinical: '颈强直、Brudzinski/Kernig 征、光过敏、发热；暴发性流脑皮肤瘀点、休克。',
    medication: 'Bacterial meningitis：Ceftriaxone + Vancomycin ± Dexamethasone；接触者 Rifampin 预防。',
    nursing: '呼吸道/飞沫隔离；密切颅内压（头痛、呕吐、意识、瞳孔）；疫苗宣教（流脑、肺炎球菌）。',
  },
  '-edema': {
    definition: '后缀 -edema 表示水肿、组织中过量液体积聚。',
    history: '希腊 oidēma；局部与全身性水肿病因不同。',
    commonWords: ['Pulmonary edema（肺水肿）', 'Peripheral edema（外周水肿）', 'Cerebral edema（脑水肿）'],
    clinical: '心衰肺水肿粉红色泡沫痰；肾病全身水肿；深静脉血栓单侧腿肿；过敏血管性水肿气道风险。',
    medication: '心衰：Furosemide、Nitroglycerin；过敏：Epinephrine；DVT：Anticoagulation。',
    nursing: '每日体重、出入量、凹陷性水肿分级；抬高下肢；肺水肿半卧、氧疗、监测呼吸；禁止按摩疑似 DVT 肢体。',
  },
  '-rrhagia': {
    definition: '后缀 -rrhagia 表示异常大量出血、流血不止。',
    history: '希腊 rhēgnynai（破裂）；产后出血为妇产 NCLEX 重点。',
    commonWords: ['Hemorrhage（出血）', 'Menorrhagia（月经过多）', 'Postpartum hemorrhage（产后出血）'],
    clinical: '【妇产/外科】产后子宫收缩乏力性出血；消化道出血；创伤性出血休克。',
    medication: 'Postpartum hemorrhage：Oxytocin、Misoprostol、Tranexamic acid；休克：Massive transfusion protocol。',
    nursing: '按摩子宫、评估恶露与血压；出血量称重（纱布+血垫）；两条大静脉通路、备血、密切生命体征。',
  },
  '-rrhea': {
    definition: '后缀 -rrhea 表示流出、排泄过多（液体）。',
    history: '希腊 rhoia（流动）；腹泻、分泌物增多常用。',
    commonWords: ['Diarrhea（腹泻）', 'Rhinorrhea（鼻漏）', 'Galactorrhea（溢乳）'],
    clinical: '感染性腹泻脱水（儿童优先 ORS）；C. diff 水样便；鼻漏过敏 vs 脑脊液鼻漏（颅底骨折）鉴别。',
    medication: '感染性腹泻：支持治疗为主，必要时 Azithromycin；C. diff：Vancomycin oral；过敏：Loratadine。',
    nursing: '腹泻皮肤护理、肛周保护、手卫生；记录次数性状；脑脊液鼻漏禁止擤鼻、床头抬高。',
  },
  'angi(o)-': {
    definition: '词根 angi- 表示血管（动脉、静脉、淋巴管）。',
    history: '希腊 angeion；心血管影像与介入术语基础。',
    commonWords: ['Angina（心绞痛）', 'Angiography（血管造影）', 'Angioplasty（血管成形术）'],
    clinical: '冠心病稳定/不稳定心绞痛；外周动脉疾病间歇性跛行；造影后穿刺点血肿、假性动脉瘤。',
    medication: 'Angina：Nitroglycerin、Metoprolol、Aspirin；PCI 后：Clopidogrel。',
    nursing: '造影术后制动、穿刺点出血/血肿观察；心绞痛发作时停活动、舌下硝酸甘油；足背动脉搏动（外周动脉疾病）。',
  },
  'ather(o)-': {
    definition: '词根 ather- 表示粥样物质、动脉硬化斑块。',
    history: '希腊 athērē（谷壳）；动脉粥样硬化为冠心病基础。',
    commonWords: ['Atherosclerosis（动脉粥样硬化）', 'Coronary artery disease（冠心病）', 'Peripheral arterial disease（外周动脉病）'],
    clinical: '血脂异常、高血压、吸烟、糖尿病为危险因素；斑块破裂致 MI。',
    medication: 'Atorvastatin（他汀）；Aspirin；高血压与糖尿病综合管理。',
    nursing: '血脂与生活方式宣教（地中海饮食、戒烟）；支架术后双抗血小板依从性；腿部间歇性跛行步行计划。',
  },
  '-rrhagia': null, // dup key guard
};

// remove accidental null
delete DEEP['-rrhagia'];

function minimalDetails(word, meaning, example, system) {
  const ex = example || word;
  return {
    definition: `${word} 表示「${meaning}」，常见于医学复合词构词，需结合词根判断所指器官或状态。`,
    history: `源自希腊/拉丁构词传统，国际护理文书与 NCLEX 词汇中多见。`,
    commonWords: [`${ex}（${meaning}相关示例）`, `${word.replace(/[()\-]/g, '')} + 器官词根 → 专科术语`],
    clinical: `临床见 ${ex} 等术语，多与${system === 'Anatomy' ? '解剖描述或方位' : '该专科常见疾病/检查'}相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。`,
    medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
    nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。',
  };
}

function upgrade(item) {
  const { word, meaning, example, type } = item;
  const system = classifySystem(word, meaning, example);
  const sys = CHAPTER[system] || '基础词缀';
  const deep = DEEP[word];
  const details = deep
    ? { ...deep }
    : minimalDetails(word, meaning, example, system);

  return {
    word,
    meaning,
    example,
    type,
    chinese: meaning,
    system,
    sys,
    details,
  };
}

const upgraded = old.map(upgrade);
const out =
  'const medData = ' +
  JSON.stringify(upgraded, null, 2)
    .replace(/"([^"]+)":/g, '$1:')
    .replace(/"([^"]*)"/g, "'$1'")
    .replace(/'/g, '"')
    .replace(/([{,]\s*)(\w+):/g, '$1$2:') +
  ';\n';

// JSON.stringify then fix to JS object literal style matching original
function toJs(obj, indent) {
  if (obj === null) return 'null';
  if (typeof obj === 'string') {
    return "'" + obj.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
  }
  if (Array.isArray(obj)) {
    if (obj.length === 0) return '[]';
    return '[\n' + obj.map((v) => '  '.repeat(indent + 1) + toJs(v, indent + 1)).join(',\n') + '\n' + '  '.repeat(indent) + ']';
  }
  if (typeof obj === 'object') {
    const keys = Object.keys(obj);
    const inner = keys
      .map((k) => {
        const key = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
        return '  '.repeat(indent + 1) + key + ': ' + toJs(obj[k], indent + 1);
      })
      .join(',\n');
    return '{\n' + inner + '\n' + '  '.repeat(indent) + '}';
  }
  return String(obj);
}

let lines = ['const medData = ['];
let lastLetter = '';
upgraded.forEach((item, i) => {
  const letter = item.word.replace(/^[^a-zA-Z]*/, '').charAt(0).toUpperCase();
  if (letter && letter !== lastLetter) {
    lines.push('  // ' + letter);
    lastLetter = letter;
  }
  const parts = [
    `word: ${toJs(item.word, 2)}`,
    `meaning: ${toJs(item.meaning, 2)}`,
    `example: ${toJs(item.example, 2)}`,
    `type: ${toJs(item.type, 2)}`,
    `chinese: ${toJs(item.chinese, 2)}`,
    `system: ${toJs(item.system, 2)}`,
    `sys: ${toJs(item.sys, 2)}`,
    `details: ${toJs(item.details, 2)}`,
  ];
  lines.push('  { ' + parts.join(', ') + ' }' + (i < upgraded.length - 1 ? ',' : ''));
});
lines.push('];');
lines.push('');

fs.writeFileSync(file, lines.join('\n'), 'utf8');
console.log('Upgraded', upgraded.length, 'entries');
console.log('Deep entries:', upgraded.filter((u) => DEEP[u.word]).length);
