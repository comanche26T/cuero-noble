const WHATSAPP_BASE_URL = "https://wa.me/51929502963";
const DISCOUNT_RATE = 0.35;

function calculateDiscountPrice(listPrice) {
  if (typeof listPrice !== "number") {
    return null;
  }

  return Math.round(listPrice * (1 - DISCOUNT_RATE));
}

const products = [
  {
    id: "situate-p723264",
    name: "Botines Hombre Cat Situate",
    brand: "CAT",
    model: "Situate",
    code: "P723264",
    material: "Cuero",
    color: null,
    listPrice: 659.9,
    sizes: ["7 US", "7.5 US", "8 US", "8.5 US", "9 US", "9.5 US", "10 US", "10.5 US", "11 US", "11.5 US", "12 US"],
    sourceUrl: "https://www.falabella.com.pe/falabella-pe/product/20970728/Botines-Hombre-Cat-Situate/20970730",
    fallbackImage: "assets/fallback-situate-p723264.png",
    images: [
      "https://media.falabella.com/falabellaPE/20970730_1/w=1200,h=1200,fit=cover",
      "https://media.falabella.com/falabellaPE/20970730_2/w=1200,h=1200,fit=cover",
      "https://media.falabella.com/falabellaPE/20970730_3/w=1200,h=1200,fit=cover"
    ],
    details: ["Ajuste con cordones", "Punta redonda", "Horma normal"]
  },
  {
    id: "founder-p717819",
    name: "Botines Hombre Cat Founder",
    brand: "CAT",
    model: "Founder",
    code: "P717819",
    material: "Cuero",
    color: null,
    listPrice: 599.9,
    sizes: ["40", "40.5", "41", "41.5", "42", "42.5", "43", "43.5"],
    sourceUrl: "https://www.falabella.com.pe/falabella-pe/product/21206031/botines-hombre-cat/21206032",
    fallbackImage: "assets/fallback-founder-p717819.png",
    images: [
      "https://media.falabella.com/falabellaPE/21206032_1/w=1200,h=1200,fit=cover",
      "https://media.falabella.com/falabellaPE/21206032_2/w=1200,h=1200,fit=cover",
      "https://media.falabella.com/falabellaPE/21206032_3/w=1200,h=1200,fit=cover"
    ],
    details: ["Punta redonda", "Horma normal", "Hecho en Camboya"]
  },
  {
    id: "founder-p717821",
    name: "Botines Hombre Cat Founder",
    brand: "CAT",
    model: "Founder",
    code: "P717821",
    material: "Cuero",
    color: null,
    listPrice: 599.9,
    sizes: ["40", "40.5", "41", "41.5", "42", "42.5", "43", "43.5"],
    sourceUrl: "https://www.falabella.com.pe/falabella-pe/product/21206040/botines-hombre-cat/21206043",
    fallbackImage: "assets/fallback-founder-p717821.png",
    images: [
      "https://media.falabella.com/falabellaPE/21206043_1/w=1200,h=1200,fit=cover",
      "https://media.falabella.com/falabellaPE/21206043_2/w=1200,h=1200,fit=cover",
      "https://media.falabella.com/falabellaPE/21206043_3/w=1200,h=1200,fit=cover"
    ],
    details: ["Punta redonda", "Horma normal", "Hecho en Camboya"]
  },
  {
    id: "founder-wp-p725570",
    name: "Botas Cat Hombre Founder WP P725570",
    brand: "CAT",
    model: "Founder",
    code: "P725570",
    material: "Cuero nobuck",
    color: null,
    // Editable: Oechsle muestra el modelo como agotado, por eso el precio se confirma por WhatsApp.
    listPrice: null,
    sizes: [],
    sourceUrl: "https://www.oechsle.pe/botas-cat-hombre-founder-wp-p725570-3062927/p",
    fallbackImage: "assets/fallback-founder-wp-p725570.png",
    images: [
      "https://oechsle.vteximg.com.br/arquivos/ids/24771602-1000-1000/3062927.jpg?v=638639455441900000",
      "https://oechsle.vteximg.com.br/arquivos/ids/24771603-1000-1000/3062927_1.jpg?v=638639455458930000",
      "https://oechsle.vteximg.com.br/arquivos/ids/24771604-1000-1000/3062927_2.jpg?v=638639455462200000"
    ],
    details: ["Waterproof", "Suela de goma", "Forro interno de nylon en malla"]
  },
  {
    id: "founder-wp-p721593",
    name: "Botas Cat Hombre Founder WP P721593",
    brand: "CAT",
    model: "Founder",
    code: "P721593",
    material: "Cuero nobuck",
    color: null,
    // Editable: Oechsle muestra el modelo como agotado, por eso el precio se confirma por WhatsApp.
    listPrice: null,
    sizes: [],
    sourceUrl: "https://www.oechsle.pe/botas-cat-hombre-founder-wp-p721593-3062900/p",
    fallbackImage: "assets/fallback-founder-wp-p721593.png",
    images: [
      "https://oechsle.vteximg.com.br/arquivos/ids/24771596-1000-1000/3062900.jpg?v=638639455331500000",
      "https://oechsle.vteximg.com.br/arquivos/ids/24771597-1000-1000/3062900_1.jpg?v=638639455346300000",
      "https://oechsle.vteximg.com.br/arquivos/ids/24771598-1000-1000/3062900_2.jpg?v=638639455349670000"
    ],
    details: ["Waterproof", "Suela de goma", "Plantilla de espuma"]
  },
  {
    id: "elude-wp-p720686-cafe",
    name: "Botas Cat Hombre Elude WP P720686 Café",
    brand: "CAT",
    model: "Elude",
    code: "P720686",
    material: "Cuero nubuck",
    color: "Café",
    // Editable: Oechsle muestra el modelo como agotado, por eso el precio se confirma por WhatsApp.
    listPrice: null,
    sizes: [],
    sourceUrl: "https://www.oechsle.pe/botas-cat-hombre-elude-wp-p720686-cafe-3014929/p",
    fallbackImage: "assets/fallback-elude-p720686.png",
    images: [
      "https://oechsle.vteximg.com.br/arquivos/ids/23337296-1000-1000/3014929.jpg?v=639002225606370000",
      "https://oechsle.vteximg.com.br/arquivos/ids/23337297-1000-1000/3014929_1.jpg?v=639002225616200000",
      "https://oechsle.vteximg.com.br/arquivos/ids/23337298-1000-1000/3014929_2.jpg?v=639002225622870000"
    ],
    details: ["Waterproof", "Suela de goma con tracción", "Plantilla Ease"]
  }
];

window.CUERO_NOBLE_PRODUCTS = products;
window.calculateDiscountPrice = calculateDiscountPrice;
window.WHATSAPP_BASE_URL = WHATSAPP_BASE_URL;
