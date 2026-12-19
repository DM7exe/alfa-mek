import { SITE } from './site';
import type { OrderSnapshot } from './lastOrder';

const money = (value: number): string =>
  `${value.toLocaleString('fr-MA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MAD`;

const formatDate = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('fr-MA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Génère et télécharge la facture / bon de commande en PDF (100% navigateur,
 * aucune donnée client envoyée à un service externe).
 */
export const downloadInvoicePdf = async (order: OrderSnapshot): Promise<void> => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageW = 210;
  const margin = 16;
  const contentW = pageW - margin * 2;
  const red: [number, number, number] = [254, 49, 6];
  const dark: [number, number, number] = [20, 22, 23];
  const gray: [number, number, number] = [100, 106, 112];

  // Bande de marque en haut
  doc.setFillColor(...dark);
  doc.rect(0, 0, pageW, 30, 'F');
  doc.setFillColor(...red);
  doc.rect(0, 30, pageW, 1.6, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text(SITE.name, margin, 15);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(210, 214, 218);
  doc.text(SITE.tagline.fr, margin, 21);

  // Titre à droite
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('BON DE COMMANDE', pageW - margin, 14, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`N° ${order.ref}`, pageW - margin, 20, { align: 'right' });
  doc.text(formatDate(order.createdAt), pageW - margin, 25, { align: 'right' });

  let y = 42;

  // Bloc client
  doc.setTextColor(...gray);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('CLIENT', margin, y);
  y += 5;
  doc.setTextColor(...dark);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(order.customer || '—', margin, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(55, 60, 65);
  if (order.company) {
    const cl = doc.splitTextToSize(`Entreprise : ${order.company}`, 110);
    doc.text(cl, margin, y);
    y += 4.5 * cl.length;
  }
  if (order.ice) {
    const cl = doc.splitTextToSize(`ICE : ${order.ice}`, 110);
    doc.text(cl, margin, y);
    y += 4.5 * cl.length;
  }
  if (order.phone) {
    const cl = doc.splitTextToSize(`Téléphone : ${order.phone}`, 110);
    doc.text(cl, margin, y);
    y += 4.5 * cl.length;
  }
  if (order.email) {
    const cl = doc.splitTextToSize(`E-mail : ${order.email}`, 110);
    doc.text(cl, margin, y);
    y += 4.5 * cl.length;
  }
  if (order.address || order.city) {
    const addr = [order.address, order.city, order.postalCode].filter(Boolean).join(', ');
    // Limiter la largeur pour ne pas chevaucher l'encadré livraison (débute à x=132).
    const lines = doc.splitTextToSize(`Adresse : ${addr}`, 110);
    doc.text(lines, margin, y);
    y += 4.5 * lines.length;
  }

  // Encadré livraison à droite
  const boxW = 62;
  const boxX = pageW - margin - boxW;
  let boxY = 42;
  doc.setDrawColor(220, 223, 226);
  doc.setFillColor(249, 249, 251);
  doc.roundedRect(boxX, boxY, boxW, 26, 2.5, 2.5, 'FD');
  doc.setTextColor(...gray);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('LIVRAISON', boxX + 4, boxY + 6);
  doc.setTextColor(...dark);
  doc.setFontSize(9.5);
  doc.text(order.city || 'Maroc', boxX + 4, boxY + 12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(70, 75, 80);
  doc.setFontSize(8.5);
  doc.text(
    order.deliveryFee > 0 ? `Frais : ${money(order.deliveryFee)}` : 'Livraison gratuite',
    boxX + 4,
    boxY + 18
  );
  doc.text('Paiement à la confirmation', boxX + 4, boxY + 22.5);
  boxY += 0;

  y = Math.max(y + 8, 92);

  // Tableau des articles
  const colQty = margin + contentW - 78;
  const colPU = margin + contentW - 48;
  const colTotal = pageW - margin;
  const headH = 9;
  doc.setFillColor(...dark);
  doc.rect(margin, y, contentW, headH, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('DÉSIGNATION', margin + 3, y + 6);
  doc.text('QTÉ', colQty + 12, y + 6, { align: 'center' });
  doc.text('P.U. HT', colPU + 18, y + 6, { align: 'right' });
  doc.text('TOTAL HT', colTotal - 3, y + 6, { align: 'right' });
  y += headH;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  const lineH = 4.6;
  order.items.forEach((item, index) => {
    const nameLines = doc.splitTextToSize(item.name, colQty - margin - 6);
    const rowH = Math.max(9, nameLines.length * lineH + 4);
    if (y + rowH > 255) {
      doc.addPage();
      y = 20;
    }
    if (index % 2 === 1) {
      doc.setFillColor(249, 249, 251);
      doc.rect(margin, y, contentW, rowH, 'F');
    }
    doc.setTextColor(...dark);
    doc.text(nameLines, margin + 3, y + 5.5);
    doc.text(String(item.quantity), colQty + 12, y + 5.5, { align: 'center' });
    doc.text(money(item.priceHT), colPU + 18, y + 5.5, { align: 'right' });
    doc.setFont('helvetica', 'bold');
    doc.text(money(item.priceHT * item.quantity), colTotal - 3, y + 5.5, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setDrawColor(230, 232, 235);
    doc.line(margin, y + rowH, pageW - margin, y + rowH);
    y += rowH;
  });

  // Totaux
  y += 8;
  const tva = order.totalTTC - order.totalHT;
  const totalsX = pageW - margin - 72;
  const rowTotal = (label: string, value: string, bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(bold ? 11 : 9.5);
    doc.setTextColor(bold ? dark[0] : 70, bold ? dark[1] : 75, bold ? dark[2] : 80);
    doc.text(label, totalsX, y);
    if (bold) doc.setTextColor(...red);
    doc.text(value, pageW - margin, y, { align: 'right' });
    y += bold ? 7 : 5.5;
  };
  rowTotal('Total HT', money(order.totalHT));
  rowTotal(`TVA 20 %`, money(tva));
  rowTotal(
    `Livraison (${order.city || 'Maroc'})`,
    order.deliveryFee === 0 ? 'Gratuite' : money(order.deliveryFee)
  );
  doc.setDrawColor(220, 223, 226);
  doc.line(totalsX, y - 3.5, pageW - margin, y - 3.5);
  rowTotal('Total à payer TTC', money(order.totalToPay), true);

  // Pied de page
  const footerY = 276;
  doc.setDrawColor(220, 223, 226);
  doc.line(margin, footerY - 6, pageW - margin, footerY - 6);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...dark);
  doc.text(`${SITE.name} — ${SITE.tagline.fr}`, margin, footerY);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...gray);
  doc.setFontSize(8);
  doc.text(`${SITE.address}`, margin, footerY + 4.2);
  doc.text(`${SITE.phoneDisplay}  ·  ${SITE.email}`, margin, footerY + 8.4);
  const legal: { ice?: string; rc?: string; patente?: string } = SITE.legal;
  const legalParts = [
    legal.ice ? `ICE : ${legal.ice}` : '',
    legal.rc ? `RC : ${legal.rc}` : '',
    legal.patente ? `Patente : ${legal.patente}` : '',
  ].filter(Boolean);
  if (legalParts.length > 0) {
    doc.text(legalParts.join('  ·  '), margin, footerY + 12.6);
  }
  doc.text('Merci de votre confiance.', pageW - margin, footerY, { align: 'right' });

  doc.save(`Facture-${order.ref}.pdf`);
};
