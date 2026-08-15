export const ORIGINAL_CARD_PRICE = 2500;
export const CARD_PRICE = 1950;
export const wilayas=[
{name:"Adrar",fee:900},{name:"Chlef",fee:600},{name:"Laghouat",fee:700},{name:"Oum El Bouaghi",fee:600},
{name:"Batna",fee:600},{name:"Béjaïa",fee:600},{name:"Biskra",fee:700},{name:"Béchar",fee:900},
{name:"Blida",fee:500},{name:"Bouira",fee:550},{name:"Tamanrasset",fee:1200},{name:"Tébessa",fee:700},
{name:"Tlemcen",fee:700},{name:"Tiaret",fee:700},{name:"Tizi Ouzou",fee:550},{name:"Alger",fee:500},
{name:"Djelfa",fee:700},{name:"Jijel",fee:650},{name:"Sétif",fee:600},{name:"Saïda",fee:750},
{name:"Skikda",fee:650},{name:"Sidi Bel Abbès",fee:700},{name:"Annaba",fee:500},{name:"Guelma",fee:600},
{name:"Constantine",fee:550},{name:"Médéa",fee:550},{name:"Mostaganem",fee:650},{name:"M'Sila",fee:650},
{name:"Mascara",fee:700},{name:"Ouargla",fee:800},{name:"Oran",fee:600},{name:"El Bayadh",fee:850},
{name:"Illizi",fee:1200},{name:"Bordj Bou Arréridj",fee:600},{name:"Boumerdès",fee:500},{name:"El Tarf",fee:650},
{name:"Tindouf",fee:1100},{name:"Tissemsilt",fee:700},{name:"El Oued",fee:800},{name:"Khenchela",fee:700},
{name:"Souk Ahras",fee:650},{name:"Tipaza",fee:500},{name:"Mila",fee:600},{name:"Aïn Defla",fee:600},
{name:"Naâma",fee:900},{name:"Aïn Témouchent",fee:650},{name:"Ghardaïa",fee:800},{name:"Relizane",fee:700},
{name:"Timimoun",fee:950},{name:"Bordj Badji Mokhtar",fee:1200},{name:"Ouled Djellal",fee:750},
{name:"Béni Abbès",fee:950},{name:"In Salah",fee:1100},{name:"In Guezzam",fee:1200},{name:"Touggourt",fee:800},
{name:"Djanet",fee:1200},{name:"El M'Ghair",fee:800},{name:"El Meniaa",fee:850}
] as const;
export function getDeliveryFee(w:string){return wilayas.find(x=>x.name===w)?.fee??0;}
export function formatDA(v:number){return `${new Intl.NumberFormat("fr-DZ").format(v)} DA`;}