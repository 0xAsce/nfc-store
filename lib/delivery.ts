export const ORIGINAL_CARD_PRICE = 2500;
export const CARD_PRICE = 1950;

export type DeliveryMethod = "Home" | "Desk";
export const DELIVERY_METHODS: DeliveryMethod[] = ["Home", "Desk"];

/** Desk (office) delivery fees — one per wilaya. */
export const wilayas = [
  { name: "Adrar", fee: 1200 },
  { name: "Chlef", fee: 450 },
  { name: "Laghouat", fee: 450 },
  { name: "Oum El Bouaghi", fee: 450 },
  { name: "Batna", fee: 450 },
  { name: "Béjaïa", fee: 450 },
  { name: "Biskra", fee: 450 },
  { name: "Béchar", fee: 1100 },
  { name: "Blida", fee: 450 },
  { name: "Bouira", fee: 450 },
  { name: "Tamanrasset", fee: 1200 },
  { name: "Tébessa", fee: 450 },
  { name: "Tlemcen", fee: 450 },
  { name: "Tiaret", fee: 450 },
  { name: "Tizi Ouzou", fee: 450 },
  { name: "Alger", fee: 450 },
  { name: "Djelfa", fee: 450 },
  { name: "Jijel", fee: 450 },
  { name: "Sétif", fee: 450 },
  { name: "Saïda", fee: 550 },
  { name: "Skikda", fee: 450 },
  { name: "Sidi Bel Abbès", fee: 550 },
  { name: "Annaba", fee: 450 },
  { name: "Guelma", fee: 450 },
  { name: "Constantine", fee: 350 },
  { name: "Médéa", fee: 450 },
  { name: "Mostaganem", fee: 450 },
  { name: "M'Sila", fee: 500 },
  { name: "Mascara", fee: 550 },
  { name: "Ouargla", fee: 550 },
  { name: "Oran", fee: 450 },
  { name: "El Bayadh", fee: 700 },
  { name: "Illizi", fee: 1200 },
  { name: "Bordj Bou Arréridj", fee: 450 },
  { name: "Boumerdès", fee: 450 },
  { name: "El Tarf", fee: 450 },
  { name: "Tindouf", fee: 1200 },
  { name: "Tissemsilt", fee: 450 },
  { name: "El Oued", fee: 550 },
  { name: "Khenchela", fee: 450 },
  { name: "Souk Ahras", fee: 450 },
  { name: "Tipaza", fee: 450 },
  { name: "Mila", fee: 450 },
  { name: "Aïn Defla", fee: 450 },
  { name: "Naâma", fee: 550 },
  { name: "Aïn Témouchent", fee: 450 },
  { name: "Ghardaïa", fee: 550 },
  { name: "Relizane", fee: 450 },
  { name: "Timimoun", fee: 1000 },
  { name: "Bordj Badji Mokhtar", fee: 1200 },
  { name: "Ouled Djellal", fee: 500 },
  { name: "Béni Abbès", fee: 1000 },
  { name: "In Salah", fee: 1100 },
  { name: "In Guezzam", fee: 550 },
  { name: "Touggourt", fee: 550 },
  { name: "Djanet", fee: 1100 },
  { name: "El M'Ghair", fee: 550 },
  { name: "El Meniaa", fee: 550 },
] as const;

/** Home delivery fees — one per wilaya. */
export const wilayasHome = [
  { name: "Adrar", fee: 1650 },
  { name: "Chlef", fee: 850 },
  { name: "Laghouat", fee: 900 },
  { name: "Oum El Bouaghi", fee: 800 },
  { name: "Batna", fee: 800 },
  { name: "Béjaïa", fee: 850 },
  { name: "Biskra", fee: 850 },
  { name: "Béchar", fee: 1400 },
  { name: "Blida", fee: 850 },
  { name: "Bouira", fee: 800 },
  { name: "Tamanrasset", fee: 1600 },
  { name: "Tébessa", fee: 850 },
  { name: "Tlemcen", fee: 850 },
  { name: "Tiaret", fee: 850 },
  { name: "Tizi Ouzou", fee: 850 },
  { name: "Alger", fee: 800 },
  { name: "Djelfa", fee: 900 },
  { name: "Jijel", fee: 800 },
  { name: "Sétif", fee: 800 },
  { name: "Saïda", fee: 850 },
  { name: "Skikda", fee: 800 },
  { name: "Sidi Bel Abbès", fee: 850 },
  { name: "Annaba", fee: 800 },
  { name: "Guelma", fee: 800 },
  { name: "Constantine", fee: 450 },
  { name: "Médéa", fee: 850 },
  { name: "Mostaganem", fee: 850 },
  { name: "M'Sila", fee: 800 },
  { name: "Mascara", fee: 850 },
  { name: "Ouargla", fee: 900 },
  { name: "Oran", fee: 800 },
  { name: "El Bayadh", fee: 1100 },
  { name: "Illizi", fee: 2000 },
  { name: "Bordj Bou Arréridj", fee: 800 },
  { name: "Boumerdès", fee: 800 },
  { name: "El Tarf", fee: 800 },
  { name: "Tindouf", fee: 1600 },
  { name: "Tissemsilt", fee: 850 },
  { name: "El Oued", fee: 900 },
  { name: "Khenchela", fee: 800 },
  { name: "Souk Ahras", fee: 800 },
  { name: "Tipaza", fee: 800 },
  { name: "Mila", fee: 800 },
  { name: "Aïn Defla", fee: 850 },
  { name: "Naâma", fee: 950 },
  { name: "Aïn Témouchent", fee: 850 },
  { name: "Ghardaïa", fee: 900 },
  { name: "Relizane", fee: 850 },
  { name: "Timimoun", fee: 1650 },
  { name: "Bordj Badji Mokhtar", fee: 1650 },
  { name: "Ouled Djellal", fee: 850 },
  { name: "Béni Abbès", fee: 1300 },
  { name: "In Salah", fee: 1650 },
  { name: "In Guezzam", fee: 1650 },
  { name: "Touggourt", fee: 900 },
  { name: "Djanet", fee: 1650 },
  { name: "El M'Ghair", fee: 0 },
  { name: "El Meniaa", fee: 900 },
] as const;

/**
 * Discount applied to all delivery fees.
 * 150 DA is subtracted from both Home and Desk delivery.
 */
export const DELIVERY_DISCOUNT = 150;

/** Returns the desk delivery fee for a wilaya, minus 150 DA. */
export function getDeliveryFee(w: string): number {
  const fee = wilayas.find((x) => x.name === w)?.fee ?? 0;
  return Math.max(0, fee - DELIVERY_DISCOUNT);
}

/** Returns the home delivery fee for a wilaya, minus 150 DA. */
export function getHomeDeliveryFee(w: string): number {
  const fee = wilayasHome.find((x) => x.name === w)?.fee ?? 0;
  return Math.max(0, fee - DELIVERY_DISCOUNT);
}

/**
 * Returns the delivery fee for a given wilaya + delivery method.
 * The server always calls this — never trust a client-provided fee.
 */
export function getDeliveryFeeForType(
  w: string,
  method: DeliveryMethod
): number {
  return method === "Home"
    ? getHomeDeliveryFee(w)
    : getDeliveryFee(w);
}

export function formatDA(v: number): string {
  return `${new Intl.NumberFormat("fr-DZ").format(v)} DA`;
}