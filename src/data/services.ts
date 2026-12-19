import type { BlogArticle, FaqItem, TrainingCourse } from '../types';

export const TRAINING_COURSES: TrainingCourse[] = [
  {
    id: 'tr-1',
    slug: 'manipulation-extincteurs',
    title: 'Manipulation des Extincteurs & Première Intervention',
    titleAr: 'التدريب على استخدام طفايات الحريق والتدخل الأولي',
    duration: 'Demi-journée (3h30)',
    audience: 'Tous collaborateurs, agents de sécurité, équipes d’étage',
    audienceAr: 'جميع الموظفين وأعوان الأمن وفرق الطوارئ',
    maxParticipants: 15,
    pricePerGroupHT: 2800,
    certification: 'Attestation de formation nominative + Registre de sécurité',
    objectives: [
      'Comprendre le triangle du feu et les classes de feux (A, B, C, E, F)',
      'Choisir l’agent extincteur adapté (Poudre ABC, CO2, Eau + additif)',
      'Exercices pratiques d’extinction sur feu réel avec bac écologique',
    ],
    objectivesAr: [
      'فهم مثلث النار وفئات الحرائق المختلفة',
      'اختيار الطفاية المناسبة لكل نوع حريق',
      'تطبيق عملي لإطفاء حريق حقيقي بأمان',
    ],
  },
  {
    id: 'tr-2',
    slug: 'evacuation-incendie',
    title: 'Évacuation Incendie — Guides-Files & Serre-Files',
    titleAr: 'التدريب على الإخلاء — قادة المسارات وتنظيم الخروج الآمن',
    duration: 'Demi-journée (4h)',
    audience: 'Guides-files, serre-files, responsables HSE et encadrement',
    audienceAr: 'مسؤولو الإخلاء ومشرفو السلامة والمديرون',
    maxParticipants: 20,
    pricePerGroupHT: 3400,
    certification: 'Attestation Évacuation + Rapport d’exercice chronométré',
    objectives: [
      'Maîtriser les consignes d’alerte et le déclenchement de l’alarme',
      'Assurer le balayage des locaux et la gestion des personnes à mobilité réduite',
      'Simulation complète d’évacuation vers le point de rassemblement',
    ],
    objectivesAr: [
      'إتقان إجراءات الإنذار وتنظيم خروج الموظفين',
      'التحقق من إخلاء جميع الغرف ومرافقة ذوي الاحتياجات',
      'محاكاة عملية شاملة للإخلاء نحو نقطة التجمع',
    ],
  },
  {
    id: 'tr-3',
    slug: 'equipier-premiere-intervention-epi',
    title: 'Équipier de Première Intervention (EPI)',
    titleAr: 'تكوين فريق التدخل الأولي (EPI)',
    duration: '1 journée complète (7h)',
    audience: 'Équipe interne dédiée à la sécurité incendie en entreprise/usine',
    audienceAr: 'الفريق الداخلي المكلف بالسلامة داخل الشركة أو المصنع',
    maxParticipants: 12,
    pricePerGroupHT: 4900,
    certification: 'Certificat EPI agréé + Livret technique',
    objectives: [
      'Attaque rapide d’un départ de feu sur extincteur et RIA',
      'Reconnaissance des systèmes de détection et coupures d’urgence',
      'Coordination avec les secours extérieurs (Protection Civile)',
    ],
    objectivesAr: [
      'التدخل السريع باستخدام الطفايات وحنفيات الحريق RIA',
      'التعرف على أنظمة الكشف ونقاط قطع الكهرباء والغاز',
      'التنسيق الفعال مع فرق الوقاية المدنية',
    ],
  },
  {
    id: 'tr-4',
    slug: 'sauveteur-secouriste-travail-sst',
    title: 'Sauveteur Secouriste du Travail (S.S.T)',
    titleAr: 'المسعف المنقذ في مكان العمل (S.S.T)',
    duration: '2 jours (14h)',
    audience: 'Personnel d’atelier, chantier, hôtellerie et tertiaire',
    audienceAr: 'العاملون في الورشات والمصانع والفنادق والمكاتب',
    maxParticipants: 10,
    pricePerGroupHT: 6500,
    certification: 'Carte S.S.T officielle + Validation gestes qui sauvent',
    objectives: [
      'Protéger, examiner, faire alerter et secourir une victime',
      'Maîtriser la PLS, compression d’hémorragie, massage cardiaque & DAE',
      'Contribuer à la prévention des risques professionnels sur site',
    ],
    objectivesAr: [
      'حماية المصاب وفحصه وطلب الإسعاف وتقديم المساعدة الأولية',
      'إتقان وضعية الإفاقة والإنعاش القلبي الرئوي واستعمال جهاز الصدمات',
      'المساهمة في الوقاية من مخاطر العمل داخل المنشأة',
    ],
  },
];

export const MAINTENANCE_SCHEDULE = [
  {
    period: 'Tous les 3 mois',
    periodAr: 'كل 3 أشهر',
    title: 'Vérification visuelle trimestrielle',
    titleAr: 'فحص بصري ربع سنوي',
    details:
      'Contrôle de l’accessibilité, présence de la goupille de sécurité, lisibilité des étiquettes, aiguille du manomètre en zone verte et état du flexible.',
    detailsAr:
      'التحقق من سهولة الوصول للطفاية، سلامة دبوس الأمان، وضوح الملصق، ومؤشر الضغط في المنطقة الخضراء.',
  },
  {
    period: 'Chaque année',
    periodAr: 'سنوياً',
    title: 'Inspection annuelle (NM 21.9.015)',
    titleAr: 'فحص سنوي (NM 21.9.015)',
    details:
      'Contrôle complet par technicien agréé : pesée CO2, vérification pression/cartouche, graissage des joints, étiquette de suivi datée et mise à jour du registre de sécurité.',
    detailsAr:
      'فحص شامل من طرف تقني مختص: وزن أسطوانة CO2، فحص الضغط، تشحيم الحلقات وتحديث سجل السلامة.',
  },
  {
    period: 'Tous les 5 ans',
    periodAr: 'كل 5 سنوات',
    title: 'Recharge & révision approfondie',
    titleAr: 'إعادة التعبئة والمراجعة المعمقة',
    details:
      'Remplacement de l’agent extincteur (eau + additif / poudre selon état), contrôle interne de la cuve et remplacement des joints d’étanchéité.',
    detailsAr:
      'استبدال مادة الإطفاء وفحص الخزان الداخلي وتغيير حشوات الإحكام.',
  },
  {
    period: 'À 10 ans (Atelier)',
    periodAr: 'عند 10 سنوات (في الورشة)',
    title: 'Épreuve hydraulique / Révision décennale',
    titleAr: 'الاختبار الهيدروليكي والمراجعة العشرية',
    details:
      'Démontage complet en atelier, test de résistance sous pression hydraulique des bouteilles CO2 et réservoirs haute pression, poinçonnage officiel.',
    detailsAr:
      'تفكيك كامل في الورشة وإجراء اختبار الضغط الهيدروليكي للأسطوانات مع الختم الرسمي.',
  },
];
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Réglementation Maroc',
    question: 'Quelles normes régissent les extincteurs au Maroc ?',
    questionAr: 'ما هي المعايير المنظمة لطفايات الحريق في المغرب؟',
    answer:
      'Au Maroc, les extincteurs portatifs et mobiles doivent répondre aux normes marocaines NM 21.9.013 (extincteurs à eau et poudre), NM 21.9.014 (extincteurs CO2) et NM 21.9.015 (installation et maintenance). Les extincteurs portatifs sont testés selon la norme européenne EN3.',
    answerAr:
      'في المغرب، تخضع طفايات الحريق للمعايير المغربية NM 21.9.013 و NM 21.9.014 و NM 21.9.015، وتُختبر الطفايات المحمولة وفق المعيار الأوروبي EN3.',
  },
  {
    id: 'faq-2',
    category: 'Réglementation Maroc',
    question: 'À quelle fréquence la maintenance des extincteurs est-elle obligatoire ?',
    questionAr: 'كم مرة يجب إجراء الصيانة الإلزامية لطفايات الحريق؟',
    answer:
      'Un contrôle visuel interne est recommandé tous les 3 mois, et une vérification complète annuelle par une société agréée est obligatoire pour la validité de votre attestation de conformité (assurance, inspection du travail, Protection Civile).',
    answerAr:
      'يوصى بفحص بصري كل 3 أشهر، بينما الفحص السنوي الشامل من طرف شركة معتمدة إلزامي للحفاظ على صلاحية شهادة المطابقة.',
  },
  {
    id: 'faq-3',
    category: 'Choix du matériel',
    question: 'Quelle différence entre Poudre ABC, Eau Pulvérisée et CO2 ?',
    questionAr: 'ما الفرق بين طفاية البودرة ABC والماء المرشوش و CO2؟',
    answer:
      'La Poudre ABC est polyvalente (solides, liquides, gaz) mais laisse une poussière fine. L’Eau Pulvérisée avec additif est idéale pour bureaux et hôtels sans salir les équipements. Le CO2 est un gaz propre indispensable pour les armoires électriques, ordinateurs et cuisines.',
    answerAr:
      'البودرة ABC متعددة الاستخدامات، الماء المرشوش مثالي للمكاتب والفنادق بدون أتربة، بينما غاز CO2 نظيف وضروري للأجهزة الكهربائية وغرف الخوادم.',
  },
  {
    id: 'faq-4',
    category: 'Livraison & Paiement',
    question: 'Livrez-vous partout au Maroc et quels sont les modes de paiement ?',
    questionAr: 'هل توصلون إلى جميع مدن المغرب وما هي طرق الدفع؟',
    answer:
      'Nous livrons à Meknès et dans toutes les villes du Maroc. Les délais, les frais de livraison et le mode de paiement sont confirmés dans le devis. Une facture est fournie avec chaque commande.',
    answerAr:
      'نوصل إلى مكناس وجميع مدن المغرب. تُؤكَّد مدة التوصيل ومصاريفه وطريقة الدفع في عرض السعر، وتُسلَّم فاتورة مع كل طلب.',
  },
  {
    id: 'faq-5',
    category: 'Devis & Installation',
    question: 'Fournissez-vous l’attestation de conformité pour les autorisations d’ouverture ?',
    questionAr: 'هل توفرون شهادة المطابقة اللازمة لرخص الاستغلال والفتح؟',
    answer:
      'Oui. Pour toute installation neuve ou contrat de maintenance annuelle, nous remettons une attestation de vérification/pose et le registre de sécurité incendie.',
    answerAr:
      'نعم، عند كل تركيب جديد أو عقد صيانة سنوي نسلم شهادة التركيب والمراقبة وسجل السلامة.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    title: 'Combien d’extincteurs installer selon la surface de votre local au Maroc ?',
    titleAr: 'كم عدد طفايات الحريق المطلوبة حسب مساحة مقرك في المغرب؟',
    date: '04 Décembre 2026',
    readTime: '4 min',
    tag: 'Normes NM 21.9.015',
    excerpt:
      'La règle de base prévoit au minimum 1 appareil de 6 kg/6 L pour 200 m² de surface ou fraction, complété selon les risques électriques et par niveau.',
    excerptAr:
      'تنص القاعدة الأساسية على طفاية واحدة بسعة 6 كغ أو 6 لتر لكل 200 متر مربع كحد أدنى مع مراعاة المخاطر الكهربائية والطوابق.',
    content: [
      'Conformément aux référentiels appliqués au Maroc (NM 21.9.015 et règles de la Protection Civile), chaque niveau d’un bâtiment doit disposer d’au moins un extincteur portatif de base (6 kg Poudre ABC ou 6 L Eau Pulvérisée + Additif) par tranche de 200 m².',
      'La distance maximale à parcourir pour atteindre un extincteur ne doit pas dépasser 15 mètres. En présence de tableaux électriques (TGBT) ou de salles informatiques, un extincteur CO2 de 2 kg ou 5 kg doit impérativement être positionné à moins de 5 mètres du risque.',
      'Les extincteurs doivent être accrochés à un support mural de sorte que la poignée de portage se trouve à environ 1,20 m du sol, accompagnés d’un panneau de signalisation visible.',
    ],
  },
  {
    id: 'art-2',
    title: 'Pourquoi protéger vos salles serveurs avec un système FM-200 ?',
    titleAr: 'لماذا يجب حماية غرف الخوادم بنظام الإطفاء التلقائي FM-200؟',
    date: '22 Novembre 2026',
    readTime: '5 min',
    tag: 'Data Center & IT',
    excerpt:
      'Contrairement à la poudre ou à l’eau, le gaz propre FM-200 éteint le feu en moins de 10 secondes sans endommager l’électronique.',
    excerptAr:
      'على عكس الماء والبودرة، يخمد غاز FM-200 النيران في أقل من 10 ثوانٍ دون إتلاف الأجهزة الإلكترونية.',
    content: [
      'Un départ de feu dans un local informatique ou un TGBT peut paralyser l’activité d’une entreprise en quelques minutes. L’utilisation d’eau ou de poudre ABC dans une baie serveur détruit irrémédiablement les cartes mères et disques de stockage.',
      'Le système automatique FM-200 (HFC-227ea) fonctionne par absorption thermique et rupture chimique de la réaction de combustion, sans réduire le taux d’oxygène à un niveau dangereux pour le personnel présent.',
    ],
  },
  {
    id: 'art-3',
    title: 'R.I.A (DN25, DN33, DN45) : comment choisir le bon diamètre ?',
    titleAr: 'حنفيات الحريق المسلحة RIA: كيف تختار القطر المناسب؟',
    date: '10 Novembre 2026',
    readTime: '3 min',
    tag: 'Équipement Hydraulique',
    excerpt:
      'Du bureau tertiaire à l’entrepôt industriel classé, le diamètre du RIA conditionne le débit d’eau et la portée du jet.',
    excerptAr:
      'من المكاتب الإدارية إلى المستودعات الصناعية، يحدد قطر RIA تدفق المياه ومدى الرش.',
    content: [
      'Le RIA DN25 est recommandé pour les risques courants (bureaux, hôtels, écoles, commerces) avec un débit d’environ 40 L/min.',
      'Le RIA DN33 équipe les entrepôts industriels, ateliers et parkings nécessitant un débit supérieur (jusqu’à 90 L/min), tandis que le DN45 est réservé aux risques spéciaux à fort potentiel calorifique.',
    ],
  },
];
