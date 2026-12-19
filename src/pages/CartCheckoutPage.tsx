import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE, sendOrder, waLinkText } from '../data/site';
import { MOROCCAN_CITIES } from '../data/products';
import { deliveryFeeFor } from '../data/settings';
import { downloadInvoicePdf } from '../data/invoicePdf';
import { ProductVisual } from '../components/ProductVisual';
import {
  clearLastOrder,
  readLastOrder,
  saveLastOrder,
  type OrderSnapshot,
} from '../data/lastOrder';

export const CartCheckoutPage: React.FC = () => {
  const { lang, cart, updateQty, removeFromCart, clearCart, cartTotalHT, delivery } = useApp();
  const isAr = lang === 'ar';
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [ice, setIce] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Meknès');
  const [postalCode, setPostalCode] = useState('20000');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [acceptCgv, setAcceptCgv] = useState(true);
  // Après un rafraîchissement, le panier est vide : on réaffiche la dernière commande.
  const [savedOrder] = useState<OrderSnapshot | null>(() =>
    cart.length === 0 ? readLastOrder() : null
  );
  const [orderRef, setOrderRef] = useState<string | null>(savedOrder?.ref ?? null);
  const [orderOk, setOrderOk] = useState(savedOrder?.ok ?? false);
  const [sending, setSending] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [orderWa, setOrderWa] = useState('');
  const [orderedSnapshot, setOrderedSnapshot] = useState<OrderSnapshot | null>(savedOrder);

  const tva = Math.round(cartTotalHT * 0.2 * 100) / 100;
  // TVA sur les produits seulement : la livraison s’ajoute après.
  const totalTTC = cartTotalHT + tva;
  const deliveryFee = deliveryFeeFor(city, delivery);
  const totalToPay = totalTTC + deliveryFee;
  const freeDelivery = deliveryFee === 0;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || sending) return;
    const ref = `CMD-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`;
    const items = cart
      .map(
        ({ product, quantity }) =>
          `- ${quantity} × ${product.name} : ${(product.priceHT * quantity).toLocaleString('fr-MA')} MAD HT`
      )
      .join('\n');
    const text = [
      `Nouvelle commande ${ref} — ${SITE.name}`,
      `Client : ${`${firstName} ${lastName}`.trim()}`,
      company ? `Entreprise : ${company}` : '',
      `Téléphone : ${phone}`,
      `Email : ${email}`,
      `Adresse : ${address}, ${city} ${postalCode}`,
      ice ? `ICE : ${ice}` : '',
      '',
      'Produits :',
      items,
      '',
      `Total HT : ${cartTotalHT.toLocaleString('fr-MA')} MAD`,
      `TVA 20% : ${tva.toLocaleString('fr-MA')} MAD`,
      `Livraison (${city}) : ${freeDelivery ? 'Gratuite' : `${deliveryFee} MAD`}`,
      `Total à payer : ${totalToPay.toLocaleString('fr-MA')} MAD`,
    ]
      .filter((line) => line !== '')
      .join('\n');
    setSending(true);
    const ok = await sendOrder({
      kind: 'commande',
      ref,
      name: `${firstName} ${lastName}`.trim(),
      company,
      phone,
      email,
      city,
      ice,
      subject: `Commande — ${city}`,
      details: `${address}, ${city} ${postalCode}`,
      items: cart.map(
        ({ product, quantity }) =>
          `${quantity} × ${product.name} : ${(product.priceHT * quantity).toLocaleString('fr-MA')} MAD HT`
      ),
      totalHT: cartTotalHT,
      totalTTC,
      deliveryFee,
      totalToPay,
    });
    setSending(false);
    setOrderOk(ok);
    setOrderWa(waLinkText(text));
    const snapshot: OrderSnapshot = {
      ref,
      ok,
      items: cart.map(({ product, quantity }) => ({
        name: product.name,
        nameAr: product.nameAr,
        priceHT: product.priceHT,
        quantity,
      })),
      totalHT: cartTotalHT,
      totalTTC,
      deliveryFee,
      totalToPay,
      customer: `${firstName} ${lastName}`.trim() + (company ? ` (${company})` : ''),
      city,
      ice,
      phone,
      company,
      email,
      address,
      postalCode,
      createdAt: new Date().toISOString(),
      waLink: waLinkText(text),
    };
    saveLastOrder(snapshot);
    setOrderedSnapshot(snapshot);
    setOrderRef(ref);
    clearCart();
  };

  const handleDownloadPdf = async () => {
    if (!orderedSnapshot || pdfBusy) return;
    setPdfBusy(true);
    try {
      await downloadInvoicePdf(orderedSnapshot);
    } catch {
      // le navigateur peut bloquer le téléchargement
    } finally {
      setPdfBusy(false);
    }
  };

  const startNewOrder = () => {
    clearLastOrder();
    setOrderedSnapshot(null);
    setOrderRef(null);
    setOrderOk(false);
    navigate('/boutique');
  };

  if (orderRef && orderedSnapshot) {
    const failureWaLink =
      orderWa ||
      orderedSnapshot.waLink ||
      waLinkText(
        [
          `Nouvelle commande ${orderedSnapshot.ref} — ${SITE.name}`,
          `Client : ${orderedSnapshot.customer}`,
          `Téléphone : ${orderedSnapshot.phone}`,
          `Ville : ${orderedSnapshot.city}`,
          'Produits :',
          ...orderedSnapshot.items.map(
            (line) =>
              `- ${line.quantity} × ${line.name} : ${(line.priceHT * line.quantity).toLocaleString('fr-MA')} MAD HT`
          ),
          `Total à payer : ${orderedSnapshot.totalToPay.toLocaleString('fr-MA')} MAD`,
        ].join('\n')
      );
    return (
      <div className="bg-[#f9f9fb] py-12 min-h-screen">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm space-y-6">
            <div className="text-center space-y-2 border-b pb-6">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141617]">
                {orderOk
                  ? isAr
                    ? 'شكراً! توصلنا بالطلب'
                    : 'Merci ! Commande reçue.'
                  : isAr
                    ? 'ما قدرناش نرسلو الطلب'
                    : 'L’envoi n’a pas abouti'}
              </h1>
              <p className="text-sm text-gray-600">
                {isAr ? 'رقم الطلب:' : 'Référence commande :'} <strong>{orderRef}</strong>
              </p>
              <p className="text-sm text-gray-600">
                {orderOk
                  ? isAr
                    ? 'غادي نتصلو بيكم قريب لتأكيد الطلب والتوصيل.'
                    : 'Nous vous contactons très bientôt pour confirmer la commande et la livraison.'
                  : isAr
                    ? 'وقع مشكل في الاتصال. المرجو المحاولة مرة أخرى أو الإرسال عبر WhatsApp.'
                    : 'Problème de connexion. Réessayez, ou envoyez la commande sur WhatsApp.'}
              </p>
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs bg-[#fff2ef] text-[#141617] border border-[#fe3106]/20 rounded-xl px-4 py-2.5">
                <span>
                  {isAr ? 'رقم الهاتف:' : 'Téléphone :'}{' '}
                  <strong>{orderedSnapshot.phone || '—'}</strong>
                </span>
                <span className="text-gray-600">
                  {isAr
                    ? 'احفظ رقم الطلب. الطلب باقي محفوظ فهاد الجهاز.'
                    : 'Gardez la référence. La commande reste enregistrée sur cet appareil.'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-[#f9f9fb] p-4 rounded-2xl border border-gray-100">
              <div>
                <div className="text-xs text-gray-500 font-semibold">Client</div>
                <div className="font-bold text-[#141617]">{orderedSnapshot.customer}</div>
                {orderedSnapshot.ice && (
                  <div className="text-xs text-gray-600">ICE : {orderedSnapshot.ice}</div>
                )}
              </div>
              <div>
                <div className="text-xs text-gray-500 font-semibold">Livraison</div>
                <div className="font-bold text-[#141617]">{orderedSnapshot.city}, Maroc</div>
                <div className="text-xs text-gray-600">
                  Délai et mode de paiement à confirmer avec notre équipe
                </div>
              </div>
            </div>

            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b text-xs text-gray-500">
                  <th className="py-2 text-start">Produit</th>
                  <th className="py-2 text-center">Qté</th>
                  <th className="py-2 text-end">Total HT</th>
                </tr>
              </thead>
              <tbody>
                {orderedSnapshot.items.map((line, index) => (
                  <tr key={`${line.name}-${index}`} className="border-b border-gray-100">
                    <td className="py-2.5 font-medium">{isAr ? line.nameAr : line.name}</td>
                    <td className="py-2.5 text-center">{line.quantity}</td>
                    <td className="py-2.5 text-end font-semibold">
                      {(line.priceHT * line.quantity).toLocaleString('fr-MA')} MAD
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex flex-col items-end text-sm space-y-1">
              <div>
                Total HT : <strong>{orderedSnapshot.totalHT.toLocaleString('fr-MA')} MAD</strong>
              </div>
              <div>
                TVA 20% :{' '}
                <strong>
                  {(orderedSnapshot.totalTTC - orderedSnapshot.totalHT).toLocaleString('fr-MA')} MAD
                </strong>
              </div>
              <div>
                {isAr ? 'التوصيل' : 'Livraison'} ({orderedSnapshot.city}) :{' '}
                <strong>
                  {orderedSnapshot.deliveryFee === 0
                    ? isAr
                      ? 'مجاني'
                      : 'Gratuite'
                    : `${orderedSnapshot.deliveryFee.toLocaleString('fr-MA')} MAD`}
                </strong>
              </div>
              <div className="text-lg font-extrabold text-[#fe3106]">
                {isAr ? 'المجموع الإجمالي' : 'Total à payer'} :{' '}
                {orderedSnapshot.totalToPay.toLocaleString('fr-MA')} MAD
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl border border-gray-200 bg-[#f9f9fb]">
              <img
                src={`https://api.qrdx.dev/v1/qr?data=${encodeURIComponent(
                  `${window.location.origin}/suivi`
                )}&format=svg`}
                alt="QR code pour suivre la commande"
                width={112}
                height={112}
                loading="lazy"
                className="w-28 h-28 bg-white p-1.5 rounded-xl border border-gray-200 shrink-0"
              />
              <div className="text-center sm:text-start space-y-1">
                <div className="font-bold text-sm text-[#141617]">
                  {isAr ? 'تتبع طلبك بهاتفك' : 'Suivez votre commande avec votre téléphone'}
                </div>
                <p className="text-xs text-gray-600">
                  {isAr
                    ? 'امسح رمز QR بكاميرا الهاتف، ثم أدخل رقم هاتفك فصفحة التتبع.'
                    : 'Scannez ce QR code avec la caméra du téléphone, puis entrez votre numéro sur la page de suivi.'}
                </p>
                <p className="text-[11px] text-gray-500">
                  {isAr ? 'رقم الهاتف:' : 'Téléphone :'}{' '}
                  <strong>{orderedSnapshot.phone || '—'}</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-between gap-3 pt-4 border-t no-print">
              {orderOk ? (
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 font-bold text-sm break-all"
                >
                  <Mail className="w-4 h-4" />
                  {SITE.email}
                </a>
              ) : (
                <a
                  href={failureWaLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  {isAr ? 'إرسال الطلب فـ WhatsApp' : 'Envoyer sur WhatsApp'}
                </a>
              )}
              <button
                type="button"
                onClick={() => void handleDownloadPdf()}
                disabled={pdfBusy}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#141617] hover:bg-black disabled:opacity-60 text-white font-bold text-sm cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {pdfBusy
                  ? isAr
                    ? 'جاري تحضير PDF...'
                    : 'Préparation PDF...'
                  : isAr
                    ? 'تحميل الفاتورة PDF'
                    : 'Télécharger la facture PDF'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 font-bold text-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                {isAr ? 'طباعة وصل الطلب' : 'Imprimer le Bon de Commande'}
              </button>
              <Link
                to={`/suivi?phone=${encodeURIComponent(orderedSnapshot.phone)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#fe3106] text-[#fe3106] font-bold text-sm"
              >
                <Truck className="w-4 h-4" />
                {isAr ? 'تتبع الطلب' : 'Suivre ma commande'}
              </Link>
              <button
                type="button"
                onClick={startNewOrder}
                className="px-6 py-2.5 rounded-xl bg-[#fe3106] text-white font-bold text-sm cursor-pointer"
              >
                {isAr ? 'طلب جديد' : 'Nouvelle commande'}
              </button>
              <Link
                to="/boutique"
                className="px-6 py-2.5 rounded-xl border border-gray-300 font-bold text-sm"
              >
                {isAr ? 'العودة للمتجر' : 'Continuer vos achats'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f9fb] py-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#141617] mb-6">
          {isAr ? 'السلة وإتمام الطلب' : 'Panier & Validation de Commande'}
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center space-y-4">
            <ShoppingBag className="w-14 h-14 text-gray-300 mx-auto" />
            <h2 className="text-xl font-bold text-[#141617]">
              {isAr ? 'سلتك فارغة' : 'Votre panier est vide'}
            </h2>
            <p className="text-sm text-gray-500">
              {isAr
                ? 'أضف طفايات أو معدات سلامة من المتجر أو استخدم حاسبة المطابقة.'
                : 'Ajoutez des équipements depuis la boutique ou utilisez notre simulateur de conformité.'}
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link
                to="/boutique"
                className="px-6 py-3 rounded-xl bg-[#fe3106] text-white font-bold text-sm"
              >
                {isAr ? 'تصفح المتجر' : 'Aller à la Boutique'}
              </Link>
              <Link
                to="/simulateur"
                className="px-6 py-3 rounded-xl bg-[#0f2342] text-white font-bold text-sm"
              >
                {isAr ? 'حاسبة الاحتياجات' : 'Lancer le Simulateur'}
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Cart Items + Billing Form */}
            <div className="lg:col-span-7 space-y-6">
              {/* Cart Items */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-5 space-y-4">
                <h2 className="font-bold text-lg text-[#141617]">
                  {isAr ? 'المنتجات المختارة' : 'Articles dans votre panier'} ({cart.length})
                </h2>
                <div className="divide-y divide-gray-100">
                  {cart.map(({ product, quantity }) => (
                    <div key={product.id} className="py-3.5 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-[#f9f9fb] border border-gray-100 flex items-center justify-center shrink-0">
                        <ProductVisual
                          type={product.visualType}
                          imageUrl={product.imageUrl}
                          name={product.name}
                          className="w-14 h-14"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/produit/${product.slug}`}
                          className="font-bold text-sm text-[#141617] hover:text-[#fe3106] line-clamp-1"
                        >
                          {isAr ? product.nameAr : product.name}
                        </Link>
                        <div className="text-xs text-gray-500">
                          {product.priceHT.toLocaleString('fr-MA')} MAD HT / unité
                        </div>
                      </div>
                      <div className="inline-flex items-center border border-gray-200 rounded-lg bg-gray-50">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, quantity - 1)}
                          className="p-1.5 hover:text-[#fe3106] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, quantity + 1)}
                          className="p-1.5 hover:text-[#fe3106] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-end w-24 font-extrabold text-sm">
                        {(product.priceHT * quantity).toLocaleString('fr-MA')} DH
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-gray-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Billing Form (with Moroccan ICE) */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 space-y-4">
                <h2 className="font-bold text-lg text-[#141617]">
                  {isAr ? 'معلومات الفوترة والتوصيل (المغرب)' : 'Détails de facturation & livraison (Maroc)'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Prénom *</label>
                    <input
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Nom *</label>
                    <input
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Nom de l’entreprise (facultatif)
                    </label>
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ex : Atlas Logistique SARL"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      ICE Entreprise (15 chiffres — Facture B2B)
                    </label>
                    <input
                      value={ice}
                      onChange={(e) => setIce(e.target.value)}
                      placeholder="001234567000089"
                      maxLength={15}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Adresse de livraison (Maroc) *
                  </label>
                  <input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="N°, Rue, Quartier / Zone Industrielle"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Ville *</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:border-[#fe3106] focus:outline-none"
                    >
                      {MOROCCAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <p
                      className={`mt-1 text-[11px] font-semibold ${
                        freeDelivery ? 'text-emerald-600' : 'text-gray-500'
                      }`}
                    >
                      {freeDelivery
                        ? isAr
                          ? `التوصيل مجاني في ${delivery.freeCity}`
                          : `Livraison gratuite à ${delivery.freeCity}`
                        : isAr
                          ? `التوصيل إلى ${city}: ${delivery.deliveryFee} درهم`
                          : `Livraison ${city} : ${delivery.deliveryFee} MAD`}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Code postal</label>
                    <input
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Téléphone *</label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+212 6 XX XX XX XX"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">E-mail *</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contact@entreprise.ma"
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#fe3106] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Order Summary & Payment Methods */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-soft p-6 space-y-5 sticky top-24">
                <h2 className="font-bold text-lg text-[#141617]">
                  {isAr ? 'ملخص الطلب والدفع' : 'Votre Commande'}
                </h2>

                <div className="space-y-2 text-sm border-b pb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>{isAr ? 'المجموع بدون ضريبة' : 'Sous-total HT'}</span>
                    <span className="font-semibold">{cartTotalHT.toLocaleString('fr-MA')} MAD</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>TVA (20%)</span>
                    <span className="font-semibold">{tva.toLocaleString('fr-MA')} MAD</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>
                      {isAr ? 'التوصيل' : 'Livraison'} ({city})
                    </span>
                    <span className={`font-bold ${freeDelivery ? 'text-emerald-600' : ''}`}>
                      {freeDelivery
                        ? isAr
                          ? 'مجاني'
                          : 'Gratuite'
                        : `${deliveryFee.toLocaleString('fr-MA')} MAD`}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-extrabold text-[#141617] pt-2 border-t">
                    <span>{isAr ? 'المجموع الإجمالي' : 'Total à payer'}</span>
                    <span className="text-[#fe3106]">{totalToPay.toLocaleString('fr-MA')} MAD</span>
                  </div>
                </div>

                {/* Payment */}
                <div className="p-3.5 rounded-xl border border-gray-200 bg-[#f9f9fb] text-xs text-gray-600">
                  <div className="font-bold text-[#141617] mb-1">
                    {isAr ? 'طريقة الدفع' : 'Mode de paiement'}
                  </div>
                  {isAr
                    ? 'نتصل بكم بعد الطلب لتأكيد طريقة الدفع ومدة التوصيل.'
                    : 'Nous vous contactons après la commande pour confirmer le mode de paiement et le délai de livraison.'}
                </div>

                <label className="flex items-start gap-2 text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={acceptCgv}
                    onChange={(e) => setAcceptCgv(e.target.checked)}
                    className="mt-0.5 accent-[#fe3106]"
                  />
                  <span>
                    {isAr ? 'قرأت ' : 'J’ai lu et j’accepte les '}
                    <Link to="/cgv" target="_blank" className="text-[#fe3106] font-bold underline">
                      {isAr ? 'الشروط العامة للبيع' : 'Conditions Générales de Vente (CGV)'}
                    </Link>
                    {isAr ? ' وأوافق عليها وأؤكد الطلب.' : ' et je confirme la commande.'}
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3.5 rounded-xl bg-[#fe3106] hover:bg-[#e02401] disabled:opacity-60 disabled:cursor-wait text-white font-extrabold text-sm shadow-lg shadow-[#fe3106]/25 transition-colors cursor-pointer"
                >
                  {sending
                    ? isAr
                      ? 'جاري الإرسال...'
                      : 'Envoi en cours...'
                    : isAr
                      ? 'تأكيد الطلب الآن'
                      : 'Commander maintenant'}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Facture avec TVA fournie</span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
