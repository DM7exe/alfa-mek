/**
 * Knowledge base for the FAQ chat (bot above the WhatsApp button).
 * Each entry holds keywords in French, Arabic and Darija (Arabic + Latin script).
 * Answers are written in three languages: fr, ar (standard Arabic), da (Darija).
 */

export type BotLang = 'fr' | 'ar' | 'da';

export interface FaqEntry {
  id: string;
  keys: string[];
  q: Record<BotLang, string>;
  a: Record<BotLang, string>;
}

export const BOT_LANGS: { id: BotLang; label: string }[] = [
  { id: 'fr', label: 'FR' },
  { id: 'ar', label: 'العربية' },
  { id: 'da', label: 'الدارجة' },
];

export const WELCOME: Record<BotLang, string> = {
  fr: 'Bonjour 👋 Je suis l’assistant ALFA MEK. Posez votre question sur les extincteurs : prix, normes, livraison, maintenance. Je réponds en français, en arabe et en darija.',
  ar: 'مرحباً 👋 أنا مساعد ALFA MEK. اسألني عن طفايات الحريق: الأثمنة، المعايير، التوصيل، الصيانة. أجاوبك بالعربية والفرنسية والدارجة.',
  da: 'السلام 👋 أنا مساعد ALFA MEK. سولني على الطفايات: الثمن، المعايير، التوصيل، الصيانة. كنجاوبك بالدارجة، بالعربية وبالفرنسية.',
};

export const FALLBACK: Record<BotLang, string> = {
  fr: 'Je n’ai pas la réponse exacte. Essayez : prix, devis, livraison, normes, choix, maintenance, recharge, installation, formation. Sinon écrivez sur WhatsApp : un conseiller ALFA MEK vous répond.',
  ar: 'لا أملك جواباً دقيقاً. جرب: الأثمنة، عرض السعر، التوصيل، المعايير، الاختيار، الصيانة، إعادة الشحن، التركيب، التكوين. وإلا راسلنا على واتساب: مستشار ALFA MEK يجيبك.',
  da: 'ما عنديش الجواب الدقيق. جرب: الثمن، عرض السعر، التوصيل، المعايير، الاختيار، الصيانة، إعادة الشحن، التركيب، التكوين. وإلا صيفط لينا فواتساب: مستشار ALFA MEK يجاوبك.',
};

export const CHIP_IDS = ['prix', 'livraison', 'difference', 'maintenance', 'choix'];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'greet',
    keys: ['bonjour', 'bonsoir', 'salut', 'salam', 'salamo', 'hello', 'مرحبا', 'السلام', 'اهلا', 'أهلا', 'sbah', 'labas', 'كيف داير'],
    q: { fr: 'Bonjour', ar: 'مرحباً', da: 'السلام' },
    a: {
      fr: 'Bonjour 👋 Comment puis-je vous aider ? Je réponds sur les extincteurs, les normes marocaines, la livraison et la maintenance.',
      ar: 'مرحباً 👋 كيف أساعدك؟ أجاوبك عن طفايات الحريق والمعايير المغربية والتوصيل والصيانة.',
      da: 'السلام 👋 كيفاش نعاونك؟ سولني على الطفايات، المعايير المغربية، التوصيل ولا الصيانة.',
    },
  },
  {
    id: 'prix',
    keys: [
      'prix', 'tarif', 'combien', 'cout', 'thaman', 'taman', 'bch7al', 'bchhal', 'ch7al', 'chhal', 'bech7al',
      'ثمن', 'بشحال', 'شحال', 'سعر', 'الأثمنة', 'الاثمنة', 'السعر',
    ],
    q: { fr: 'Quels sont les prix ?', ar: 'ما هي الأثمنة؟', da: 'بشحال الطفايات؟' },
    a: {
      fr: 'Les prix commencent à 249 MAD HT (extincteur eau pulvérisée 6 L) et montent jusqu’à 6 900 MAD HT (poteau d’incendie DN100). Le prix de chaque produit est sur sa page, avec le prix TTC. Pour une quantité, demandez un devis.',
      ar: 'تبدأ الأثمنة من 249 درهماً بدون ضريبة (طفاية ماء مرشوش 6 لتر) وتصل إلى 6900 درهم بدون ضريبة (فوهة إطفاء DN100). ثمن كل منتج موجود في صفحته مع الثمن شامل الضريبة. للكميات، اطلب عرض سعر.',
      da: 'الثمن كايبدا من 249 درهم بلا ضريبة (طفاية ماء 6 لتر) حتى 6900 درهم بلا ضريبة (فوهة DN100). ثمن كل منتج كاين فصفحتو مع الثمن مع الضريبة. إلا بغيتي كمية، طلب عرض سعر.',
    },
  },
  {
    id: 'devis',
    keys: ['devis', 'عرض سعر', 'عرض السعر', 'طلب عرض', 'devis volume', 'b2b'],
    q: { fr: 'Demander un devis', ar: 'طلب عرض سعر', da: 'بغيت عرض سعر' },
    a: {
      fr: 'Cliquez sur « Devis volume (B2B) » sur la page du produit, ou sur « Devis gratuit » en haut du site. Remplissez le formulaire : nous envoyons le devis par email.',
      ar: 'اضغط على « طلب سعر بالكمية » في صفحة المنتج، أو على « عرض سعر مجاني » في أعلى الموقع. املأ الاستمارة وسنرسل لك العرض بالبريد الإلكتروني.',
      da: 'كليكي على « طلب سعر بالكمية » فصفحة المنتج، ولا على « عرض سعر مجاني » فوق فالسيت. عمّر الاستمارة وحنا كنصيفطو ليك العرض بالإيميل.',
    },
  },
  {
    id: 'livraison',
    keys: ['livraison', 'livrer', 'livrez', 'delai', 'توصيل', 'التوصيل', 'تسليم', 'nwaslo', 'شحن', 'ville', 'villes', 'casablanca', 'rabat', 'tanger', 'marrakech', 'agadir', 'fes', 'oujda', 'nador', 'el jadida', 'tetouan', 'dakhla', 'laayoune', 'mohammedia', 'kenitra', 'نادر', 'الجديدة', 'تطوان', 'الداخلة', 'العيون', 'المحمدية', 'القنيطرة', 'zone', 'waqt', 'fin', 'متى', 'أين', 'combien de temps', 'شحال من وقت', 'waqt'],
    q: { fr: 'Livraison et délais ?', ar: 'التوصيل والمدة؟', da: 'كيفاش التوصيل؟' },
    a: {
      fr: 'Nous livrons à Meknès et dans toutes les villes du Maroc. Le délai et les frais de livraison sont confirmés dans le devis. Une facture est fournie avec chaque commande.',
      ar: 'نوصل إلى مكناس وجميع مدن المغرب. تُؤكَّد مدة التوصيل ومصاريفه في عرض السعر. وتُسلَّم فاتورة مع كل طلب.',
      da: 'كنوصلو فمكناس وفجميع مدن المغرب. المدة ومصاريف التوصيل كيتأكدو فعرض السعر. والفاتورة كتجي مع كل طلب.',
    },
  },
  {
    id: 'paiement',
    keys: ['paiement', 'payer', 'paye', 'virement', 'espece', 'cash', 'الدفع', 'أداء', 'خلاص', 'khlass', 'nkhalles', 'carte', 'cheque', 'البطاقة', 'شيك'],
    q: { fr: 'Modes de paiement', ar: 'طرق الدفع', da: 'كيفاش نخلص؟' },
    a: {
      fr: 'Le mode de paiement est fixé dans le devis, selon la commande et la ville. Écrivez-nous sur WhatsApp pour le détail.',
      ar: 'طريقة الدفع تُحدَّد في عرض السعر حسب الطلب والمدينة. راسلنا على واتساب للتفاصيل.',
      da: 'طريقة الخلاص كتحدد فعرض السعر حسب الطلب والمدينة. صيفط لينا فواتساب على التفاصيل.',
    },
  },
  {
    id: 'facture',
    keys: ['facture', 'فاتورة', 'tva', 'الضريبة', 'prix ht', 'ttc', 'hors taxe', 'شامل الضريبة'],
    q: { fr: 'Facture et TVA', ar: 'الفاتورة والضريبة', da: 'الفاتورة والضريبة' },
    a: {
      fr: 'Chaque commande est livrée avec une facture. Les prix affichés sont HT ; le prix TTC (TVA 20 %) est indiqué sur la page de chaque produit.',
      ar: 'تُسلَّم فاتورة مع كل طلب. الأثمنة المعروضة بدون ضريبة، والثمن شامل الضريبة (20%) مذكور في صفحة كل منتج.',
      da: 'كل طلب كيجي مع فاتورة. الأثمنة اللي كاينة بلا ضريبة، والثمن مع الضريبة (20%) مكتوب فصفحة كل منتج.',
    },
  },
  {
    id: 'normes',
    keys: ['norme', 'normes', 'conformite', 'conforme', 'معيار', 'المعايير', 'شهادة مطابقة', 'nm 21', 'protection civile', 'الوقاية المدنية'],
    q: { fr: 'Quelles normes au Maroc ?', ar: 'ما هي المعايير المغربية؟', da: 'شنو هي المعايير؟' },
    a: {
      fr: 'Au Maroc : NM 21.9.013 (eau et poudre), NM 21.9.014 (CO2) et NM 21.9.015 (installation et maintenance). Les portatifs sont testés selon EN3.',
      ar: 'في المغرب: NM 21.9.013 (الماء والبودرة)، NM 21.9.014 (ثاني أكسيد الكربون) و NM 21.9.015 (التركيب والصيانة). الطفايات المحمولة تُختبر وفق EN3.',
      da: 'فالمغرب: NM 21.9.013 (الماء والبودرة)، NM 21.9.014 (CO2) و NM 21.9.015 (التركيب والصيانة). الطفايات المحمولة كتختبر وفق EN3.',
    },
  },
  {
    id: 'choix',
    keys: ['bureau', 'bureaux', 'magasin', 'commerce', 'مكتب', 'المكتب', 'محل', 'مقهى', 'any extincteur', 'ach nakhod', 'شنو ناخد'],
    q: { fr: 'Quel extincteur pour un bureau ?', ar: 'أي طفاية لمكتب؟', da: 'شنو ناخد لمكتب؟' },
    a: {
      fr: 'Pour un bureau, un magasin ou un hôtel : extincteur poudre ABC 6 kg (250 MAD HT) ou eau pulvérisée 6 L (249 MAD HT). L’eau ne laisse pas de poussière sur le matériel.',
      ar: 'للمكتب أو المحل أو الفندق: طفاية بودرة ABC 6 كغ (250 درهم بدون ضريبة) أو ماء مرشوش 6 لتر (249 درهم بدون ضريبة). الماء لا يترك غباراً على الأجهزة.',
      da: 'للمكتب ولا المحل ولا الفندق: طفاية بودرة ABC 6 كغ (250 درهم بلا ضريبة) ولا ماء مرشوش 6 لتر (249 درهم بلا ضريبة). الماء ما كيخليش الغبار على الأجهزة.',
    },
  },
  {
    id: 'difference',
    keys: ['difference', 'الفرق', 'فرق', 'poudre ou eau', 'co2 ou', 'ach kayferre9', 'شنو الفرق', 'quelle difference', 'poudre wala ma', 'poudre wala', 'ou eau'],
    q: { fr: 'Poudre, eau ou CO2 ?', ar: 'الفرق بين البودرة والماء و CO2', da: 'شنو الفرق بين البودرة والماء و CO2؟' },
    a: {
      fr: 'Poudre ABC : polyvalente (solides, liquides, gaz) mais laisse une poussière fine. Eau pulvérisée + additif : idéale pour bureaux et hôtels, sans salir. CO2 : gaz propre pour armoires électriques et serveurs.',
      ar: 'البودرة ABC: متعددة الاستخدامات (مواد صلبة، سوائل، غازات) لكن تترك غباراً. الماء المرشوش مع المضاف: مثالي للمكاتب والفنادق دون أوساخ. CO2: غاز نظيف للوحات الكهربائية والخوادم.',
      da: 'البودرة ABC: كتصلح لكلشي (مواد صلبة، سوائل، غازات) ولكن كتخلي الغبار. الماء المرشوش مع المضاف: مزيان للمكاتب والفنادق بلا أوساخ. CO2: غاز نقي للوحات الكهربائية والخوادم.',
    },
  },
  {
    id: 'quantite',
    keys: ['combien d extincteur', 'nombre d extincteur', 'quantite', '200 m', 'surface', 'كم عدد', 'شحال من طفاية', 'كم طفاية', 'شحال كنحتاج', 'shhal men tfaia', 'shhal men', 'shhal mn tfaia', 'shhal mn', 'chhal men tfaia', 'chhal men', 'chhal mn tfaia', 'chhal mn', 'surface'],
    q: { fr: 'Combien d’extincteurs ?', ar: 'كم عدد الطفايات؟', da: 'شحال من طفاية كنحتاج؟' },
    a: {
      fr: 'La règle de base : au minimum 1 appareil de 6 kg ou 6 L pour 200 m² de surface, et par niveau. Ajoutez des appareils près des risques électriques et des stockages. Le simulateur du site calcule le nombre selon votre surface.',
      ar: 'القاعدة الأساسية: طفاية واحدة على الأقل بسعة 6 كغ أو 6 لتر لكل 200 م² ولكل طابق. أضف طفايات قرب المخاطر الكهربائية والمخازن. حاسبة الموقع تحسب العدد حسب المساحة.',
      da: 'القاعدة: طفاية وحدة على الأقل 6 كغ ولا 6 لتر لكل 200 م² ولكل طابق. زيد الطفايات حد المخاطر الكهربائية والمخازن. الحاسبة فالسيت كتحسب العدد حسب المساحة.',
    },
  },
  {
    id: 'maintenance',
    keys: ['maintenance', 'entretien', 'controle', 'verification', 'صيانة', 'مراقبة', 'فحص'],
    q: { fr: 'Fréquence de maintenance ?', ar: 'كم مرة الصيانة؟', da: 'شحال من مرة الصيانة؟' },
    a: {
      fr: 'Contrôle visuel conseillé tous les 3 mois, et vérification complète annuelle par une société agréée. Sans elle, l’attestation de conformité n’est plus valable.',
      ar: 'يُنصح بفحص بصري كل 3 أشهر، وفحص شامل سنوي من طرف شركة معتمدة. بدونه تصبح شهادة المطابقة غير صالحة.',
      da: 'الفحص البصري كل 3 أشهر، والفحص الشامل سنوياً من طرف شركة معتمدة. بلا هادشي شهادة المطابقة ما كتبقاش صالحة.',
    },
  },
  {
    id: 'recharge',
    keys: ['recharge', 'recharger', 'remplissage', 'اعادة الشحن', 'إعادة الشحن', 'نعاود نشحن', 'sh7an'],
    q: { fr: 'Recharge d’un extincteur', ar: 'إعادة شحن الطفاية', da: 'إعادة شحن الطفاية' },
    a: {
      fr: 'La recharge se fait quand le manomètre est dans le rouge ou après usage. Nous rechargeons poudre, eau + additif et CO2. Écrivez-nous sur WhatsApp avec le modèle et la contenance.',
      ar: 'يُعاد الشحن عندما يكون مقياس الضغط في الأحمر أو بعد الاستخدام. نشحن البودرة والماء مع المضاف و CO2. راسلنا على واتساب مع الطراز والسعة.',
      da: 'كنعاودو الشحن ملي لمونومتر كيكون فالحمر ولا من بعد الاستعمال. كنشحنو البودرة، الماء مع المضاف و CO2. صيفط لينا فواتساب الطراز والسعة.',
    },
  },
  {
    id: 'decennale',
    keys: ['10 ans', 'decennale', 'décennale', 'epreuve', 'هيدروليك', 'عشرية', 'الاختبار'],
    q: { fr: 'Épreuve à 10 ans', ar: 'الاختبار العشري', da: 'الاختبار العشري' },
    a: {
      fr: 'À 10 ans, les bouteilles CO2 et les réservoirs haute pression passent une épreuve hydraulique en atelier, avec poinçonnage officiel. Prévoyez cette révision dans votre budget maintenance.',
      ar: 'عند 10 سنوات، تخضع أسطوانات CO2 والخزانات عالية الضغط لاختبار هيدروليكي في الورشة مع ختم رسمي. ضع هذه المراجعة في ميزانية الصيانة.',
      da: 'ف 10 سنين، أسطوانات CO2 والخزانات عالية الضغط كيدوزو اختبار هيدروليكي فالورشة مع ختم رسمي. حط هاد المراجعة فميزانية الصيانة.',
    },
  },
  {
    id: 'classes',
    keys: ['classe a', 'classe b', 'classe c', 'classe e', 'classe f', 'classes de feu', 'classe', 'classes', 'فئة', 'فئات', 'classe de feu', 'فئات الحرائق', 'feu'],
    q: { fr: 'Classes de feu A B C E F', ar: 'فئات الحرائق', da: 'فئات الحرائق' },
    a: {
      fr: 'A : solides (bois, papier, tissu). B : liquides (essence, solvants). C : gaz. E : équipements électriques. F : huiles de cuisson. Nos extincteurs indiquent leurs classes sur chaque fiche produit.',
      ar: 'A: مواد صلبة (خشب، ورق، قماش). B: سوائل (بنزين، مذيبات). C: غازات. E: تجهيزات كهربائية. F: زيوت الطهي. فئات كل طفاية مذكورة في صفحة المنتج.',
      da: 'A: مواد صلبة (خشب، ورق، قماش). B: سوائل (بنزين، مذيبات). C: غازات. E: تجهيزات كهربائية. F: زيوت الطبخ. فئات كل طفاية مكتوبة فصفحة المنتج.',
    },
  },
  {
    id: 'co2',
    keys: ['co2', 'ثاني أكسيد', 'electrique', 'armoire electrique', 'serveur', 'كهرباء', 'الكهرباء', 'خوادم', 'tableau'],
    q: { fr: 'Extincteur CO2 ?', ar: 'طفاية CO2', da: 'طفاية CO2' },
    a: {
      fr: 'Le CO2 est un gaz propre : il ne laisse aucun résidu. Il protège les armoires électriques, les serveurs et les laboratoires. Modèles : CO2 2 kg (374 MAD HT) et CO2 5 kg (680 MAD HT).',
      ar: 'CO2 غاز نظيف لا يترك أي بقايا. يحمي اللوحات الكهربائية والخوادم والمختبرات. الطرازات: CO2 2 كغ (374 درهماً) و CO2 5 كغ (680 درهماً) بدون ضريبة.',
      da: 'CO2 غاز نقي ما كيخليش بقايا. كيحمي اللوحات الكهربائية، الخوادم والمختبرات. الطرازات: CO2 2 كغ (374 درهم) و CO2 5 كغ (680 درهم) بلا ضريبة.',
    },
  },
  {
    id: 'cuisine',
    keys: ['cuisine', 'huile', 'friture', 'مطبخ', 'الزيت', 'المطبخ', 'شحوم'],
    q: { fr: 'Cuisine et huile', ar: 'المطبخ والزيوت', da: 'المطبخ والزيوت' },
    a: {
      fr: 'Les feux d’huile (classe F) ne s’éteignent pas avec de l’eau. Notre catalogue ne contient pas d’extincteur classe F : contactez-nous, nous cherchons la solution adaptée à votre cuisine.',
      ar: 'حرائق الزيت (فئة F) لا تُطفأ بالماء. لا يتوفر كتالوجنا على طفاية فئة F: اتصل بنا لنبحث عن الحل المناسب لمطبخك.',
      da: 'نار الزيت (فئة F) ما كتطفيش بالماء. الكاطالوغ ديالنا ما فيهش طفاية فئة F: تواصل معانا ونقلبو ليك على الحل المناسب لمطبخك.',
    },
  },
  {
    id: 'voiture',
    keys: ['voiture', 'auto', 'car kit', 'سيارة', 'السيارة', 'tomobil'],
    q: { fr: 'Extincteur pour voiture', ar: 'طفاية للسيارة', da: 'طفاية للسيارة' },
    a: {
      fr: 'Pour une voiture, il faut un extincteur poudre 1 ou 2 kg. Nous ne l’avons pas en ligne : demandez-le sur WhatsApp, nous vérifions le stock.',
      ar: 'للسيارة تحتاج طفاية بودرة 1 أو 2 كغ. غير متوفرة في الموقع: اطلبها على واتساب ونتحقق من المخزون.',
      da: 'للطوموبيل خاصك طفاية بودرة 1 ولا 2 كغ. ما كايناش فالسيت: طلبها فواتساب ونشوفو الستوك.',
    },
  },
  {
    id: 'ria',
    keys: ['ria', 'robinet', 'devidoir', 'dévidoir', 'حنفية', 'بكرة', 'robinet incendie'],
    q: { fr: 'Qu’est-ce qu’un RIA ?', ar: 'ما هو RIA؟', da: 'شنو هو RIA؟' },
    a: {
      fr: 'Un RIA (robinet d’incendie armé) est un tuyau semi-rigide alimenté en permanence par le réseau d’eau. Il sert à la première intervention. Modèles : DN25 30 m (2 450 MAD HT) et DN33 avec armoire (3 650 MAD HT).',
      ar: 'RIA (حنفية حريق مسلحة) خرطوم شبه صلب متصل بشكل دائم بشبكة المياه، يُستعمل للتدخل الأولي. الطرازات: DN25 بطول 30 م (2450 درهماً) و DN33 مع خزانة (3650 درهماً) بدون ضريبة.',
      da: 'RIA (حنفية حريق مسلحة) هو خرطوم شبه صلب متصل ديما بشبكة الماء، كيتستعمل للتدخل الأولي. الطرازات: DN25 30 متر (2450 درهم) و DN33 مع الخزانة (3650 درهم) بلا ضريبة.',
    },
  },
  {
    id: 'pia',
    keys: ['pia', 'emulseur', 'émulseur', 'mousse', 'رغوة', 'محطة إطفاء', 'hydrocarbure'],
    q: { fr: 'Poste PIA (mousse)', ar: 'محطة PIA بالرغوة', da: 'محطة PIA بالرغوة' },
    a: {
      fr: 'Le PIA ajoute un émulseur à l’eau. Il est fait pour les hydrocarbures : stations-service, chaufferies, ateliers. Modèle DN25 avec réserve de 20 L : 5 400 MAD HT.',
      ar: 'محطة PIA تضيف مادة رغوية إلى الماء. مخصصة للمحروقات: محطات الوقود، غرف التدفئة، الورشات. طراز DN25 مع خزان 20 لتر: 5400 درهم بدون ضريبة.',
      da: 'محطة PIA كتزيد المادة الرغوية على الماء. مخصصة للمحروقات: محطات البنزين، غرف التدفئة، الورشات. طراز DN25 مع خزان 20 لتر: 5400 درهم بلا ضريبة.',
    },
  },
  {
    id: 'poteau',
    keys: ['poteau', 'hydrant', 'bouche incendie', 'فوهة', 'صنبور', 'poteau incendie'],
    q: { fr: 'Poteau d’incendie DN100', ar: 'فوهة إطفاء DN100', da: 'فوهة إطفاء DN100' },
    a: {
      fr: 'Le poteau DN100 type BAYARD alimente les engins des pompiers. Il est incongelable et se purge automatiquement. Prix : 6 900 MAD HT. Pose et raccordement sur devis.',
      ar: 'فوهة DN100 طراز BAYARD تغذي عربات الوقاية المدنية. مقاومة للتجمد وتُفرغ تلقائياً. الثمن: 6900 درهم بدون ضريبة. التركيب والتوصيل بعرض سعر.',
      da: 'فوهة DN100 طراز BAYARD كتغذي عربات الوقاية المدنية. مقاومة للتجماد وكتفرغ بوحدها. الثمن: 6900 درهم بلا ضريبة. التركيب والتوصيل بعرض سعر.',
    },
  },
  {
    id: 'sable',
    keys: ['sable', 'bac', 'رمل', 'صندوق رمل', 'bac a sable'],
    q: { fr: 'Bac à sable', ar: 'صندوق الرمل', da: 'صندوق الرمل' },
    a: {
      fr: 'Le bac à sable 100 L est prévu pour les stations-service et les parkings. Il est livré avec une pelle. Prix : 790 MAD HT. Le sable n’est pas fourni.',
      ar: 'صندوق الرمل 100 لتر مخصص لمحطات الوقود والمواقف. يُسلَّم مع مجرفة. الثمن: 790 درهماً بدون ضريبة. الرمل غير مرفق.',
      da: 'صندوق الرمل 100 لتر مخصص لمحطات البنزين والمواقف. كيجي مع مجرفة. الثمن: 790 درهم بلا ضريبة. الرمل ما كاينش معاه.',
    },
  },
  {
    id: 'boule',
    keys: ['boule', 'automatique', 'كرة', 'تلقائي', 'fire ball'],
    q: { fr: 'Boule extinctrice', ar: 'كرة الإطفاء', da: 'كرة الإطفاء' },
    a: {
      fr: 'La boule extinctrice s’active seule au contact de la flamme, en 3 à 5 secondes. Elle couvre environ 9 m³. Prix : 290 MAD HT. Idéale au-dessus d’une armoire électrique ou d’une chaudière.',
      ar: 'كرة الإطفاء تشتغل تلقائياً عند ملامسة اللهب خلال 3 إلى 5 ثوانٍ، وتغطي حوالي 9 م³. الثمن: 290 درهماً بدون ضريبة. مناسبة فوق لوحة كهربائية أو مرجل.',
      da: 'كرة الإطفاء كتشتغل بوحدها ملي كتلمس النار، ف 3 حتى 5 ثواني، وكتغطي حوالي 9 م³. الثمن: 290 درهم بلا ضريبة. مزيانة فوق لوحة كهربائية ولا مرجل.',
    },
  },
  {
    id: 'installation',
    keys: ['fixation', 'support', 'mural', 'hauteur', 'حامل', 'تثبيت', 'تركيب', 'installation', 'montage'],
    q: { fr: 'Pose et fixation', ar: 'التركيب والتثبيت', da: 'التركيب والتثبيت' },
    a: {
      fr: 'Les extincteurs portatifs sont livrés avec un support mural. Fixez la poignée à hauteur d’usage, la partie haute à 1,50 m au maximum, et laissez la signalisation visible. Nous faisons aussi la pose sur devis.',
      ar: 'الطفايات المحمولة تُسلَّم مع حامل جداري. ثبّت المقبض في متناول اليد، وأعلى الطفاية على 1.50 م كأقصى حد، واترك اللافتة ظاهرة. نقوم أيضاً بالتركيب بعرض سعر.',
      da: 'الطفايات المحمولة كتجي مع حامل جداري. ثبّت المقبض فمستوى اليد، وفوق الطفاية على 1.50 متر كأقصى حد، وخلي اللافتة باينة. حنا كنقومو بالتركيب بعرض سعر.',
    },
  },
  {
    id: 'formation',
    keys: ['formation', 'sst', 'تكوين', 'تدريب', 'exercice', 'stage', 'stages', 'cours', 'atelier'],
    q: { fr: 'Formations', ar: 'التكوين', da: 'التكوين' },
    a: {
      fr: 'Nous organisons des formations : manipulation d’extincteurs, évacuation, EPI et SST. Elles se font sur site ou dans nos locaux. Demandez un devis avec la date et le nombre de participants.',
      ar: 'ننظم تكوينات: استعمال الطفايات، الإخلاء، فرق التدخل الأولي و SST. تُنظَّم في مقركم أو عندنا. اطلب عرض سعر مع التاريخ وعدد المشاركين.',
      da: 'كننظمو تكوينات: استعمال الطفايات، الإخلاء، فرق التدخل الأولي و SST. كيتنظمو عندكم ولا عندنا. طلب عرض سعر مع التاريخ وعدد المشاركين.',
    },
  },
  {
    id: 'attestation',
    keys: ['attestation', 'registre', 'autorisation', 'شهادة', 'سجل', 'رخصة', 'protection civile'],
    q: { fr: 'Attestation de conformité', ar: 'شهادة المطابقة', da: 'شهادة المطابقة' },
    a: {
      fr: 'Oui. Pour une installation neuve ou un contrat de maintenance annuel, nous remettons l’attestation de vérification ou de pose, et le registre de sécurité incendie.',
      ar: 'نعم. عند كل تركيب جديد أو عقد صيانة سنوي نسلم شهادة التركيب والمراقبة وسجل السلامة من الحرائق.',
      da: 'إيه. عند كل تركيب جديد ولا عقد صيانة سنوي كنعطيو شهادة التركيب والمراقبة وسجل السلامة من الحرائق.',
    },
  },
  {
    id: 'commande',
    keys: ['commande', 'commander', 'panier', 'سلة', 'طلب', 'نشري', 'nchri', 'achri'],
    q: { fr: 'Comment commander ?', ar: 'كيف أطلب؟', da: 'كيفاش نطلب؟' },
    a: {
      fr: 'Ajoutez le produit au panier, puis remplissez le formulaire de commande. Nous recevons la demande par email et nous vous appelons pour confirmer les détails. Aucun paiement en ligne.',
      ar: 'أضف المنتج إلى السلة ثم املأ استمارة الطلب. نستقبل الطلب بالبريد الإلكتروني ونتصل بك لتأكيد التفاصيل. لا يوجد دفع عبر الموقع.',
      da: 'زيد المنتج فالسلة ومن بعد عمّر استمارة الطلب. كنستقبلو الطلب بالإيميل وكنعيطو ليك باش نأكدو التفاصيل. ما كاينش خلاص عبر السيت.',
    },
  },
  {
    id: 'detection',
    keys: ['fm200', 'fm 200', 'detection', 'détection', 'كشف', 'انذار', 'إنذار', 'detecteur'],
    q: { fr: 'Détection et FM200', ar: 'الكشف و FM200', da: 'الكشف و FM200' },
    a: {
      fr: 'Le FM200 éteint sans résidu dans les salles serveurs et les archives. Nous étudions votre local et proposons une installation sur devis : surface, volume et nombre de bouteilles.',
      ar: 'نظام FM200 يطفئ دون بقايا في غرف الخوادم والأرشيف. ندرس مقركم ونقترح التركيب بعرض سعر: المساحة والحجم وعدد الأسطوانات.',
      da: 'سيستام FM200 كيطفي بلا بقايا فغرف الخوادم والأرشيف. كندرسو المكان ديالكم ونقترحو التركيب بعرض سعر: المساحة، الحجم وعدد الأسطوانات.',
    },
  },
  {
    id: 'industriel',
    keys: ['50 kg', 'roues', 'industriel', 'عجلات', 'صناعي', 'usine', 'مصنع', 'سعة', 'كبيرة', 'capacite', 'grande', 'mobile'],
    q: { fr: 'Grande capacité / industrie', ar: 'السعة الكبيرة والصناعة', da: 'السعة الكبيرة والصناعة' },
    a: {
      fr: 'Pour les grandes surfaces : extincteur poudre ABC 50 kg sur roues (1 899 MAD HT), flexible de 5 m. Il est livré monté, sans support mural.',
      ar: 'للمساحات الكبيرة: طفاية بودرة ABC 50 كغ بعجلات (1899 درهماً بدون ضريبة) مع خرطوم 5 أمتار. تُسلَّم مركبة دون حامل جداري.',
      da: 'للمساحات الكبيرة: طفاية بودرة ABC 50 كغ بالعجلات (1899 درهم بلا ضريبة) مع خرطوم 5 متر. كتجي مركبة بلا حامل جداري.',
    },
  },
  {
    id: 'contact',
    keys: ['adresse', 'telephone', 'contact', 'meknes', 'مكناس', 'رقم', 'عنوان', 'appel', 'whatsapp', 'واتساب', 'اتصال', 'التواصل', 'phone', 'tel', 'هاتف'],
    q: { fr: 'Contact et adresse', ar: 'الاتصال والعنوان', da: 'الاتصال والعنوان' },
    a: {
      fr: 'ALFA MEK, Meknès, Maroc. Téléphone et WhatsApp : +212 (0) 661 65 98 38. Email : medaminechhilif15@gmail.com.',
      ar: 'ALFA MEK، مكناس، المغرب. الهاتف وواتساب: 38 98 65 661 (0) 212+. البريد: medaminechhilif15@gmail.com.',
      da: 'ALFA MEK، مكناس، المغرب. التيليفون وواتساب: 38 98 65 661 (0) 212+. الإيميل: medaminechhilif15@gmail.com.',
    },
  },
  {
    id: 'garantie',
    keys: ['garantie', 'garanti', 'ضمانة', 'ضمان', 'warranty'],
    q: { fr: 'Garantie ?', ar: 'الضمان؟', da: 'الضمان؟' },
    a: {
      fr: 'Nos extincteurs sont garantis contre tout défaut de fabrication. La durée exacte figure sur la facture et le certificat de chaque produit. Pour un SAV, écrivez-nous sur WhatsApp.',
      ar: 'طفاياتنا مضمونة ضد عيوب التصنيع. المدة الدقيقة مذكورة في فاتورة كل منتج وشهادة المطابقة. للخدمة بعد البيع، راسلنا على واتساب.',
      da: 'طفاياتنا مضمونة ضد عيوب التصنيع. المدة الدقيقة مكتوبة ففاتورة كل منتج وشهادة المطابقة. للخدمة بعد البيع، صيفط لينا فواتساب.',
    },
  },
  {
    id: 'stock',
    keys: ['stock', 'disponible', 'disponibilite', 'dispo', 'متوفر', 'متوفرة', 'مخزون', 'توفر', 'موجود'],
    q: { fr: 'Stock et disponibilité', ar: 'المخزون والتوفر', da: 'المخزون والتوفر' },
    a: {
      fr: 'La plupart des modèles sont en stock permanent. Pour une grande quantité ou un modèle précis, confirmez la disponibilité et le délai sur WhatsApp ou par devis.',
      ar: 'معظم الطرازات متوفرة بشكل دائم. للكميات الكبيرة أو طراز معين، تأكد من التوفر والمدة على واتساب أو بعرض سعر.',
      da: 'معظم الطرازات متوفرة ديما. للكميات الكبيرة ولا طراز معين، تأكد من التوفر والمدة فواتساب ولا بعرض سعر.',
    },
  },
  {
    id: 'duree',
    keys: ['duree de vie', 'duree', 'expiration', 'perime', 'périmé', 'date', 'صلاحية', 'مدة', 'منتهي', 'عمر'],
    q: { fr: 'Durée de vie d’un extincteur', ar: 'مدة صلاحية الطفاية', da: 'مدة صلاحية الطفاية' },
    a: {
      fr: 'Un extincteur bien entretenu dure de 10 à 15 ans selon le type. Contrôle visuel tous les 3 mois et révision annuelle obligatoire. À 10 ans, épreuve hydraulique pour les bouteilles haute pression.',
      ar: 'طفاية مصانة جيداً تدوم من 10 إلى 15 سنة حسب النوع. فحص بصري كل 3 أشهر ومراجعة سنوية إلزامية. عند 10 سنوات، اختبار هيدروليكي للأسطوانات عالية الضغط.',
      da: 'طفاية مصانة جيداً كتدوم من 10 حتى 15 سنة حسب النوع. فحص بصري كل 3 أشهر ومراجعة سنوية إلزامية. ف 10 سنين، اختبار هيدروليكي للأسطوانات عالية الضغط.',
    },
  },
  {
    id: 'utilisation',
    keys: ['utiliser', 'utilisation', 'mode d emploi', 'comment eteindre', 'comment se servir', 'كيف نستخدم', 'كيفاش نطفئ', 'كيفاش نستعمل', 'كيف تستخدم', 'كيفية', 'طريقة'],
    q: { fr: 'Comment utiliser un extincteur ?', ar: 'كيف تستخدم الطفاية؟', da: 'كيفاش نستعمل الطفاية؟' },
    a: {
      fr: 'Méthode PASS : Arrachez la goupille, Visez la base des flammes, Appuyez sur la poignée, Balayez de gauche à droite. Gardez une distance de 2 à 3 mètres. Formations disponibles sur demande.',
      ar: 'طريقة PASS: اسحب المسمار، صوّب نحو قاعدة اللهب، اضغط على المقبض، اكنس من اليسار إلى اليمين. حافظ على مسافة 2 إلى 3 أمتار. تكوينات متوفرة عند الطلب.',
      da: 'طريقة PASS: اسحب المسمار، صوّب نحو قاعدة اللهب، اضغط على المقبض، اكنس من اليسار إلى اليمين. حافظ على مسافة 2 حتى 3 أمتار. تكوينات متوفرة عند الطلب.',
    },
  },
  {
    id: 'obligation',
    keys: ['obligatoire', 'reglementation', 'loi', 'légal', 'قانون', 'إلزامي', 'تشريع'],
    q: { fr: 'Extincteurs obligatoires ?', ar: 'هل الطفايات إلزامية؟', da: 'هل الطفايات إلزامية؟' },
    a: {
      fr: 'Au Maroc, les locaux professionnels, commerces et ERP doivent être équipés d’extincteurs conformes (NM 21.9.013 à 015) et entretenus. Vérifiez avec la protection civile locale pour votre cas.',
      ar: 'في المغرب، المقاولات والمحلات والمؤسسات المستقبِلة للجمهور يجب أن تُجهَّز بطفايات مطابقة (NM 21.9.013 إلى 015) ومصانة. تحقق مع الوقاية المدنية لحالتك.',
      da: 'فالمغرب، المقاولات والمحلات والمؤسسات المستقبِلة للجمهور خاصها تُجهَّز بطفايات مطابقة (NM 21.9.013 حتى 015) ومصانة. تحقق مع الوقاية المدنية لحالتك.',
    },
  },
  {
    id: 'maison',
    keys: ['maison', 'appartement', 'domicile', 'garage', 'بيت', 'شقة', 'منزل', 'مرآب'],
    q: { fr: 'Extincteur pour la maison', ar: 'طفاية للمنزل', da: 'طفاية للبيت' },
    a: {
      fr: 'Pour une maison ou un appartement : extincteur poudre ABC 6 kg (250 MAD HT) ou eau pulvérisée 6 L (249 MAD HT). En cuisine, n’utilisez jamais d’eau sur un feu d’huile.',
      ar: 'للمنزل أو الشقة: طفاية بودرة ABC 6 كغ (250 درهم) أو ماء مرشوش 6 لتر (249 درهم) بدون ضريبة. في المطبخ، لا تستخدم الماء على نار الزيت.',
      da: 'للبيت ولا الشقة: طفاية بودرة ABC 6 كغ (250 درهم) ولا ماء مرشوش 6 لتر (249 درهم) بلا ضريبة. فالمطبخ، لا تستعمل الماء على نار الزيت.',
    },
  },
  {
    id: 'secteur',
    keys: ['restaurant', 'hotel', 'hôtel', 'cafe', 'café', 'école', 'ecole', 'hopital', 'hôpital', 'clinique', 'pharmacie', 'banque', 'laboratoire', 'entrepot', 'entrepôt', 'parking', 'station', 'armoire', 'مطعم', 'فندق', 'مقهى', 'مدرسة', 'مستشفى', 'عيادة', 'صيدلية', 'بنك', 'مختبر', 'مستودع', 'موقف', 'محطة'],
    q: { fr: 'Quel extincteur pour un restaurant / hôtel ?', ar: 'طفاية لمطعم أو فندق', da: 'طفاية لمطعم ولا فندق' },
    a: {
      fr: 'Restaurant, hôtel, café : extincteur eau pulvérisée 6 L (249 MAD HT) ou 9 L (320 MAD HT) pour les feux de classe A et B, plus un extincteur poudre ABC 6 kg (250 MAD HT) pour les risques électriques. Cuisine avec friteuse : contactez-nous (classe F).',
      ar: 'مطعم، فندق، مقهى: طفاية ماء مرشوش 6 لتر (249 درهم) أو 9 لتر (320 درهم) لحرائق الفئة A و B، بالإضافة إلى طفاية بودرة ABC 6 كغ (250 درهم) للمخاطر الكهربائية. مطبخ مع قلاية: تواصل معنا (فئة F).',
      da: 'مطعم، فندق، مقهى: طفاية ماء مرشوش 6 لتر (249 درهم) ولا 9 لتر (320 درهم) لحرائق الفئة A و B، بالإضافة إلى طفاية بودرة ABC 6 كغ (250 درهم) للمخاطر الكهربائية. مطبخ مع قلاية: تواصل معنا (فئة F).',
    },
  },
  {
    id: 'remise',
    keys: ['remise', 'promo', 'promotion', 'rabais', 'réduction', 'reduction', 'تخفيض', 'تخفيضات', 'تخفيف', 'عرض', 'خصم'],
    q: { fr: 'Remises et promotions', ar: 'التخفيضات والعروض', da: 'التخفيضات والعروض' },
    a: {
      fr: 'Des promotions saisonnières sont affichées sur le site (ex. RIA DN25 à -25 %). Pour les quantités, le devis volume donne un meilleur prix. Écrivez-nous sur WhatsApp.',
      ar: 'تُعرض تخفيضات موسمية على الموقع (مثلاً RIA DN25 بخصم 25%). للكميات، عرض السعر بالكمية يمنحك ثمناً أفضل. راسلنا على واتساب.',
      da: 'تُعرض تخفيضات موسمية على الموقع (مثلاً RIA DN25 بخصم 25%). للكميات، عرض السعر بالكمية كيمنحك ثمناً أفضل. صيفط لينا فواتساب.',
    },
  },
  {
    id: 'sav',
    keys: ['sav', 'retour', 'réclamation', 'reclamation', 'échange', 'echange', 'after sale', 'خدمة', 'شكاية', 'service', 'réparation'],
    q: { fr: 'SAV et retour', ar: 'الخدمة بعد البيع والإرجاع', da: 'الخدمة بعد البيع والإرجاع' },
    a: {
      fr: 'Pour tout problème après achat (défaut, fuite, manomètre), contactez-nous sur WhatsApp avec la photo et le numéro de facture. Nous organisons l’échange ou la réparation.',
      ar: 'لأي مشكل بعد الشراء (عيب، تسرب، مقياس)، راسلنا على واتساب مع صورة ورقم الفاتورة. ننظم الإبدال أو الإصلاح.',
      da: 'لأي مشكل بعد الشراء (عيب، تسرب، مقياس)، صيفط لينا فواتساب مع صورة ورقم الفاتورة. كننظمو الإبدال ولا الإصلاح.',
    },
  },
  {
    id: 'aide',
    keys: ['aide', 'help', 'مساعدة', 'مساعده', 'sos', 'مساعدة'],
    q: { fr: 'Aide', ar: 'مساعدة', da: 'مساعدة' },
    a: {
      fr: 'Posez votre question sur : prix, devis, livraison, normes, choix, maintenance, recharge, installation, formation. Si je ne sais pas, écrivez sur WhatsApp.',
      ar: 'اسأل عن: الأثمنة، عرض السعر، التوصيل، المعايير، الاختيار، الصيانة، إعادة الشحن، التركيب، التكوين. إذا لم أعرف، راسلنا على واتساب.',
      da: 'سول على: الثمن، عرض السعر، التوصيل، المعايير، الاختيار، الصيانة، إعادة الشحن، التركيب، التكوين. إلا ما عرفت، صيفط لينا فواتساب.',
    },
  },
  {
    id: 'merci',
    keys: ['merci', 'thanks', 'thank you', 'شكرا', 'شكرة', 'بارك الله', 'merci beaucoup'],
    q: { fr: 'Merci', ar: 'شكراً', da: 'شكرة' },
    a: {
      fr: 'De rien 👋 N’hésitez pas si vous avez une autre question. Pour un devis, utilisez le formulaire du site ou WhatsApp.',
      ar: 'على الرحب والسعة 👋 لا تتردد في سؤال آخر. لعرض سعر، استخدم استمارة الموقع أو واتساب.',
      da: 'على الرحب والسعة 👋 لا تتردد في سؤال آخر. لعرض سعر، استعمل استمارة السيت ولا واتساب.',
    },
  },
  {
    id: 'marque',
    keys: ['marque', 'fabrication', 'origine', 'fabricant', 'صانع', 'صنع', 'منشأ', 'علامة', 'جودة', 'qualite', 'quality', 'made in', 'made-in'],
    q: { fr: 'Marque et fabrication', ar: 'العلامة والتصنيع', da: 'العلامة والتصنيع' },
    a: {
      fr: 'Tous nos produits sont conformes aux normes NM, NF et CE, avec certificat de conformité. Les marques et origines sont précisées sur la fiche de chaque produit.',
      ar: 'جميع منتجاتنا مطابقة للمعايير NM و NF و CE مع شهادة مطابقة. العلامات والمناشئ مذكورة في صفحة كل منتج.',
      da: 'جميع منتجاتنا مطابقة للمعايير NM و NF و CE مع شهادة مطابقة. العلامات والمناشئ مكتوبة فصفحة كل منتج.',
    },
  },
];

/* ---------- Matching ---------- */

const strip = (value: string): string =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064b-\u0652\u0670]/g, '')
    .replace(/\u0640/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى|ئ/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ة/g, 'ه');

export const tokenize = (value: string): string[] =>
  strip(value)
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

const normalizeToken = (token: string): string => {
  // Strip Arabic definite article 'ال' and common leading prepositions (ل، ب، ف، ك، و)
  // so 'للمكتب' matches 'مكتب' and 'الثمن' matches 'ثمن'.
  if (/^[\u0600-\u06FF]+$/.test(token)) {
    let changed = true;
    while (changed && token.length > 3) {
      changed = false;
      if (token.startsWith('ال')) { token = token.slice(2); changed = true; continue; }
      if (token.startsWith('لل') && token.length > 3) {
        token = token.slice(2); changed = true; continue;
      }
      if ('لبفكوس'.includes(token.charAt(0)) && token.length > 4) {
        const rest = token.slice(1);
        if (rest.startsWith('ال')) { token = rest; changed = true; continue; }
      }
    }
  }
  // Latin-script plural handling: strip a trailing 's' (and 'es') for French words.
  if (/^[a-z0-9]+$/i.test(token) && token.length > 3) {
    if (token.endsWith('es') && token.length > 5) return token.slice(0, -2);
    if (token.endsWith('s')) return token.slice(0, -1);
  }
  return token;
};

const keyTokens: { entry: FaqEntry; tokens: string[] }[] = FAQ_ENTRIES.flatMap((entry) =>
  entry.keys.map((key) => ({ entry, tokens: tokenize(key).map(normalizeToken) }))
);

const containsPhrase = (haystack: string[], needle: string[]): boolean => {
  if (needle.length === 0 || needle.length > haystack.length) return false;
  for (let i = 0; i <= haystack.length - needle.length; i += 1) {
    let ok = true;
    for (let j = 0; j < needle.length; j += 1) {
      if (haystack[i + j] !== needle[j]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
};

const SPECIFIC = new Set([
  'co2', 'cuisine', 'voiture', 'ria', 'pia', 'poteau', 'sable', 'boule', 'installation',
  'formation', 'attestation', 'commande', 'detection', 'industriel', 'quantite', 'classes',
  'normes', 'recharge', 'decennale', 'maintenance', 'difference', 'choix', 'garantie',
  'stock', 'duree', 'utilisation', 'obligation', 'maison', 'secteur', 'remise', 'sav',
  'aide', 'merci', 'marque',
]);

/** Best matching entry for the user text, or null when nothing is close enough. */
export const findEntry = (text: string): FaqEntry | null => {
  const rawTokens = tokenize(text);
  const tokens = rawTokens.map(normalizeToken);
  const haystack = [...new Set([...tokens, ...rawTokens])];
  if (haystack.length === 0) return null;

  const scores = new Map<string, { entry: FaqEntry; score: number }>();
  for (const { entry, tokens: needle } of keyTokens) {
    if (needle.length === 0) continue;
    // subset match: every key token must appear somewhere in the question
    if (!needle.every((t) => haystack.includes(t))) continue;
    let points = needle.length * 10 + needle.join('').length;
    if (containsPhrase(tokens, needle)) points += 5;
    const current = scores.get(entry.id);
    if (current) {
      scores.set(entry.id, { entry, score: current.score + points });
    } else {
      scores.set(entry.id, { entry, score: points });
    }
  }

  // boost specific-topic entries so a product mention beats a generic price match
  for (const [id, candidate] of scores) {
    if (SPECIFIC.has(id)) candidate.score += 8;
  }

  let best: { entry: FaqEntry; score: number } | null = null;
  for (const candidate of scores.values()) {
    if (!best || candidate.score > best.score) best = candidate;
  }
  return best && best.score >= 10 ? best.entry : null;
};

export const entryById = (id: string): FaqEntry | undefined =>
  FAQ_ENTRIES.find((entry) => entry.id === id);
