// [name, category, price, salePrice|null, rating, reviews, stock, tags, colors, sizes, blurb]
const C = ['Black', 'Sand', 'Navy'], S = ['S', 'M', 'L'], N = ['One size'], SH = ['40', '42', '44']
const raw = [
  ['Field Overshirt', 'Apparel', 89, null, 4.6, 212, 14, ['New'], C, S, 'Heavy cotton twill overshirt with chest pockets and corozo buttons.'],
  ['Merino Crew Sweater', 'Apparel', 110, 84, 4.8, 530, 8, ['Sale'], C, S, 'Fine-gauge merino that stays warm without bulk.'],
  ['Everyday Tee 3-Pack', 'Apparel', 45, null, 4.4, 890, 60, [], ['White', 'Grey', 'Black'], S, 'Midweight organic cotton tees cut for a clean drape.'],
  ['Rain Shell Jacket', 'Apparel', 160, 128, 4.5, 301, 0, ['Sale'], C, S, 'Taped seams and a packable hood for unpredictable weather.'],
  ['Trail Runner Low', 'Footwear', 120, null, 4.7, 410, 22, ['New'], ['Grey', 'Green'], SH, 'Grippy lugged sole with a breathable knit upper.'],
  ['Leather Court Sneaker', 'Footwear', 135, 99, 4.3, 188, 5, ['Sale'], ['White', 'Black'], SH, 'Minimal full-grain leather sneaker, built to be resoled.'],
  ['Suede Chelsea Boot', 'Footwear', 175, null, 4.6, 97, 11, [], ['Sand', 'Black'], SH, 'Soft suede with elastic gussets and a crepe sole.'],
  ['Canvas Slip-On', 'Footwear', 65, null, 4.1, 260, 30, [], ['Navy', 'Sand'], SH, 'Easy slip-on with a cushioned insole.'],
  ['Stoneware Mug Set', 'Home', 38, null, 4.8, 640, 40, ['New'], ['Cream', 'Slate'], N, 'Four hand-glazed mugs, dishwasher safe.'],
  ['Linen Throw Blanket', 'Home', 79, 59, 4.7, 355, 17, ['Sale'], ['Oat', 'Clay'], N, 'Stonewashed linen that softens with every wash.'],
  ['Soy Candle Trio', 'Home', 32, null, 4.5, 720, 52, [], ['Cedar', 'Fig'], N, 'Three slow-burning candles in reusable glass.'],
  ['Oak Wall Shelf', 'Home', 58, null, 4.4, 143, 9, ['New'], ['Oak'], N, 'Solid oak shelf with hidden brackets.'],
  ['Wireless Earbuds', 'Tech', 99, 79, 4.4, 1200, 35, ['Sale'], ['Black', 'White'], N, '30-hour battery, active noise cancelling, and wireless charging.'],
  ['Mechanical Keyboard', 'Tech', 129, null, 4.7, 480, 12, ['New'], ['Grey', 'Black'], N, 'Hot-swappable switches and a machined aluminium frame.'],
  ['Desk Lamp Pro', 'Tech', 69, null, 4.3, 205, 0, [], ['Black', 'Silver'], N, 'Dimmable LED lamp with a warm-to-cool slider.'],
  ['Portable SSD 1TB', 'Tech', 119, 95, 4.8, 910, 25, ['Sale'], ['Black'], N, 'Pocket-sized drive with 1,000 MB/s transfer speeds.'],
  ['Waxed Canvas Backpack', 'Accessories', 140, null, 4.7, 330, 10, ['New'], ['Olive', 'Black'], N, '22L pack with a padded laptop sleeve.'],
  ['Leather Card Wallet', 'Accessories', 48, 36, 4.5, 770, 44, ['Sale'], ['Tan', 'Black'], N, 'Slim vegetable-tanned wallet that holds eight cards.'],
  ['Wool Beanie', 'Accessories', 29, null, 4.2, 150, 70, [], ['Grey', 'Navy'], N, 'Ribbed lambswool beanie with a soft lining.'],
  ['Polarised Sunglasses', 'Accessories', 85, null, 4.6, 275, 18, [], ['Tortoise', 'Black'], N, 'Acetate frames with scratch-resistant polarised lenses.'],
]
export const catSlug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')
export const products = raw.map((r, i) => {
  const [name, category, price, sale, rating, reviews, stock, tags, colors, sizes, description] = r
  return { id: i + 1, name, category, price, sale, rating, reviews, stock, tags, colors, sizes, description,
    images: [1, 2, 3].map(n => `https://picsum.photos/seed/${catSlug(name)}-${n}/700/700`) }
})
export const categories = ['Apparel', 'Footwear', 'Home', 'Tech', 'Accessories']
export const priceOf = p => p.sale ?? p.price
