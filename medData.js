const medData = [
  // A
  { word: 'a-', meaning: '无，缺乏', example: 'Anemia', type: 'prefix/root', chinese: '无，缺乏', system: 'Hematology', sys: '血液免疫', details: {
      definition: '希腊语前缀 a-/an-（无、缺乏、否定），置于词根前表示缺失、减少或否定该结构/功能；常与血液、感觉、营养类词根连用。',
      history: '源自古希腊语 ἀ-（an- 在元音前），护理文书常见于 anemia（贫血）、apnea（呼吸暂停）、aphasia（失语）等否定性诊断表述。',
      commonWords: [
        'Anemia（贫血：a-无 + -emia血）',
        'Apnea（呼吸暂停：a-无 + pne呼吸）',
        'Aphagia（吞咽不能：a-无 + phag吞）'
      ],
      clinical: '【内科/血液科】贫血（anemia）为 外资医院招聘 超高频：Hb 降低致乏力、苍白、心动过速；急性失血与慢性缺铁表现不同。产科/postpartum 大出血可致低血容量+贫血；儿科缺铁性贫血多见生长迟缓。',
      medication: '缺铁性贫血：Ferrous sulfate（硫酸亚铁）补铁；严重贫血/失血：Packed RBC transfusion（浓缩红细胞）；EPO（促红素）用于肾性贫血。',
      nursing: '监测 Hb/Hct、网织红细胞与出血征象（黑便、月经量、伤口渗血）；补铁时避与茶/钙同服，观察便秘/GI 不适；输血按双核对与反应监护（发热、荨麻疹、呼吸困难）。'
    } },
  { word: 'an-', meaning: '无，缺乏', example: 'Anemia', type: 'prefix/root', chinese: '无，缺乏', system: 'Hematology', sys: '血液免疫', details: {
      definition: '与 a- 同义，在元音或 h 前多用 an-，表示“无、缺乏、不能”。',
      history: '拉丁化希腊否定前缀；外资医院招聘 题型常要求区分 an-（否定）与 anti-（对抗）。',
      commonWords: [
        'Anemia（贫血）',
        'Anuria（无尿）',
        'Analgesia（无痛：an-无 + alges痛）'
      ],
      clinical: '无尿（anuria）提示急性肾损伤或尿路梗阻，尿量 <50 mL/24h 需紧急评估；贫血与术后/创伤失血密切相关，儿科营养性缺铁常见。',
      medication: 'Anuria/AKI：按病因利尿剂或停用肾毒性药（NSAIDs、氨基糖苷）；贫血依因补铁/输血/EPO。',
      nursing: '严格出入量与体重监测；留置导尿者确认通畅；贫血患者活动耐量评估+跌倒预防，输血监护同 a-。'
    } },
  { word: 'acid(o)-', meaning: '酸', example: 'Acidosis', type: 'prefix/root', chinese: '酸', system: 'General', sys: '基础词缀', details: {
      definition: 'acid(o)- 表示「酸」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Acidosis（酸相关示例）',
        'acido + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Acidosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'acr(o)-', meaning: '肢端，顶点', example: 'Acromegaly', type: 'prefix/root', chinese: '肢端，顶点', system: 'General', sys: '基础词缀', details: {
      definition: 'acr(o)- 表示「肢端，顶点」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Acromegaly（肢端，顶点相关示例）',
        'acro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Acromegaly 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'actin(o)-', meaning: '射线，辐射', example: 'Actinotherapy', type: 'prefix/root', chinese: '射线，辐射', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'actin(o)- 表示「射线，辐射」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Actinotherapy（射线，辐射相关示例）',
        'actino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Actinotherapy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ad-', meaning: '向，靠近', example: 'Adduction', type: 'prefix/root', chinese: '向，靠近', system: 'General', sys: '基础词缀', details: {
      definition: 'ad- 表示「向，靠近」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Adduction（向，靠近相关示例）',
        'ad + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Adduction 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'aden(o)-', meaning: '腺体', example: 'Adenoma', type: 'prefix/root', chinese: '腺体', system: 'General', sys: '基础词缀', details: {
      definition: 'aden(o)- 表示「腺体」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Adenoma（腺体相关示例）',
        'adeno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Adenoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'adip(o)-', meaning: '脂肪', example: 'Adipose', type: 'prefix/root', chinese: '脂肪', system: 'General', sys: '基础词缀', details: {
      definition: 'adip(o)- 表示「脂肪」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Adipose（脂肪相关示例）',
        'adipo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Adipose 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'adren(o)-', meaning: '肾上腺', example: 'Adrenal', type: 'prefix/root', chinese: '肾上腺', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '词根 adren- 表示肾上腺。',
      history: '拉丁 ad + ren；皮质/髓质激素功能分化是考点。',
      commonWords: [
        'Adrenal insufficiency（肾上腺皮质功能不全）',
        'Cushing syndrome（库欣综合征）',
        'Pheochromocytoma（嗜铬细胞瘤）'
      ],
      clinical: 'Addison 危象低血压、高钾、皮肤色素沉着；库欣向心性肥胖、满月脸；嗜铬细胞瘤阵发性高血压头痛出汗。',
      medication: 'Addison：Hydrocortisone、Fludrocortisone；库欣：手术/ Mitotane；嗜铬：Phenoxybenzamine 术前 α 阻滞。',
      nursing: '应激剂量激素教育（Addison）；库欣骨折风险、血糖监测；嗜铬血压剧烈波动时静卧、避免按压腹部。'
    } },
  { word: 'aesthesi(o)-', meaning: '感觉', example: 'Anesthesia', type: 'prefix/root', chinese: '感觉', system: 'General', sys: '基础词缀', details: {
      definition: 'aesthesi(o)- 表示「感觉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Anesthesia（感觉相关示例）',
        'aesthesio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Anesthesia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'albumin(o)-', meaning: '白蛋白', example: 'Albuminuria', type: 'prefix/root', chinese: '白蛋白', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'albumin(o)- 表示「白蛋白」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Albuminuria（白蛋白相关示例）',
        'albumino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Albuminuria 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'alges(i)-', meaning: '疼痛', example: 'Analgesic', type: 'prefix/root', chinese: '疼痛', system: 'General', sys: '基础词缀', details: {
      definition: 'alges(i)- 表示「疼痛」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Analgesic（疼痛相关示例）',
        'algesi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Analgesic 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'algia', meaning: '疼痛', example: 'Neuralgia', type: 'suffix', chinese: '疼痛', system: 'Neurology', sys: '神经', details: {
      definition: 'algia 表示「疼痛」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Neuralgia（疼痛相关示例）',
        'algia + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Neuralgia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'alkal(o)-', meaning: '碱', example: 'Alkalosis', type: 'prefix/root', chinese: '碱', system: 'General', sys: '基础词缀', details: {
      definition: 'alkal(o)- 表示「碱」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Alkalosis（碱相关示例）',
        'alkalo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Alkalosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'all(o)-', meaning: '另外的，异质', example: 'Allergy', type: 'prefix/root', chinese: '另外的，异质', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'all(o)- 表示「另外的，异质」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Allergy（另外的，异质相关示例）',
        'allo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Allergy 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'alveol(o)-', meaning: '肺泡，小槽', example: 'Alveolar', type: 'prefix/root', chinese: '肺泡，小槽', system: 'Pulmonology', sys: '心肺', details: {
      definition: 'alveol(o)- 表示「肺泡，小槽」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Alveolar（肺泡，小槽相关示例）',
        'alveolo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Alveolar 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ambi-', meaning: '双，两侧', example: 'Ambidextrous', type: 'prefix/root', chinese: '双，两侧', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'ambi- 表示「双，两侧」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ambidextrous（双，两侧相关示例）',
        'ambi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ambidextrous 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ambly-', meaning: '钝，弱', example: 'Amblyopia', type: 'prefix/root', chinese: '钝，弱', system: 'General', sys: '基础词缀', details: {
      definition: 'ambly- 表示「钝，弱」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Amblyopia（钝，弱相关示例）',
        'ambly + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Amblyopia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'amphi-', meaning: '两侧，周围', example: 'Amphibious', type: 'prefix/root', chinese: '两侧，周围', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'amphi- 表示「两侧，周围」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Amphibious（两侧，周围相关示例）',
        'amphi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Amphibious 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'amyl(o)-', meaning: '淀粉', example: 'Amylase', type: 'prefix/root', chinese: '淀粉', system: 'General', sys: '基础词缀', details: {
      definition: 'amyl(o)- 表示「淀粉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Amylase（淀粉相关示例）',
        'amylo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Amylase 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ana-', meaning: '向上，再次，分解', example: 'Anatomy', type: 'prefix/root', chinese: '向上，再次，分解', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'ana- 表示「向上，再次，分解」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Anatomy（向上，再次，分解相关示例）',
        'ana + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Anatomy 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'andr(o)-', meaning: '男性', example: 'Androgen', type: 'prefix/root', chinese: '男性', system: 'General', sys: '基础词缀', details: {
      definition: 'andr(o)- 表示「男性」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Androgen（男性相关示例）',
        'andro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Androgen 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'angi(o)-', meaning: '血管', example: 'Angiography', type: 'prefix/root', chinese: '血管', system: 'Hematology', sys: '血液免疫', details: {
      definition: '词根 angi- 表示血管（动脉、静脉、淋巴管）。',
      history: '希腊 angeion；心血管影像与介入术语基础。',
      commonWords: [
        'Angina（心绞痛）',
        'Angiography（血管造影）',
        'Angioplasty（血管成形术）'
      ],
      clinical: '冠心病稳定/不稳定心绞痛；外周动脉疾病间歇性跛行；造影后穿刺点血肿、假性动脉瘤。',
      medication: 'Angina：Nitroglycerin、Metoprolol、Aspirin；PCI 后：Clopidogrel。',
      nursing: '造影术后制动、穿刺点出血/血肿观察；心绞痛发作时停活动、舌下硝酸甘油；足背动脉搏动（外周动脉疾病）。'
    } },
  { word: 'anis(o)-', meaning: '不等', example: 'Anisocoria', type: 'prefix/root', chinese: '不等', system: 'General', sys: '基础词缀', details: {
      definition: 'anis(o)- 表示「不等」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Anisocoria（不等相关示例）',
        'aniso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Anisocoria 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ankyl(o)-', meaning: '僵硬，融合', example: 'Ankylosis', type: 'prefix/root', chinese: '僵硬，融合', system: 'General', sys: '基础词缀', details: {
      definition: 'ankyl(o)- 表示「僵硬，融合」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ankylosis（僵硬，融合相关示例）',
        'ankylo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ankylosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ante-', meaning: '在……之前', example: 'Antepartum', type: 'prefix/root', chinese: '在……之前', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'ante- 表示「在……之前」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Antepartum（在……之前相关示例）',
        'ante + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Antepartum 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'anter(o)-', meaning: '前部的', example: 'Anterior', type: 'prefix/root', chinese: '前部的', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'anter(o)- 表示「前部的」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Anterior（前部的相关示例）',
        'antero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Anterior 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'anti-', meaning: '对抗', example: 'Antibiotic', type: 'prefix/root', chinese: '对抗', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'anti- 表示「对抗」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Antibiotic（对抗相关示例）',
        'anti + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Antibiotic 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'antr(o)-', meaning: '窦', example: 'Antrostomy', type: 'prefix/root', chinese: '窦', system: 'General', sys: '基础词缀', details: {
      definition: 'antr(o)- 表示「窦」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Antrostomy（窦相关示例）',
        'antro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Antrostomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'aort(o)-', meaning: '主动脉', example: 'Aortostenosis', type: 'prefix/root', chinese: '主动脉', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'aort(o)- 表示「主动脉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Aortostenosis（主动脉相关示例）',
        'aorto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Aortostenosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'append(o)-', meaning: '阑尾', example: 'Appendectomy', type: 'prefix/root', chinese: '阑尾', system: 'General', sys: '基础词缀', details: {
      definition: 'append(o)- 表示「阑尾」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Appendectomy（阑尾相关示例）',
        'appendo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Appendectomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'appendic(o)-', meaning: '阑尾', example: 'Appendectomy', type: 'prefix/root', chinese: '阑尾', system: 'General', sys: '基础词缀', details: {
      definition: 'appendic(o)- 表示「阑尾」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Appendectomy（阑尾相关示例）',
        'appendico + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Appendectomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'arteri(o)-', meaning: '动脉', example: 'Arteriosclerosis', type: 'prefix/root', chinese: '动脉', system: 'Cardiovascular', sys: '心肺', details: {
      definition: 'arteri(o)- 表示「动脉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Arteriosclerosis（动脉相关示例）',
        'arterio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Arteriosclerosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'arthr(o)-', meaning: '关节', example: 'Arthritis', type: 'prefix/root', chinese: '关节', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '词根 arthr- 表示关节。',
      history: '希腊 arthron；类风湿与骨关节炎护理差异大。',
      commonWords: [
        'Arthritis（关节炎）',
        'Arthroplasty（关节成形术）',
        'Rheumatoid arthritis（类风湿关节炎）'
      ],
      clinical: '类风湿对称性小关节、晨僵>1h；骨关节炎负重关节、活动后痛；化脓性关节炎急症。',
      medication: 'RA：Methotrexate、Hydroxychloroquine、TNF inhibitors（如 Adalimumab）；痛风急性：Colchicine、Indomethacin。',
      nursing: '晨僵温热敷与适度活动；关节保护技术；生物制剂感染监测；术后关节置换体位与感染征象。'
    } },
  { word: '-ase', meaning: '酶', example: 'Lipase', type: 'suffix', chinese: '酶', system: 'General', sys: '基础词缀', details: {
      definition: '-ase 表示「酶」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lipase（酶相关示例）',
        'ase + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lipase 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'atel(o)-', meaning: '发育不全', example: 'Atelocardia', type: 'prefix/root', chinese: '发育不全', system: 'Cardiovascular', sys: '心肺', details: {
      definition: 'atel(o)- 表示「发育不全」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Atelocardia（发育不全相关示例）',
        'atelo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Atelocardia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ather(o)-', meaning: '粥样，粉瘤', example: 'Atherosclerosis', type: 'prefix/root', chinese: '粥样，粉瘤', system: 'General', sys: '基础词缀', details: {
      definition: '词根 ather- 表示粥样物质、动脉硬化斑块。',
      history: '希腊 athērē（谷壳）；动脉粥样硬化为冠心病基础。',
      commonWords: [
        'Atherosclerosis（动脉粥样硬化）',
        'Coronary artery disease（冠心病）',
        'Peripheral arterial disease（外周动脉病）'
      ],
      clinical: '血脂异常、高血压、吸烟、糖尿病为危险因素；斑块破裂致 MI。',
      medication: 'Atorvastatin（他汀）；Aspirin；高血压与糖尿病综合管理。',
      nursing: '血脂与生活方式宣教（地中海饮食、戒烟）；支架术后双抗血小板依从性；腿部间歇性跛行步行计划。'
    } },
  { word: 'audi(o)-', meaning: '听觉', example: 'Audiometry', type: 'prefix/root', chinese: '听觉', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'audi(o)- 表示「听觉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Audiometry（听觉相关示例）',
        'audio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Audiometry 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'auri-', meaning: '耳', example: 'Auricle', type: 'prefix/root', chinese: '耳', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'auri- 表示「耳」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Auricle（耳相关示例）',
        'auri + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Auricle 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'aut(o)-', meaning: '自身', example: 'Autoimmune', type: 'prefix/root', chinese: '自身', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'aut(o)- 表示「自身」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Autoimmune（自身相关示例）',
        'auto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Autoimmune 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // B
  { word: 'bacill(o)-', meaning: '杆菌', example: 'Bacilluria', type: 'prefix/root', chinese: '杆菌', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'bacill(o)- 表示「杆菌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Bacilluria（杆菌相关示例）',
        'bacillo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Bacilluria 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'bacter(i)-', meaning: '细菌', example: 'Bacteriology', type: 'prefix/root', chinese: '细菌', system: 'General', sys: '基础词缀', details: {
      definition: 'bacter(i)- 表示「细菌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Bacteriology（细菌相关示例）',
        'bacteri + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Bacteriology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'balan(o)-', meaning: '龟头', example: 'Balanitis', type: 'prefix/root', chinese: '龟头', system: 'General', sys: '基础词缀', details: {
      definition: 'balan(o)- 表示「龟头」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Balanitis（龟头相关示例）',
        'balano + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Balanitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'bi-', meaning: '二，双', example: 'Bifurcation', type: 'prefix/root', chinese: '二，双', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'bi- 表示「二，双」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Bifurcation（二，双相关示例）',
        'bi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Bifurcation 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'bili-', meaning: '胆汁', example: 'Bilirubin', type: 'prefix/root', chinese: '胆汁', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '词根 bili- 表示胆汁；与胆红素代谢密切相关。',
      history: '拉丁 bilis；黄疸、胆石、新生儿高胆红素为高频考点。',
      commonWords: [
        'Bilirubin（胆红素）',
        'Hyperbilirubinemia（高胆红素血症）',
        'Cholelithiasis（胆石）'
      ],
      clinical: '梗阻性黄疸大便变浅、尿色深；新生儿光疗指征与核黄疸预防；胆绞痛与急性胆囊炎。',
      medication: '胆绞痛：Morphine+Atropine（解除括约肌痉挛，医嘱）；感染：Piperacillin-tazobactam；新生儿光疗配合。',
      nursing: '观察巩膜皮肤黄染、瘙痒抓痕；新生儿光疗护眼罩、监测体温水分；术后 T 管引流记录色量性状。'
    } },
  { word: 'bio-', meaning: '生命', example: 'Biology', type: 'prefix/root', chinese: '生命', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'bio- 表示「生命」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Biology（生命相关示例）',
        'bio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Biology 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-blast', meaning: '胚，成……细胞', example: 'Osteoblast', type: 'suffix', chinese: '胚，成……细胞', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '-blast 表示「胚，成……细胞」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Osteoblast（胚，成……细胞相关示例）',
        'blast + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Osteoblast 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'blephar(o)-', meaning: '睑', example: 'Blepharitis', type: 'prefix/root', chinese: '睑', system: 'General', sys: '基础词缀', details: {
      definition: 'blephar(o)- 表示「睑」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Blepharitis（睑相关示例）',
        'blepharo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Blepharitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'brachi(o)-', meaning: '臂', example: 'Brachial', type: 'prefix/root', chinese: '臂', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'brachi(o)- 表示「臂」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Brachial（臂相关示例）',
        'brachio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Brachial 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'brachy-', meaning: '短', example: 'Brachydactyly', type: 'prefix/root', chinese: '短', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'brachy- 表示「短」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Brachydactyly（短相关示例）',
        'brachy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Brachydactyly 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'brady-', meaning: '缓慢', example: 'Bradycardia', type: 'prefix/root', chinese: '缓慢', system: 'Cardiovascular', sys: '心肺', details: {
      definition: '前缀 brady- 表示“缓慢”。',
      history: '希腊 bradys；心律与呼吸频率评估必考。',
      commonWords: [
        'Bradycardia（心动过缓）',
        'Bradypnea（呼吸过缓）',
        'Bradyarrhythmia（缓慢型心律失常）'
      ],
      clinical: '窦性心动过缓可见于运动员或 β 阻滞剂；症状性心动过缓需阿托品/起搏；阿片过量致 bradypnea。',
      medication: 'Atropine（阿托品）用于症状性心动过缓；阿片拮抗：Naloxone。',
      nursing: '连接心电监护，记录心率与症状（晕厥、胸痛）；阿片镇静呼吸抑制时备好 Naloxone。'
    } },
  { word: 'bronch(o)-', meaning: '支气管', example: 'Bronchoscopy', type: 'prefix/root', chinese: '支气管', system: 'Pulmonology', sys: '心肺', details: {
      definition: '词根 bronch- 表示支气管。',
      history: '希腊 bronchos；哮喘、支气管炎护理高频。',
      commonWords: [
        'Bronchitis（支气管炎）',
        'Bronchodilator（支气管扩张剂）',
        'Bronchoscopy（支气管镜）'
      ],
      clinical: '哮喘急性发作喘息、呼气延长；慢性支气管炎 COPD 患者长期咳嗽咳痰；儿童哮鸣音夜间加重常见。',
      medication: 'Albuterol（沙丁胺醇）短效 β2 激动剂；Budesonide（布地奈德）吸入激素；Montelukast 口服。',
      nursing: '峰流速仪/吸入器宣教；急性发作坐位前倾、给氧；观察呼吸做功与沉默胸（危重）。'
    } },
  { word: 'burs(o)-', meaning: '囊，粘液囊', example: 'Bursitis', type: 'prefix/root', chinese: '囊，粘液囊', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'burs(o)- 表示「囊，粘液囊」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Bursitis（囊，粘液囊相关示例）',
        'burso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Bursitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // C
  { word: 'caec(o)-', meaning: '盲肠', example: 'Cecostomy', type: 'prefix/root', chinese: '盲肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'caec(o)- 表示「盲肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cecostomy（盲肠相关示例）',
        'caeco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cecostomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cec(o)-', meaning: '盲肠', example: 'Cecostomy', type: 'prefix/root', chinese: '盲肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'cec(o)- 表示「盲肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cecostomy（盲肠相关示例）',
        'ceco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cecostomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'calc(i)-', meaning: '钙', example: 'Calcification', type: 'prefix/root', chinese: '钙', system: 'General', sys: '基础词缀', details: {
      definition: 'calc(i)- 表示「钙」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Calcification（钙相关示例）',
        'calci + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Calcification 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'calor-', meaning: '热', example: 'Calorie', type: 'prefix/root', chinese: '热', system: 'General', sys: '基础词缀', details: {
      definition: 'calor- 表示「热」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Calorie（热相关示例）',
        'calor + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Calorie 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'carcin(o)-', meaning: '癌', example: 'Carcinoma', type: 'prefix/root', chinese: '癌', system: 'General', sys: '基础词缀', details: {
      definition: 'carcin(o)- 表示「癌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Carcinoma（癌相关示例）',
        'carcino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Carcinoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cardi(o)-', meaning: '心', example: 'Cardiology', type: 'prefix/root', chinese: '心', system: 'Cardiovascular', sys: '心肺', details: {
      definition: '词根 cardi- 表示心脏，构成心脏病学、心肌、心包等专业术语。',
      history: '希腊 kardia；心电图、肌钙蛋白、BNP 为心血管护理核心指标。',
      commonWords: [
        'Myocardial infarction（心肌梗死）',
        'Cardiomyopathy（心肌病）',
        'Pericarditis（心包炎）'
      ],
      clinical: '【心内科/急诊】胸痛患者需鉴别 MI、主动脉夹层、肺栓塞；心衰患者液体潴留与呼吸困难；儿科先天性心脏病术前术后监护。',
      medication: 'ACS：Aspirin、Clopidogrel、Heparin、Nitroglycerin、Morphine（按医嘱）；心衰：Furosemide、Lisinopril、Metoprolol、Spironolactone。',
      nursing: '12 导联 ECG 时机、肌钙蛋白序列监测；心衰每日体重/出入量/I&O；硝酸甘油舌下含服坐位、头痛正常、低血压停药报告。'
    } },
  { word: 'cary(o)-', meaning: '核', example: 'Karyotype', type: 'prefix/root', chinese: '核', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'cary(o)- 表示「核」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Karyotype（核相关示例）',
        'caryo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Karyotype 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // K
  { word: 'kary(o)-', meaning: '核', example: 'Karyotype', type: 'prefix/root', chinese: '核', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'kary(o)- 表示「核」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Karyotype（核相关示例）',
        'karyo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Karyotype 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // C
  { word: 'cata-', meaning: '向下，分解', example: 'Catabolism', type: 'prefix/root', chinese: '向下，分解', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'cata- 表示「向下，分解」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Catabolism（向下，分解相关示例）',
        'cata + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Catabolism 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-centesis', meaning: '穿刺', example: 'Paracentesis', type: 'suffix', chinese: '穿刺', system: 'Anatomy', sys: '基础词缀', details: {
      definition: '-centesis 表示「穿刺」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Paracentesis（穿刺相关示例）',
        'centesis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Paracentesis 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cephal(o)-', meaning: '头', example: 'Cephalic', type: 'prefix/root', chinese: '头', system: 'General', sys: '基础词缀', details: {
      definition: 'cephal(o)- 表示「头」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cephalic（头相关示例）',
        'cephalo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cephalic 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cerebr(o)-', meaning: '大脑', example: 'Cerebral', type: 'prefix/root', chinese: '大脑', system: 'Neurology', sys: '神经', details: {
      definition: 'cerebr(o)- 表示「大脑」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cerebral（大脑相关示例）',
        'cerebro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cerebral 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cervic(o)-', meaning: '颈，子宫颈', example: 'Cervical', type: 'prefix/root', chinese: '颈，子宫颈', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'cervic(o)- 表示「颈，子宫颈」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cervical（颈，子宫颈相关示例）',
        'cervico + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cervical 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'chem(o)-', meaning: '化学', example: 'Chemotherapy', type: 'prefix/root', chinese: '化学', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'chem(o)- 表示「化学」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Chemotherapy（化学相关示例）',
        'chemo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Chemotherapy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'chlor(o)-', meaning: '氯，绿色', example: 'Chlorophyll', type: 'prefix/root', chinese: '氯，绿色', system: 'General', sys: '基础词缀', details: {
      definition: 'chlor(o)- 表示「氯，绿色」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Chlorophyll（氯，绿色相关示例）',
        'chloro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Chlorophyll 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'chol(e)-', meaning: '胆汁', example: 'Cholelithiasis', type: 'prefix/root', chinese: '胆汁', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '词根 chol- 表示胆汁；构成胆石、胆管、胆固醇相关词。',
      history: '希腊 cholē；胆总管结石可致胆管炎、胰腺炎。',
      commonWords: [
        'Cholelithiasis（胆石症）',
        'Cholecystitis（胆囊炎）',
        'Cholestasis（胆汁淤积）'
      ],
      clinical: '【外科】Murphy 征阳性急性胆囊炎；Charcot 三联征（发热、黄疸、腹痛）提示胆管炎；ERCP 前后胰腺炎风险。',
      medication: '急性胆囊炎：Ceftriaxone + Metronidazole；术后镇痛：Ketorolac（肾功能允许）；熊去氧胆酸溶石（部分患者）。',
      nursing: 'NPO 至手术决定、IV 液体；术后早期下床防 DVT；观察淀粉酶（胰腺炎）、引流液胆汁漏。'
    } },
  { word: 'choledoch(o)-', meaning: '胆总管', example: 'Choledochotomy', type: 'prefix/root', chinese: '胆总管', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'choledoch(o)- 表示「胆总管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Choledochotomy（胆总管相关示例）',
        'choledocho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Choledochotomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'chondr(o)-', meaning: '软骨', example: 'Chondroma', type: 'prefix/root', chinese: '软骨', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'chondr(o)- 表示「软骨」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Chondroma（软骨相关示例）',
        'chondro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Chondroma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'chrom(at)-', meaning: '颜色', example: 'Chromosome', type: 'prefix/root', chinese: '颜色', system: 'General', sys: '基础词缀', details: {
      definition: 'chrom(at)- 表示「颜色」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Chromosome（颜色相关示例）',
        'chromat + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Chromosome 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-chrome', meaning: '颜色，染色体', example: 'Cytochrome', type: 'suffix', chinese: '颜色，染色体', system: 'General', sys: '基础词缀', details: {
      definition: '-chrome 表示「颜色，染色体」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cytochrome（颜色，染色体相关示例）',
        'chrome + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cytochrome 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cocc(o)-', meaning: '球菌', example: 'Coccus', type: 'prefix/root', chinese: '球菌', system: 'General', sys: '基础词缀', details: {
      definition: 'cocc(o)- 表示「球菌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Coccus（球菌相关示例）',
        'cocco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Coccus 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'coeli(o)-', meaning: '腹', example: 'Celiac', type: 'prefix/root', chinese: '腹', system: 'General', sys: '基础词缀', details: {
      definition: 'coeli(o)- 表示「腹」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Celiac（腹相关示例）',
        'coelio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Celiac 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'celi(o)-', meaning: '腹', example: 'Celiac', type: 'prefix/root', chinese: '腹', system: 'General', sys: '基础词缀', details: {
      definition: 'celi(o)- 表示「腹」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Celiac（腹相关示例）',
        'celio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Celiac 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'col(o)-', meaning: '结肠', example: 'Colostomy', type: 'prefix/root', chinese: '结肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'col(o)- 表示「结肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Colostomy（结肠相关示例）',
        'colo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Colostomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'colp(o)-', meaning: '阴道', example: 'Colposcopy', type: 'prefix/root', chinese: '阴道', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'colp(o)- 表示「阴道」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Colposcopy（阴道相关示例）',
        'colpo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Colposcopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cortic(o)-', meaning: '皮质', example: 'Corticosteroid', type: 'prefix/root', chinese: '皮质', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'cortic(o)- 表示「皮质」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Corticosteroid（皮质相关示例）',
        'cortico + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Corticosteroid 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'crani(o)-', meaning: '颅', example: 'Craniotomy', type: 'prefix/root', chinese: '颅', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'crani(o)- 表示「颅」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Craniotomy（颅相关示例）',
        'cranio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Craniotomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cry(o)-', meaning: '冷', example: 'Cryotherapy', type: 'prefix/root', chinese: '冷', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'cry(o)- 表示「冷」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cryotherapy（冷相关示例）',
        'cryo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cryotherapy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'crypt(o)-', meaning: '隐匿', example: 'Cryptorchidism', type: 'prefix/root', chinese: '隐匿', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'crypt(o)- 表示「隐匿」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cryptorchidism（隐匿相关示例）',
        'crypto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cryptorchidism 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cut(an)-', meaning: '皮肤', example: 'Subcutaneous', type: 'prefix/root', chinese: '皮肤', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'cut(an)- 表示「皮肤」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Subcutaneous（皮肤相关示例）',
        'cutan + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Subcutaneous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cyan(o)-', meaning: '青紫', example: 'Cyanosis', type: 'prefix/root', chinese: '青紫', system: 'General', sys: '基础词缀', details: {
      definition: 'cyan(o)- 表示「青紫」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cyanosis（青紫相关示例）',
        'cyano + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cyanosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cycl(o)-', meaning: '睫状体，循环', example: 'Cyclitis', type: 'prefix/root', chinese: '睫状体，循环', system: 'General', sys: '基础词缀', details: {
      definition: 'cycl(o)- 表示「睫状体，循环」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cyclitis（睫状体，循环相关示例）',
        'cyclo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cyclitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'cyst(o)-', meaning: '囊，膀胱', example: 'Cystitis', type: 'prefix/root', chinese: '囊，膀胱', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '词根 cyst- 表示囊、膀胱（解剖语境下多指膀胱）。',
      history: '希腊 kystis；膀胱炎、神经源性膀胱、术后留置尿管护理常考。',
      commonWords: [
        'Cystitis（膀胱炎）',
        'Neurogenic bladder（神经源性膀胱）',
        'Polycystic kidney disease（多囊肾）'
      ],
      clinical: '女性急性单纯性膀胱炎多见；导尿相关尿路感染；多囊肾家族史、高血压。',
      medication: 'Uncomplicated UTI：Nitrofurantoin；复杂 UTI：Ciprofloxacin（依药敏）；膀胱痉挛：Oxybutynin。',
      nursing: '鼓励饮水、完整服药；留置导尿每日尿道口护理、尽早拔管；尿培养送检时机宣教。'
    } },
  { word: 'cyt(o)-', meaning: '细胞', example: 'Cytology', type: 'prefix/root', chinese: '细胞', system: 'General', sys: '基础词缀', details: {
      definition: 'cyt(o)- 表示「细胞」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cytology（细胞相关示例）',
        'cyto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cytology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-cyte', meaning: '细胞', example: 'Leucocyte', type: 'suffix', chinese: '细胞', system: 'General', sys: '基础词缀', details: {
      definition: '后缀 -cyte 表示细胞，前接词根说明细胞类型。',
      history: '希腊 kytos（细胞）；血细胞分类是化验单阅读基础。',
      commonWords: [
        'Erythrocyte（红细胞）',
        'Leukocyte（白细胞）',
        'Thrombocyte（血小板）'
      ],
      clinical: '血小板减少（thrombocytopenia）致出血倾向；白细胞分类提示细菌/病毒感染；溶血时红细胞破坏↑。',
      medication: 'ITP：Prednisone、IVIG；严重出血：Platelet transfusion。',
      nursing: '血小板低避免创伤性操作（刷牙用软毛、禁抠鼻）；观察皮肤瘀斑、牙龈出血、黑便。'
    } },
  // D
  { word: 'dacry(o)-', meaning: '泪', example: 'Dacryocystitis', type: 'prefix/root', chinese: '泪', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'dacry(o)- 表示「泪」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dacryocystitis（泪相关示例）',
        'dacryo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dacryocystitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'dactyl(o)-', meaning: '指/趾', example: 'Polydactyly', type: 'prefix/root', chinese: '指/趾', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'dactyl(o)- 表示「指/趾」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Polydactyly（指/趾相关示例）',
        'dactylo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Polydactyly 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'de-', meaning: '除去，降低', example: 'Dehydration', type: 'prefix/root', chinese: '除去，降低', system: 'General', sys: '基础词缀', details: {
      definition: 'de- 表示「除去，降低」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dehydration（除去，降低相关示例）',
        'de + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dehydration 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'dent(i)-', meaning: '牙齿', example: 'Dental', type: 'prefix/root', chinese: '牙齿', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'dent(i)- 表示「牙齿」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dental（牙齿相关示例）',
        'denti + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dental 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'derm(at)-', meaning: '皮肤', example: 'Dermatology', type: 'prefix/root', chinese: '皮肤', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'derm(at)- 表示「皮肤」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dermatology（皮肤相关示例）',
        'dermat + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dermatology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'desm(o)-', meaning: '韧带，结合', example: 'Desmosome', type: 'prefix/root', chinese: '韧带，结合', system: 'General', sys: '基础词缀', details: {
      definition: 'desm(o)- 表示「韧带，结合」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Desmosome（韧带，结合相关示例）',
        'desmo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Desmosome 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'dextr(o)-', meaning: '右侧', example: 'Dextrocardia', type: 'prefix/root', chinese: '右侧', system: 'Cardiovascular', sys: '心肺', details: {
      definition: 'dextr(o)- 表示「右侧」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dextrocardia（右侧相关示例）',
        'dextro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dextrocardia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'dorsi-', meaning: '背部', example: 'Dorsiflexion', type: 'prefix/root', chinese: '背部', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'dorsi- 表示「背部」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dorsiflexion（背部相关示例）',
        'dorsi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dorsiflexion 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'duoden(o)-', meaning: '十二指肠', example: 'Duodenitis', type: 'prefix/root', chinese: '十二指肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'duoden(o)- 表示「十二指肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Duodenitis（十二指肠相关示例）',
        'duodeno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Duodenitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'dynam(o)-', meaning: '力量', example: 'Dynamometer', type: 'prefix/root', chinese: '力量', system: 'General', sys: '基础词缀', details: {
      definition: 'dynam(o)- 表示「力量」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dynamometer（力量相关示例）',
        'dynamo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dynamometer 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-dynia', meaning: '疼痛', example: 'Gastrodynia', type: 'suffix', chinese: '疼痛', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '-dynia 表示「疼痛」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Gastrodynia（疼痛相关示例）',
        'dynia + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Gastrodynia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'dys-', meaning: '困难，异常', example: 'Dyspnea', type: 'prefix/root', chinese: '困难，异常', system: 'Pulmonology', sys: '心肺', details: {
      definition: '前缀 dys- 表示“困难、异常、不良”，指功能受损而非完全缺失。',
      history: '希腊 dys；dyspnea、dysuria、dysphagia 为“症状词”超高频。',
      commonWords: [
        'Dyspnea（呼吸困难）',
        'Dysuria（排尿困难/痛）',
        'Dysphagia（吞咽困难）'
      ],
      clinical: '吞咽困难误吸风险（卒中、老年）；排尿困难 BPH、UTI；呼吸困难多系统病因鉴别。',
      medication: 'Dysphagia 误吸风险：Thickened liquids、Speech therapy；BPH：Tamsulosin；哮喘：Albuterol。',
      nursing: '吞咽评估前禁 oral（未知时）；窒息急救体位；排尿疼痛留尿培养；呼吸窘迫抬高床头、给氧。'
    } },
  // E
  { word: 'ec-', meaning: '外面', example: 'Ectoderm', type: 'prefix/root', chinese: '外面', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'ec- 表示「外面」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ectoderm（外面相关示例）',
        'ec + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ectoderm 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ecto-', meaning: '外面', example: 'Ectoderm', type: 'prefix/root', chinese: '外面', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'ecto- 表示「外面」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ectoderm（外面相关示例）',
        'ecto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ectoderm 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-ectasis', meaning: '扩张', example: 'Bronchiectasis', type: 'suffix', chinese: '扩张', system: 'Pulmonology', sys: '心肺', details: {
      definition: '-ectasis 表示「扩张」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Bronchiectasis（扩张相关示例）',
        'ectasis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Bronchiectasis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-ectomy', meaning: '切除术', example: 'Appendectomy', type: 'suffix', chinese: '切除术', system: 'General', sys: '基础词缀', details: {
      definition: '后缀 -ectomy 表示手术切除某器官/结构。',
      history: '希腊 ektomē（切除）；围术期护理为外科 外资医院招聘 核心。',
      commonWords: [
        'Appendectomy（阑尾切除）',
        'Cholecystectomy（胆囊切除）',
        'Hysterectomy（子宫切除）'
      ],
      clinical: '【外科/妇产】术后出血、感染、肠麻痹；阑尾炎穿孔腹膜炎；子宫切除阴道残端出血/血栓风险。',
      medication: '术后镇痛：Morphine PCA、Ketorolac；预防感染：Cefazolin；DVT 预防：Enoxaparin。',
      nursing: '术前 NPO、备皮、知情同意；术后早期活动、肺扩张、伤口观察；子宫切除阴道出血量与下肢血栓征象。'
    } },
  { word: '-edema', meaning: '水肿', example: 'Lymphedema', type: 'suffix', chinese: '水肿', system: 'Hematology', sys: '血液免疫', details: {
      definition: '后缀 -edema 表示水肿、组织中过量液体积聚。',
      history: '希腊 oidēma；局部与全身性水肿病因不同。',
      commonWords: [
        'Pulmonary edema（肺水肿）',
        'Peripheral edema（外周水肿）',
        'Cerebral edema（脑水肿）'
      ],
      clinical: '心衰肺水肿粉红色泡沫痰；肾病全身水肿；深静脉血栓单侧腿肿；过敏血管性水肿气道风险。',
      medication: '心衰：Furosemide、Nitroglycerin；过敏：Epinephrine；DVT：Anticoagulation。',
      nursing: '每日体重、出入量、凹陷性水肿分级；抬高下肢；肺水肿半卧、氧疗、监测呼吸；禁止按摩疑似 DVT 肢体。'
    } },
  { word: 'electr(o)-', meaning: '电', example: 'Electrocardiogram', type: 'prefix/root', chinese: '电', system: 'Cardiovascular', sys: '心肺', details: {
      definition: 'electr(o)- 表示「电」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Electrocardiogram（电相关示例）',
        'electro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Electrocardiogram 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-emesis', meaning: '呕吐', example: 'Hematemesis', type: 'suffix', chinese: '呕吐', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-emesis 表示「呕吐」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hematemesis（呕吐相关示例）',
        'emesis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hematemesis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-emia', meaning: '血症', example: 'Anemia', type: 'suffix', chinese: '血症', system: 'Hematology', sys: '血液免疫', details: {
      definition: '后缀 -emia 表示“血液状态/存在于血中”，前接词根描述血液成分异常（增多、减少或毒性物质）。',
      history: '希腊语 haima（血）；实验室报告与 外资医院招聘 必考：anemia、leukemia、septicemia、hyperglycemia（虽非典型血后缀但概念相通）。',
      commonWords: [
        'Anemia（贫血）',
        'Leukemia（白血病）',
        'Septicemia/Sepsis（败血症）',
        'Hyperkalemia（高钾血症）'
      ],
      clinical: '【内科/急诊/ICU】高钾血症可致致命心律失常；败血症需早期识别 SIRS/器官衰竭；白血病患儿出血/感染风险高；贫血贯穿外科失血与慢性病。',
      medication: 'Hyperkalemia：Calcium gluconate（心肌保护）、Insulin+Glucose、Kayexalate；Sepsis：广谱抗生素+液体复苏；Leukemia：化疗方案（如 ATRA 用于 APL）。',
      nursing: '电解质结果危急值立即报告；败血症监测乳酸、尿量、MAP；化疗患者中性粒细胞减少期严格保护性隔离与出血预防。'
    } },
  { word: 'encephal(o)-', meaning: '脑', example: 'Encephalitis', type: 'prefix/root', chinese: '脑', system: 'Neurology', sys: '神经', details: {
      definition: 'encephal(o)- 表示「脑」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Encephalitis（脑相关示例）',
        'encephalo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Encephalitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'end(o)-', meaning: '内部', example: 'Endoscope', type: 'prefix/root', chinese: '内部', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'end(o)- 表示「内部」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Endoscope（内部相关示例）',
        'endo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Endoscope 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'enter(o)-', meaning: '肠', example: 'Enteritis', type: 'prefix/root', chinese: '肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '词根 enter- 表示小肠或肠道（常泛指消化道）。',
      history: '希腊 enteron；肠炎、肠梗阻、造口护理为外科重点。',
      commonWords: [
        'Enteritis（肠炎）',
        'Enterocolitis（小肠结肠炎，如 NEC）',
        'Enteral nutrition（肠内营养）'
      ],
      clinical: '坏死性小肠结肠炎（NEC）见于早产儿；C. diff 伪膜性肠炎腹泻；肠梗阻腹痛、腹胀、停止排气排便。',
      medication: 'C. diff：Vancomycin（口服）或 Fidaxomicin；NEC：NPO、广谱抗生素、可能手术。',
      nursing: '肠梗阻禁口服、胃肠减压、监测电解质；造口（stoma）周围皮肤保护与排泄物记录；肠内营养输注速度并发症（腹泻、误吸）。'
    } },
  { word: 'eosin(o)-', meaning: '嗜酸性，玫瑰红', example: 'Eosinophil', type: 'prefix/root', chinese: '嗜酸性，玫瑰红', system: 'General', sys: '基础词缀', details: {
      definition: 'eosin(o)- 表示「嗜酸性，玫瑰红」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Eosinophil（嗜酸性，玫瑰红相关示例）',
        'eosino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Eosinophil 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'epi-', meaning: '在……之上', example: 'Epidermis', type: 'prefix/root', chinese: '在……之上', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'epi- 表示「在……之上」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Epidermis（在……之上相关示例）',
        'epi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Epidermis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'erythr(o)-', meaning: '红色', example: 'Erythrocyte', type: 'prefix/root', chinese: '红色', system: 'Hematology', sys: '血液免疫', details: {
      definition: '词根 erythr- 表示红色，尤指红细胞/红细胞系。',
      history: '希腊 erythros（红）；与 -cyte 构成 erythrocyte。',
      commonWords: [
        'Erythrocyte（红细胞）',
        'Erythropoietin（促红素）',
        'Polycythemia（红细胞增多症）'
      ],
      clinical: '肾性贫血因 EPO 不足；真性红细胞增多症血液黏稠，血栓风险↑；新生儿红细胞增多症需监测胆红素。',
      medication: 'Epoetin alfa（促红素）用于慢性肾病贫血；Polycythemia vera 可用 Hydroxyurea。',
      nursing: '促红素注射监测 Hb 上升过快致高血压/血栓；鼓励足量液体；观察头痛、红斑性肢痛症。'
    } },
  { word: 'esthesi(o)-', meaning: '感觉', example: 'Esthesiology', type: 'prefix/root', chinese: '感觉', system: 'General', sys: '基础词缀', details: {
      definition: 'esthesi(o)- 表示「感觉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Esthesiology（感觉相关示例）',
        'esthesio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Esthesiology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'eu-', meaning: '良好，正常', example: 'Eupnea', type: 'prefix/root', chinese: '良好，正常', system: 'Pulmonology', sys: '心肺', details: {
      definition: 'eu- 表示「良好，正常」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Eupnea（良好，正常相关示例）',
        'eu + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Eupnea 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ex-', meaning: '外', example: 'Exophthalmos', type: 'prefix/root', chinese: '外', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'ex- 表示「外」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Exophthalmos（外相关示例）',
        'ex + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Exophthalmos 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'exo-', meaning: '外', example: 'Exophthalmos', type: 'prefix/root', chinese: '外', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'exo- 表示「外」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Exophthalmos（外相关示例）',
        'exo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Exophthalmos 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'extra-', meaning: '在……之外', example: 'Extracellular', type: 'prefix/root', chinese: '在……之外', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'extra- 表示「在……之外」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Extracellular（在……之外相关示例）',
        'extra + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Extracellular 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // F
  { word: 'faci(o)-', meaning: '面部', example: 'Facial', type: 'prefix/root', chinese: '面部', system: 'General', sys: '基础词缀', details: {
      definition: 'faci(o)- 表示「面部」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Facial（面部相关示例）',
        'facio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Facial 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'fasci(o)-', meaning: '筋膜', example: 'Fasciitis', type: 'prefix/root', chinese: '筋膜', system: 'General', sys: '基础词缀', details: {
      definition: 'fasci(o)- 表示「筋膜」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Fasciitis（筋膜相关示例）',
        'fascio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Fasciitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-ferous', meaning: '产生，具有', example: 'Odorous', type: 'suffix', chinese: '产生，具有', system: 'General', sys: '基础词缀', details: {
      definition: '-ferous 表示「产生，具有」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Odorous（产生，具有相关示例）',
        'ferous + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Odorous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'fibr(o)-', meaning: '纤维', example: 'Fibrosis', type: 'prefix/root', chinese: '纤维', system: 'General', sys: '基础词缀', details: {
      definition: 'fibr(o)- 表示「纤维」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Fibrosis（纤维相关示例）',
        'fibro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Fibrosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'fibrin(o)-', meaning: '纤维蛋白', example: 'Fibrinogen', type: 'prefix/root', chinese: '纤维蛋白', system: 'General', sys: '基础词缀', details: {
      definition: 'fibrin(o)- 表示「纤维蛋白」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Fibrinogen（纤维蛋白相关示例）',
        'fibrino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Fibrinogen 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'fistul-', meaning: '瘘管', example: 'Fistula', type: 'prefix/root', chinese: '瘘管', system: 'General', sys: '基础词缀', details: {
      definition: 'fistul- 表示「瘘管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Fistula（瘘管相关示例）',
        'fistul + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Fistula 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'flav-', meaning: '黄色', example: 'Riboflavin', type: 'prefix/root', chinese: '黄色', system: 'General', sys: '基础词缀', details: {
      definition: 'flav- 表示「黄色」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Riboflavin（黄色相关示例）',
        'flav + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Riboflavin 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'fluor(o)-', meaning: '氟，荧光', example: 'Fluoroscopy', type: 'prefix/root', chinese: '氟，荧光', system: 'General', sys: '基础词缀', details: {
      definition: 'fluor(o)- 表示「氟，荧光」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Fluoroscopy（氟，荧光相关示例）',
        'fluoro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Fluoroscopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'follicul(o)-', meaning: '卵泡，毛囊', example: 'Folliculitis', type: 'prefix/root', chinese: '卵泡，毛囊', system: 'General', sys: '基础词缀', details: {
      definition: 'follicul(o)- 表示「卵泡，毛囊」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Folliculitis（卵泡，毛囊相关示例）',
        'folliculo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Folliculitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // G
  { word: 'galact(o)-', meaning: '乳汁', example: 'Galactorrhea', type: 'prefix/root', chinese: '乳汁', system: 'General', sys: '基础词缀', details: {
      definition: 'galact(o)- 表示「乳汁」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Galactorrhea（乳汁相关示例）',
        'galacto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Galactorrhea 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'gangli-', meaning: '神经节', example: 'Ganglion', type: 'prefix/root', chinese: '神经节', system: 'Neurology', sys: '神经', details: {
      definition: 'gangli- 表示「神经节」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ganglion（神经节相关示例）',
        'gangli + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ganglion 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'gastr(o)-', meaning: '胃', example: 'Gastritis', type: 'prefix/root', chinese: '胃', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '词根 gastr- 表示胃。',
      history: '希腊 gaster；消化性溃疡、胃炎、呕吐物性状评估常考。',
      commonWords: [
        'Gastritis（胃炎）',
        'Gastroenteritis（胃肠炎）',
        'Gastric ulcer（胃溃疡）'
      ],
      clinical: '【内科/急诊】上消化道出血咖啡渣样呕吐物；幽门梗阻呕吐隔夜宿食；儿童胃肠炎脱水评估。',
      medication: 'Pantoprazole（PPI）；H. pylori 根除：Amoxicillin + Clarithromycin + PPI；止吐：Ondansetron。',
      nursing: '出血监测 Hgb、血压、大便隐血；NPO/胃肠减压；补液按脱水程度；儿童口服补液盐 ORS 优先。'
    } },
  { word: '-gen', meaning: '生成，起源', example: 'Pathogen', type: 'suffix', chinese: '生成，起源', system: 'General', sys: '基础词缀', details: {
      definition: '-gen 表示「生成，起源」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pathogen（生成，起源相关示例）',
        'gen + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pathogen 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-genesis', meaning: '生成，起源', example: 'Pathogenesis', type: 'suffix', chinese: '生成，起源', system: 'General', sys: '基础词缀', details: {
      definition: '-genesis 表示「生成，起源」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pathogenesis（生成，起源相关示例）',
        'genesis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pathogenesis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'gingiv(o)-', meaning: '牙龈', example: 'Gingivitis', type: 'prefix/root', chinese: '牙龈', system: 'General', sys: '基础词缀', details: {
      definition: 'gingiv(o)- 表示「牙龈」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Gingivitis（牙龈相关示例）',
        'gingivo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Gingivitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'glauc(o)-', meaning: '青灰色', example: 'Glaucoma', type: 'prefix/root', chinese: '青灰色', system: 'General', sys: '基础词缀', details: {
      definition: 'glauc(o)- 表示「青灰色」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Glaucoma（青灰色相关示例）',
        'glauco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Glaucoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'gli(o)-', meaning: '神经胶质', example: 'Glioma', type: 'prefix/root', chinese: '神经胶质', system: 'Neurology', sys: '神经', details: {
      definition: 'gli(o)- 表示「神经胶质」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Glioma（神经胶质相关示例）',
        'glio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Glioma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'glob(o)-', meaning: '球', example: 'Globulin', type: 'prefix/root', chinese: '球', system: 'General', sys: '基础词缀', details: {
      definition: 'glob(o)- 表示「球」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Globulin（球相关示例）',
        'globo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Globulin 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'glomerul(o)-', meaning: '肾小球', example: 'Glomerulonephritis', type: 'prefix/root', chinese: '肾小球', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '词根 glomerul- 表示肾小球。',
      history: '拉丁 glomerulus（小球）；肾小球滤过率 GFR 为肾功能指标。',
      commonWords: [
        'Glomerulonephritis（肾小球肾炎）',
        'Glomerular filtration rate（肾小球滤过率）',
        'Nephrotic syndrome（肾病综合征）'
      ],
      clinical: '急性链球菌感染后肾炎（儿童血尿、水肿）；肾病综合征大量蛋白尿、低蛋白、高脂水肿。',
      medication: '肾病综合征：Prednisone 免疫抑制；高血压：ACEI（如 Lisinopril）减少蛋白尿。',
      nursing: '水肿限盐、测体重腹围；感染预防（免疫抑制）；皮肤完整性；血压与尿蛋白监测。'
    } },
  { word: 'gloss(o)-', meaning: '舌', example: 'Glossitis', type: 'prefix/root', chinese: '舌', system: 'General', sys: '基础词缀', details: {
      definition: 'gloss(o)- 表示「舌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Glossitis（舌相关示例）',
        'glosso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Glossitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-gnosis', meaning: '认识，知识', example: 'Diagnosis', type: 'suffix', chinese: '认识，知识', system: 'General', sys: '基础词缀', details: {
      definition: '-gnosis 表示「认识，知识」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Diagnosis（认识，知识相关示例）',
        'gnosis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Diagnosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'gonad(o)-', meaning: '性腺', example: 'Gonadotropin', type: 'prefix/root', chinese: '性腺', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'gonad(o)- 表示「性腺」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Gonadotropin（性腺相关示例）',
        'gonado + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Gonadotropin 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-gram', meaning: '图', example: 'ECG', type: 'suffix', chinese: '图', system: 'General', sys: '基础词缀', details: {
      definition: '-gram 表示「图」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'ECG（图相关示例）',
        'gram + 器官词根 → 专科术语'
      ],
      clinical: '临床见 ECG 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-graph', meaning: '仪器', example: 'Electrocardiograph', type: 'suffix', chinese: '仪器', system: 'Cardiovascular', sys: '心肺', details: {
      definition: '-graph 表示「仪器」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Electrocardiograph（仪器相关示例）',
        'graph + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Electrocardiograph 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-graphy', meaning: '记录法', example: 'Angiography', type: 'suffix', chinese: '记录法', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-graphy 表示「记录法」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Angiography（记录法相关示例）',
        'graphy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Angiography 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'granul(o)-', meaning: '颗粒', example: 'Granulocyte', type: 'prefix/root', chinese: '颗粒', system: 'General', sys: '基础词缀', details: {
      definition: 'granul(o)- 表示「颗粒」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Granulocyte（颗粒相关示例）',
        'granulo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Granulocyte 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'gyn(ec)-', meaning: '妇女', example: 'Gynecology', type: 'prefix/root', chinese: '妇女', system: 'General', sys: '基础词缀', details: {
      definition: 'gyn(ec)- 表示「妇女」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Gynecology（妇女相关示例）',
        'gynec + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Gynecology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // H
  { word: 'haem(at)-', meaning: '血', example: 'Hematology', type: 'prefix/root', chinese: '血', system: 'Hematology', sys: '血液免疫', details: {
      definition: '英式拼写 hemat-，义同“血液”。',
      history: '与 hem(at)- 完全等价，国际试卷两种拼写均可能出现。',
      commonWords: [
        'Haemoglobin（血红蛋白）',
        'Haematuria（血尿）',
        'Haemorrhage（出血）'
      ],
      clinical: '同 hem(at)-：出血、贫血、血栓与凝血障碍为护理评估核心。',
      medication: '同 hem(at)-。',
      nursing: '同 hem(at)-；注意英式/美式化验单缩写（Hb vs HGB）。'
    } },
  { word: 'hem(at)-', meaning: '血', example: 'Hematology', type: 'prefix/root', chinese: '血', system: 'Hematology', sys: '血液免疫', details: {
      definition: '词根 hemat-/haem- 意为血液；构成血液学、红细胞/白细胞相关术语。',
      history: '希腊 haima；护理必会 hematuria、hemoglobin、hematocrit、hemoptysis 等。',
      commonWords: [
        'Hemoglobin（血红蛋白）',
        'Hematuria（血尿）',
        'Hemoptysis（咯血）'
      ],
      clinical: '血尿提示泌尿系感染、结石或肿瘤；咯血需与呕血鉴别，量大时窒息风险；术后 Hgb 监测判断失血。',
      medication: 'GI/泌尿出血：Pantoprazole（PPI）；咯血严重：Tranexamic acid；贫血见 iron/ transfusion。',
      nursing: '观察出血量、颜色、生命体征；咯血患者患侧卧位防窒息；留取尿/痰标本送检前宣教。'
    } },
  { word: 'hemi-', meaning: '半', example: 'Hemiplegia', type: 'prefix/root', chinese: '半', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'hemi- 表示「半」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hemiplegia（半相关示例）',
        'hemi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hemiplegia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'hepat(o)-', meaning: '肝', example: 'Hepatitis', type: 'prefix/root', chinese: '肝', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '词根 hepat- 表示肝脏。',
      history: '希腊 hēpar；肝功能、凝血因子合成、黄疸评估为护理重点。',
      commonWords: [
        'Hepatitis（肝炎）',
        'Hepatomegaly（肝肿大）',
        'Cirrhosis（肝硬化，常伴肝衰）'
      ],
      clinical: '【消化/传染科】病毒性肝炎（A-E）、酒精性肝病、药物性肝损伤；肝硬化腹水、食管静脉曲张出血；新生儿黄疸鉴别生理性 vs 病理性。',
      medication: '慢性乙肝：Entecavir；自身免疫性肝炎：Prednisone；腹水：Spironolactone、Furosemide。',
      nursing: '监测 AST/ALT、胆红素、凝血酶原时间；腹水患者限钠、每日腹围/体重；意识改变警惕肝性脑病，限制蛋白（急性期医嘱）。'
    } },
  { word: 'herni-', meaning: '疝', example: 'Hernioplasty', type: 'prefix/root', chinese: '疝', system: 'General', sys: '基础词缀', details: {
      definition: 'herni- 表示「疝」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hernioplasty（疝相关示例）',
        'herni + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hernioplasty 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'heter(o)-', meaning: '异，不同', example: 'Heterogeneous', type: 'prefix/root', chinese: '异，不同', system: 'General', sys: '基础词缀', details: {
      definition: 'heter(o)- 表示「异，不同」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Heterogeneous（异，不同相关示例）',
        'hetero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Heterogeneous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'hidr(o)-', meaning: '汗', example: 'Hidradenitis', type: 'prefix/root', chinese: '汗', system: 'General', sys: '基础词缀', details: {
      definition: 'hidr(o)- 表示「汗」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hidradenitis（汗相关示例）',
        'hidro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hidradenitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'hist(o)-', meaning: '组织', example: 'Histology', type: 'prefix/root', chinese: '组织', system: 'General', sys: '基础词缀', details: {
      definition: 'hist(o)- 表示「组织」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Histology（组织相关示例）',
        'histo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Histology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'hom(e)o-', meaning: '同，相似', example: 'Homeostasis', type: 'prefix/root', chinese: '同，相似', system: 'General', sys: '基础词缀', details: {
      definition: 'hom(e)o- 表示「同，相似」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Homeostasis（同，相似相关示例）',
        'homeo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Homeostasis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'hydr(o)-', meaning: '水', example: 'Hydrocephalus', type: 'prefix/root', chinese: '水', system: 'General', sys: '基础词缀', details: {
      definition: 'hydr(o)- 表示「水」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hydrocephalus（水相关示例）',
        'hydro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hydrocephalus 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'hyper-', meaning: '过多，高于正常', example: 'Hypertension', type: 'prefix/root', chinese: '过多，高于正常', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '前缀 hyper- 表示“过多、高于正常、过度”。',
      history: '希腊 hyper；与 hypo- 对立，血压/血糖/血钾考点极高。',
      commonWords: [
        'Hypertension（高血压）',
        'Hyperglycemia（高血糖）',
        'Hyperkalemia（高钾血症）'
      ],
      clinical: '高血压可致卒中、肾损害；DKA/HHS 高血糖危象；高钾致 Peaked T wave、室颤风险。',
      medication: 'HTN：Amlodipine、Lisinopril、Hydrochlorothiazide；高钾急救：Calcium gluconate、Insulin+Glucose。',
      nursing: '血压双上肢/体位测量规范；降糖药致低血糖教育；高钾限制高钾饮食、监测 ECG。'
    } },
  { word: 'hyp(o)-', meaning: '过少，低于正常', example: 'Hypotension', type: 'prefix/root', chinese: '过少，低于正常', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '前缀 hypo- 表示“过少、低于正常、不足”。',
      history: '希腊 hypo；低血压、低钠、低氧为 ICU 常见危急情况。',
      commonWords: [
        'Hypotension（低血压）',
        'Hypoxia（缺氧）',
        'Hypothyroidism（甲状腺功能减退）'
      ],
      clinical: '休克早期代偿性心率↑；低氧血症发绀、意识改变；甲减怕冷、便秘、反射减慢。',
      medication: '休克：Norepinephrine、Normal saline 复苏；低氧：Oxygen therapy；甲减：Levothyroxine。',
      nursing: '低血压监测 MAP、尿量、乳酸；氧疗 SpO2 目标个体化；甲减服药空腹、不可自行停药。'
    } },
  { word: 'hyster(o)-', meaning: '子宫', example: 'Hysterectomy', type: 'prefix/root', chinese: '子宫', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'hyster(o)- 表示「子宫」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hysterectomy（子宫相关示例）',
        'hystero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hysterectomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // I
  { word: '-iasis', meaning: '状态，病', example: 'Lithiasis', type: 'suffix', chinese: '状态，病', system: 'General', sys: '基础词缀', details: {
      definition: '-iasis 表示「状态，病」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lithiasis（状态，病相关示例）',
        'iasis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lithiasis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'icter-', meaning: '黄疸', example: 'Icteric', type: 'prefix/root', chinese: '黄疸', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'icter- 表示「黄疸」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Icteric（黄疸相关示例）',
        'icter + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Icteric 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ile(o)-', meaning: '回肠', example: 'Ileostomy', type: 'prefix/root', chinese: '回肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'ile(o)- 表示「回肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ileostomy（回肠相关示例）',
        'ileo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ileostomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ili(o)-', meaning: '髂', example: 'Iliac', type: 'prefix/root', chinese: '髂', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'ili(o)- 表示「髂」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Iliac（髂相关示例）',
        'ilio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Iliac 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'immun(o)-', meaning: '免疫', example: 'Immunology', type: 'prefix/root', chinese: '免疫', system: 'Hematology', sys: '血液免疫', details: {
      definition: '词根 immun- 表示免疫、免除（疾病）。',
      history: '拉丁 immunis；疫苗、自身免疫、免疫抑制治疗为现代护理重点。',
      commonWords: [
        'Immunization（免疫接种）',
        'Immunodeficiency（免疫缺陷）',
        'Autoimmune（自身免疫）'
      ],
      clinical: 'HIV/AIDS 免疫抑制机会感染；器官移植排斥与免疫抑制；类风湿、SLE 自身免疫多系统受累。',
      medication: '自身免疫：Methotrexate、Hydroxychloroquine；移植：Tacrolimus、Mycophenolate；HIV：Tenofovir-based ART。',
      nursing: '活疫苗禁忌（免疫抑制/妊娠）；感染控制与手卫生；自身免疫系统性症状日记（关节、皮疹、发热）。'
    } },
  { word: 'infra-', meaning: '在……下', example: 'Infraorbital', type: 'prefix/root', chinese: '在……下', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'infra- 表示「在……下」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Infraorbital（在……下相关示例）',
        'infra + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Infraorbital 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'insul-', meaning: '岛', example: 'Insulin', type: 'prefix/root', chinese: '岛', system: 'Endocrinology', sys: '内分泌', details: {
      definition: '词根 insul- 表示岛（胰岛），胰岛素由此命名。',
      history: '拉丁 insula；糖尿病管理为慢性病护理重中之重。',
      commonWords: [
        'Insulin（胰岛素）',
        'Insulin resistance（胰岛素抵抗）',
        'Pancreatic islets（胰岛）'
      ],
      clinical: '【内分泌/内科】1 型绝对缺乏、2 型抵抗；DKA 高血糖酮症酸中毒；低血糖出汗、震颤、意识障碍。',
      medication: 'Rapid：Lispro；Basal：Glargine；口服：Metformin、Glipizide；DKA：Regular insulin infusion。',
      nursing: '胰岛素注射部位轮换、勿复用针头；低血糖 15/15 法则（15g 糖，15 分钟复测）；术前 HOLD 长效胰岛素（医嘱）。'
    } },
  { word: 'inter-', meaning: '在……之间', example: 'Intercellular', type: 'prefix/root', chinese: '在……之间', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'inter- 表示「在……之间」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Intercellular（在……之间相关示例）',
        'inter + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Intercellular 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'intra-', meaning: '在……之内', example: 'Intravenous', type: 'prefix/root', chinese: '在……之内', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'intra- 表示「在……之内」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Intravenous（在……之内相关示例）',
        'intra + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Intravenous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'irid(o)-', meaning: '虹膜', example: 'Iridectomy', type: 'prefix/root', chinese: '虹膜', system: 'General', sys: '基础词缀', details: {
      definition: 'irid(o)- 表示「虹膜」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Iridectomy（虹膜相关示例）',
        'irido + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Iridectomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ischi(o)-', meaning: '坐骨', example: 'Ischial', type: 'prefix/root', chinese: '坐骨', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'ischi(o)- 表示「坐骨」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ischial（坐骨相关示例）',
        'ischio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ischial 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'iso-', meaning: '等，同', example: 'Isotonic', type: 'prefix/root', chinese: '等，同', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'iso- 表示「等，同」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Isotonic（等，同相关示例）',
        'iso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Isotonic 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-itis', meaning: '炎症', example: 'Gastritis', type: 'suffix', chinese: '炎症', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '后缀 -itis 表示炎症，前接器官/组织词根指明炎症部位。',
      history: '希腊 -itis；几乎全身各系统疾病名均含此后缀，外资医院招聘 必认。',
      commonWords: [
        'Gastritis（胃炎）',
        'Meningitis（脑膜炎）',
        'Arthritis（关节炎）',
        'Cystitis（膀胱炎）'
      ],
      clinical: '炎症局部红热肿痛功能障碍；全身感染征象发热、WBC↑；脑膜炎颈强直、光敏为急症。',
      medication: '细菌感染：依部位选 Antibiotics（如 Ceftriaxone 脑膜炎）；非感染性：NSAIDs、糖皮质激素（医嘱）。',
      nursing: '评估感染源与隔离措施；抗生素准时给药；脑膜炎接触隔离、监测颅内压征象（头痛、呕吐、意识）。'
    } },
  // J
  { word: 'jejun(o)-', meaning: '空肠', example: 'Jejunitis', type: 'prefix/root', chinese: '空肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'jejun(o)- 表示「空肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Jejunitis（空肠相关示例）',
        'jejuno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Jejunitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // K
  { word: 'kine', meaning: '运动', example: 'Kinesiology', type: 'prefix/root', chinese: '运动', system: 'General', sys: '基础词缀', details: {
      definition: 'kine 表示「运动」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Kinesiology（运动相关示例）',
        'kine + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Kinesiology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'kinesi(o)-', meaning: '运动', example: 'Kinesiology', type: 'prefix/root', chinese: '运动', system: 'General', sys: '基础词缀', details: {
      definition: 'kinesi(o)- 表示「运动」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Kinesiology（运动相关示例）',
        'kinesio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Kinesiology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // L
  { word: 'labi(o)-', meaning: '唇', example: 'Labial', type: 'prefix/root', chinese: '唇', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'labi(o)- 表示「唇」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Labial（唇相关示例）',
        'labio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Labial 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'lacrim(o)-', meaning: '泪', example: 'Lacrimal', type: 'prefix/root', chinese: '泪', system: 'General', sys: '基础词缀', details: {
      definition: 'lacrim(o)- 表示「泪」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lacrimal（泪相关示例）',
        'lacrimo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lacrimal 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'lact(o)-', meaning: '乳', example: 'Lactation', type: 'prefix/root', chinese: '乳', system: 'General', sys: '基础词缀', details: {
      definition: 'lact(o)- 表示「乳」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lactation（乳相关示例）',
        'lacto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lactation 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'lapar(o)-', meaning: '腹部', example: 'Laparoscopy', type: 'prefix/root', chinese: '腹部', system: 'General', sys: '基础词缀', details: {
      definition: 'lapar(o)- 表示「腹部」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Laparoscopy（腹部相关示例）',
        'laparo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Laparoscopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'laryng(o)-', meaning: '喉', example: 'Laryngitis', type: 'prefix/root', chinese: '喉', system: 'General', sys: '基础词缀', details: {
      definition: 'laryng(o)- 表示「喉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Laryngitis（喉相关示例）',
        'laryngo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Laryngitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-lepsy', meaning: '发作', example: 'Epilepsy', type: 'suffix', chinese: '发作', system: 'General', sys: '基础词缀', details: {
      definition: '-lepsy 表示「发作」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Epilepsy（发作相关示例）',
        'lepsy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Epilepsy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'leuk(o)-', meaning: '白色', example: 'Leukocyte', type: 'prefix/root', chinese: '白色', system: 'Hematology', sys: '血液免疫', details: {
      definition: '词根 leuk- 表示白色，指白细胞或苍白。',
      history: '希腊 leukos；白血病、白细胞减少症为 外资医院招聘 重点。',
      commonWords: [
        'Leukocyte（白细胞）',
        'Leukemia（白血病）',
        'Leukopenia（白细胞减少）'
      ],
      clinical: '化疗后 leukopenia 感染风险极高；白血病发热为急症；儿童 ALL 护理强调感染与出血双向防护。',
      medication: '化疗：Vincristine、Asparaginase（儿童 ALL 方案组成）；感染：Filgrastim（G-CSF）升白细胞。',
      nursing: '中性粒细胞<500 时保护性隔离、手卫生、避免生花/宠物；发热立即血培养并报告；避免肌注与直肠测温。'
    } },
  { word: 'lingu(o)-', meaning: '舌', example: 'Lingual', type: 'prefix/root', chinese: '舌', system: 'General', sys: '基础词缀', details: {
      definition: 'lingu(o)- 表示「舌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lingual（舌相关示例）',
        'linguo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lingual 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'lip(o)-', meaning: '脂肪', example: 'Lipoma', type: 'prefix/root', chinese: '脂肪', system: 'General', sys: '基础词缀', details: {
      definition: 'lip(o)- 表示「脂肪」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lipoma（脂肪相关示例）',
        'lipo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lipoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'lith(o)-', meaning: '石', example: 'Lithiasis', type: 'prefix/root', chinese: '石', system: 'General', sys: '基础词缀', details: {
      definition: 'lith(o)- 表示「石」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lithiasis（石相关示例）',
        'litho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lithiasis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-lith', meaning: '石', example: 'Nephrolith', type: 'suffix', chinese: '石', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '-lith 表示「石」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Nephrolith（石相关示例）',
        'lith + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Nephrolith 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-logy', meaning: '……学', example: 'Biology', type: 'suffix', chinese: '……学', system: 'Anatomy', sys: '基础词缀', details: {
      definition: '-logy 表示「……学」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Biology（……学相关示例）',
        'logy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Biology 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'lumb(o)-', meaning: '腰', example: 'Lumbar', type: 'prefix/root', chinese: '腰', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'lumb(o)- 表示「腰」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lumbar（腰相关示例）',
        'lumbo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lumbar 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'lymph(o)-', meaning: '淋巴', example: 'Lymphoma', type: 'prefix/root', chinese: '淋巴', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'lymph(o)- 表示「淋巴」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lymphoma（淋巴相关示例）',
        'lympho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lymphoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-lysis', meaning: '溶解，分解', example: 'Hemolysis', type: 'suffix', chinese: '溶解，分解', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-lysis 表示「溶解，分解」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hemolysis（溶解，分解相关示例）',
        'lysis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hemolysis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // M
  { word: 'macr(o)-', meaning: '大', example: 'Macrophage', type: 'prefix/root', chinese: '大', system: 'General', sys: '基础词缀', details: {
      definition: 'macr(o)- 表示「大」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Macrophage（大相关示例）',
        'macro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Macrophage 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'mal-', meaning: '坏，不良', example: 'Malnutrition', type: 'prefix/root', chinese: '坏，不良', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'mal- 表示「坏，不良」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Malnutrition（坏，不良相关示例）',
        'mal + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Malnutrition 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'malac-', meaning: '软化', example: 'Osteomalacia', type: 'prefix/root', chinese: '软化', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'malac- 表示「软化」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Osteomalacia（软化相关示例）',
        'malac + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Osteomalacia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-malacia', meaning: '软化', example: 'Osteomalacia', type: 'suffix', chinese: '软化', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '-malacia 表示「软化」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Osteomalacia（软化相关示例）',
        'malacia + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Osteomalacia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'mamm(o)-', meaning: '乳房', example: 'Mammography', type: 'prefix/root', chinese: '乳房', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'mamm(o)- 表示「乳房」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Mammography（乳房相关示例）',
        'mammo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Mammography 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'mast(o)-', meaning: '乳房', example: 'Mastitis', type: 'prefix/root', chinese: '乳房', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'mast(o)- 表示「乳房」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Mastitis（乳房相关示例）',
        'masto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Mastitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'maxill-', meaning: '上颌', example: 'Maxillary', type: 'prefix/root', chinese: '上颌', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'maxill- 表示「上颌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Maxillary（上颌相关示例）',
        'maxill + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Maxillary 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'medull-', meaning: '髓', example: 'Medullary', type: 'prefix/root', chinese: '髓', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'medull- 表示「髓」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Medullary（髓相关示例）',
        'medull + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Medullary 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'mega-', meaning: '巨大，肿大', example: 'Megacolon', type: 'prefix/root', chinese: '巨大，肿大', system: 'General', sys: '基础词缀', details: {
      definition: 'mega- 表示「巨大，肿大」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Megacolon（巨大，肿大相关示例）',
        'mega + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Megacolon 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-megaly', meaning: '肿大', example: 'Splenomegaly', type: 'suffix', chinese: '肿大', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '-megaly 表示「肿大」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Splenomegaly（肿大相关示例）',
        'megaly + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Splenomegaly 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'melan(o)-', meaning: '黑色', example: 'Melanoma', type: 'prefix/root', chinese: '黑色', system: 'General', sys: '基础词缀', details: {
      definition: 'melan(o)- 表示「黑色」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Melanoma（黑色相关示例）',
        'melano + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Melanoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'men(o)-', meaning: '月经', example: 'Menopause', type: 'prefix/root', chinese: '月经', system: 'General', sys: '基础词缀', details: {
      definition: 'men(o)- 表示「月经」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Menopause（月经相关示例）',
        'meno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Menopause 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'mening(o)-', meaning: '脑膜', example: 'Meningitis', type: 'prefix/root', chinese: '脑膜', system: 'Neurology', sys: '神经', details: {
      definition: '词根 mening- 表示脑膜。',
      history: '希腊 mēninx；细菌性脑膜炎儿童急症。',
      commonWords: [
        'Meningitis（脑膜炎）',
        'Meningococcemia（脑膜炎球菌血症）',
        'Meningioma（脑膜瘤）'
      ],
      clinical: '颈强直、Brudzinski/Kernig 征、光过敏、发热；暴发性流脑皮肤瘀点、休克。',
      medication: 'Bacterial meningitis：Ceftriaxone + Vancomycin ± Dexamethasone；接触者 Rifampin 预防。',
      nursing: '呼吸道/飞沫隔离；密切颅内压（头痛、呕吐、意识、瞳孔）；疫苗宣教（流脑、肺炎球菌）。'
    } },
  { word: 'mes(o)-', meaning: '中间', example: 'Mesoderm', type: 'prefix/root', chinese: '中间', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'mes(o)- 表示「中间」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Mesoderm（中间相关示例）',
        'meso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Mesoderm 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'meta-', meaning: '改变，在……之后', example: 'Metastasis', type: 'prefix/root', chinese: '改变，在……之后', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'meta- 表示「改变，在……之后」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Metastasis（改变，在……之后相关示例）',
        'meta + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Metastasis 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-meter', meaning: '测量', example: 'Thermometer', type: 'suffix', chinese: '测量', system: 'General', sys: '基础词缀', details: {
      definition: '-meter 表示「测量」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Thermometer（测量相关示例）',
        'meter + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Thermometer 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-metry', meaning: '测量', example: 'Optometry', type: 'suffix', chinese: '测量', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '-metry 表示「测量」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Optometry（测量相关示例）',
        'metry + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Optometry 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'metr(o)-', meaning: '子宫', example: 'Metritis', type: 'prefix/root', chinese: '子宫', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'metr(o)- 表示「子宫」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Metritis（子宫相关示例）',
        'metro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Metritis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'micr(o)-', meaning: '微小', example: 'Microscope', type: 'prefix/root', chinese: '微小', system: 'General', sys: '基础词缀', details: {
      definition: 'micr(o)- 表示「微小」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Microscope（微小相关示例）',
        'micro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Microscope 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'mono-', meaning: '单一', example: 'Monocyte', type: 'prefix/root', chinese: '单一', system: 'General', sys: '基础词缀', details: {
      definition: 'mono- 表示「单一」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Monocyte（单一相关示例）',
        'mono + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Monocyte 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'morph(o)-', meaning: '形态', example: 'Morphology', type: 'prefix/root', chinese: '形态', system: 'General', sys: '基础词缀', details: {
      definition: 'morph(o)- 表示「形态」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Morphology（形态相关示例）',
        'morpho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Morphology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'muc(o)-', meaning: '粘液', example: 'Mucosa', type: 'prefix/root', chinese: '粘液', system: 'General', sys: '基础词缀', details: {
      definition: 'muc(o)- 表示「粘液」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Mucosa（粘液相关示例）',
        'muco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Mucosa 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'multi-', meaning: '多', example: 'Multigravida', type: 'prefix/root', chinese: '多', system: 'General', sys: '基础词缀', details: {
      definition: 'multi- 表示「多」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Multigravida（多相关示例）',
        'multi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Multigravida 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'myc(o)-', meaning: '真菌', example: 'Mycology', type: 'prefix/root', chinese: '真菌', system: 'General', sys: '基础词缀', details: {
      definition: 'myc(o)- 表示「真菌」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Mycology（真菌相关示例）',
        'myco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Mycology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'myel(o)-', meaning: '脊髓，骨髓', example: 'Myelitis', type: 'prefix/root', chinese: '脊髓，骨髓', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'myel(o)- 表示「脊髓，骨髓」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Myelitis（脊髓，骨髓相关示例）',
        'myelo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Myelitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'my(o)-', meaning: '肌肉', example: 'Myocardium', type: 'prefix/root', chinese: '肌肉', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '词根 my- 表示肌肉（勿与 myel- 脊髓混淆）。',
      history: '希腊 mys；心肌、骨骼肌、肌酶指标相关。',
      commonWords: [
        'Myocardial infarction（心肌梗死）',
        'Myopathy（肌病）',
        'Myalgia（肌痛）'
      ],
      clinical: '横纹肌溶解肌痛+深色尿+CK↑；他汀相关肌病；重症肌无力肌无力晨轻暮重。',
      medication: '横纹肌溶解：IV fluids；重症肌无力：Pyridostigmine、Immunoglobulin；他汀肌痛：停药换类。',
      nursing: '监测 CK、尿色；心梗患者绝对休息早期、逐步活动；肌无力患者吞咽与呼吸肌无力观察。'
    } },
  { word: 'myx(o)-', meaning: '粘液', example: 'Myxoma', type: 'prefix/root', chinese: '粘液', system: 'General', sys: '基础词缀', details: {
      definition: 'myx(o)- 表示「粘液」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Myxoma（粘液相关示例）',
        'myxo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Myxoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // N
  { word: 'narc(o)-', meaning: '麻醉，昏睡', example: 'Narcosis', type: 'prefix/root', chinese: '麻醉，昏睡', system: 'General', sys: '基础词缀', details: {
      definition: 'narc(o)- 表示「麻醉，昏睡」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Narcosis（麻醉，昏睡相关示例）',
        'narco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Narcosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'nas(o)-', meaning: '鼻', example: 'Nasal', type: 'prefix/root', chinese: '鼻', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'nas(o)- 表示「鼻」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Nasal（鼻相关示例）',
        'naso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Nasal 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'necr(o)-', meaning: '坏死', example: 'Necrosis', type: 'prefix/root', chinese: '坏死', system: 'General', sys: '基础词缀', details: {
      definition: 'necr(o)- 表示「坏死」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Necrosis（坏死相关示例）',
        'necro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Necrosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'neo-', meaning: '新', example: 'Neoplasm', type: 'prefix/root', chinese: '新', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'neo- 表示「新」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Neoplasm（新相关示例）',
        'neo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Neoplasm 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'nephr(o)-', meaning: '肾', example: 'Nephritis', type: 'prefix/root', chinese: '肾', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '词根 nephr- 表示肾脏。',
      history: '希腊 nephros；尿量、肌酐、透析为肾科护理核心。',
      commonWords: [
        'Nephritis（肾炎）',
        'Nephrotic syndrome（肾病综合征）',
        'Nephrolithiasis（肾结石）'
      ],
      clinical: '【肾内科/急诊】AKI 少尿、电解质紊乱；肾病综合征大量蛋白尿、水肿；肾结石绞痛、血尿。',
      medication: '高血压肾损害：ACEI/ARB（如 Lisinopril）；利尿：Furosemide；肾绞痛：Ketorolab、Hydration。',
      nursing: '严格 I&O、每日体重；水肿皮肤护理防破损；透析动静脉瘘侧肢体禁止采血/测血压；造影剂前后水化（医嘱）。'
    } },
  { word: 'neur(o)-', meaning: '神经', example: 'Neurology', type: 'prefix/root', chinese: '神经', system: 'Neurology', sys: '神经', details: {
      definition: '词根 neur- 表示神经、神经系统。',
      history: '希腊 neuron；卒中、癫痫、周围神经病变为神经科核心。',
      commonWords: [
        'Stroke（脑卒中，神经血管）',
        'Neuropathy（神经病变）',
        'Seizure（癫痫发作）'
      ],
      clinical: '【神经/急诊】缺血性卒中 tPA 时间窗；出血性卒中血压控制；糖尿病周围神经病变足部护理；癫痫发作安全。',
      medication: 'Acute ischemic stroke：Alteplase（符合指征）；癫痫：Levetiracetam、Phenytoin；神经痛：Gabapentin。',
      nursing: '卒中 FAST 识别、溶栓后出血监测；癫痫发作时侧头防窒息、勿塞口；糖尿病足每日检查。'
    } },
  { word: 'noct-', meaning: '夜间', example: 'Nocturia', type: 'prefix/root', chinese: '夜间', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'noct- 表示「夜间」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Nocturia（夜间相关示例）',
        'noct + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Nocturia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'nyct-', meaning: '夜间', example: 'Nocturia', type: 'prefix/root', chinese: '夜间', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'nyct- 表示「夜间」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Nocturia（夜间相关示例）',
        'nyct + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Nocturia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // O
  { word: 'ocul(o)-', meaning: '眼', example: 'Ophthalmology', type: 'prefix/root', chinese: '眼', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'ocul(o)- 表示「眼」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ophthalmology（眼相关示例）',
        'oculo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ophthalmology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ophthalm(o)-', meaning: '眼', example: 'Ophthalmology', type: 'prefix/root', chinese: '眼', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'ophthalm(o)- 表示「眼」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ophthalmology（眼相关示例）',
        'ophthalmo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ophthalmology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'odont(o)-', meaning: '牙齿', example: 'Odontology', type: 'prefix/root', chinese: '牙齿', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'odont(o)- 表示「牙齿」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Odontology（牙齿相关示例）',
        'odonto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Odontology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-oid', meaning: '像……的', example: 'Lipoid', type: 'suffix', chinese: '像……的', system: 'General', sys: '基础词缀', details: {
      definition: '-oid 表示「像……的」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Lipoid（像……的相关示例）',
        'oid + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Lipoid 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'olig(o)-', meaning: '少', example: 'Oliguria', type: 'prefix/root', chinese: '少', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'olig(o)- 表示「少」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Oliguria（少相关示例）',
        'oligo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Oliguria 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-oma', meaning: '肿瘤', example: 'Adenoma', type: 'suffix', chinese: '肿瘤', system: 'General', sys: '基础词缀', details: {
      definition: '-oma 表示「肿瘤」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Adenoma（肿瘤相关示例）',
        'oma + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Adenoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'onych(o)-', meaning: '指甲', example: 'Onychomycosis', type: 'prefix/root', chinese: '指甲', system: 'General', sys: '基础词缀', details: {
      definition: 'onych(o)- 表示「指甲」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Onychomycosis（指甲相关示例）',
        'onycho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Onychomycosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'oophor(o)-', meaning: '卵巢', example: 'Oophorectomy', type: 'prefix/root', chinese: '卵巢', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'oophor(o)- 表示「卵巢」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Oophorectomy（卵巢相关示例）',
        'oophoro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Oophorectomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'opt(o)-', meaning: '视觉', example: 'Optician', type: 'prefix/root', chinese: '视觉', system: 'General', sys: '基础词缀', details: {
      definition: 'opt(o)- 表示「视觉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Optician（视觉相关示例）',
        'opto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Optician 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'or(o)-', meaning: '口', example: 'Oral', type: 'prefix/root', chinese: '口', system: 'General', sys: '基础词缀', details: {
      definition: 'or(o)- 表示「口」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Oral（口相关示例）',
        'oro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Oral 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'orch(i)-', meaning: '睾丸', example: 'Orchitis', type: 'prefix/root', chinese: '睾丸', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'orch(i)- 表示「睾丸」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Orchitis（睾丸相关示例）',
        'orchi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Orchitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'orchid(o)-', meaning: '睾丸', example: 'Orchitis', type: 'prefix/root', chinese: '睾丸', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'orchid(o)- 表示「睾丸」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Orchitis（睾丸相关示例）',
        'orchido + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Orchitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'orth(o)-', meaning: '矫正，直立', example: 'Orthopedics', type: 'prefix/root', chinese: '矫正，直立', system: 'General', sys: '基础词缀', details: {
      definition: 'orth(o)- 表示「矫正，直立」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Orthopedics（矫正，直立相关示例）',
        'ortho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Orthopedics 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-osis', meaning: '状态，疾病，增生', example: 'Dermatosis', type: 'suffix', chinese: '状态，疾病，增生', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: '后缀 -osis 多表示病态过程、异常状态或增生（非炎症）。',
      history: '希腊 -osis；与 -itis 区分：tuberculosis（结核）vs gastritis。',
      commonWords: [
        'Acidosis（酸中毒）',
        'Thrombosis（血栓形成）',
        'Psychosis（精神病性状态）'
      ],
      clinical: '代谢性酸中毒呼吸深快（Kussmaul）；呼吸性酸中毒 COPD 潴留；精神病性症状需安全环境。',
      medication: 'Metabolic acidosis：Treat underlying cause + Sodium bicarbonate（重度）；Psychosis：Risperidone（非典型抗精神病药）。',
      nursing: '动脉血气解读与报告；酸中毒患者呼吸支持；精神病患环境安全、不刺激、建立信任沟通。'
    } },
  { word: 'oste(o)-', meaning: '骨', example: 'Osteoporosis', type: 'prefix/root', chinese: '骨', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '词根 oste- 表示骨。',
      history: '希腊 osteon；骨质疏松、骨折老年患者护理高频。',
      commonWords: [
        'Osteoporosis（骨质疏松）',
        'Osteomyelitis（骨髓炎）',
        'Fracture（骨折，常伴 oste- 术语）'
      ],
      clinical: '【骨科/老年】髋部骨折卧床并发症（肺炎、血栓、压疮）；骨质疏松脆性骨折；儿童骨折生长板考虑。',
      medication: '骨质疏松：Alendronate、Calcium + Vitamin D；骨髓炎：Vancomycin + Cefepime（依培养）。',
      nursing: '骨折对齐与神经血管评估（5P）；抗凝与早期康复；骨质疏松防跌倒、居家安全宣教。'
    } },
  { word: 'ot(o)-', meaning: '耳', example: 'Otitis', type: 'prefix/root', chinese: '耳', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'ot(o)- 表示「耳」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Otitis（耳相关示例）',
        'oto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Otitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ovari(o)-', meaning: '卵巢', example: 'Ovarian', type: 'prefix/root', chinese: '卵巢', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'ovari(o)- 表示「卵巢」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ovarian（卵巢相关示例）',
        'ovario + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ovarian 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ox(y)-', meaning: '氧', example: 'Hypoxia', type: 'prefix/root', chinese: '氧', system: 'General', sys: '基础词缀', details: {
      definition: 'ox(y)- 表示「氧」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hypoxia（氧相关示例）',
        'oxy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hypoxia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // P
  { word: 'pachy-', meaning: '厚', example: 'Pachyderma', type: 'prefix/root', chinese: '厚', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'pachy- 表示「厚」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pachyderma（厚相关示例）',
        'pachy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pachyderma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pan-', meaning: '全', example: 'Pansinusitis', type: 'prefix/root', chinese: '全', system: 'General', sys: '基础词缀', details: {
      definition: 'pan- 表示「全」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pansinusitis（全相关示例）',
        'pan + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pansinusitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pancreat(o)-', meaning: '胰腺', example: 'Pancreatitis', type: 'prefix/root', chinese: '胰腺', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'pancreat(o)- 表示「胰腺」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pancreatitis（胰腺相关示例）',
        'pancreato + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pancreatitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'para-', meaning: '旁边，异常', example: 'Paralysis', type: 'prefix/root', chinese: '旁边，异常', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'para- 表示「旁边，异常」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Paralysis（旁边，异常相关示例）',
        'para + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Paralysis 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'path(o)-', meaning: '疾病', example: 'Pathology', type: 'prefix/root', chinese: '疾病', system: 'General', sys: '基础词缀', details: {
      definition: 'path(o)- 表示「疾病」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pathology（疾病相关示例）',
        'patho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pathology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-pathy', meaning: '疾病', example: 'Neuropathy', type: 'suffix', chinese: '疾病', system: 'Neurology', sys: '神经', details: {
      definition: '-pathy 表示「疾病」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Neuropathy（疾病相关示例）',
        'pathy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Neuropathy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-penia', meaning: '减少', example: 'Leukopenia', type: 'suffix', chinese: '减少', system: 'Hematology', sys: '血液免疫', details: {
      definition: '后缀 -penia 表示“减少、缺乏”，多用于血细胞或精子数量减少。',
      history: '希腊 penia（贫困、缺乏）；与 -emia 组合区分“血中状态”与“数量减少”。',
      commonWords: [
        'Leukopenia（白细胞减少）',
        'Thrombocytopenia（血小板减少）',
        'Neutropenia（中性粒细胞减少）'
      ],
      clinical: '化疗相关 neutropenia 是发热性中性粒细胞减少症（FN）高危；血小板减少可致颅内出血（极低时）。',
      medication: 'Filgrastim（G-CSF）；严重血小板减少：Platelet transfusion。',
      nursing: '每日口腔皮肤黏膜出血评估；发热按脓毒症路径处理；教育避免阿司匹林等抗血小板药（医嘱指导下）。'
    } },
  { word: 'peps-', meaning: '消化', example: 'Dyspepsia', type: 'prefix/root', chinese: '消化', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'peps- 表示「消化」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dyspepsia（消化相关示例）',
        'peps + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dyspepsia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pept-', meaning: '消化', example: 'Dyspepsia', type: 'prefix/root', chinese: '消化', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'pept- 表示「消化」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Dyspepsia（消化相关示例）',
        'pept + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Dyspepsia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'per-', meaning: '穿过，完全', example: 'Percutaneous', type: 'prefix/root', chinese: '穿过，完全', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'per- 表示「穿过，完全」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Percutaneous（穿过，完全相关示例）',
        'per + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Percutaneous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'peri-', meaning: '周围', example: 'Pericardium', type: 'prefix/root', chinese: '周围', system: 'Cardiovascular', sys: '心肺', details: {
      definition: 'peri- 表示「周围」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pericardium（周围相关示例）',
        'peri + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pericardium 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'periton(e)-', meaning: '腹膜', example: 'Peritonitis', type: 'prefix/root', chinese: '腹膜', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'periton(e)- 表示「腹膜」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Peritonitis（腹膜相关示例）',
        'peritone + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Peritonitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-pexy', meaning: '固定术', example: 'Nephropexy', type: 'suffix', chinese: '固定术', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '-pexy 表示「固定术」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Nephropexy（固定术相关示例）',
        'pexy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Nephropexy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'phag(o)-', meaning: '吞噬', example: 'Phagocyte', type: 'prefix/root', chinese: '吞噬', system: 'General', sys: '基础词缀', details: {
      definition: 'phag(o)- 表示「吞噬」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Phagocyte（吞噬相关示例）',
        'phago + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Phagocyte 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-phage', meaning: '吞噬', example: 'Phagocyte', type: 'suffix', chinese: '吞噬', system: 'General', sys: '基础词缀', details: {
      definition: '-phage 表示「吞噬」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Phagocyte（吞噬相关示例）',
        'phage + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Phagocyte 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pharmac(o)-', meaning: '药物', example: 'Pharmacology', type: 'prefix/root', chinese: '药物', system: 'General', sys: '基础词缀', details: {
      definition: 'pharmac(o)- 表示「药物」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pharmacology（药物相关示例）',
        'pharmaco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pharmacology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pharyng(o)-', meaning: '咽', example: 'Pharyngitis', type: 'prefix/root', chinese: '咽', system: 'General', sys: '基础词缀', details: {
      definition: 'pharyng(o)- 表示「咽」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pharyngitis（咽相关示例）',
        'pharyngo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pharyngitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-philia', meaning: '喜爱，倾向', example: 'Hemophilia', type: 'suffix', chinese: '喜爱，倾向', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '-philia 表示「喜爱，倾向」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hemophilia（喜爱，倾向相关示例）',
        'philia + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hemophilia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'phleb(o)-', meaning: '静脉', example: 'Phlebitis', type: 'prefix/root', chinese: '静脉', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'phleb(o)- 表示「静脉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Phlebitis（静脉相关示例）',
        'phlebo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Phlebitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'phob-', meaning: '恐惧', example: 'Acrophobia', type: 'prefix/root', chinese: '恐惧', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'phob- 表示「恐惧」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Acrophobia（恐惧相关示例）',
        'phob + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Acrophobia 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-phobia', meaning: '恐惧', example: 'Acrophobia', type: 'suffix', chinese: '恐惧', system: 'Anatomy', sys: '基础词缀', details: {
      definition: '-phobia 表示「恐惧」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Acrophobia（恐惧相关示例）',
        'phobia + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Acrophobia 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'phon(o)-', meaning: '声音', example: 'Phonocardiogram', type: 'prefix/root', chinese: '声音', system: 'Cardiovascular', sys: '心肺', details: {
      definition: 'phon(o)- 表示「声音」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Phonocardiogram（声音相关示例）',
        'phono + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Phonocardiogram 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'phot(o)-', meaning: '光', example: 'Phototherapy', type: 'prefix/root', chinese: '光', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'phot(o)- 表示「光」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Phototherapy（光相关示例）',
        'photo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Phototherapy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'phren(o)-', meaning: '膈，心智', example: 'Phrenic', type: 'prefix/root', chinese: '膈，心智', system: 'Cardiovascular', sys: '心肺', details: {
      definition: 'phren(o)- 表示「膈，心智」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Phrenic（膈，心智相关示例）',
        'phreno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Phrenic 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'physi(o)-', meaning: '物理，生理', example: 'Physiology', type: 'prefix/root', chinese: '物理，生理', system: 'General', sys: '基础词缀', details: {
      definition: 'physi(o)- 表示「物理，生理」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Physiology（物理，生理相关示例）',
        'physio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Physiology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'plasm-', meaning: '血浆，成形物', example: 'Cytoplasm', type: 'prefix/root', chinese: '血浆，成形物', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'plasm- 表示「血浆，成形物」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Cytoplasm（血浆，成形物相关示例）',
        'plasm + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Cytoplasm 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-plasty', meaning: '成形术', example: 'Rhinoplasty', type: 'suffix', chinese: '成形术', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: '-plasty 表示「成形术」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Rhinoplasty（成形术相关示例）',
        'plasty + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Rhinoplasty 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-plegia', meaning: '瘫痪', example: 'Hemiplegia', type: 'suffix', chinese: '瘫痪', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-plegia 表示「瘫痪」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hemiplegia（瘫痪相关示例）',
        'plegia + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hemiplegia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pleur(o)-', meaning: '胸膜', example: 'Pleurisy', type: 'prefix/root', chinese: '胸膜', system: 'Pulmonology', sys: '心肺', details: {
      definition: 'pleur(o)- 表示「胸膜」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pleurisy（胸膜相关示例）',
        'pleuro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pleurisy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pne-', meaning: '呼吸', example: 'Apnea', type: 'prefix/root', chinese: '呼吸', system: 'Pulmonology', sys: '心肺', details: {
      definition: '与 pneum- 同源缩写，表示呼吸、气。',
      history: '构成 dyspnea、apnea 等；机械通气参数 PEEP、FiO2 与临床 -pnea 评估互补。',
      commonWords: [
        'Dyspnea（呼吸困难）',
        'Apnea（呼吸暂停）',
        'Hyperpnea（过度通气）'
      ],
      clinical: '同 -pnea；术后镇痛相关呼吸抑制为外科病房重点。',
      medication: '同 -pnea。',
      nursing: '同 -pnea；阿片术后监测呼吸频率与镇静评分（Pasero 量表）。'
    } },
  { word: '-pnea', meaning: '呼吸', example: 'Apnea', type: 'suffix', chinese: '呼吸', system: 'Pulmonology', sys: '心肺', details: {
      definition: '后缀 -pnea 表示呼吸模式或呼吸状况。',
      history: '希腊 pnein（呼吸）；与 a- 组合 apne 为呼吸暂停。',
      commonWords: [
        'Dyspnea（呼吸困难）',
        'Apnea（呼吸暂停）',
        'Tachypnea（呼吸急促）'
      ],
      clinical: '呼吸困难是心衰、肺炎、哮喘、PE 共同表现；睡眠呼吸暂停与术后阿片相关 apne 需监护。',
      medication: 'Bronchospasm：Albuterol；心衰肺水肿：Furosemide、Nitroglycerin；PE：Anticoagulation。',
      nursing: '评估呼吸频率、节律、血氧、说话是否成句；高半卧位；必要时准备无创/有创通气支持。'
    } },
  { word: 'pneum(on)-', meaning: '肺，空气', example: 'Pneumonia', type: 'prefix/root', chinese: '肺，空气', system: 'Pulmonology', sys: '心肺', details: {
      definition: '词根 pneumon-/pneu- 表示肺或空气、呼吸相关。',
      history: '希腊 pneuma（气）；肺炎、气胸、呼吸衰竭为呼吸科核心。',
      commonWords: [
        'Pneumonia（肺炎）',
        'Pneumothorax（气胸）',
        'Pneumonia aspiration（吸入性肺炎）'
      ],
      clinical: '【内科/儿科/老年科】社区获得性肺炎、呼吸机相关肺炎；COPD 急性加重；婴儿呼吸道合胞病毒（RSV）毛细支气管炎。',
      medication: 'Community-acquired pneumonia：Azithromycin、Ceftriaxone；COPD 加重：Albuterol、Ipratropium、Prednisone。',
      nursing: '体位引流与拍背、鼓励深呼吸咳嗽；SpO2 与血气；吸入药正确用法；隔离飞沫（结核/流感时）。'
    } },
  { word: 'pod-', meaning: '足', example: 'Podiatry', type: 'prefix/root', chinese: '足', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'pod- 表示「足」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Podiatry（足相关示例）',
        'pod + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Podiatry 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-poiesis', meaning: '生成', example: 'Hematopoiesis', type: 'suffix', chinese: '生成', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-poiesis 表示「生成」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hematopoiesis（生成相关示例）',
        'poiesis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hematopoiesis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'poli(o)-', meaning: '灰', example: 'Poliomyelitis', type: 'prefix/root', chinese: '灰', system: 'General', sys: '基础词缀', details: {
      definition: 'poli(o)- 表示「灰」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Poliomyelitis（灰相关示例）',
        'polio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Poliomyelitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'poly-', meaning: '多', example: 'Polyuria', type: 'prefix/root', chinese: '多', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'poly- 表示「多」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Polyuria（多相关示例）',
        'poly + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Polyuria 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'post-', meaning: '在……后', example: 'Postpartum', type: 'prefix/root', chinese: '在……后', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'post- 表示「在……后」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Postpartum（在……后相关示例）',
        'post + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Postpartum 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pre-', meaning: '在……前', example: 'Preoperative', type: 'prefix/root', chinese: '在……前', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'pre- 表示「在……前」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Preoperative（在……前相关示例）',
        'pre + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Preoperative 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pro-', meaning: '在……前', example: 'Prognosis', type: 'prefix/root', chinese: '在……前', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'pro- 表示「在……前」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Prognosis（在……前相关示例）',
        'pro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Prognosis 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'presby-', meaning: '老年', example: 'Presbyopia', type: 'prefix/root', chinese: '老年', system: 'General', sys: '基础词缀', details: {
      definition: 'presby- 表示「老年」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Presbyopia（老年相关示例）',
        'presby + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Presbyopia 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'proct(o)-', meaning: '直肠', example: 'Proctoscopy', type: 'prefix/root', chinese: '直肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'proct(o)- 表示「直肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Proctoscopy（直肠相关示例）',
        'procto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Proctoscopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pseud(o)-', meaning: '假', example: 'Pseudomembrane', type: 'prefix/root', chinese: '假', system: 'General', sys: '基础词缀', details: {
      definition: 'pseud(o)- 表示「假」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pseudomembrane（假相关示例）',
        'pseudo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pseudomembrane 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'psych(o)-', meaning: '精神', example: 'Psychology', type: 'prefix/root', chinese: '精神', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'psych(o)- 表示「精神」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Psychology（精神相关示例）',
        'psycho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Psychology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-ptosis', meaning: '下垂', example: 'Nephroptosis', type: 'suffix', chinese: '下垂', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '-ptosis 表示「下垂」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Nephroptosis（下垂相关示例）',
        'ptosis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Nephroptosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-ptysis', meaning: '咯出', example: 'Hemoptysis', type: 'suffix', chinese: '咯出', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-ptysis 表示「咯出」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hemoptysis（咯出相关示例）',
        'ptysis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hemoptysis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pulm(on)-', meaning: '肺', example: 'Pulmonary', type: 'prefix/root', chinese: '肺', system: 'Pulmonology', sys: '心肺', details: {
      definition: 'pulm(on)- 表示「肺」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pulmonary（肺相关示例）',
        'pulmon + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pulmonary 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'py(o)-', meaning: '脓', example: 'Pyuria', type: 'prefix/root', chinese: '脓', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'py(o)- 表示「脓」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pyuria（脓相关示例）',
        'pyo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pyuria 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pyel(o)-', meaning: '肾盂', example: 'Pyelitis', type: 'prefix/root', chinese: '肾盂', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'pyel(o)- 表示「肾盂」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pyelitis（肾盂相关示例）',
        'pyelo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pyelitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pylor(o)-', meaning: '幽门', example: 'Pyloric', type: 'prefix/root', chinese: '幽门', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'pylor(o)- 表示「幽门」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pyloric（幽门相关示例）',
        'pyloro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pyloric 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'pyr(o)-', meaning: '火，热', example: 'Pyrogen', type: 'prefix/root', chinese: '火，热', system: 'General', sys: '基础词缀', details: {
      definition: 'pyr(o)- 表示「火，热」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Pyrogen（火，热相关示例）',
        'pyro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Pyrogen 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // R
  { word: 'radi(o)-', meaning: '放射，半径', example: 'Radiology', type: 'prefix/root', chinese: '放射，半径', system: 'General', sys: '基础词缀', details: {
      definition: 'radi(o)- 表示「放射，半径」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Radiology（放射，半径相关示例）',
        'radio + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Radiology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'rect(o)-', meaning: '直肠', example: 'Rectal', type: 'prefix/root', chinese: '直肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'rect(o)- 表示「直肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Rectal（直肠相关示例）',
        'recto + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Rectal 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ren(o)-', meaning: '肾', example: 'Renal', type: 'prefix/root', chinese: '肾', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '词根 ren- 为肾的拉丁语源，与 nephr- 同义。',
      history: 'renal 为最常用临床形容词；renal failure、renal calculi 试卷高频。',
      commonWords: [
        'Renal failure（肾衰竭）',
        'Renal calculi（肾结石）',
        'Renal dialysis（肾透析）'
      ],
      clinical: '慢性肾病分期与并发症（贫血、骨病、水肿）；急性肾损伤分期与可逆因素；Contrast-induced nephropathy 预防。',
      medication: 'CKD 贫血：Epoetin alfa；高磷：Sevelamer；透析抗凝：Heparin。',
      nursing: '同 nephr(o)-；药物肾剂量调整（氨基糖苷、万古霉素监测浓度）。'
    } },
  { word: 'retin(o)-', meaning: '视网膜', example: 'Retinopathy', type: 'prefix/root', chinese: '视网膜', system: 'General', sys: '基础词缀', details: {
      definition: 'retin(o)- 表示「视网膜」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Retinopathy（视网膜相关示例）',
        'retino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Retinopathy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'retro-', meaning: '向后', example: 'Retroperitoneal', type: 'prefix/root', chinese: '向后', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'retro- 表示「向后」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Retroperitoneal（向后相关示例）',
        'retro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Retroperitoneal 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'rhin(o)-', meaning: '鼻', example: 'Rhinitis', type: 'prefix/root', chinese: '鼻', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'rhin(o)- 表示「鼻」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Rhinitis（鼻相关示例）',
        'rhino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Rhinitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-rrhagia', meaning: '破裂出血', example: 'Hemorrhage', type: 'suffix', chinese: '破裂出血', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-rrhagia 表示「破裂出血」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Hemorrhage（破裂出血相关示例）',
        'rrhagia + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Hemorrhage 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-rrhaphy', meaning: '缝合', example: 'Gastrorrhaphy', type: 'suffix', chinese: '缝合', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: '-rrhaphy 表示「缝合」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Gastrorrhaphy（缝合相关示例）',
        'rrhaphy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Gastrorrhaphy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-rrhexis', meaning: '破裂', example: 'Angiorrhexis', type: 'suffix', chinese: '破裂', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-rrhexis 表示「破裂」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Angiorrhexis（破裂相关示例）',
        'rrhexis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Angiorrhexis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-rrhea', meaning: '流出', example: 'Diarrhea', type: 'suffix', chinese: '流出', system: 'General', sys: '基础词缀', details: {
      definition: '后缀 -rrhea 表示流出、排泄过多（液体）。',
      history: '希腊 rhoia（流动）；腹泻、分泌物增多常用。',
      commonWords: [
        'Diarrhea（腹泻）',
        'Rhinorrhea（鼻漏）',
        'Galactorrhea（溢乳）'
      ],
      clinical: '感染性腹泻脱水（儿童优先 ORS）；C. diff 水样便；鼻漏过敏 vs 脑脊液鼻漏（颅底骨折）鉴别。',
      medication: '感染性腹泻：支持治疗为主，必要时 Azithromycin；C. diff：Vancomycin oral；过敏：Loratadine。',
      nursing: '腹泻皮肤护理、肛周保护、手卫生；记录次数性状；脑脊液鼻漏禁止擤鼻、床头抬高。'
    } },
  // S
  { word: 'salping(o)-', meaning: '输卵管/输耳管', example: 'Salpingitis', type: 'prefix/root', chinese: '输卵管/输耳管', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'salping(o)- 表示「输卵管/输耳管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Salpingitis（输卵管/输耳管相关示例）',
        'salpingo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Salpingitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'sarc(o)-', meaning: '肉', example: 'Sarcoma', type: 'prefix/root', chinese: '肉', system: 'General', sys: '基础词缀', details: {
      definition: 'sarc(o)- 表示「肉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Sarcoma（肉相关示例）',
        'sarco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Sarcoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'scler(o)-', meaning: '硬化', example: 'Sclerosis', type: 'prefix/root', chinese: '硬化', system: 'General', sys: '基础词缀', details: {
      definition: 'scler(o)- 表示「硬化」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Sclerosis（硬化相关示例）',
        'sclero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Sclerosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'scop-', meaning: '观察', example: 'Endoscopy', type: 'prefix/root', chinese: '观察', system: 'General', sys: '基础词缀', details: {
      definition: 'scop- 表示「观察」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Endoscopy（观察相关示例）',
        'scop + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Endoscopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-scope', meaning: '镜', example: 'Endoscopy', type: 'suffix', chinese: '镜', system: 'General', sys: '基础词缀', details: {
      definition: '-scope 表示「镜」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Endoscopy（镜相关示例）',
        'scope + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Endoscopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-scopy', meaning: '镜检', example: 'Endoscopy', type: 'suffix', chinese: '镜检', system: 'General', sys: '基础词缀', details: {
      definition: '-scopy 表示「镜检」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Endoscopy（镜检相关示例）',
        'scopy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Endoscopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'semi-', meaning: '半', example: 'Semicoma', type: 'prefix/root', chinese: '半', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'semi- 表示「半」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Semicoma（半相关示例）',
        'semi + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Semicoma 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'septic(o)-', meaning: '腐败，感染', example: 'Septicemia', type: 'prefix/root', chinese: '腐败，感染', system: 'Hematology', sys: '血液免疫', details: {
      definition: '词根 septic- 表示腐败、脓毒、感染相关。',
      history: '希腊 sēptikos；Sepsis 3.0 定义为感染+器官功能障碍，外资医院招聘 极高频。',
      commonWords: [
        'Sepsis（脓毒症）',
        'Septic shock（脓毒性休克）',
        'Septicemia（败血症，旧称）'
      ],
      clinical: '【急诊/ICU】感染源（肺、尿、腹腔、导管）+乳酸↑+低血压；儿童脓毒症识别延迟风险高。',
      medication: 'Hour-1 bundle：Broad-spectrum antibiotics（如 Piperacillin-tazobactam）、IV fluids、Vasopressors（Norepinephrine）。',
      nursing: '1 小时内抗生素与液体复苏；监测乳酸、尿量、血压；体温异常、寒战、意识改变立即报告。'
    } },
  { word: 'sial(o)-', meaning: '唾液', example: 'Sialolith', type: 'prefix/root', chinese: '唾液', system: 'General', sys: '基础词缀', details: {
      definition: 'sial(o)- 表示「唾液」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Sialolith（唾液相关示例）',
        'sialo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Sialolith 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'sigmoid(o)-', meaning: '乙状结肠', example: 'Sigmoidoscopy', type: 'prefix/root', chinese: '乙状结肠', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'sigmoid(o)- 表示「乙状结肠」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Sigmoidoscopy（乙状结肠相关示例）',
        'sigmoido + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Sigmoidoscopy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'sin-', meaning: '窦', example: 'Sinusitis', type: 'prefix/root', chinese: '窦', system: 'General', sys: '基础词缀', details: {
      definition: 'sin- 表示「窦」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Sinusitis（窦相关示例）',
        'sin + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Sinusitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'som(at)-', meaning: '身体', example: 'Somatic', type: 'prefix/root', chinese: '身体', system: 'General', sys: '基础词缀', details: {
      definition: 'som(at)- 表示「身体」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Somatic（身体相关示例）',
        'somat + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Somatic 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'spasm-', meaning: '痉挛', example: 'Vasospasm', type: 'prefix/root', chinese: '痉挛', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'spasm- 表示「痉挛」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Vasospasm（痉挛相关示例）',
        'spasm + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Vasospasm 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'splen(o)-', meaning: '脾', example: 'Splenomegaly', type: 'prefix/root', chinese: '脾', system: 'Gastroenterology', sys: '脾胃', details: {
      definition: 'splen(o)- 表示「脾」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Splenomegaly（脾相关示例）',
        'spleno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Splenomegaly 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'spondyl(o)-', meaning: '脊椎', example: 'Spondylitis', type: 'prefix/root', chinese: '脊椎', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'spondyl(o)- 表示「脊椎」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Spondylitis（脊椎相关示例）',
        'spondylo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Spondylitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-stasis', meaning: '停止，稳定', example: 'Homeostasis', type: 'suffix', chinese: '停止，稳定', system: 'General', sys: '基础词缀', details: {
      definition: '-stasis 表示「停止，稳定」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Homeostasis（停止，稳定相关示例）',
        'stasis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Homeostasis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'sten-', meaning: '狭窄', example: 'Stenosis', type: 'prefix/root', chinese: '狭窄', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'sten- 表示「狭窄」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Stenosis（狭窄相关示例）',
        'sten + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Stenosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-stenosis', meaning: '狭窄', example: 'Stenosis', type: 'suffix', chinese: '狭窄', system: 'Orthopedics', sys: '骨髓', details: {
      definition: '-stenosis 表示「狭窄」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Stenosis（狭窄相关示例）',
        'stenosis + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Stenosis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'stern(o)-', meaning: '胸骨', example: 'Sternal', type: 'prefix/root', chinese: '胸骨', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'stern(o)- 表示「胸骨」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Sternal（胸骨相关示例）',
        'sterno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Sternal 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'steth(o)-', meaning: '胸', example: 'Stethoscope', type: 'prefix/root', chinese: '胸', system: 'General', sys: '基础词缀', details: {
      definition: 'steth(o)- 表示「胸」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Stethoscope（胸相关示例）',
        'stetho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Stethoscope 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'stom(at)-', meaning: '口', example: 'Stomatitis', type: 'prefix/root', chinese: '口', system: 'General', sys: '基础词缀', details: {
      definition: 'stom(at)- 表示「口」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Stomatitis（口相关示例）',
        'stomat + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Stomatitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-stomy', meaning: '造口术', example: 'Colostomy', type: 'suffix', chinese: '造口术', system: 'General', sys: '基础词缀', details: {
      definition: '-stomy 表示「造口术」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Colostomy（造口术相关示例）',
        'stomy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Colostomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'sub-', meaning: '下', example: 'Subcutaneous', type: 'prefix/root', chinese: '下', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'sub- 表示「下」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Subcutaneous（下相关示例）',
        'sub + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Subcutaneous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'super-', meaning: '在……之上', example: 'Suprarenal', type: 'prefix/root', chinese: '在……之上', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'super- 表示「在……之上」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Suprarenal（在……之上相关示例）',
        'super + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Suprarenal 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'supra-', meaning: '在……之上', example: 'Suprarenal', type: 'prefix/root', chinese: '在……之上', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'supra- 表示「在……之上」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Suprarenal（在……之上相关示例）',
        'supra + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Suprarenal 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'sym-', meaning: '共同', example: 'Syndrome', type: 'prefix/root', chinese: '共同', system: 'General', sys: '基础词缀', details: {
      definition: 'sym- 表示「共同」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Syndrome（共同相关示例）',
        'sym + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Syndrome 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'syn-', meaning: '共同', example: 'Syndrome', type: 'prefix/root', chinese: '共同', system: 'General', sys: '基础词缀', details: {
      definition: 'syn- 表示「共同」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Syndrome（共同相关示例）',
        'syn + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Syndrome 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // T
  { word: 'tachy-', meaning: '快', example: 'Tachycardia', type: 'prefix/root', chinese: '快', system: 'Cardiovascular', sys: '心肺', details: {
      definition: '前缀 tachy- 表示“快速、加速”。',
      history: '希腊 tachys；与 brady- 对照记忆心律。',
      commonWords: [
        'Tachycardia（心动过速）',
        'Tachypnea（呼吸急促）',
        'Supraventricular tachycardia（室上性心动过速）'
      ],
      clinical: '发热、失血、焦虑可致窦性心动过速；SVT 突发心悸；败血症/代谢性酸中毒常 tachypnea。',
      medication: 'SVT：Adenosine；心衰快室率：Metoprolol；发热：Acetaminophen。',
      nursing: '区分生理性 vs 病理性心率增快；监测血压防止快而不稳；呼吸急促评估血氧与血气。'
    } },
  { word: 'ten(o)-', meaning: '腱', example: 'Tendonitis', type: 'prefix/root', chinese: '腱', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'ten(o)- 表示「腱」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Tendonitis（腱相关示例）',
        'teno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Tendonitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'tend(o)-', meaning: '腱', example: 'Tendonitis', type: 'prefix/root', chinese: '腱', system: 'Orthopedics', sys: '骨髓', details: {
      definition: 'tend(o)- 表示「腱」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Tendonitis（腱相关示例）',
        'tendo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Tendonitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'terat(o)-', meaning: '畸形', example: 'Teratoma', type: 'prefix/root', chinese: '畸形', system: 'General', sys: '基础词缀', details: {
      definition: 'terat(o)- 表示「畸形」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Teratoma（畸形相关示例）',
        'terato + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Teratoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-therapy', meaning: '治疗', example: 'Chemotherapy', type: 'suffix', chinese: '治疗', system: 'Hematology', sys: '血液免疫', details: {
      definition: '-therapy 表示「治疗」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Chemotherapy（治疗相关示例）',
        'therapy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Chemotherapy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'therm(o)-', meaning: '热', example: 'Thermometer', type: 'prefix/root', chinese: '热', system: 'General', sys: '基础词缀', details: {
      definition: 'therm(o)- 表示「热」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Thermometer（热相关示例）',
        'thermo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Thermometer 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'thorac(o)-', meaning: '胸', example: 'Thoracic', type: 'prefix/root', chinese: '胸', system: 'Pulmonology', sys: '心肺', details: {
      definition: 'thorac(o)- 表示「胸」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Thoracic（胸相关示例）',
        'thoraco + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Thoracic 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'thromb(o)-', meaning: '血栓', example: 'Thrombosis', type: 'prefix/root', chinese: '血栓', system: 'Hematology', sys: '血液免疫', details: {
      definition: '词根 thromb- 表示血栓、凝血块。',
      history: '希腊 thrombos；VTE、卒中、ACS 血栓机制为 外资医院招聘 重点。',
      commonWords: [
        'Thrombosis（血栓形成）',
        'Deep vein thrombosis（深静脉血栓）',
        'Thrombocytopenia（血小板减少）'
      ],
      clinical: '【外科/妇产科】术后 DVT/PE 高危；长期卧床、口服避孕药、肿瘤患者风险↑；HIT 为肝素并发症。',
      medication: '预防/治疗：Heparin、Enoxaparin、Warfarin、Rivaroxaban；溶栓：Alteplase（STEMI/大面积 PE）。',
      nursing: '早期下床与弹力袜/间歇充气泵；出血与血栓双向观察；华法林 INR 监测、饮食维生素 K 稳定。'
    } },
  { word: 'thyr(o)-', meaning: '甲状腺', example: 'Thyroiditis', type: 'prefix/root', chinese: '甲状腺', system: 'Endocrinology', sys: '内分泌', details: {
      definition: 'thyr(o)- 表示「甲状腺」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Thyroiditis（甲状腺相关示例）',
        'thyro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Thyroiditis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'thyroid-', meaning: '甲状腺', example: 'Thyroiditis', type: 'prefix/root', chinese: '甲状腺', system: 'Endocrinology', sys: '内分泌', details: {
      definition: 'thyroid- 表示「甲状腺」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Thyroiditis（甲状腺相关示例）',
        'thyroid + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Thyroiditis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-tome', meaning: '刀', example: 'Tracheotomy', type: 'suffix', chinese: '刀', system: 'Pulmonology', sys: '心肺', details: {
      definition: '-tome 表示「刀」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Tracheotomy（刀相关示例）',
        'tome + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Tracheotomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: '-tomy', meaning: '切开术', example: 'Tracheotomy', type: 'suffix', chinese: '切开术', system: 'Pulmonology', sys: '心肺', details: {
      definition: '-tomy 表示「切开术」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Tracheotomy（切开术相关示例）',
        'tomy + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Tracheotomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'tox(ic)-', meaning: '毒', example: 'Toxicology', type: 'prefix/root', chinese: '毒', system: 'General', sys: '基础词缀', details: {
      definition: 'tox(ic)- 表示「毒」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Toxicology（毒相关示例）',
        'toxic + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Toxicology 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'trache(o)-', meaning: '气管', example: 'Tracheostomy', type: 'prefix/root', chinese: '气管', system: 'Pulmonology', sys: '心肺', details: {
      definition: 'trache(o)- 表示「气管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Tracheostomy（气管相关示例）',
        'tracheo + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Tracheostomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'trans-', meaning: '穿过', example: 'Transplant', type: 'prefix/root', chinese: '穿过', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'trans- 表示「穿过」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Transplant（穿过相关示例）',
        'trans + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Transplant 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'tri-', meaning: '三', example: 'Triceps', type: 'prefix/root', chinese: '三', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'tri- 表示「三」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Triceps（三相关示例）',
        'tri + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Triceps 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'trich(o)-', meaning: '毛发', example: 'Trichosis', type: 'prefix/root', chinese: '毛发', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'trich(o)- 表示「毛发」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Trichosis（毛发相关示例）',
        'tricho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Trichosis 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'troph(o)-', meaning: '营养', example: 'Atrophy', type: 'prefix/root', chinese: '营养', system: 'General', sys: '基础词缀', details: {
      definition: 'troph(o)- 表示「营养」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Atrophy（营养相关示例）',
        'tropho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Atrophy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // U
  { word: 'ultra-', meaning: '超', example: 'Ultrasound', type: 'prefix/root', chinese: '超', system: 'General', sys: '基础词缀', details: {
      definition: 'ultra- 表示「超」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ultrasound（超相关示例）',
        'ultra + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ultrasound 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'uni-', meaning: '一', example: 'Unilateral', type: 'prefix/root', chinese: '一', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'uni- 表示「一」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Unilateral（一相关示例）',
        'uni + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Unilateral 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ureter(o)-', meaning: '输尿管', example: 'Ureteritis', type: 'prefix/root', chinese: '输尿管', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'ureter(o)- 表示「输尿管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ureteritis（输尿管相关示例）',
        'uretero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ureteritis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'urethr(o)-', meaning: '尿道', example: 'Urethritis', type: 'prefix/root', chinese: '尿道', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'urethr(o)- 表示「尿道」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Urethritis（尿道相关示例）',
        'urethro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Urethritis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ur(o)-', meaning: '尿', example: 'Urology', type: 'prefix/root', chinese: '尿', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '词根 ur- 表示尿或泌尿系统。',
      history: '构成 urology、urinalysis；与 -uria 后缀配合理解化验单。',
      commonWords: [
        'Urology（泌尿外科学）',
        'Urinary retention（尿潴留）',
        'Uremia（尿毒症）'
      ],
      clinical: '尿潴留术后/前列腺肥大常见；尿毒症尿素味呼吸、皮肤瘙痒、意识障碍。',
      medication: 'BPH：Tamsulosin；尿潴留：Catheterization（操作非药）；尿毒症高磷：Sevelamer。',
      nursing: '膀胱扫描/触诊评估潴留；导尿无菌技术；尿毒症皮肤护理与瘙痒缓解、限磷饮食教育。'
    } },
  { word: '-uria', meaning: '尿', example: 'Polyuria', type: 'suffix', chinese: '尿', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '后缀 -uria 表示尿中含有某物质或尿量异常。',
      history: '希腊 ouron（尿）；实验室 urinalysis 为入院常规。',
      commonWords: [
        'Hematuria（血尿）',
        'Proteinuria（蛋白尿）',
        'Polyuria（多尿）',
        'Oliguria（少尿）'
      ],
      clinical: '【泌尿/内分泌/肾内】多尿见于 DM、尿崩；少尿提示 AKI/脱水；蛋白尿肾病综合征；尿路感染尿频尿急尿痛。',
      medication: 'DM：Insulin、Metformin；UTI：Nitrofurantoin、Trimethoprim-sulfamethoxazole；尿崩：Desmopressin。',
      nursing: '留取清洁中段尿标本；记录 24h 尿量；糖尿患者足部与血糖教育；导尿相关 CAUTI 预防。'
    } },
  { word: 'uter(o)-', meaning: '子宫', example: 'Uterine', type: 'prefix/root', chinese: '子宫', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'uter(o)- 表示「子宫」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Uterine（子宫相关示例）',
        'utero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Uterine 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // V
  { word: 'vagin(o)-', meaning: '阴道', example: 'Vaginitis', type: 'prefix/root', chinese: '阴道', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'vagin(o)- 表示「阴道」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Vaginitis（阴道相关示例）',
        'vagino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Vaginitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'vas(o)-', meaning: '血管', example: 'Vasectomy', type: 'prefix/root', chinese: '血管', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'vas(o)- 表示「血管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Vasectomy（血管相关示例）',
        'vaso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Vasectomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ven(o)-', meaning: '静脉', example: 'Venous', type: 'prefix/root', chinese: '静脉', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'ven(o)- 表示「静脉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Venous（静脉相关示例）',
        'veno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Venous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'vesic(o)-', meaning: '膀胱，小泡', example: 'Vesical', type: 'prefix/root', chinese: '膀胱，小泡', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'vesic(o)- 表示「膀胱，小泡」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Vesical（膀胱，小泡相关示例）',
        'vesico + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Vesical 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'viscer(o)-', meaning: '内脏', example: 'Visceral', type: 'prefix/root', chinese: '内脏', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'viscer(o)- 表示「内脏」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Visceral（内脏相关示例）',
        'viscero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Visceral 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // X
  { word: 'xanth(o)-', meaning: '黄色', example: 'Xanthoma', type: 'prefix/root', chinese: '黄色', system: 'General', sys: '基础词缀', details: {
      definition: 'xanth(o)- 表示「黄色」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Xanthoma（黄色相关示例）',
        'xantho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Xanthoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'xero-', meaning: '干燥', example: 'Xeroderma', type: 'prefix/root', chinese: '干燥', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'xero- 表示「干燥」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Xeroderma（干燥相关示例）',
        'xero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Xeroderma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // T
  { word: 'tri-', meaning: '三', example: 'Triceps', type: 'prefix/root', chinese: '三', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'tri- 表示「三」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Triceps（三相关示例）',
        'tri + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Triceps 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'trich(o)-', meaning: '毛发', example: 'Trichosis', type: 'prefix/root', chinese: '毛发', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'trich(o)- 表示「毛发」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Trichosis（毛发相关示例）',
        'tricho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Trichosis 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'troph(o)-', meaning: '营养', example: 'Atrophy', type: 'prefix/root', chinese: '营养', system: 'General', sys: '基础词缀', details: {
      definition: 'troph(o)- 表示「营养」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Atrophy（营养相关示例）',
        'tropho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Atrophy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // U
  { word: 'ultra-', meaning: '超', example: 'Ultrasound', type: 'prefix/root', chinese: '超', system: 'General', sys: '基础词缀', details: {
      definition: 'ultra- 表示「超」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ultrasound（超相关示例）',
        'ultra + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ultrasound 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'uni-', meaning: '一', example: 'Unilateral', type: 'prefix/root', chinese: '一', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'uni- 表示「一」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Unilateral（一相关示例）',
        'uni + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Unilateral 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ureter(o)-', meaning: '输尿管', example: 'Ureteritis', type: 'prefix/root', chinese: '输尿管', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'ureter(o)- 表示「输尿管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Ureteritis（输尿管相关示例）',
        'uretero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Ureteritis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'urethr(o)-', meaning: '尿道', example: 'Urethritis', type: 'prefix/root', chinese: '尿道', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'urethr(o)- 表示「尿道」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Urethritis（尿道相关示例）',
        'urethro + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Urethritis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ur(o)-', meaning: '尿', example: 'Urology', type: 'prefix/root', chinese: '尿', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '词根 ur- 表示尿或泌尿系统。',
      history: '构成 urology、urinalysis；与 -uria 后缀配合理解化验单。',
      commonWords: [
        'Urology（泌尿外科学）',
        'Urinary retention（尿潴留）',
        'Uremia（尿毒症）'
      ],
      clinical: '尿潴留术后/前列腺肥大常见；尿毒症尿素味呼吸、皮肤瘙痒、意识障碍。',
      medication: 'BPH：Tamsulosin；尿潴留：Catheterization（操作非药）；尿毒症高磷：Sevelamer。',
      nursing: '膀胱扫描/触诊评估潴留；导尿无菌技术；尿毒症皮肤护理与瘙痒缓解、限磷饮食教育。'
    } },
  { word: '-uria', meaning: '尿', example: 'Polyuria', type: 'suffix', chinese: '尿', system: 'Urology', sys: '泌尿生殖', details: {
      definition: '后缀 -uria 表示尿中含有某物质或尿量异常。',
      history: '希腊 ouron（尿）；实验室 urinalysis 为入院常规。',
      commonWords: [
        'Hematuria（血尿）',
        'Proteinuria（蛋白尿）',
        'Polyuria（多尿）',
        'Oliguria（少尿）'
      ],
      clinical: '【泌尿/内分泌/肾内】多尿见于 DM、尿崩；少尿提示 AKI/脱水；蛋白尿肾病综合征；尿路感染尿频尿急尿痛。',
      medication: 'DM：Insulin、Metformin；UTI：Nitrofurantoin、Trimethoprim-sulfamethoxazole；尿崩：Desmopressin。',
      nursing: '留取清洁中段尿标本；记录 24h 尿量；糖尿患者足部与血糖教育；导尿相关 CAUTI 预防。'
    } },
  { word: 'uter(o)-', meaning: '子宫', example: 'Uterine', type: 'prefix/root', chinese: '子宫', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'uter(o)- 表示「子宫」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Uterine（子宫相关示例）',
        'utero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Uterine 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // V
  { word: 'vagin(o)-', meaning: '阴道', example: 'Vaginitis', type: 'prefix/root', chinese: '阴道', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'vagin(o)- 表示「阴道」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Vaginitis（阴道相关示例）',
        'vagino + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Vaginitis 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'vas(o)-', meaning: '血管', example: 'Vasectomy', type: 'prefix/root', chinese: '血管', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'vas(o)- 表示「血管」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Vasectomy（血管相关示例）',
        'vaso + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Vasectomy 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'ven(o)-', meaning: '静脉', example: 'Venous', type: 'prefix/root', chinese: '静脉', system: 'Hematology', sys: '血液免疫', details: {
      definition: 'ven(o)- 表示「静脉」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Venous（静脉相关示例）',
        'veno + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Venous 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'vesic(o)-', meaning: '膀胱，小泡', example: 'Vesical', type: 'prefix/root', chinese: '膀胱，小泡', system: 'Urology', sys: '泌尿生殖', details: {
      definition: 'vesic(o)- 表示「膀胱，小泡」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Vesical（膀胱，小泡相关示例）',
        'vesico + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Vesical 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'viscer(o)-', meaning: '内脏', example: 'Visceral', type: 'prefix/root', chinese: '内脏', system: 'Anatomy', sys: '基础词缀', details: {
      definition: 'viscer(o)- 表示「内脏」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Visceral（内脏相关示例）',
        'viscero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Visceral 等术语，多与解剖描述或方位相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  // X
  { word: 'xanth(o)-', meaning: '黄色', example: 'Xanthoma', type: 'prefix/root', chinese: '黄色', system: 'General', sys: '基础词缀', details: {
      definition: 'xanth(o)- 表示「黄色」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Xanthoma（黄色相关示例）',
        'xantho + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Xanthoma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } },
  { word: 'xero-', meaning: '干燥', example: 'Xeroderma', type: 'prefix/root', chinese: '干燥', system: 'Dermatology', sys: '感官皮肤', details: {
      definition: 'xero- 表示「干燥」，常见于医学复合词构词，需结合词根判断所指器官或状态。',
      history: '源自希腊/拉丁构词传统，国际护理文书与 外资医院招聘 词汇中多见。',
      commonWords: [
        'Xeroderma（干燥相关示例）',
        'xero + 器官词根 → 专科术语'
      ],
      clinical: '临床见 Xeroderma 等术语，多与该专科常见疾病/检查相关。护理重点为识别词根含义以读懂医嘱与护理诊断，无需单独用药。',
      medication: '无针对词根本身的特异性药物；治疗取决于具体疾病诊断。',
      nursing: '结合病历上下文理解术语；出现异常生命体征或症状时按具体疾病护理路径处理并报告医师。'
    } }
];
