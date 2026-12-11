import {
  formatCOP,
  GALLETORTA_BASE_PRICE,
  GALLETORTA_EXTRA_FILLING_PRICE,
  UNKNOWN_LOCALIDAD,
} from '../data/catalog';

export type CartItem =
  | {
      kind: 'product';
      key: string;
      productId: string;
      slug: string;
      name: string;
      unitPrice: number;
      quantity: number;
      image: string;
      isCookie: boolean;
    }
  | {
      kind: 'combo';
      key: string;
      comboId: string;
      name: string;
      count: 4 | 6 | 8;
      unitPrice: number;
      quantity: number;
      flavors: Record<string, number>;
    }
  | {
      kind: 'galletorta';
      key: string;
      flavor: string;
      extraFilling: boolean;
      unitPrice: number;
      quantity: number;
    };

export interface CustomerDetails {
  name: string;
  phone: string;
  localidad: string;
  barrio: string;
  address: string;
  notes: string;
}

export interface EventQuoteDetails {
  name: string;
  phone: string;
  eventType: string;
  eventDate: string;
  cookieCount: number;
  includePistacho: boolean;
  galletortaCount: number;
  cuchareableCount: number;
  flavorPreference: 'surtido' | 'personalizado';
  selectedFlavors: string[];
  localidad: string;
  notes: string;
}

export function getGalletortaPrice(extraFilling: boolean): number {
  return GALLETORTA_BASE_PRICE + (extraFilling ? GALLETORTA_EXTRA_FILLING_PRICE : 0);
}

export function getTotalCookieCount(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    if (item.kind === 'product' && item.isCookie) {
      return sum + item.quantity;
    }
    if (item.kind === 'combo') {
      return sum + item.count * item.quantity;
    }
    return sum;
  }, 0);
}

export function getHasNonCookieAnchor(items: CartItem[]): boolean {
  return items.some(
    (item) =>
      item.kind === 'galletorta' ||
      item.kind === 'combo' ||
      (item.kind === 'product' && !item.isCookie)
  );
}

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

export function getCartTotalUnits(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function formatWhatsAppOrderMessage(
  items: CartItem[],
  customer: CustomerDetails
): string {
  const lines: string[] = [];

  for (const item of items) {
    if (item.kind === 'product') {
      lines.push(
        `• ${item.quantity}x ${item.name} (${formatCOP(item.unitPrice * item.quantity)})`
      );
    } else if (item.kind === 'combo') {
      const flavorSummary = Object.entries(item.flavors)
        .filter(([, qty]) => qty > 0)
        .map(([flavorName, qty]) => `${qty} ${flavorName}`)
        .join(', ');
      lines.push(
        `• ${item.quantity}x ${item.name} [${flavorSummary}] (${formatCOP(
          item.unitPrice * item.quantity
        )})`
      );
    } else {
      const extraLabel = item.extraFilling ? ' + Relleno extra' : '';
      lines.push(
        `• ${item.quantity}x Galletorta (${item.flavor}${extraLabel}) (${formatCOP(
          item.unitPrice * item.quantity
        )})`
      );
    }
  }

  const subtotal = getCartSubtotal(items);
  const trimmedLocalidad = customer.localidad.trim();
  const hasKnownLocalidad = Boolean(trimmedLocalidad && trimmedLocalidad !== UNKNOWN_LOCALIDAD);
  const locationParts = [
    customer.address.trim() || 'Por confirmar dirección',
    customer.barrio.trim() ? `Barrio ${customer.barrio.trim()}` : '',
    hasKnownLocalidad ? `Localidad ${trimmedLocalidad}` : 'Localidad: por confirmar',
  ].filter(Boolean);

  const message = [
    `Hola! 👋 Quiero hacer un pedido en La Galletería 🍪💛`,
    ``,
    `1️⃣ Nombre: ${customer.name.trim() || 'Por confirmar'}`,
    `2️⃣ Dirección / localidad: ${locationParts.join(' · ')}`,
    `3️⃣ Cantidad y sabores 🍪:`,
    ...(lines.length > 0 ? lines : ['• (Aún no agregas productos)']),
    `4️⃣ Número de celular: ${customer.phone.trim() || 'Por confirmar'}`,
    ``,
    `Subtotal productos: ${formatCOP(subtotal)}`,
    `Domicilio: por confirmar según localidad y barrio.`,
  ];

  if (customer.notes.trim()) {
    message.push(`Notas adicionales: ${customer.notes.trim()}`);
  }

  return message.join('\n');
}

export function formatWhatsAppQuoteMessage(quote: EventQuoteDetails): string {
  const extras: string[] = [];
  if (quote.includePistacho) {
    extras.push('Incluir galletas de Pistacho (edición especial)');
  }
  if (quote.galletortaCount > 0) {
    extras.push(`${quote.galletortaCount} Galletorta(s)`);
  }
  if (quote.cuchareableCount > 0) {
    extras.push(`${quote.cuchareableCount} Cuchareable(s) de 5 oz`);
  }

  const flavorText =
    quote.flavorPreference === 'surtido'
      ? 'Surtido recomendado con los sabores más pedidos'
      : quote.selectedFlavors.length > 0
      ? quote.selectedFlavors.join(', ')
      : 'Por definir con asesoría';

  const lines = [
    `Hola! 👋 Quiero cotizar un pedido grande / evento con La Galletería 🍪💛`,
    ``,
    `• Nombre: ${quote.name.trim() || 'Por confirmar'}`,
    `• Celular: ${quote.phone.trim() || 'Por confirmar'}`,
    `• Tipo de evento: ${quote.eventType}`,
    `• Fecha tentativa: ${quote.eventDate || 'Por definir'}`,
    `• Localidad en Bogotá: ${
      quote.localidad && quote.localidad !== UNKNOWN_LOCALIDAD
        ? quote.localidad
        : 'Por confirmar según dirección'
    }`,
    `• Cantidad estimada: ${quote.cookieCount} New York Cookies`,
    `• Sabores: ${flavorText}`,
  ];

  if (extras.length > 0) {
    lines.push(`• Adicionales: ${extras.join(' · ')}`);
  }

  if (quote.notes.trim()) {
    lines.push(`• Detalles del evento: ${quote.notes.trim()}`);
  }

  lines.push(``, `Quedo atento(a) a disponibilidad y cotización. ¡Gracias!`);

  return lines.join('\n');
}
