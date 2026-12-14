import { DISHES, RESTAURANT } from '../data/menu.js';

export const WHATSAPP_NUMBER = RESTAURANT.whatsapp;

const naira = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

/** ₦5,500 */
export function formatNaira(amount) {
  return naira.format(amount).replace('NGN', '₦').replace(/\s/g, '');
}

export function dishById(id) {
  return DISHES.find((dish) => dish.id === id);
}

/**
 * Builds the WhatsApp deep link. The message lists every selected meal with its
 * quantity and line total, then the order total, so the restaurant can confirm
 * without asking follow-up questions.
 */
export function buildOrderMessage(lines) {
  const rows = lines.map(
    (line) => `• ${line.quantity} × ${line.name} — ${formatNaira(line.price * line.quantity)}`,
  );
  const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const hasAlcohol = lines.some((line) => dishById(line.id)?.ageRestricted);

  return [
    `*New order — ${RESTAURANT.name}*`,
    '',
    `Hello ${RESTAURANT.shortName}! I would like to order:`,
    '',
    ...rows,
    '',
    `*Total: ${formatNaira(total)}*`,
    `${count} item${count === 1 ? '' : 's'}`,
    ...(hasAlcohol ? ['', 'Contains alcohol — 18+ only, ID may be requested on delivery.'] : []),
    '',
    'Name:',
    'Delivery address / Pickup:',
    'Preferred time:',
  ].join('\n');
}

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function orderLink(lines) {
  return whatsappLink(buildOrderMessage(lines));
}

export function enquiryLink() {
  return whatsappLink(
    `Hello ${RESTAURANT.name}! I would like to ask about a table reservation.`,
  );
}
