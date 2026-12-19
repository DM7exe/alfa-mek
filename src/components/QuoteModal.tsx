import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileText, MessageCircle, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE, sendOrder, waLinkText } from '../data/site';
import { MOROCCAN_CITIES } from '../data/products';

export const QuoteModal: React.FC = () => {
  const { lang, quoteModalOpen, setQuoteModalOpen, quoteSubject } = useApp();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [ice, setIce] = useState('');
  const [city, setCity] = useState('Meknès');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(quoteSubject);
  const [details, setDetails] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [sentOk, setSentOk] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentWa, setSentWa] = useState('');

  useEffect(() => {
    setSubject(quoteSubject);
  }, [quoteSubject]);

  if (!quoteModalOpen) return null;

  const isAr = lang === 'ar';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const ref = `DEV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const text = [
      `Demande de devis ${ref} — ${SITE.name}`,
      `Nom : ${name}`,
      company ? `Entreprise : ${company}` : '',
      `Téléphone : ${phone}`,
      `Email : ${email}`,
      `Ville : ${city}`,
      ice ? `ICE : ${ice}` : '',
      subject ? `Objet : ${subject}` : '',
      details ? `Détails : ${details}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    setSending(true);
    const ok = await sendOrder({
      kind: 'devis',
      ref,
      name,
      company,
      phone,
      email,
      city,
      ice,
      subject,
      details,
    });
    setSending(false);
    setSentOk(ok);
    setSentWa(waLinkText(text));
    setSubmittedRef(ref);
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setSentOk(false);
    setSentWa('');
    setQuoteModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={resetAndClose} />

      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-6 py-4 bg-[#0f2342] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#fe3106]" />
            <h3 className="font-bold text-lg">
              {isAr ? 'طلب عرض سعر سريع ومجاني' : 'Devis Gratuit Express'}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {submittedRef ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
              <h4 className="text-xl font-extrabold text-[#141617]">
                {sentOk
                  ? isAr
                    ? 'تم استلام طلبكم، شكراً!'
                    : 'Merci ! Demande reçue.'
                  : isAr
                    ? 'ما قدرناش نرسلو الطلب'
                    : 'L’envoi n’a pas abouti'}
              </h4>
              <p className="text-sm text-gray-600">
                {sentOk
                  ? isAr
                    ? `مرجع: ${submittedRef}. غادي نتصلو بيكم قريب.`
                    : `Référence : ${submittedRef}. Nous vous contactons très bientôt.`
                  : isAr
                    ? 'وقع مشكل في الاتصال. المرجو المحاولة مرة أخرى أو الإرسال عبر WhatsApp.'
                    : 'Problème de connexion. Réessayez, ou envoyez la demande sur WhatsApp.'}
              </p>
              {sentOk ? (
                <div className="pt-1">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-xs font-semibold text-[#0f2342] hover:text-[#fe3106] break-all"
                  >
                    {SITE.email}
                  </a>
                </div>
              ) : (
                <a
                  href={sentWa}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  {isAr ? 'إرسال عبر WhatsApp' : 'Envoyer sur WhatsApp'}
                </a>
              )}
              <div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-sm cursor-pointer"
                >
                  {isAr ? 'إغلاق' : 'Fermer'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isAr ? 'الاسم الكامل *' : 'Nom & Prénom *'}
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Karim Benali"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isAr ? 'اسم الشركة' : 'Entreprise / Établissement'}
                  </label>
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Société SARL"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isAr ? 'الهاتف *' : 'Téléphone *'}
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 XX XX XX XX"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isAr ? 'البريد الإلكتروني *' : 'Email professionnel *'}
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@entreprise.ma"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isAr ? 'المدينة' : 'Ville'}
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:border-[#fe3106] focus:outline-none"
                  >
                    {MOROCCAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {isAr ? 'رقم التعريف الموحد ICE (اختياري)' : 'ICE Entreprise (optionnel)'}
                  </label>
                  <input
                    value={ice}
                    onChange={(e) => setIce(e.target.value)}
                    placeholder="001234567000089"
                    className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {isAr ? 'موضوع الطلب' : 'Objet / Besoin'}
                </label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={
                    isAr
                      ? 'تجهيز مقر، صيانة سنوية، تكوين...'
                      : 'Fourniture extincteurs, Maintenance annuelle, RIA, Formation...'
                  }
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {isAr ? 'تفاصيل إضافية (المساحة، الكمية...)' : 'Détails (surface m², quantités souhaitées...)'}
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#fe3106] hover:bg-[#e02401] disabled:opacity-60 disabled:cursor-wait text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>
                  {sending
                    ? isAr
                      ? 'جاري الإرسال...'
                      : 'Envoi en cours...'
                    : isAr
                      ? 'إرسال طلب عرض السعر'
                      : 'Envoyer ma demande de devis'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
