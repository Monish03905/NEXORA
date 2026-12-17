import type { LanguageCode } from "../types/catalog";

const copy = {
  en: {
    voiceSearch: "Voice Search",
    predictions: "AI Predictions",
    studio: "3D Studio",
    cart: "Cart & Checkout",
    search: "Search",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    wishlist: "Wishlist",
    history: "Search history",
  },
  hi: {
    voiceSearch: "वॉइस खोज",
    predictions: "AI अनुमान",
    studio: "3D स्टूडियो",
    cart: "कार्ट और चेकआउट",
    search: "खोजें",
    addToCart: "कार्ट में जोड़ें",
    buyNow: "अभी खरीदें",
    wishlist: "विशलिस्ट",
    history: "खोज इतिहास",
  },
  es: {
    voiceSearch: "Búsqueda por voz",
    predictions: "Predicciones IA",
    studio: "Estudio 3D",
    cart: "Carrito y pago",
    search: "Buscar",
    addToCart: "Añadir al carrito",
    buyNow: "Comprar ahora",
    wishlist: "Lista de deseos",
    history: "Historial de búsqueda",
  },
  fr: {
    voiceSearch: "Recherche vocale",
    predictions: "Prédictions IA",
    studio: "Studio 3D",
    cart: "Panier et paiement",
    search: "Rechercher",
    addToCart: "Ajouter au panier",
    buyNow: "Acheter",
    wishlist: "Liste de souhaits",
    history: "Historique de recherche",
  },
  ja: {
    voiceSearch: "音声検索",
    predictions: "AI予測",
    studio: "3Dスタジオ",
    cart: "カートと決済",
    search: "検索",
    addToCart: "カートに追加",
    buyNow: "今すぐ購入",
    wishlist: "お気に入り",
    history: "検索履歴",
  },
} satisfies Record<LanguageCode, Record<string, string>>;

export type TranslationKey = keyof typeof copy.en;

export function translate(language: LanguageCode, key: TranslationKey): string {
  return copy[language][key];
}
