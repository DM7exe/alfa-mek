import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Lock, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE } from '../data/site';


type Section = { heading: string; headingAr: string; body: string[]; bodyAr: string[] };

const SHELL: React.FC<{
  icon: React.ReactNode;
  title: string;
  titleAr: string;
  intro: string;
  introAr: string;
  sections: Section[];
}> = ({ icon, title, titleAr, intro, introAr, sections }) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200 p-8 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fff2ef] text-[#fe3106] text-xs font-bold">
            {icon}
            {isAr ? 'معلومات قانونية' : 'Informations légales'}
          </span>
          <h1 className="text-3xl font-extrabold text-[#141617]">{isAr ? titleAr : title}</h1>
          <p className="text-sm text-gray-600 leading-relaxed">{isAr ? introAr : intro}</p>
          <p className="text-xs text-gray-400">
            {isAr ? 'آخر تحديث: 14 دجنبر 2026' : 'Dernière mise à jour : 14 décembre 2026'}
          </p>
        </div>

        <div className="space-y-3">
          {sections.map((section, index) => (
            <section
              key={section.heading}
              className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 space-y-2"
            >
              <h2 className="font-extrabold text-[#141617]">
                {index + 1}. {isAr ? section.headingAr : section.heading}
              </h2>
              <div className="space-y-2 text-sm text-gray-600 leading-relaxed">
                {(isAr ? section.bodyAr : section.body).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <Link
          to="/boutique"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#fe3106]"
        >
          <ArrowLeft className="w-4 h-4" />
          {isAr ? 'العودة إلى المتجر' : 'Retour à la boutique'}
        </Link>
      </div>
    </div>
  );
};

const LEGAL_LINE = (label: string, value: string) =>
  `${label} : ${value.trim() ? value : '— (à compléter)'}`;

/* 1. CONDITIONS GÉNÉRALES DE VENTE */
export const CgvPage: React.FC = () => {
  const { delivery } = useApp();

  return (
  <SHELL
    icon={<Scale className="w-3.5 h-3.5" />}
    title="Conditions Générales de Vente (CGV)"
    titleAr="الشروط العامة للبيع"
    intro={`Les présentes conditions régissent toute commande passée sur le site de ${SITE.name}, vendeur d’équipements de sécurité incendie au Maroc. Toute validation de commande vaut acceptation de ces conditions.`}
    introAr={`هذه الشروط تنظم كل طلب يتم على موقع ${SITE.name}، بائع تجهيزات السلامة من الحرائق بالمغرب. تأكيد الطلب يعني الموافقة على هذه الشروط.`}
    sections={[
      {
        heading: 'Vendeur et objet',
        headingAr: 'البائع والموضوع',
        body: [
          `${SITE.name}, ${SITE.address}. Téléphone : ${SITE.phoneDisplay} — E-mail : ${SITE.email}.`,
          `${LEGAL_LINE('ICE', SITE.legal.ice)} — ${LEGAL_LINE('RC', SITE.legal.rc)} — ${LEGAL_LINE(
            'Patente / IF',
            SITE.legal.patente
          )}.`,
          'Le site présente un catalogue d’extincteurs, de robinets d’incendie armés, de poteaux, de bacs à sable et d’accessoires de sécurité incendie, ainsi que des prestations de maintenance et de formation.',
        ],
        bodyAr: [
          `${SITE.name}، ${SITE.address}. الهاتف: ${SITE.phoneDisplay} — البريد: ${SITE.email}.`,
          `ICE: ${SITE.legal.ice || '—'} — السجل التجاري: ${SITE.legal.rc || '—'} — الضريبة المهنية: ${
            SITE.legal.patente || '—'
          }.`,
          'يعرض الموقع كتالوج طفايات الحريق وحنفيات RIA والفوهات وصناديق الرمل وتجهيزات السلامة، مع خدمات الصيانة والتكوين.',
        ],
      },
      {
        heading: 'Produits et conformité',
        headingAr: 'المنتجات والمطابقة',
        body: [
          'Les extincteurs portatifs proposés répondent aux normes marocaines NM 21.9.013, NM 21.9.014 et NM 21.9.015 et sont testés selon la norme EN3, sauf mention contraire sur la fiche produit.',
          'Les photos et illustrations sont non contractuelles. Les caractéristiques techniques (capacité, agent extincteur, dimensions) sont celles indiquées sur la fiche de chaque produit.',
        ],
        bodyAr: [
          'الطفايات المحمولة المقدمة مطابقة للمعايير المغربية NM 21.9.013 و NM 21.9.014 و NM 21.9.015 ومختبرة وفق EN3، ما لم يُذكر خلاف ذلك في بطاقة المنتج.',
          'الصور توضيحية غير تعاقدية. المواصفات التقنية (السعة، مادة الإطفاء، الأبعاد) هي المذكورة في بطاقة كل منتج.',
        ],
      },
      {
        heading: 'Prix, TVA et livraison',
        headingAr: 'الأثمنة والضريبة والتوصيل',
        body: [
          'Les prix sont indiqués en dirhams marocains (MAD), hors taxes. La TVA de 20 % s’applique aux produits.',
          delivery.freeCity.trim()
            ? `Les frais de livraison sont de ${delivery.deliveryFee} MAD pour toutes les villes du Maroc, et gratuits à ${delivery.freeCity}. Ils s’ajoutent au total après la TVA et apparaissent dans le panier avant la validation de la commande.`
            : `Les frais de livraison sont de ${delivery.deliveryFee} MAD pour toutes les villes du Maroc. Ils s’ajoutent au total après la TVA et apparaissent dans le panier avant la validation de la commande.`,
          'Le total à payer affiché dans le panier et dans l’e-mail de confirmation est le montant dû. Aucun autre frais n’est ajouté après la commande.',
        ],
        bodyAr: [
          'الأثمنة بالدرهم المغربي (MAD) بدون ضريبة. تُطبق ضريبة 20% على المنتجات.',
          delivery.freeCity.trim()
            ? `مصاريف التوصيل ${delivery.deliveryFee} درهم لكل مدن المغرب، ومجانية في ${delivery.freeCity}. تُضاف بعد الضريبة وتظهر في السلة قبل تأكيد الطلب.`
            : `مصاريف التوصيل ${delivery.deliveryFee} درهم لكل مدن المغرب. تُضاف بعد الضريبة وتظهر في السلة قبل تأكيد الطلب.`,
          'المجموع الإجمالي الظاهر في السلة وفي رسالة التأكيد هو المبلغ الواجب أداؤه. لا تُضاف أي مصاريف أخرى بعد الطلب.',
        ],
      },
      {
        heading: 'Commande et confirmation',
        headingAr: 'الطلب والتأكيد',
        body: [
          'La commande est enregistrée après validation du panier. Un numéro de référence (ex. CMD-2026-12345) est attribué et envoyé par e-mail.',
          'Aucun paiement en ligne n’est demandé sur le site. Notre équipe contacte le client par téléphone ou WhatsApp pour confirmer la disponibilité, le délai et le mode de paiement.',
          'Une commande peut être annulée sans frais avant son départ de notre dépôt.',
        ],
        bodyAr: [
          'يُسجل الطلب بعد تأكيد السلة. يُمنح رقم مرجعي (مثال CMD-2026-12345) ويُرسل بالبريد الإلكتروني.',
          'الموقع لا يطلب أي دفع إلكتروني. فريقنا يتصل بالزبون هاتفياً أو عبر واتساب لتأكيد التوفر والمدة وطريقة الدفع.',
          'يمكن إلغاء الطلب بدون مصاريف قبل خروجه من المستودع.',
        ],
      },
      {
        heading: 'Paiement et facture',
        headingAr: 'الدفع والفاتورة',
        body: [
          'Modes de paiement acceptés, convenus lors de la confirmation : espèces à la livraison, virement bancaire ou chèque d’entreprise.',
          'Une facture mentionnant la TVA est remise avec chaque commande. Pour les entreprises, l’ICE communiqué au moment de la commande figure sur la facture.',
        ],
        bodyAr: [
          'طرق الدفع المتاحة، تُتفق عند التأكيد: نقداً عند التوصيل، تحويل بنكي أو شيك شركة.',
          'تُسلَّم فاتورة تتضمن الضريبة مع كل طلب. بالنسبة للشركات، يُدرج ICE المذكور عند الطلب في الفاتورة.',
        ],
      },
      {
        heading: 'Livraison et réception',
        headingAr: 'التوصيل والاستلام',
        body: [
          'Les commandes partent de notre dépôt de Meknès. Comptez 24 à 72 heures ouvrables à Meknès et 2 à 5 jours ouvrables pour les autres villes du Maroc, selon la ville et le volume.',
          'Le client vérifie l’état et la quantité des colis à la réception et signale toute anomalie au transporteur et à notre équipe dans les 48 heures.',
        ],
        bodyAr: [
          'تُرسل الطلبات من مستودعنا في مكناس. المدة من 24 إلى 72 ساعة عمل في مكناس، ومن 2 إلى 5 أيام عمل للمدن الأخرى حسب المدينة والكمية.',
          'يتحقق الزبون من حالة الطرود والكمية عند الاستلام ويبلغ عن أي خلل للناقل وللفريق خلال 48 ساعة.',
        ],
      },
      {
        heading: 'Retour, échange et garantie',
        headingAr: 'الإرجاع والاستبدال والضمان',
        body: [
          'Un produit non ouvert et non utilisé peut être retourné dans les 7 jours suivant la livraison, dans son emballage d’origine. Les frais de retour sont à la charge du client, sauf erreur de notre part.',
          'Les extincteurs dépresseillés, utilisés, rechargés ou endommagés par le client ne sont ni repris ni échangés, pour des raisons de sécurité.',
          'La garantie couvre les défauts de fabrication et les vices cachés pendant la durée indiquée par le fabricant. La garantie ne couvre pas l’usure, le choc, le mauvais stockage ni l’absence de maintenance annuelle.',
        ],
        bodyAr: [
          'يمكن إرجاع منتج غير مفتوح وغير مستعمل خلال 7 أيام من التوصيل في تغليفه الأصلي، ومصاريف الإرجاع على الزبون إلا إذا كان الخطأ من عندنا.',
          'الطفايات المستعملة أو التي أُزيل دبوس أمانها أو أُعيد تعبئتها أو تضررت من الزبون لا تُرجع ولا تُستبدل لأسباب أمنية.',
          'الضمان يغطي عيوب الصنع والعيوب الخفية خلال المدة التي يحددها المصنع. لا يغطي الاستهلاك ولا الصدمات ولا التخزين السيئ ولا غياب الصيانة السنوية.',
        ],
      },
      {
        heading: 'Maintenance, formation et attestations',
        headingAr: 'الصيانة والتكوين والشهادات',
        body: [
          'Les prestations de maintenance, d’installation et de formation font l’objet d’un devis séparé et d’un contrat signé.',
          'L’attestation de vérification et le registre de sécurité sont remis après la prestation, lorsque la commande le prévoit.',
        ],
        bodyAr: [
          'خدمات الصيانة والتركيب والتكوين تخضع لعرض سعر منفصل وعقد موقَّع.',
          'تُسلَّم شهادة المراقبة وسجل السلامة بعد إتمام الخدمة، إذا كان الطلب يتضمن ذلك.',
        ],
      },
      {
        heading: 'Droit applicable et litiges',
        headingAr: 'القانون المطبق والنزاعات',
        body: [
          'Les présentes conditions sont soumises au droit marocain, notamment à la loi 31-08 relative à la protection du consommateur.',
          'En cas de litige, les parties cherchent d’abord une solution amiable. À défaut, les tribunaux de Meknès sont compétents.',
        ],
        bodyAr: [
          'تخضع هذه الشروط للقانون المغربي، خاصة القانون 31.08 المتعلق بحماية المستهلك.',
          'في حالة نزاع، تبحث الأطراف أولاً عن حل ودي. وإلا فالمحاكم المختصة هي محاكم مكناس.',
        ],
      },
    ]}
  />
  );
};

/* 2. MENTIONS LÉGALES */
export const LegalNoticePage: React.FC = () => (
  <SHELL
    icon={<FileText className="w-3.5 h-3.5" />}
    title="Mentions légales"
    titleAr="المعلومات القانونية"
    intro="Informations sur l’éditeur du site, l’hébergement et la propriété intellectuelle."
    introAr="معلومات عن ناشر الموقع والاستضافة والملكية الفكرية."
    sections={[
      {
        heading: 'Éditeur du site',
        headingAr: 'ناشر الموقع',
        body: [
          `Raison sociale : ${SITE.name}.`,
          `Adresse : ${SITE.address}.`,
          `Téléphone : ${SITE.phoneDisplay} — E-mail : ${SITE.email}.`,
          `${LEGAL_LINE('ICE', SITE.legal.ice)} — ${LEGAL_LINE('RC', SITE.legal.rc)} — ${LEGAL_LINE(
            'Patente / IF',
            SITE.legal.patente
          )}.`,
        ],
        bodyAr: [
          `الاسم التجاري: ${SITE.name}.`,
          `العنوان: ${SITE.address}.`,
          `الهاتف: ${SITE.phoneDisplay} — البريد: ${SITE.email}.`,
          `ICE: ${SITE.legal.ice || '—'} — السجل التجاري: ${SITE.legal.rc || '—'} — الضريبة المهنية: ${
            SITE.legal.patente || '—'
          }.`,
        ],
      },
      {
        heading: 'Hébergement',
        headingAr: 'الاستضافة',
        body: [
          'Le site est hébergé par Cloudflare, Inc. (Cloudflare Workers), 101 Townsend Street, San Francisco, CA 94107, États-Unis.',
          'Les messages envoyés depuis le site sont transmis par le service d’envoi d’e-mails Resend.',
        ],
        bodyAr: [
          'الموقع مستضاف من طرف Cloudflare, Inc. (Cloudflare Workers)، 101 Townsend Street, San Francisco, CA 94107، الولايات المتحدة.',
          'الرسائل المرسلة من الموقع تمر عبر خدمة إرسال البريد Resend.',
        ],
      },
      {
        heading: 'Propriété intellectuelle',
        headingAr: 'الملكية الفكرية',
        body: [
          `Les textes, visuels, logos et fiches produits du site sont la propriété de ${SITE.name}, sauf mention contraire. Toute reproduction sans autorisation écrite est interdite.`,
        ],
        bodyAr: [
          `النصوص والصور والشعارات وبطاقات المنتجات ملك لـ ${SITE.name}، ما لم يُذكر خلاف ذلك. يُمنع أي استنساخ بدون إذن كتابي.`,
        ],
      },
      {
        heading: 'Données personnelles et cookies',
        headingAr: 'المعطيات الشخصية والكوكيز',
        body: [
          'Le traitement des données personnelles est décrit dans la politique de confidentialité.',
          'Le site n’utilise pas de cookies publicitaires. Le panier et la langue choisie sont enregistrés dans le navigateur du client.',
        ],
        bodyAr: [
          'معالجة المعطيات الشخصية موضحة في سياسة الخصوصية.',
          'الموقع لا يستعمل كوكيز إعلانية. السلة واللغة المختارة تُحفظان في متصفح الزبون.',
        ],
      },
    ]}
  />
);

/* 3. POLITIQUE DE CONFIDENTIALITÉ */
export const PrivacyPage: React.FC = () => (
  <SHELL
    icon={<Lock className="w-3.5 h-3.5" />}
    title="Politique de confidentialité"
    titleAr="سياسة الخصوصية"
    intro="Cette page explique quelles données nous collectons, pourquoi, combien de temps nous les gardons, et comment exercer vos droits, conformément à la loi marocaine 09-08."
    introAr="هذه الصفحة توضح المعطيات التي نجمعها ولماذا ومدة حفظها وكيفية ممارسة حقوقك، وفق القانون المغربي 09.08."
    sections={[
      {
        heading: 'Données collectées',
        headingAr: 'المعطيات المجمعة',
        body: [
          'Formulaire de commande et de devis : nom, entreprise, ICE, téléphone, e-mail, adresse de livraison, ville, code postal et contenu de la commande.',
          'Le site n’enregistre aucune donnée bancaire. Le paiement se fait hors du site.',
        ],
        bodyAr: [
          'استمارة الطلب وعرض السعر: الاسم، الشركة، ICE، الهاتف، البريد، عنوان التوصيل، المدينة، الرمز البريدي ومحتوى الطلب.',
          'الموقع لا يسجل أي معطيات بنكية. الدفع يتم خارج الموقع.',
        ],
      },
      {
        heading: 'Finalités du traitement',
        headingAr: 'أهداف المعالجة',
        body: [
          'Traiter et livrer les commandes, envoyer un devis, assurer le suivi de commande et le service après-vente.',
          'Répondre aux demandes de contact, de maintenance et de formation.',
        ],
        bodyAr: [
          'معالجة الطلبات وتوصيلها، إرسال عرض السعر، تتبع الطلب وخدمة ما بعد البيع.',
          'الإجابة على طلبات الاتصال والصيانة والتكوين.',
        ],
      },
      {
        heading: 'Durée de conservation',
        headingAr: 'مدة الحفظ',
        body: [
          'Les données de commande sont conservées pendant la durée comptable légale au Maroc, puis supprimées.',
          'Les demandes de devis non converties en commande sont conservées au maximum 24 mois.',
        ],
        bodyAr: [
          'تُحفظ معطيات الطلب خلال المدة المحاسبية القانونية بالمغرب ثم تُحذف.',
          'طلبات عرض السعر غير المحوَّلة إلى طلب تُحفظ 24 شهراً كحد أقصى.',
        ],
      },
      {
        heading: 'Partage des données',
        headingAr: 'مشاركة المعطيات',
        body: [
          'Les données sont utilisées par notre équipe et par les prestataires techniques nécessaires : hébergement (Cloudflare), base de données (Cloudflare D1) et envoi d’e-mails (Resend).',
          'Aucune donnée n’est vendue ni cédée à des fins commerciales.',
        ],
        bodyAr: [
          'تستعمل معطياتنا من طرف فريقنا ومزودي الخدمات التقنية الضروريين: الاستضافة (Cloudflare)، قاعدة البيانات (Cloudflare D1) وإرسال البريد (Resend).',
          'لا تُبيع أي معطيات ولا تُحول لأغراض تجارية.',
        ],
      },
      {
        heading: 'Vos droits',
        headingAr: 'حقوقك',
        body: [
          `Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à ${SITE.email} ou au ${SITE.phoneDisplay}.`,
          'Vous pouvez aussi introduire une réclamation auprès de la CNDP (Commission Nationale de contrôle de la protection des Données à caractère Personnel).',
        ],
        bodyAr: [
          `يمكنك طلب الوصول إلى معطياتك أو تصحيحها أو حذفها بمراسلة ${SITE.email} أو الاتصال بـ ${SITE.phoneDisplay}.`,
          'يمكنك كذلك تقديم شكاية لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP).',
        ],
      },
    ]}
  />
);
