// Uygulamanın kendi "glass" görsel kimliğinden birebir taşındı — bkz. mobile/src/theme.ts
export const colors = {
  bgTop: '#eaf1fd',
  bgMid: '#f7f4fd',
  bgBottom: '#fdf1f6',
  accent: '#007aff',
  ink: '#0b0b0b',
  inkSoft: '#52514e',
  muted: '#898781',
};

// bkz. mobile/src/types.ts — DEFAULT_CATEGORIES (ikonlar hariç, renk + etiket birebir)
export const CATEGORIES = [
  { id: 'market', label: 'Market', color: '#2a78d6' },
  { id: 'yemek', label: 'Yemek', color: '#1baf7a' },
  { id: 'ulasim', label: 'Ulaşım', color: '#eda100' },
  { id: 'fatura', label: 'Fatura', color: '#008300' },
  { id: 'abonelik', label: 'Abonelik', color: '#4a3aa7' },
  { id: 'cafe', label: 'Cafe', color: '#e34948' },
  { id: 'ev', label: 'Ev', color: '#e87ba4' },
  { id: 'diger', label: 'Diğer', color: '#eb6834' },
] as const;

// bkz. mobile/src/types.ts — PRESET_PACKAGES
export const PRESET_PACKAGES = [
  {
    id: 'standard',
    name: 'Standart Bütçe',
    emoji: '🚀',
    desc: 'Market, Yemek, Ulaşım, Fatura ve Toplam bütçe dengesi',
    color: '#2a78d6',
  },
  {
    id: 'social',
    name: 'Sosyal Yaşam',
    emoji: '☕',
    desc: 'Dışarıda yemek, cafe ve market için haftalık harcama paketleri',
    color: '#e34948',
  },
  {
    id: 'saver',
    name: 'Tasarruf Modu',
    emoji: '🎯',
    desc: 'Fuzuli harcamaları kısıtlayan sıkı tasarruf limiti',
    color: '#1baf7a',
  },
] as const;
