/**
 * Available icons for land identification.
 * Each icon has an id, a display label, and an emoji/SVG representation.
 */
export const LAND_ICONS = [
  { id: 'default', label: 'أرض افتراضية', symbol: '🌾' },
  { id: 'wheat', label: 'قمح', symbol: '🌾' },
  { id: 'corn', label: 'ذرة', symbol: '🌽' },
  { id: 'rice', label: 'أرز', symbol: '🌾' },
  { id: 'olive', label: 'زيتون', symbol: '🫒' },
  { id: 'date', label: 'تمر', symbol: '🌴' },
  { id: 'citrus', label: 'حمضيات', symbol: '🍊' },
  { id: 'vegetable', label: 'خضروات', symbol: '🥬' },
  { id: 'fruit', label: 'فواكه', symbol: '🍎' },
  { id: 'grape', label: 'عنب', symbol: '🍇' },
  { id: 'alfalfa', label: 'برسيم', symbol: '🌿' },
  { id: 'cotton', label: 'قطن', symbol: '☁️' },
  { id: 'sunflower', label: 'عباد الشمس', symbol: '🌻' },
  { id: 'potato', label: 'بطاطس', symbol: '🥔' },
  { id: 'onion', label: 'بصل', symbol: '🧅' },
  { id: 'tomato', label: 'طماطم', symbol: '🍅' },
  { id: 'pepper', label: 'فلفل', symbol: '🌶️' },
  { id: 'strawberry', label: 'فراولة', symbol: '🍓' },
  { id: 'watermelon', label: 'بطيخ', symbol: '🍉' },
  { id: 'pumpkin', label: 'قرع', symbol: '🎃' },
  { id: 'carrot', label: 'جزر', symbol: '🥕' },
  { id: 'beet', label: 'شمندر', symbol: '🥔' },
  { id: 'bean', label: 'فاصوليا', symbol: '🫘' },
  { id: 'pea', label: 'بازلاء', symbol: '🫛' },
  { id: 'lentil', label: 'عدس', symbol: '🟤' },
  { id: 'chickpea', label: 'حمص', symbol: '🟡' },
  { id: 'sesame', label: 'سمسم', symbol: '⚪' },
  { id: 'flax', label: 'كتان', symbol: '🌿' },
  { id: 'tobacco', label: 'تبغ', symbol: '🌱' },
  { id: 'sugarcane', label: 'قصب السكر', symbol: '🎋' },
  { id: 'coffee', label: 'قهوة', symbol: '☕' },
  { id: 'tea', label: 'شاي', symbol: '🍵' },
  { id: 'cocoa', label: 'كاكاو', symbol: '🍫' },
  { id: 'coconut', label: 'جوز الهند', symbol: '🥥' },
  { id: 'banana', label: 'موز', symbol: '🍌' },
  { id: 'mango', label: 'مانجو', symbol: '🥭' },
  { id: 'avocado', label: 'أفوكادو', symbol: '🥑' },
  { id: 'pomegranate', label: 'رمان', symbol: '🌰' },
  { id: 'fig', label: 'تين', symbol: '🍈' },
  { id: 'almond', label: 'لوز', symbol: '🌰' },
  { id: 'pistachio', label: 'فستق', symbol: '🟢' },
  { id: 'walnut', label: 'جوز', symbol: '🌰' },
  { id: 'hazelnut', label: 'بندق', symbol: '🌰' },
]

/** Soil type icons for visual identification. */
export const SOIL_TYPE_ICONS = {
  طينية: '🧱',
  رملية: '🏖️',
  كلسية: '⚪',
  غرينية: '🌊',
  'طينية رملية': '🏜️',
  'حمراء (تير)': '🧱',
  أخرى: '❓',
}

/** Gets the icon symbol for a soil type. */
export function getSoilTypeIcon(soilType) {
  return SOIL_TYPE_ICONS[soilType] ?? '❓'
}

/** Gets a land icon by its id. */
export function getLandIconById(iconId) {
  return LAND_ICONS.find((icon) => icon.id === iconId) ?? LAND_ICONS[0]
}

/** Gets the symbol for a land icon id. */
export function getLandIconSymbol(iconId) {
  return getLandIconById(iconId).symbol
}