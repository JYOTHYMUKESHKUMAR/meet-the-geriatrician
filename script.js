let selectedSpecialist = '';
let selectedAppointmentType = '';
let navigationStack = ['hero'];
let currentLanguage = 'en';
let currentTab = 'all';

// Sample community questions data
const communityQuestions = [
    {
        id: 1,
        category: 'mobility',
        author: { en: 'Patient', ar: 'مريض' },
        authorInitial: 'P',
        time: { en: '2 hours ago', ar: 'منذ ساعتين' },
        title: { 
            en: 'How can I prevent falls at home for my elderly mother?',
            ar: 'كيف يمكنني منع السقوط في المنزل لوالدتي المسنة؟'
        },
        preview: { 
            en: 'My mother is 78 years old and has had two falls in the past month. I\'m very worried about her safety. What modifications can I make to our home to prevent future falls?',
            ar: 'والدتي تبلغ من العمر 78 عاماً وسقطت مرتين في الشهر الماضي. أنا قلق جداً بشأن سلامتها. ما التعديلات التي يمكنني إجراؤها في منزلنا لمنع السقوط في المستقبل؟'
        },
        views: 234,
        likes: 45,
        answers: 2,
        answered: true,
        doctorAnswer: {
            doctor: { en: 'Dr. Shafi', ar: 'د. شافي' },
            specialty: { en: 'Geriatrician', ar: 'طبيب شيخوخة' },
            verified: true,
            answer: { 
                en: 'Falls are a serious concern for elderly individuals. Here are key home modifications I recommend:\n\n1. Remove all loose rugs and secure carpets\n2. Install grab bars in bathrooms, especially near the toilet and in the shower\n3. Ensure adequate lighting in all areas, especially hallways and stairs\n4. Keep frequently used items at waist level to avoid reaching or bending\n5. Remove clutter and ensure clear pathways\n6. Consider installing a medical alert system\n7. Make sure your mother wears non-slip footwear\n\nAdditionally, I\'d recommend scheduling a physiotherapy assessment to work on balance and strength exercises. Would you like to book an appointment for a comprehensive fall risk assessment?',
                ar: 'السقوط مصدر قلق خطير لكبار السن. إليك التعديلات المنزلية الرئيسية التي أوصي بها:\n\n1. إزالة جميع السجاد غير المثبت وتأمين السجاد\n2. تركيب قضبان إمساك في الحمامات، خاصة بالقرب من المرحاض وفي الدش\n3. ضمان إضاءة كافية في جميع المناطق، خاصة الممرات والسلالم\n4. الحفاظ على العناصر المستخدمة بشكل متكرر على مستوى الخصر لتجنب الوصول أو الانحناء\n5. إزالة الفوضى وضمان ممرات واضحة\n6. النظر في تركيب نظام تنبيه طبي\n7. التأكد من أن والدتك ترتدي أحذية مانعة للانزلاق\n\nبالإضافة إلى ذلك، أوصي بجدولة تقييم العلاج الطبيعي للعمل على تمارين التوازن والقوة. هل ترغب في حجز موعد لتقييم شامل لمخاطر السقوط؟'
            },
            likes: 42
        }
    },
    {
        id: 2,
        category: 'memory',
        author: { en: 'Family Member', ar: 'فرد من العائلة' },
        authorInitial: 'F',
        time: { en: '5 hours ago', ar: 'منذ 5 ساعات' },
        title: { 
            en: 'When should I be concerned about my father\'s memory loss?',
            ar: 'متى يجب أن أقلق بشأن فقدان والدي للذاكرة؟'
        },
        preview: { 
            en: 'My father is 72 and has been forgetting small things lately - where he put his keys, what he ate for lunch. Is this normal aging or should I be worried about dementia?',
            ar: 'والدي يبلغ من العمر 72 عاماً وينسى أشياء صغيرة مؤخراً - أين وضع مفاتيحه، ماذا أكل على الغداء. هل هذا شيخوخة طبيعية أم يجب أن أقلق بشأن الخرف؟'
        },
        views: 189,
        likes: 28,
        answers: 1,
        answered: true,
        doctorAnswer: {
            doctor: { en: 'Dr. Mani', ar: 'د. ماني' },
            specialty: { en: 'Memory Physician', ar: 'طبيب الذاكرة' },
            verified: true,
            answer: { 
                en: 'This is an excellent question and one I hear frequently from concerned family members. It\'s important to distinguish between normal age-related forgetfulness and early signs of dementia.\n\nNormal aging memory changes:\n• Occasionally forgetting where items are placed\n• Forgetting names but remembering them later\n• Taking longer to learn new information\n\nWarning signs to watch for:\n• Forgetting recent conversations entirely\n• Getting lost in familiar places\n• Difficulty managing finances or medications\n• Changes in personality or judgment\n• Asking the same questions repeatedly\n\nI recommend scheduling a cognitive assessment to establish a baseline. Early detection is crucial if there are any concerns. We can also discuss lifestyle modifications that support brain health - exercise, social engagement, and mental stimulation are all important.',
                ar: 'هذا سؤال ممتاز وأسمعه كثيراً من أفراد الأسرة القلقين. من المهم التمييز بين النسيان الطبيعي المرتبط بالعمر والعلامات المبكرة للخرف.\n\nتغيرات الذاكرة الطبيعية مع التقدم في السن:\n• نسيان مكان وضع الأشياء أحياناً\n• نسيان الأسماء ولكن تذكرها لاحقاً\n• استغراق وقت أطول لتعلم معلومات جديدة\n\nعلامات تحذيرية يجب مراقبتها:\n• نسيان المحادثات الأخيرة بالكامل\n• الضياع في أماكن مألوفة\n• صعوبة إدارة الشؤون المالية أو الأدوية\n• تغييرات في الشخصية أو الحكم\n• طرح نفس الأسئلة بشكل متكرر\n\nأوصي بجدولة تقييم معرفي لإنشاء خط أساس. الكشف المبكر أمر بالغ الأهمية إذا كانت هناك أي مخاوف. يمكننا أيضاً مناقشة التعديلات في نمط الحياة التي تدعم صحة الدماغ - التمارين والمشاركة الاجتماعية والتحفيز الذهني كلها مهمة.'
            },
            likes: 35
        }
    },
    {
        id: 3,
        category: 'nutrition',
        author: { en: 'Caregiver', ar: 'مقدم رعاية' },
        authorInitial: 'C',
        time: { en: '1 day ago', ar: 'منذ يوم واحد' },
        title: { 
            en: 'Best diet for elderly diabetic patient?',
            ar: 'أفضل نظام غذائي لمريض السكري المسن؟'
        },
        preview: { 
            en: 'I\'m caring for my 80-year-old grandmother who has Type 2 diabetes. She has a poor appetite. What foods should I focus on to manage her blood sugar while ensuring she gets proper nutrition?',
            ar: 'أعتني بجدتي البالغة من العمر 80 عاماً والتي لديها مرض السكري من النوع 2. لديها شهية ضعيفة. ما الأطعمة التي يجب أن أركز عليها لإدارة سكر الدم لديها مع ضمان حصولها على التغذية المناسبة؟'
        },
        views: 456,
        likes: 67,
        answers: 1,
        answered: true,
        doctorAnswer: {
            doctor: { en: 'Dr. Nawas', ar: 'أ. نواس' },
            specialty: { en: 'Dietician', ar: 'أخصائي تغذية' },
            verified: true,
            answer: { 
                en: 'Managing diabetes in elderly patients requires a balanced approach focusing on both blood sugar control and adequate nutrition. Here\'s my recommendation:\n\n**Key Dietary Principles:**\n1. Small, frequent meals (5-6 times daily) to maintain energy and blood sugar\n2. Complex carbohydrates: whole grains, oats, brown rice\n3. Lean proteins: fish, chicken, eggs, legumes\n4. Healthy fats: olive oil, nuts, avocado in moderation\n5. Plenty of vegetables and limited fruits (choose low glycemic options)\n\n**Foods to Emphasize:**\n• Omega-3 rich fish (salmon, sardines) 2-3 times weekly\n• Greek yogurt for protein and probiotics\n• Leafy greens and colorful vegetables\n• Whole grain bread and cereals\n\n**Foods to Limit:**\n• White rice, white bread, sugary beverages\n• Processed foods high in sodium\n• Fried foods\n\n**Appetite Boosters:**\n• Make meals visually appealing\n• Ensure proper hydration\n• Light exercise before meals\n• Consider vitamin D and B12 supplementation (consult her doctor first)\n\nI\'d be happy to create a personalized meal plan. Please book a dietitian consultation through the portal.',
                ar: 'تتطلب إدارة مرض السكري لدى المرضى المسنين نهجاً متوازناً يركز على كل من التحكم في سكر الدم والتغذية الكافية. إليك توصيتي:\n\n**المبادئ الغذائية الأساسية:**\n1. وجبات صغيرة ومتكررة (5-6 مرات يومياً) للحفاظ على الطاقة وسكر الدم\n2. الكربوهيدرات المعقدة: الحبوب الكاملة، الشوفان، الأرز البني\n3. البروتينات الخالية من الدهون: السمك، الدجاج، البيض، البقوليات\n4. الدهون الصحية: زيت الزيتون، المكسرات، الأفوكادو باعتدال\n5. الكثير من الخضروات والفواكه المحدودة (اختر الخيارات منخفضة السكر)\n\n**الأطعمة التي يجب التركيز عليها:**\n• الأسماك الغنية بالأوميغا 3 (السلمون، السردين) 2-3 مرات أسبوعياً\n• الزبادي اليوناني للبروتين والبروبيوتيك\n• الخضروات الورقية والخضروات الملونة\n• خبز الحبوب الكاملة والحبوب\n\n**الأطعمة التي يجب الحد منها:**\n• الأرز الأبيض، الخبز الأبيض، المشروبات السكرية\n• الأطعمة المصنعة الغنية بالصوديوم\n• الأطعمة المقلية\n\n**معززات الشهية:**\n• اجعل الوجبات جذابة بصرياً\n• ضمان الترطيب المناسب\n• تمارين خفيفة قبل الوجبات\n• النظر في مكملات فيتامين د و ب12 (استشر طبيبها أولاً)\n\nسأكون سعيداً بإنشاء خطة وجبات مخصصة. يرجى حجز استشارة أخصائي تغذية من خلال البوابة.'
            },
            likes: 78
        }
    },
    {
        id: 4,
        category: 'mental',
        author: { en: 'Senior Patient', ar: 'مريض كبير السن' },
        authorInitial: 'S',
        time: { en: '2 days ago', ar: 'منذ يومين' },
        title: { 
            en: 'Feeling lonely and depressed after spouse passed away',
            ar: 'أشعر بالوحدة والاكتئاب بعد وفاة زوجي'
        },
        preview: { 
            en: 'I\'m 75 years old and lost my husband of 50 years six months ago. I feel so alone and don\'t enjoy activities I used to love. Is this normal grief or depression?',
            ar: 'أبلغ من العمر 75 عاماً وفقدت زوجي منذ 50 عاماً قبل ستة أشهر. أشعر بوحدة شديدة ولا أستمتع بالأنشطة التي أحببتها سابقاً. هل هذا حزن طبيعي أم اكتئاب؟'
        },
        views: 312,
        likes: 94,
        answers: 1,
        answered: true,
        doctorAnswer: {
            doctor: { en: 'Dr. Shafi', ar: 'د. شافي' },
            specialty: { en: 'Geriatric Psychiatrist', ar: 'طبيب نفسي لكبار السن' },
            verified: true,
            answer: { 
                en: 'I\'m deeply sorry for your loss. What you\'re experiencing is a very important concern, and I\'m glad you reached out.\n\nGrief is a natural process, but it\'s crucial to recognize when it may have progressed to clinical depression. Here are some distinctions:\n\n**Normal Grief:**\n• Comes in waves, triggered by reminders\n• Sadness mixed with positive memories\n• Ability to enjoy some activities\n• Maintains self-esteem\n• Gradual improvement over time\n\n**Depression Warning Signs:**\n• Persistent sadness without relief\n• Loss of pleasure in all activities\n• Changes in sleep and appetite\n• Feelings of worthlessness\n• Difficulty functioning daily\n• Thoughts of self-harm\n\n**What Can Help:**\n1. Join a grief support group - connecting with others who understand is powerful\n2. Maintain daily routines and structure\n3. Stay physically active - even a short daily walk\n4. Accept help from family and friends\n5. Consider professional counseling\n6. Be patient with yourself - healing takes time\n\nGiven that it\'s been six months and you\'re noticing significant changes, I strongly recommend a mental health evaluation. Depression is highly treatable in older adults, and you don\'t have to go through this alone. We offer both individual counseling and support groups specifically for seniors dealing with loss.\n\nWould you like me to arrange a consultation? We can start with virtual sessions if that\'s more comfortable for you.',
                ar: 'أنا آسف جداً لفقدانك. ما تمر به مصدر قلق مهم جداً، وأنا سعيد أنك تواصلت.\n\nالحزن عملية طبيعية، لكن من الضروري التعرف على متى قد يكون قد تطور إلى اكتئاب سريري. إليك بعض الفروق:\n\n**الحزن الطبيعي:**\n• يأتي على شكل موجات، يثيرها التذكير\n• الحزن مختلط مع ذكريات إيجابية\n• القدرة على الاستمتاع ببعض الأنشطة\n• الحفاظ على احترام الذات\n• تحسن تدريجي مع مرور الوقت\n\n**علامات تحذيرية للاكتئاب:**\n• حزن مستمر دون راحة\n• فقدان المتعة في جميع الأنشطة\n• تغيرات في النوم والشهية\n• مشاعر عدم القيمة\n• صعوبة في العمل اليومي\n• أفكار إيذاء النفس\n\n**ما يمكن أن يساعد:**\n1. انضم إلى مجموعة دعم الحزن - التواصل مع الآخرين الذين يفهمون أمر قوي\n2. حافظ على الروتين اليومي والهيكل\n3. ابق نشطاً بدنياً - حتى مشي قصير يومي\n4. اقبل المساعدة من العائلة والأصدقاء\n5. فكر في الاستشارة المهنية\n6. كن صبوراً مع نفسك - الشفاء يستغرق وقتاً\n\nبالنظر إلى أنه مر ستة أشهر وأنت تلاحظ تغييرات كبيرة، أوصي بشدة بتقييم الصحة العقلية. الاكتئاب قابل للعلاج بشكل كبير لدى كبار السن، ولا يتعين عليك أن تمر بهذا بمفردك. نحن نقدم كلاً من الاستشارة الفردية ومجموعات الدعم خصيصاً لكبار السن الذين يتعاملون مع الفقدان.\n\nهل ترغب في أن أرتب استشارة؟ يمكننا البدء بجلسات افتراضية إذا كان ذلك أكثر راحة بالنسبة لك.'
            },
            likes: 156
        }
    },
    {
        id: 5,
        category: 'medication',
        author: { en: 'Patient', ar: 'مريض' },
        authorInitial: 'P',
        time: { en: '3 days ago', ar: 'منذ 3 أيام' },
        title: { 
            en: 'Managing multiple medications - when is the best time to take them?',
            ar: 'إدارة الأدوية المتعددة - ما هو أفضل وقت لأخذها؟'
        },
        preview: { 
            en: 'I take 8 different medications daily for various conditions. Sometimes I get confused about when to take what. Can you help me organize my medication schedule?',
            ar: 'أتناول 8 أدوية مختلفة يومياً لحالات مختلفة. أحياناً أشعر بالارتباك بشأن متى أتناول ماذا. هل يمكنك مساعدتي في تنظيم جدول الأدوية الخاص بي؟'
        },
        views: 278,
        likes: 52,
        answers: 1,
        answered: true,
        doctorAnswer: {
            doctor: { en: 'Dr. Mani', ar: 'د. ماني' },
            specialty: { en: 'General Physician', ar: 'طبيب عام' },
            verified: true,
            answer: { 
                en: 'Managing multiple medications is a common challenge for older adults, and creating a proper schedule is essential for both effectiveness and safety.\n\n**General Timing Guidelines:**\n\n**Morning (with breakfast):**\n• Blood pressure medications\n• Thyroid medications (30 min before food)\n• Cholesterol medications\n• Vitamins and supplements\n\n**Afternoon (with lunch):**\n• Pain medications if needed\n• Certain diabetes medications\n\n**Evening (with dinner):**\n• Some blood pressure medications\n• Diabetes medications\n\n**Bedtime:**\n• Sleeping aids\n• Some cholesterol medications (statins work better at night)\n\n**Important Safety Tips:**\n1. Never crush extended-release tablets\n2. Some medications shouldn\'t be taken with certain foods (e.g., calcium blocks iron absorption)\n3. Keep a current medication list with you always\n4. Use a pill organizer with day/time compartments\n5. Set phone alarms for medication times\n6. Review all medications with your doctor regularly\n\n**I strongly recommend:**\nScheduling a medication review appointment where we can:\n• Assess if all medications are still necessary\n• Check for drug interactions\n• Create a personalized medication schedule\n• Discuss possible medication consolidation\n• Set up a medication reminder system\n\nWould you like to book this appointment? Please bring all your medication bottles (including over-the-counter drugs and supplements).',
                ar: 'إدارة الأدوية المتعددة تحدٍ شائع لكبار السن، وإنشاء جدول مناسب ضروري لكل من الفعالية والسلامة.\n\n**إرشادات التوقيت العامة:**\n\n**الصباح (مع الإفطار):**\n• أدوية ضغط الدم\n• أدوية الغدة الدرقية (30 دقيقة قبل الطعام)\n• أدوية الكوليسترول\n• الفيتامينات والمكملات\n\n**بعد الظهر (مع الغداء):**\n• مسكنات الألم إذا لزم الأمر\n• بعض أدوية السكري\n\n**المساء (مع العشاء):**\n• بعض أدوية ضغط الدم\n• أدوية السكري\n\n**وقت النوم:**\n• المساعدات على النوم\n• بعض أدوية الكوليسترول (الستاتينات تعمل بشكل أفضل في الليل)\n\n**نصائح السلامة المهمة:**\n1. لا تسحق أبداً الأقراص ممتدة المفعول\n2. بعض الأدوية لا ينبغي أن تؤخذ مع أطعمة معينة (مثل الكالسيوم يمنع امتصاص الحديد)\n3. احتفظ بقائمة الأدوية الحالية معك دائماً\n4. استخدم منظم الحبوب مع أقسام اليوم/الوقت\n5. اضبط تنبيهات الهاتف لأوقات الدواء\n6. راجع جميع الأدوية مع طبيبك بانتظام\n\n**أوصي بشدة:**\nجدولة موعد مراجعة الأدوية حيث يمكننا:\n• تقييم ما إذا كانت جميع الأدوية لا تزال ضرورية\n• التحقق من التفاعلات الدوائية\n• إنشاء جدول أدوية مخصص\n• مناقشة إمكانية دمج الأدوية\n• إعداد نظام تذكير بالأدوية\n\nهل ترغب في حجز هذا الموعد؟ يرجى إحضار جميع عبوات الأدوية الخاصة بك (بما في ذلك الأدوية التي لا تستلزم وصفة طبية والمكملات الغذائية).'
            },
            likes: 63
        }
    },
    {
        id: 6,
        category: 'chronic',
        author: { en: 'Family Member', ar: 'فرد من العائلة' },
        authorInitial: 'F',
        time: { en: '4 days ago', ar: 'منذ 4 أيام' },
        title: { 
            en: 'Managing high blood pressure in 85-year-old - target numbers?',
            ar: 'إدارة ضغط الدم المرتفع في سن 85 - الأرقام المستهدفة؟'
        },
        preview: { 
            en: 'My mother is 85 and has high blood pressure. Her doctor says her target is different from younger people. What should her blood pressure goal be at her age?',
            ar: 'والدتي تبلغ من العمر 85 عاماً ولديها ضغط دم مرتفع. يقول طبيبها أن هدفها مختلف عن الأشخاص الأصغر سناً. ما يجب أن يكون هدف ضغط الدم لها في سنها؟'
        },
        views: 198,
        likes: 41,
        answers: 0,
        answered: false
    },
    {
        id: 7,
        category: 'general',
        author: { en: 'Caregiver', ar: 'مقدم رعاية' },
        authorInitial: 'C',
        time: { en: '5 days ago', ar: 'منذ 5 أيام' },
        title: { 
            en: 'Best exercises for seniors with limited mobility?',
            ar: 'أفضل التمارين لكبار السن ذوي الحركة المحدودة؟'
        },
        preview: { 
            en: 'Looking for safe exercise recommendations for my 77-year-old father who has arthritis and uses a walker. What exercises can he do to stay active?',
            ar: 'أبحث عن توصيات تمارين آمنة لوالدي البالغ من العمر 77 عاماً والذي يعاني من التهاب المفاصل ويستخدم عصا المشي. ما التمارين التي يمكنه القيام بها ليبقى نشطاً؟'
        },
        views: 345,
        likes: 58,
        answers: 0,
        answered: false
    }
];

// Specialist data
const specialists = {
    geriatrician: {
        title: { en: 'Geriatric Physicians', ar: 'أطباء الشيخوخة' },
        doctors: [
            {
                name: { en: 'Dr. Shafi', ar: 'د. شافي' },
                specialty: { en: 'Geriatric Medicine', ar: 'طب الشيخوخة' },
                experience: { en: '15 years experience', ar: '15 سنة خبرة' },
                available: true,
                slots: ['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM']
            },
            {
                name: { en: 'Dr. Sarah', ar: 'د. سارة' },
                specialty: { en: 'Geriatric Medicine', ar: 'طب الشيخوخة' },
                experience: { en: '12 years experience', ar: '12 سنة خبرة' },
                available: true,
                slots: ['10:00 AM', '11:30 AM', '03:00 PM']
            },
            {
                name: { en: 'Dr. Mohammed', ar: 'د. محمد' },
                specialty: { en: 'Geriatric Medicine', ar: 'طب الشيخوخة' },
                experience: { en: '20 years experience', ar: '20 سنة خبرة' },
                available: false,
                slots: []
            }
        ]
    },
    psychiatrist: {
        title: { en: 'Geriatric Psychiatrists', ar: 'أطباء نفسيين لكبار السن' },
        doctors: [
            {
                name: { en: 'Dr. Nadia', ar: 'د. نادية' },
                specialty: { en: 'Geriatric Psychiatry', ar: 'الطب النفسي للمسنين' },
                experience: { en: '10 years experience', ar: '10 سنوات خبرة' },
                available: true,
                slots: ['09:30 AM', '11:00 AM', '02:30 PM']
            },
            {
                name: { en: 'Dr. David', ar: 'د. ديفيد' },
                specialty: { en: 'Geriatric Mental Health', ar: 'الصحة النفسية للمسنين' },
                experience: { en: '18 years experience', ar: '18 سنة خبرة' },
                available: true,
                slots: ['10:00 AM', '01:00 PM', '03:30 PM']
            }
        ]
    },
    memory: {
        title: { en: 'Memory Specialists', ar: 'أخصائيو الذاكرة' },
        doctors: [
            {
                name: { en: 'Dr. Mani', ar: 'د. ماني' },
                specialty: { en: 'Memory Disorders & Dementia', ar: 'اضطرابات الذاكرة والخرف' },
                experience: { en: '14 years experience', ar: '14 سنة خبرة' },
                available: true,
                slots: ['09:00 AM', '11:00 AM', '03:00 PM']
            },
            {
                name: { en: 'Dr. Lisa', ar: 'د. ليزا' },
                specialty: { en: 'Cognitive Health', ar: 'الصحة المعرفية' },
                experience: { en: '12 years experience', ar: '12 سنة خبرة' },
                available: true,
                slots: ['10:30 AM', '02:00 PM', '04:00 PM']
            }
        ]
    },
    nurse: {
        title: { en: 'Geriatric Nurses', ar: 'ممرضات الشيخوخة' },
        doctors: [
            {
                name: { en: 'Nurse Aisha', ar: 'ممرضة عائشة' },
                specialty: { en: 'Geriatric Nursing Care', ar: 'رعاية تمريض الشيخوخة' },
                experience: { en: '16 years experience', ar: '16 سنة خبرة' },
                available: true,
                slots: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']
            },
            {
                name: { en: 'Nurse James', ar: 'ممرض جيمس' },
                specialty: { en: 'Medication Management', ar: 'إدارة الأدوية' },
                experience: { en: '13 years experience', ar: '13 سنة خبرة' },
                available: true,
                slots: ['09:30 AM', '10:30 AM', '01:30 PM', '03:30 PM']
            }
        ]
    },
    case: {
        title: { en: 'Case Managers', ar: 'مدراء الحالة' },
        doctors: [
            {
                name: { en: 'Ms. Huda', ar: 'أ. هدى' },
                specialty: { en: 'Care Coordination', ar: 'تنسيق الرعاية' },
                experience: { en: '11 years experience', ar: '11 سنة خبرة' },
                available: true,
                slots: ['08:30 AM', '09:30 AM', '10:30 AM', '01:00 PM', '02:00 PM', '03:00 PM']
            },
            {
                name: { en: 'Mr. Thomas', ar: 'أ. توماس' },
                specialty: { en: 'Patient Advocacy', ar: 'الدفاع عن المرضى' },
                experience: { en: '9 years experience', ar: '9 سنوات خبرة' },
                available: true,
                slots: ['09:00 AM', '11:00 AM', '02:30 PM', '04:00 PM']
            }
        ]
    },
    speech: {
        title: { en: 'Speech Therapists', ar: 'أخصائيو علاج النطق' },
        doctors: [
            {
                name: { en: 'Ms. Layla', ar: 'أ. ليلى' },
                specialty: { en: 'Speech & Swallowing Therapy', ar: 'علاج النطق والبلع' },
                experience: { en: '11 years experience', ar: '11 سنة خبرة' },
                available: true,
                slots: ['09:00 AM', '11:00 AM', '02:00 PM', '03:30 PM']
            },
            {
                name: { en: 'Mr. Khalid', ar: 'أ. خالد' },
                specialty: { en: 'Communication Disorders', ar: 'اضطرابات التواصل' },
                experience: { en: '8 years experience', ar: '8 سنوات خبرة' },
                available: true,
                slots: ['10:00 AM', '01:00 PM', '04:00 PM']
            }
        ]
    },
    dietician: {
        title: { en: 'Dieticians', ar: 'أخصائيو تغذية' },
        doctors: [
            {
                name: { en: 'Dr. Nawas', ar: 'أ. نواس' },
                specialty: { en: 'Clinical Nutrition', ar: 'التغذية السريرية' },
                experience: { en: '8 years experience', ar: '8 سنوات خبرة' },
                available: true,
                slots: ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM']
            }
        ]
    },
    pt: {
        title: { en: 'Physiotherapists', ar: 'أخصائيو علاج طبيعي' },
        doctors: [
            {
                name: { en: 'Mr. John', ar: 'أ. جون' },
                specialty: { en: 'Geriatric Physiotherapy', ar: 'العلاج الطبيعي للمسنين' },
                experience: { en: '13 years experience', ar: '13 سنة خبرة' },
                available: true,
                slots: ['08:30 AM', '09:30 AM', '10:30 AM', '02:00 PM', '03:00 PM']
            },
            {
                name: { en: 'Ms. Noor', ar: 'أ. نور' },
                specialty: { en: 'Rehabilitation & Mobility', ar: 'التأهيل والحركة' },
                experience: { en: '9 years experience', ar: '9 سنوات خبرة' },
                available: true,
                slots: ['09:00 AM', '11:00 AM', '02:30 PM']
            }
        ]
    },
    ot: {
        title: { en: 'Occupational Therapists', ar: 'أخصائيو علاج وظيفي' },
        doctors: [
            {
                name: { en: 'Ms. Emma', ar: 'أ. إيما' },
                specialty: { en: 'Geriatric Occupational Therapy', ar: 'العلاج الوظيفي للمسنين' },
                experience: { en: '10 years experience', ar: '10 سنوات خبرة' },
                available: true,
                slots: ['09:00 AM', '10:30 AM', '01:30 PM', '03:00 PM']
            }
        ]
    },
    psychologist: {
        title: { en: 'Psychologists', ar: 'علماء نفس' },
        doctors: [
            {
                name: { en: 'Dr. Youssef', ar: 'د. يوسف' },
                specialty: { en: 'Clinical Psychology', ar: 'علم النفس السريري' },
                experience: { en: '15 years experience', ar: '15 سنة خبرة' },
                available: true,
                slots: ['10:00 AM', '02:00 PM', '04:00 PM']
            }
        ]
    }
};

// Language Switcher
function switchLanguage(lang) {
    currentLanguage = lang;
    document.body.classList.toggle('rtl', lang === 'ar');
    
    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(element => {
        const translation = element.getAttribute(`data-${lang}`);
        if (translation) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.innerHTML = translation;
            }
        }
    });

    // Update social tooltips
    document.querySelectorAll('.social-tooltip').forEach(element => {
        const translation = element.getAttribute(`data-${lang}`);
        if (translation) {
            element.textContent = translation;
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-placeholder-en]').forEach(element => {
        element.placeholder = element.getAttribute(`data-placeholder-${lang}`);
    });

    // Update chatbot input
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.placeholder = lang === 'en' ? 'Type your message...' : 'اكتب رسالتك...';
    }

    // Reload community questions if visible
    if (document.getElementById('communitySection').style.display !== 'none') {
        loadQuestions(currentTab);
    }
}

function showSpecialistSelection() {
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('specialistSelection').style.display = 'block';
    document.getElementById('backBtn').style.display = 'block';
    navigationStack.push('specialist');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showCommunityForum() {
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('communitySection').style.display = 'block';
    document.getElementById('backBtn').style.display = 'block';
    navigationStack.push('community');
    loadQuestions('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    loadQuestions(tab);
}

function loadQuestions(tab) {
    const questionsList = document.getElementById('questionsList');
    let filteredQuestions = communityQuestions;

    // Filter based on tab
    if (tab === 'answered') {
        filteredQuestions = communityQuestions.filter(q => q.answered);
    } else if (tab === 'popular') {
        filteredQuestions = [...communityQuestions].sort((a, b) => b.likes - a.likes);
    } else if (tab === 'myquestions') {
        filteredQuestions = []; // Would filter by current user
    }

    questionsList.innerHTML = filteredQuestions.map(q => `
        <div class="question-card" onclick="toggleAnswer(${q.id})">
            <div class="question-header">
                <div class="question-avatar">${q.authorInitial}</div>
                <div class="question-meta">
                    <div class="question-author">${q.author[currentLanguage]}</div>
                    <div class="question-time">${q.time[currentLanguage]}</div>
                </div>
                <span class="question-category">${getCategoryName(q.category)}</span>
            </div>
            
            <h4 class="question-title">${q.title[currentLanguage]}</h4>
            <p class="question-preview">${q.preview[currentLanguage]}</p>
            
            <div class="question-stats">
                <div class="stat-item">
                    <span>👁️</span>
                    <span>${q.views} ${currentLanguage === 'en' ? 'views' : 'مشاهدة'}</span>
                </div>
                <div class="stat-item">
                    <span>👍</span>
                    <span>${q.likes} ${currentLanguage === 'en' ? 'likes' : 'إعجاب'}</span>
                </div>
                <div class="stat-item ${q.answered ? 'answered' : ''}">
                    <span>💬</span>
                    <span>${q.answers} ${currentLanguage === 'en' ? 'answers' : 'إجابة'}</span>
                </div>
            </div>

            ${q.answered ? `
                <div class="answer-section" id="answer-${q.id}">
                    <div class="answer-card">
                        <div class="answer-header">
                            <div class="doctor-badge">
                                <span class="icon">👨‍⚕️</span>
                                <span class="name">${q.doctorAnswer.doctor[currentLanguage]}</span>
                            </div>
                            <span class="verified-badge">
                                <span>✓</span>
                                <span>${currentLanguage === 'en' ? 'Verified Physician' : 'طبيب معتمد'}</span>
                            </span>
                        </div>
                        <div class="answer-content">${q.doctorAnswer.answer[currentLanguage].replace(/\n/g, '<br>')}</div>
                        <div class="answer-actions">
                            <button class="action-btn" onclick="likeAnswer(${q.id}); event.stopPropagation();">
                                <span>👍</span>
                                <span>${q.doctorAnswer.likes}</span>
                            </button>
                            <button class="action-btn" onclick="event.stopPropagation();">
                                <span>💬</span>
                                <span>${currentLanguage === 'en' ? 'Reply' : 'رد'}</span>
                            </button>
                            <button class="action-btn" onclick="event.stopPropagation();">
                                <span>🔖</span>
                                <span>${currentLanguage === 'en' ? 'Save' : 'حفظ'}</span>
                            </button>
                        </div>
                    </div>
                </div>
            ` : ''}
        </div>
    `).join('');
}

function getCategoryName(category) {
    const categories = {
        general: { en: 'General Health', ar: 'الصحة العامة' },
        memory: { en: 'Memory & Dementia', ar: 'الذاكرة والخرف' },
        mobility: { en: 'Mobility & Falls', ar: 'الحركة والسقوط' },
        nutrition: { en: 'Nutrition & Diet', ar: 'التغذية' },
        mental: { en: 'Mental Health', ar: 'الصحة النفسية' },
        medication: { en: 'Medications', ar: 'الأدوية' },
        chronic: { en: 'Chronic Diseases', ar: 'الأمراض المزمنة' }
    };
    return categories[category][currentLanguage];
}

function toggleAnswer(questionId) {
    const answerSection = document.getElementById(`answer-${questionId}`);
    if (answerSection) {
        answerSection.style.display = answerSection.style.display === 'none' ? 'block' : 'none';
    }
}

function likeAnswer(questionId) {
    const question = communityQuestions.find(q => q.id === questionId);
    if (question && question.doctorAnswer) {
        question.doctorAnswer.likes++;
        loadQuestions(currentTab);
    }
}

function submitQuestion() {
    const category = document.getElementById('questionCategory').value;
    const title = document.getElementById('questionTitle').value;
    const details = document.getElementById('questionDetails').value;

    if (!category || !title || !details) {
        const alertText = currentLanguage === 'en' ? 
            'Please fill in all fields (Category, Question, Details)' :
            'يرجى ملء جميع الحقول (الفئة، السؤال، التفاصيل)';
        alert(alertText);
        return;
    }

    // Clear form
    document.getElementById('questionCategory').value = '';
    document.getElementById('questionTitle').value = '';
    document.getElementById('questionDetails').value = '';

    // Show success modal
    document.getElementById('questionModal').style.display = 'flex';
}

function closeQuestionModal() {
    document.getElementById('questionModal').style.display = 'none';
}

function selectSpecialist(type) {
    selectedSpecialist = type;
    
    // Visual feedback
    document.querySelectorAll('.specialist-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    // Show appointment type selection
    setTimeout(() => {
        document.getElementById('appointmentType').style.display = 'block';
        navigationStack.push('appointmentType');
        
        // Smooth scroll
        document.getElementById('appointmentType').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest' 
        });
    }, 300);
}

function selectAppointmentType(type) {
    selectedAppointmentType = type;
    
    // Visual feedback
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    event.currentTarget.classList.add('selected');

    // Show loading
    setTimeout(() => {
        loadDoctors();
    }, 500);
}

function loadDoctors() {
    const doctorsSection = document.getElementById('doctorsSection');
    const doctorsList = document.getElementById('doctorsList');
    const noAvailability = document.getElementById('noAvailability');
    const doctorsSectionTitle = document.getElementById('doctorsSectionTitle');

    // Show loading
    const loadingText = currentLanguage === 'en' ? 'Finding available specialists...' : 'البحث عن الأخصائيين المتاحين...';
    doctorsList.innerHTML = `<div class="loading"><div class="spinner"></div><p>${loadingText}</p></div>`;
    doctorsSection.style.display = 'block';
    navigationStack.push('doctors');

    // Smooth scroll
    doctorsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Simulate API call
    setTimeout(() => {
        const specialistData = specialists[selectedSpecialist];
        const availableDoctors = specialistData.doctors.filter(doc => doc.available);

        if (availableDoctors.length > 0) {
            const appointmentTypeText = selectedAppointmentType === 'virtual' ? 
                (currentLanguage === 'en' ? 'Virtual Consultation' : 'استشارة افتراضية') :
                (currentLanguage === 'en' ? 'In-Person Visit' : 'زيارة شخصية');
            
            doctorsSectionTitle.textContent = `${currentLanguage === 'en' ? 'Available' : 'متاح'} ${specialistData.title[currentLanguage]} - ${appointmentTypeText}`;
            
            doctorsList.innerHTML = availableDoctors.map(doctor => `
                <div class="doctor-card">
                    <div class="doctor-avatar">${doctor.name[currentLanguage].charAt(doctor.name[currentLanguage].indexOf('.') + 2)}</div>
                    <div class="doctor-info">
                        <h4>${doctor.name[currentLanguage]}</h4>
                        <p class="specialty">${doctor.specialty[currentLanguage]}</p>
                        <p class="experience">⭐ ${doctor.experience[currentLanguage]}</p>
                        <div class="time-slots">
                            ${doctor.slots.map(slot => `
                                <div class="time-slot" onclick="bookSlot('${doctor.name.en}', '${slot}')">
                                    <span>${slot}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `).join('');

            noAvailability.style.display = 'none';
        } else {
            // No doctors available - show message form
            doctorsList.innerHTML = '';
            doctorsSection.style.display = 'none';
            noAvailability.style.display = 'block';
            navigationStack.push('noAvailability');
            noAvailability.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, 1500);
}

function bookSlot(doctorName, timeSlot) {
    const modal = document.getElementById('successModal');
    const confirmationMessage = document.getElementById('confirmationMessage');
    
    const appointmentTypeText = selectedAppointmentType === 'virtual' ? 
        (currentLanguage === 'en' ? 'virtual video consultation' : 'استشارة فيديو افتراضية') : 
        (currentLanguage === 'en' ? 'in-person visit' : 'زيارة شخصية');
    
    if (currentLanguage === 'en') {
        confirmationMessage.innerHTML = `
            <strong>Appointment Details:</strong><br><br>
            Doctor: ${doctorName}<br>
            Type: ${appointmentTypeText}<br>
            Time: ${timeSlot}<br>
            Date: Tomorrow<br><br>
            ${selectedAppointmentType === 'virtual' ? 
                'You will receive a video call link via SMS and email 15 minutes before your appointment.' : 
                'Please arrive 15 minutes early for check-in at the registration desk.'}
        `;
    } else {
        confirmationMessage.innerHTML = `
            <strong>تفاصيل الموعد:</strong><br><br>
            الطبيب: ${doctorName}<br>
            النوع: ${appointmentTypeText}<br>
            الوقت: ${timeSlot}<br>
            التاريخ: غداً<br><br>
            ${selectedAppointmentType === 'virtual' ? 
                'ستتلقى رابط مكالمة الفيديو عبر الرسائل القصيرة والبريد الإلكتروني قبل 15 دقيقة من موعدك.' : 
                'يرجى الوصول قبل 15 دقيقة للتسجيل في مكتب الاستقبال.'}
        `;
    }
    
    modal.style.display = 'flex';
}

function submitMessage() {
    const name = document.getElementById('patientName').value;
    const phone = document.getElementById('patientPhone').value;
    const message = document.getElementById('patientMessage').value;

    if (!name || !phone || !message) {
        const alertText = currentLanguage === 'en' ? 
            'Please fill in all required fields (Name, Phone, Message)' :
            'يرجى ملء جميع الحقول المطلوبة (الاسم، الهاتف، الرسالة)';
        alert(alertText);
        return;
    }

    // Show success modal
    document.getElementById('messageModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('successModal').style.display = 'none';
    resetToHome();
}

function closeMessageModal() {
    document.getElementById('messageModal').style.display = 'none';
    resetToHome();
}

function goBack() {
    navigationStack.pop();
    const previousSection = navigationStack[navigationStack.length - 1];

    // Hide all sections
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('specialistSelection').style.display = 'none';
    document.getElementById('appointmentType').style.display = 'none';
    document.getElementById('doctorsSection').style.display = 'none';
    document.getElementById('noAvailability').style.display = 'none';
    document.getElementById('communitySection').style.display = 'none';

    // Show appropriate section
    switch(previousSection) {
        case 'hero':
            document.getElementById('heroSection').style.display = 'block';
            document.getElementById('backBtn').style.display = 'none';
            break;
        case 'specialist':
            document.getElementById('specialistSelection').style.display = 'block';
            document.getElementById('backBtn').style.display = 'block';
            break;
        case 'appointmentType':
            document.getElementById('specialistSelection').style.display = 'block';
            document.getElementById('appointmentType').style.display = 'block';
            break;
        case 'doctors':
            document.getElementById('specialistSelection').style.display = 'block';
            document.getElementById('appointmentType').style.display = 'block';
            document.getElementById('doctorsSection').style.display = 'block';
            break;
        case 'community':
            document.getElementById('communitySection').style.display = 'block';
            document.getElementById('backBtn').style.display = 'block';
            break;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetToHome() {
    // Reset state
    selectedSpecialist = '';
    selectedAppointmentType = '';
    navigationStack = ['hero'];

    // Hide all sections
    document.getElementById('specialistSelection').style.display = 'none';
    document.getElementById('appointmentType').style.display = 'none';
    document.getElementById('doctorsSection').style.display = 'none';
    document.getElementById('noAvailability').style.display = 'none';
    document.getElementById('communitySection').style.display = 'none';
    document.getElementById('backBtn').style.display = 'none';

    // Show hero
    document.getElementById('heroSection').style.display = 'block';

    // Clear selections
    document.querySelectorAll('.specialist-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    // Clear form
    document.getElementById('patientName').value = '';
    document.getElementById('patientPhone').value = '';
    document.getElementById('patientQID').value = '';
    document.getElementById('preferredTime').value = '';
    document.getElementById('patientMessage').value = '';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Chatbot Functions
function toggleChatbot() {
    const chatWindow = document.getElementById('chatbotWindow');
    chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
    
    if (chatWindow.style.display === 'flex') {
        document.getElementById('chatInput').focus();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addChatMessage(message, 'user');
        input.value = '';
        
        // Show typing indicator
        setTimeout(() => {
            showTypingIndicator();
            
            // Simulate bot response
            setTimeout(() => {
                removeTypingIndicator();
                respondToMessage(message);
            }, 1500);
        }, 500);
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function addChatMessage(message, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.innerHTML = `<div class="message-bubble">${message}</div>`;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="message-bubble">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function respondToMessage(message) {
    const lowerMessage = message.toLowerCase();
    let response = '';

    if (currentLanguage === 'en') {
        if (lowerMessage.includes('book') || lowerMessage.includes('appointment')) {
            response = '📅 I can help you book an appointment! Please click the "📹 Meet the Geriatricians" button at the top to select your specialist and choose a time slot.';
        } else if (lowerMessage.includes('community') || lowerMessage.includes('question') || lowerMessage.includes('ask')) {
            response = '💬 You can ask questions in our Community Forum! Click "Community & Ask Questions" button to post your question. Our expert physicians answer all questions within 24 hours.';
        } else if (lowerMessage.includes('specialist') || lowerMessage.includes('doctor')) {
            response = '👨‍⚕️ We have various specialists available:\n• Geriatricians\n• Geriatric Psychiatrists\n• Memory Physicians\n• General Physicians\n• Dieticians\n• Physiotherapists (PT)\n• Occupational Therapists (OT)\n• Psychologists\n\nWho would you like to see?';
        } else if (lowerMessage.includes('hour') || lowerMessage.includes('time') || lowerMessage.includes('when')) {
            response = '🕐 Our virtual consultation service is available 24/7! You can book appointments anytime. Most specialists have slots between 8:00 AM and 6:00 PM, seven days a week.';
        } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
            response = '🚨 For medical emergencies, please call 999 immediately!\n\nFor urgent but non-emergency consultations, you can book a same-day virtual appointment with our general physicians.';
        } else {
            response = 'I\'m here to help! You can ask me about:\n• Booking appointments\n• Community forum and asking health questions\n• Available specialists\n• Working hours\n• Emergency information\n\nWhat would you like to know?';
        }
    } else {
        if (lowerMessage.includes('حجز') || lowerMessage.includes('موعد')) {
            response = '📅 يمكنني مساعدتك في حجز موعد! يرجى النقر على زر "📹 قابل أطباء الشيخوخة" في الأعلى لاختيار أخصائيك واختيار الوقت المناسب.';
        } else if (lowerMessage.includes('مجتمع') || lowerMessage.includes('سؤال') || lowerMessage.includes('أسئلة')) {
            response = '💬 يمكنك طرح الأسئلة في منتدى المجتمع! انقر على زر "المجتمع واطرح الأسئلة" لنشر سؤالك. يجيب أطباؤنا الخبراء على جميع الأسئلة خلال 24 ساعة.';
        } else if (lowerMessage.includes('أخصائي') || lowerMessage.includes('طبيب') || lowerMessage.includes('دكتور')) {
            response = '👨‍⚕️ لدينا أخصائيون متنوعون متاحون:\n• أطباء الشيخوخة\n• الأطباء النفسيين للمسنين\n• أطباء الذاكرة\n• الأطباء العامون\n• أخصائيو التغذية\n• أخصائيو العلاج الطبيعي\n• أخصائيو العلاج الوظيفي\n• علماء النفس\n\nمن تريد أن تقابل؟';
        } else {
            response = 'أنا هنا للمساعدة! يمكنك أن تسألني عن:\n• حجز المواعيد\n• منتدى المجتمع وطرح الأسئلة الصحية\n• الأخصائيين المتاحين\n• ساعات العمل\n• معلومات الطوارئ\n\nماذا تريد أن تعرف؟';
        }
    }

    addChatMessage(response, 'bot');
}

function sendQuickMessage(type) {
    let message = '';
    
    if (currentLanguage === 'en') {
        switch(type) {
            case 'book':
                message = 'I want to book an appointment';
                break;
            case 'specialists':
                message = 'Show me available specialists';
                break;
            case 'community':
                message = 'How do I ask a health question?';
                break;
            case 'emergency':
                message = 'What should I do in an emergency?';
                break;
        }
    } else {
        switch(type) {
            case 'book':
                message = 'أريد حجز موعد';
                break;
            case 'specialists':
                message = 'أرني الأخصائيين المتاحين';
                break;
            case 'community':
                message = 'كيف أطرح سؤالاً صحياً؟';
                break;
            case 'emergency':
                message = 'ماذا يجب أن أفعل في حالة الطوارئ؟';
                break;
        }
    }

    addChatMessage(message, 'user');
    
    setTimeout(() => {
        showTypingIndicator();
        
        setTimeout(() => {
            removeTypingIndicator();
            respondToMessage(message);
        }, 1500);
    }, 500);
}

// Initialize on page load
window.addEventListener('load', () => {
    console.log('Geriatric Virtual Care Portal with Community Forum Loaded! 🏥💬');
});