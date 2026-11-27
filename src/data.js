export const image = (number) => `/images/asset-${String(number).padStart(2, '0')}.webp`;
const item = (id, name, category, price, photo, detail, allergens, ready = 7, sold = 12, vegan = false) => ({ id, name, category, price, photo, detail, allergens, ready, sold, vegan });
export const products = [
  item('croissant', 'Butter croissant', 'Pastries', 42, 0, 'Three days of folding, 27 layers', 'Wheat, milk', 6.67, 8.8333),
  item('cinnamon', 'Cinnamon bun', 'Pastries', 45, 1, 'Cardamom dough, pearl sugar', 'Wheat, milk, egg', 7.17, 10.6667),
  item('cookie', 'Sea salt cookie', 'Pastries', 36, 5, 'Dark chocolate, flaky salt', 'Wheat, soy', 8.33, 11.8333, true),
  item('almond', 'Almond croissant', 'Pastries', 49, 11, 'Twice baked, almond frangipane', 'Wheat, milk, egg, almonds', 7.5, 10.5),
  item('cardamom', 'Cardamom knot', 'Pastries', 45, 12, 'Freshly ground cardamom, buttery dough', 'Wheat, milk, egg', 7.33, 11),
  item('morning', 'Morning bun', 'Pastries', 46, 13, 'Orange zest, cinnamon sugar', 'Wheat, milk', 8, 11.5),
  item('sourdough', 'Country sourdough', 'Bread', 90, 2, '36 hours, just flour, water and salt', 'Wheat', 5.8333, 11.5, true),
  item('rye', 'Seeded rye loaf', 'Bread', 85, 24, 'Slow fermented, pumpkin and sunflower seeds', 'Wheat, rye, sesame', 6.5, 12, true),
  item('strawberry', 'Strawberry layer cake', 'Cakes', 68, 3, 'Vanilla sponge, cream, strawberries', 'Wheat, milk, egg', 9, 12),
  item('lemon', 'Lemon meringue tart', 'Cakes', 59, 6, 'Bright lemon, a cloud of toasted meringue', 'Wheat, milk, egg', 8.75, 11.1667),
  item('cheesecake', 'Burnt cheesecake', 'Cakes', 62, 25, 'Dark top, soft centre', 'Milk, egg', 8, 12),
  item('flatwhite', 'Flat white', 'Coffee', 44, 10, 'Double espresso, silky steamed milk', 'Milk', 7, 18),
  item('espresso', 'Espresso', 'Coffee', 32, 26, 'Our house blend, a proper double shot', 'None', 7, 18, true),
  item('cappuccino', 'Cappuccino', 'Coffee', 44, 27, 'Espresso and a soft milk cap', 'Milk', 7, 18),
  item('filter', 'Filter coffee', 'Coffee', 38, 28, 'Fresh batch, roasted around the corner', 'None', 7, 18, true),
  item('matcha', 'Matcha latte', 'Matcha & tea', 52, 20, 'Ceremonial matcha, cold milk, ice', 'Milk', 7, 18),
  item('hotmatcha', 'Hot matcha latte', 'Matcha & tea', 52, 21, 'Whisked to order, gently steamed milk', 'Milk', 7, 18),
  item('hojicha', 'Hojicha latte', 'Matcha & tea', 52, 29, 'Roasted green tea, warm and nutty', 'Milk', 7, 18),
  item('ham', 'Ham & cheese croissant', 'Food', 65, 30, 'Our croissant, filled and toasted', 'Wheat, milk', 7, 14),
  item('avocado', 'Sourdough & avocado', 'Food', 95, 31, 'Country sourdough, lemon, fresh herbs', 'Wheat, sesame', 7, 14, true),
];
export const categories = ['Pastries', 'Bread', 'Cakes', 'Coffee', 'Matcha & tea', 'Food'];
export const boxProducts = ['croissant', 'cinnamon', 'sourdough', 'strawberry', 'cookie', 'lemon'].map(id => products.find(p => p.id === id));
export const beans = [
  { id: 'house', name: 'House espresso', price: 160, photo: 16, origin: 'BRAZIL & ETHIOPIA · NATURAL + WASHED', notes: ['Chocolate', 'Hazelnut', 'Orange'], roast: 'Medium' },
  { id: 'morningfilter', name: 'Morning filter', price: 190, photo: 14, origin: 'KENYA, NYERI · WASHED', notes: ['Blackcurrant', 'Brown sugar', 'Lime'], roast: 'Light' },
  { id: 'sunday', name: 'Slow Sunday', price: 180, photo: 15, origin: 'COLOMBIA, HUILA · WASHED', notes: ['Caramel', 'Red apple', 'Almond'], roast: 'Medium' },
  { id: 'decaf', name: 'Decaf', price: 170, photo: 17, origin: 'MEXICO, CHIAPAS · MOUNTAIN WATER', notes: ['Cocoa', 'Toffee', 'Pear'], roast: 'Medium' },
];
export const shops = [
  { name: 'Södermalm', address: 'Nytorgsgatan 31', postcode: '116 40 Stockholm', photo: 4, note: 'The first shop. And the very first batch.', hours: 'Mon–Fri 07:00–18:00 · Sat–Sun 08:00–16:00' },
  { name: 'Vasastan', address: 'Upplandsgatan 14', postcode: '113 23 Stockholm', photo: 18, note: 'A sunny window and a quiet corner.', hours: 'Mon–Fri 07:00–18:00 · Sat–Sun 08:00–16:00' },
  { name: 'Östermalm', address: 'Nybrogatan 8', postcode: '114 34 Stockholm', photo: 19, note: 'A little stop on your way to somewhere.', hours: 'Mon–Fri 07:00–18:00 · Sat–Sun 08:00–16:00' },
];
export const journal = [
  { title: 'Why we bake at five', photo: 9, tag: 'EARLY MORNINGS', text: 'The best part of the day starts before the street wakes up. Dough rests overnight, the ovens warm slowly, and each tray gets its own moment. By the time you arrive, the hard work is already done. All that is left is choosing something warm.' },
  { title: 'How to keep sourdough fresh for a week', photo: 8, tag: 'FROM THE BAKERY', text: 'Keep your loaf cut side down on a board for the first day, then wrap it in a clean cloth. Slice and freeze what you will not eat. A few minutes in the toaster brings it back to a very good morning.' },
  { title: 'What makes a proper matcha latte', photo: 21, tag: 'ON THE BAR', text: 'A good matcha starts with the powder. We whisk a small amount with warm water until it is smooth, then add milk gently. Nothing complicated. Just a little patience and the right ingredients.' },
];
