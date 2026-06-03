import { Patient } from './types';

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'pt-1',
    name: 'أحمد منصور الحارثي',
    age: 64,
    gender: 'ذكر',
    bedNumber: 'ICU-B3',
    admissionDate: '2026-06-01',
    primaryDiagnosis: 'متلازمة الضائقة التنفسية الحادة (ARDS) جراء ذات الرئة الوخيمة مع صدمة إنتانية',
    status: 'critical',
    pastHistory: [
      {
        id: 'ph-1-1',
        condition: 'الانسداد الرئوي المزمن (COPD)',
        year: '2020',
        notes: 'متابع في عيادة الصدرية، يستخدم بخاخات بانتظام'
      },
      {
        id: 'ph-1-2',
        condition: 'داء السكري (النوع الثاني)',
        year: '2015',
        notes: 'مسيطر عليه بالأدوية الفموية (ميتفورمين)'
      },
      {
        id: 'ph-1-3',
        condition: 'ارتفاع ضغط الدم الشرياني',
        year: '2012',
        notes: 'يتناول أملوديبين 5 ملغ يومياً'
      }
    ],
    presentHistory: {
      chiefComplaint: 'ضيق تنفس حاد وتدهور في درجة الوعي وقشعريرة مستمرة منذ يومين.',
      historyOfPresentIllness: 'مريض يبلغ من العمر 64 عاماً، يعاني من انسداد رئوي مزمن، حضر إلى قسم الطوارئ متخلياً عن وعيه جزئياً مع زراق في الشفتين وبمعدل تنفس 32/دقيقة، ونسبة تشبع بالأكسجين 82٪ على هواء الغرفة. تم إعطاؤه أكسجين عالي التدفق دون تحسن كافٍ، مع انخفاض ضغط الدم الشرياني إلى 85/50 ملم زئبقي. تقرر تنبيبه ووضعه على جهاز التنفس الاصطناعي وبدء دعم المقبض الوعائي (نورأدرينالين).',
      erCourse: 'تم التنبيب بنجاح في المحاولة الأولى، سحب عينة غازات الدم الشرياني وبدء تركيز دواء Meropenem بجرعة كاملة بعد سحب المزارع الحيوية.',
      allergies: 'البنسلين (يسبب حكة وشري جلدي)'
    },
    progressNotes: [
      {
        id: 'pn-1-1',
        date: '2026-06-03',
        writtenBy: 'د. فيصل العتيبي (استشاري العناية)',
        respiratoryRating: 'borderline',
        respiratoryNotes: 'على جهاز التنفس الاصطناعي بنمط الحجم المبرمج V-AC. معدل النبضات 16، حجم المد والجز 420 مل، PEEP 10، FiO2 45٪. تشبع الأكسجين مستقر بين 94٪-96٪. فحص الرئتين يظهر غياب الأصوات في القاعدتين مع كراكر منتشرة.',
        cardiovascularRating: 'borderline',
        cardiovascularNotes: 'مستقر على النورأدرينالين بمعدل ضخ منخفض (0.05 مايكروغرام/كغم/دقيقة) للحفاظ على متوسط الضغط الشرياني MAP > 65 ملم زئبقي. معدل ضربات القلب 92 (نظم جيبي منتظم).',
        neurologicalRating: 'borderline',
        neurologicalNotes: 'تحت التخدير الخفيف بـ Propofol. نقاط مقياس الإثارة والتخدير (RASS) هي -2. حدقات العين متساوية ومتفاعلة للضوء.',
        renalRating: 'met',
        renalNotes: 'مجرى البول كافٍ (حوالي 65 مل/ساعة). فحص الكرياتينين مستقر عند 1.1 ملغ/ديسيلتر. فحص الشوارد ضمن الإطار المقبول.',
        gastrointestinalRating: 'met',
        gastrointestinalNotes: 'وضع أنبوب التغذية الأنفي المعدي (NGT) وبدء التغذية المعوية بمعدل تدفق بطيء 25 مل/ساعة ومتحملة جيداً. لا يوجد وهج أو انتفاخ في البطن.',
        otherNotes: 'تم سحب مزارع الدم والبلغم من جديد. درجة الحرارة تبلغ 38.2 درجة مئوية.'
      },
      {
        id: 'pn-1-2',
        date: '2026-06-02',
        writtenBy: 'د. هند القحطاني (أخصائي أول)',
        respiratoryRating: 'failing',
        respiratoryNotes: 'المريض يعاني من نقص أكسجة حاد بعد النقل مباشرة، تم رفع FiO2 إلى 60٪ وزيادة PEEP إلى 12 ملم ماء. غازات الدم الشرياني تظهر حموضة تنفسية مع انخفاض جلي بالـ PO2.',
        cardiovascularRating: 'failing',
        cardiovascularNotes: 'هبوط حاد بالضغط، تم البدء بجرعة أولية من Norepinephrine بحدود 0.15 مايكروغرام/كغم/دقيقة لاستقرار الضغط الشرياني.',
        neurologicalRating: 'failing',
        neurologicalNotes: 'المريض هائج وغير متزامن مع جهاز التنفس، تم بدء ضخ الدواء المخدر وباسط العضلات لتهدئة المريض وراحتة.',
        renalRating: 'borderline',
        renalNotes: 'قلة في البول (حوالي 30 مل في الساعة الأخيرة)، تم إعطاء جرعة واحدة من مدرات البول والترطيب بحذر.',
        gastrointestinalRating: 'borderline',
        gastrointestinalNotes: 'ممتنع عن الطعام صائم (NPO)، تم تركيب أنبوب تصريف معدي وتفريغ سوائل عصارية مخضرة.',
        otherNotes: 'الحالة تحت المراقبة اللصيقة لكل ساعة للعلامات الحيوية.'
      }
    ],
    labResults: [
      {
        id: 'lr-1-1',
        date: '2026-06-03',
        category: 'ABG',
        testName: 'pH (غازات الدم)',
        value: 7.36,
        unit: '',
        normalMin: 7.35,
        normalMax: 7.45,
        notes: 'طبيعي ومتحسن بعد تعديل تهوية الدقيقة'
      },
      {
        id: 'lr-1-2',
        date: '2026-06-03',
        category: 'ABG',
        testName: 'pCO2 (غاز ثاني أكسيد الكربون)',
        value: 46.0,
        unit: 'ملم زئبقي',
        normalMin: 35.0,
        normalMax: 45.0,
        notes: 'ارتفاع طفيف - احتباس مقارب للفسيولوجي'
      },
      {
        id: 'lr-1-3',
        date: '2026-06-03',
        category: 'ABG',
        testName: 'pO2 (غاز الأكسجين الشرياني)',
        value: 78.0,
        unit: 'ملم زئبقي',
        normalMin: 80.0,
        normalMax: 100.0,
        notes: 'مقبول لعلاج ARDS ومستقر'
      },
      {
        id: 'lr-1-4',
        date: '2026-06-03',
        category: 'ABG',
        testName: 'HCO3 (البيكربونات الشريانية)',
        value: 25.1,
        unit: 'mEq/L',
        normalMin: 22.0,
        normalMax: 26.0,
        notes: 'طبيعي'
      },
      {
        id: 'lr-1-5',
        date: '2026-06-03',
        category: 'CBC',
        testName: 'WBC (خلايا الدم البيضاء)',
        value: 15.4,
        unit: 'x10^3/µL',
        normalMin: 4.5,
        normalMax: 11.0,
        notes: 'مرتفع، يعكس استمرار الاستجابة الالتهابية والعدوى'
      },
      {
        id: 'lr-1-6',
        date: '2026-06-03',
        category: 'CBC',
        testName: 'Hb (الهيموغلوبين)',
        value: 10.8,
        unit: 'g/dL',
        normalMin: 13.0,
        normalMax: 17.5,
        notes: 'فقر دم خفيف، طبيعي في سياق العناية المركزة'
      },
      {
        id: 'lr-1-7',
        date: '2026-06-03',
        category: 'BMP',
        testName: 'Potassium (البوتاسيوم)',
        value: 4.2,
        unit: 'mEq/L',
        normalMin: 3.5,
        normalMax: 5.0,
        notes: 'طبيعي ومتزن'
      },
      {
        id: 'lr-1-8',
        date: '2026-06-03',
        category: 'BMP',
        testName: 'Serum Creatinine (الكرياتينين)',
        value: 1.1,
        unit: 'ملغ/ديسيلتر',
        normalMin: 0.6,
        normalMax: 1.2,
        notes: 'طبيعي'
      }
    ],
    medications: [
      {
        id: 'med-1-1',
        name: 'Meropenem IV (ميروبينيم)',
        dose: '2 غرام',
        frequency: 'كل 8 ساعات',
        route: 'حقن وريدي بطيء',
        status: 'active',
        startDate: '2026-06-01',
        notes: 'من المضادات الحيوية واسعة الطيف لعلاج ذات الرئة الوخيمة',
        administrationLog: [
          { id: 'al-1-1-1', givenAt: '2026-06-03T08:00:00Z', givenBy: 'ممرض مناوب: باسم الجميل', status: 'given' },
          { id: 'al-1-1-2', givenAt: '2026-06-03T16:00:00Z', givenBy: 'ممرض مناوب: سارة الزهراني', status: 'given' }
        ]
      },
      {
        id: 'med-1-2',
        name: 'Norepinephrine Infusion',
        dose: '0.05 mcg/kg/min',
        frequency: 'قسطرة وريدية مركزية مستمرة',
        route: 'مضخة وريدية مستمرة',
        status: 'active',
        startDate: '2026-06-01',
        notes: 'للحفاظ على الضغط الشرياني الوسطي MAP أعلى من 65 ملم زئبقي',
        administrationLog: [
          { id: 'al-1-2-1', givenAt: '2026-06-03T00:00:00Z', givenBy: 'ممرض: عادل صالح', status: 'given', notes: 'مستمر ومغرس بانتظام' }
        ]
      },
      {
        id: 'med-1-3',
        name: 'Propofol Infusion (عامل مهدئ)',
        dose: '20 mcg/kg/min',
        frequency: 'تنقيط وريدي مستمر',
        route: 'حقن وريدي مستمر',
        status: 'active',
        startDate: '2026-06-01',
        notes: 'تخدير خفيف متزامن مع جهاز التنفس، RASS المستهدف -2',
        administrationLog: []
      }
    ],
    vitalSigns: [
      {
        id: 'vs-1-1',
        timestamp: '2026-06-03T23:00:00Z',
        bloodPressure: '112/64',
        heartRate: 88,
        oxygenSaturation: 95,
        temperature: 38.2,
        loggedBy: 'ممرضة مناوبة: سارة الزهراني',
        notes: 'مستقر على جرعة Norepinephrine المنخفضة'
      },
      {
        id: 'vs-1-2',
        timestamp: '2026-06-03T22:00:00Z',
        bloodPressure: '108/60',
        heartRate: 92,
        oxygenSaturation: 94,
        temperature: 38.3,
        loggedBy: 'ممرضة مناوبة: سارة الزهراني',
        notes: 'تشبع الأكسجين مقبول على Ventilator'
      },
      {
        id: 'vs-1-3',
        timestamp: '2026-06-03T21:00:00Z',
        bloodPressure: '105/58',
        heartRate: 90,
        oxygenSaturation: 94,
        temperature: 38.4,
        loggedBy: 'ممرض مناوب: باسم الجميل',
        notes: 'البلعوم رطب والحرارة مرتفعة طفيفاً'
      }
    ]
  },
  {
    id: 'pt-2',
    name: 'سميرة خالد الشمري',
    age: 45,
    gender: 'أنثى',
    bedNumber: 'ICU-B7',
    admissionDate: '2026-06-02',
    primaryDiagnosis: 'الحماض الكيتوني السكري الوخيم (DKA) مع صدمة إنتانية مرافقة لالتهاب الكلية والحويضة الحاد',
    status: 'guarded',
    pastHistory: [
      {
        id: 'ph-2-1',
        condition: 'داء السكري (النوع الأول)',
        year: '1995',
        notes: 'تستخدم مضخة الأنسولين السريعة، تعطلت المضخة قبل يومين من الوعكة'
      },
      {
        id: 'ph-2-2',
        condition: 'قصور الغدة الدرقية',
        year: '2010',
        notes: 'تتناول الثايروكسين 100 ميكروغرام بانتظام'
      }
    ],
    presentHistory: {
      chiefComplaint: 'فقدان الوعي، وجفاف مائي حاد مع غثيان وقيء متواصل والتنفس العميق السريع (تنفس كوسماول).',
      historyOfPresentIllness: 'مريضة تبلغ من العمر 45 عاماً حضرت لقسم الطوارئ بواسطة الهلال الأحمر بعد فقدانها للوعي في منزلها. مستويات السكر في الدم أظهرت قراءة تفوق نطاق القياس المعتاد HI. الفحوصات أظهرت حموضة دم بالغة الشدة مع ارتفاع الأجسام الكيتونية بوضع مفرط، والتهاب بالمسالك والمجاري البولية العلوية.',
      erCourse: 'بدء إنعاش سوائل هيدروليكية وريدية مكثفة بمحلول الملح العادي 0.9٪، وضخ الأنسولين المائي الوريدي بجرعة 0.1 وحدة/كغم/ساعة بانتظام مع تعديل البوتاسيوم.',
      allergies: 'لا توجد حساسية معروفة للأدوية ومستحضرات الرعاية (NKDA)'
    },
    progressNotes: [
      {
        id: 'pn-2-1',
        date: '2026-06-03',
        writtenBy: 'د. خالد الحربي (أخصائي العناية)',
        respiratoryRating: 'met',
        respiratoryNotes: 'التنفس تلقائي ومريح عبر قناع أكسجين بسيط بمعدل 4 لتر/دقيقة، التشبع 97٪، تراجع في وتيرة تنفس كوسماول المجهد مع تراجع درجات الحموضة الدموية.',
        cardiovascularRating: 'borderline',
        cardiovascularNotes: 'مستقرة دينامكياً بعد ترطيب وريدي مكثف بـ 4 لترات من محلول الرنجر لاكتات والمحلول الملحي. خروج من الصدمة الإنتانية وتوقف ضخ الداعمات الوعائية هذا الصباح. ضغط الدم 115/70.',
        neurologicalRating: 'met',
        neurologicalNotes: 'واعية وتتفاعل بشكل طبيعي ومستيقظة. متوجهة نحو الزمان والمكان والأشخاص. تشتكي من آلام وأوجاع في الخاصرة والظهر.',
        renalRating: 'borderline',
        renalNotes: 'صبيب البول ممتاز ومستمر. الكرياتينين تراجع إلى 1.3 ملغ/ديسيلتر بعد أن قارب 2.1 عند القبول (قصور كلوي حاد ما قبل الكلية متراجع).',
        gastrointestinalRating: 'met',
        gastrointestinalNotes: 'صائمة حتى التأكد من زوال الغثيان بالكامل واختفاء حمام الأجسام الكيتونية من البول. أصوات الأمعاء مسموعة وعادية.',
        otherNotes: 'مستوى البيكربونات يرتفع تدريجياً، تم البدء بأنسولين تحت الجلد وتنسيق التغذية تدريجياً.'
      }
    ],
    labResults: [
      {
        id: 'lr-2-1',
        date: '2026-06-03',
        category: 'ABG',
        testName: 'pH (غازات الدم)',
        value: 7.28,
        unit: '',
        normalMin: 7.35,
        normalMax: 7.45,
        notes: 'متحسن بوضوح عن حموضة القبول (7.08)'
      },
      {
        id: 'lr-2-2',
        date: '2026-06-03',
        category: 'ABG',
        testName: 'HCO3 (البيكربونات الشريانية)',
        value: 16.5,
        unit: 'mEq/L',
        normalMin: 22.0,
        normalMax: 26.0,
        notes: 'صعود في المستويات، فجوة الأنيون تضيق بشكل ملحوظ'
      },
      {
        id: 'lr-2-3',
        date: '2026-06-03',
        category: 'BMP',
        testName: 'Glucose (السكر في الدم)',
        value: 240.0,
        unit: 'ملغ/ديسيلتر',
        normalMin: 70.0,
        normalMax: 140.0,
        notes: 'تراجع مستمر، تم إضافة محلول سكري 5٪ للترطيب لتجنب هبوط السكر المفاجئ عند الاستمرار بالأنسولين الوريدي'
      },
      {
        id: 'lr-2-4',
        date: '2026-06-03',
        category: 'BMP',
        testName: 'Potassium (البوتاسيوم)',
        value: 3.8,
        unit: 'mEq/L',
        normalMin: 3.5,
        normalMax: 5.0,
        notes: 'تعديل مستويات البوتاسيوم يسير بشكل حذر ومتقن تلافياً لتنقيص البوتاسيوم بواسطة الأنسولين'
      }
    ],
    medications: [
      {
        id: 'med-2-1',
        name: 'Regular Insulin Infusion (أنسولين مائي)',
        dose: '4 units/hr',
        frequency: 'حقن وريدي مستمر خاضع للرقابة الساعية',
        route: 'مضخة وريدية مستمرة',
        status: 'active',
        startDate: '2026-06-02',
        notes: 'مستمر لعلاج الـ DKA حتى إغلاق الفجوة وتحت غطاء من المحاليل السكرية والملحية',
        administrationLog: []
      },
      {
        id: 'med-2-2',
        name: 'Ciprofloxacin IV (سيبروفلوكساسين)',
        dose: '400 ملغ',
        frequency: 'كل 12 ساعة',
        route: 'تسريب وريدي بطيء',
        status: 'active',
        startDate: '2026-06-02',
        notes: 'مضاد حيوي لعلاج التهاب الكلية والحويضة الشديد المسبب للإنتان',
        administrationLog: [
          { id: 'al-2-2-1', givenAt: '2026-06-03T06:00:00Z', givenBy: 'ممرض: ماجد الصالح', status: 'given' }
        ]
      }
    ],
    vitalSigns: [
      {
        id: 'vs-2-1',
        timestamp: '2026-06-03T23:00:00Z',
        bloodPressure: '120/75',
        heartRate: 76,
        oxygenSaturation: 98,
        temperature: 37.1,
        loggedBy: 'ممرض: ماجد الصالح',
        notes: 'المريضة بحالة ممتازة وبدأت شرب السوائل بانتظام'
      },
      {
        id: 'vs-2-2',
        timestamp: '2026-06-03T22:00:00Z',
        bloodPressure: '118/72',
        heartRate: 80,
        oxygenSaturation: 97,
        temperature: 37.3,
        loggedBy: 'ممرض: ماجد الصالح',
        notes: 'انخفاض وتيرة تنفس كوسماول وتحسن تام بالوعي'
      }
    ]
  },
  {
    id: 'pt-3',
    name: 'يوسف عمر الفاروق',
    age: 72,
    gender: 'ذكر',
    bedNumber: 'ICU-B1',
    admissionDate: '2026-06-03',
    primaryDiagnosis: 'احتشاء عضلة القلب الحاد مع ارتفاع مقطع ST (STEMI) ما بعد القسطرة العلاجية مع دعامة دوائية',
    status: 'stable',
    pastHistory: [
      {
        id: 'ph-3-1',
        condition: 'مرض نقص تروية القلب الإقفاري (CAD)',
        year: '2021',
        notes: 'أجرى قسطرة سابقة ودعامة واحدة في الشريان المنعطف'
      },
      {
        id: 'ph-3-2',
        condition: 'ارتفاع شحوم ودهون الدم الكوليسترول',
        year: '2015',
        notes: 'يتناول حبة أتورفاستاتين 20 ملغ يومياً'
      }
    ],
    presentHistory: {
      chiefComplaint: 'ألم ضاغط شديد خلف القص يمتد للذراع اليسرى والفك السفلي مع تعرق غزير وغثيان مستمر.',
      historyOfPresentIllness: 'مريض يبلغ من العمر 72 عاماً استيقظ فجر اليوم مصاباً بأزمة صدرية حادة لم تنفع معها حبات تحت اللسان. تم نقله على عجل للمستشفى وبإجراء تخطيط القلب تبين جلياً وجود احتشاء أمامي واسع ST elevation. نُقل المريض فوراً لغرفة القسطرة الشريانية التاجية الإسعافية.',
      erCourse: 'فتح الشريان الأمامي النازل LAD الشرياني المغلق بنسبة 100٪ بنجاح عبر زرع دعامة دوائية واحدة سريعة مع استقرار فوري لآلام المريض واستقرار العلامات الحيوية.',
      allergies: 'لا توجد حساسية معروفة'
    },
    progressNotes: [
      {
        id: 'pn-3-1',
        date: '2026-06-03',
        writtenBy: 'د. ياسمين الصالح (أخصائي أول قلب)',
        respiratoryRating: 'met',
        respiratoryNotes: 'التنفس طبيعي وهادئ دون استخدام عضلات مساعدة، الصدر بالكامل صافٍ للاصغاء الرئوي. نسبة تشبع الأكسجين 98٪ على هواء الغرفة ونبضات القلب طبيعية السند.',
        cardiovascularRating: 'met',
        cardiovascularNotes: 'مستقر هيموديناميكياً بدون أي داعمات وعائية حيوية. ضغط الدم متزن حول 118/75 ملم زئبقي. معدل ذبذبات النبض 68 نبضة/دقيقة بانتظام متمكن. تخطيط مراقبة القلب يظهر نظماً جيبياً مع بعض التقلصات البطينية المبتسرة النادرة جدداً.',
        neurologicalRating: 'met',
        neurologicalNotes: 'واعٍ ومهيأ ومدرك بالكامل للأجواء المحيطة. لا يعاني من أي عيوب أو تخللات عصبية تفاعلية.',
        renalRating: 'met',
        renalNotes: 'صبيب البول ضمن المعايير المثالية، قييم الكرياتينين مقبولة بحدود 1.0 ملغ/ديسيلتر.',
        gastrointestinalRating: 'met',
        gastrointestinalNotes: 'البطن لينة وغير مؤلمة باللمس أو الجس اللصيق. سمح له بتناول رشفات من الماء وسوائل دافئة وحساء خفيف الملوحة.',
        otherNotes: 'ستتم مراقبة المريض حتى الغد بقسم العناية لإجراء فحص إيكو للقلب وتدبير الخروج التدريجي لقسم التنويم العادي.'
      }
    ],
    labResults: [
      {
        id: 'lr-3-1',
        date: '2026-06-03',
        category: 'Other',
        testName: 'Troponin-I (التروبونين القلبي)',
        value: 12.5,
        unit: 'ng/mL',
        normalMin: 0.0,
        normalMax: 0.04,
        notes: 'مرتفع جداً بالتماشي الكامل مع الأزمة القلبية الحادة المذكورة سلفاً'
      },
      {
        id: 'lr-3-2',
        date: '2026-06-03',
        category: 'CBC',
        testName: 'Hb (الهيموغلوبين القلبية)',
        value: 14.2,
        unit: 'g/dL',
        normalMin: 13.0,
        normalMax: 17.5,
        notes: 'مستوى طبيعي وملائم جداً لنقل الأكسجين المغذي لعضلة القلب'
      }
    ],
    medications: [
      {
        id: 'med-3-1',
        name: 'Aspirin (أسبرين حبوب)',
        dose: '100 ملغ',
        frequency: 'مرة واحدة يومياً',
        route: 'عن طريق الفم (بعد الطعام)',
        status: 'active',
        startDate: '2026-06-03',
        notes: 'مضاد صفيحات أساسي لحماية وحفظ مجرى تدفق الدعامة الشريانية',
        administrationLog: [
          { id: 'al-3-1-1', givenAt: '2026-06-03T09:00:00Z', givenBy: 'ممرض منسق: رائد العنزي', status: 'given' }
        ]
      },
      {
        id: 'med-3-2',
        name: 'Clopidogrel (بلافيكس مضاد صفائح ثنائي)',
        dose: '75 ملغ',
        frequency: 'مرة واحدة يومياً',
        route: 'عن طريق الفم',
        status: 'active',
        startDate: '2026-06-03',
        notes: 'الجزء الثاني من العلاج المزدوج المضاد للصفيحات DAPT لمدة عام كامل ممتد',
        administrationLog: [
          { id: 'al-3-2-1', givenAt: '2026-06-03T09:00:00Z', givenBy: 'ممرض منسق: رائد العنزي', status: 'given' }
        ]
      },
      {
        id: 'med-3-3',
        name: 'Atorvastatin (ليبيتور لخفض الكولسترول)',
        dose: '80 ملغ',
        frequency: 'ليلاً قبل النوم',
        route: 'عن طريق الفم',
        status: 'active',
        startDate: '2026-06-03',
        notes: 'جرعة قصوى عالية الكثافة لتقوية واستقرار الصفائح الدهنية بالشرايين',
        administrationLog: []
      }
    ],
    vitalSigns: [
      {
        id: 'vs-3-1',
        timestamp: '2026-06-03T23:00:00Z',
        bloodPressure: '122/78',
        heartRate: 68,
        oxygenSaturation: 99,
        temperature: 36.8,
        loggedBy: 'ممرض: رائد العنزي',
        notes: 'لا يشتكي من آلام صدرية ونظمه جيبي منتظم وثابت'
      },
      {
        id: 'vs-3-2',
        timestamp: '2026-06-03T22:00:00Z',
        bloodPressure: '120/74',
        heartRate: 70,
        oxygenSaturation: 98,
        temperature: 36.7,
        loggedBy: 'ممرض: رائد العنزي',
        notes: 'مستقر تماماً في الساعتين الأخيرتين'
      }
    ]
  }
];
