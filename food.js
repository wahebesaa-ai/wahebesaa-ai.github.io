// Recognises foods in a photo on the phone itself. The photo is not uploaded anywhere.
// Model: OpenAI CLIP ViT-B/16 (MIT), run with transformers.js.
const LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
const ID = 'Xenova/clip-vit-base-patch16';
// [Arabic name, description for the model, kcal per 100 g, usual portion in g]
export const FOODS = [
  ['أرز أبيض', 'cooked white rice', 130, 180], ['أرز أصفر', 'yellow rice', 140, 180], ['مقلوبة', 'maqluba, upside down rice cake with eggplant and chicken', 165, 300], ['منسف', 'mansaf, a tray of rice and lamb topped with almonds and pine nuts', 180, 350], ['مجدرة', 'mujaddara, brown lentils with rice topped with crispy fried onions', 150, 250], ['كبسة أو برياني', 'biryani rice with meat', 165, 300],
  ['مسخن', 'musakhan, roast chicken pieces on flatbread with red sumac onions', 235, 300], ['ورق دوالي', 'dolma, small rolled stuffed grape leaves', 150, 150], ['كوسا محشي', 'stuffed zucchini with rice and meat', 110, 250], ['ملفوف محشي', 'stuffed cabbage rolls', 115, 200], ['ملوخية', 'molokhia green stew', 60, 250], ['بامية', 'okra stew in tomato sauce', 65, 250], ['فاصوليا باللحمة', 'bean stew in tomato sauce', 95, 250], ['بازيلا وجزر', 'pea and carrot stew', 80, 250], ['فريكة', 'freekeh cooked green wheat', 130, 180], ['برغل', 'cooked bulgur', 100, 180],
  ['دجاج مشوي', 'grilled or roasted chicken', 190, 150], ['دجاج مقلي', 'fried chicken', 265, 150], ['شيش طاووق', 'chicken skewers shish tawook', 175, 150], ['كباب', 'kebab, grilled minced meat skewers', 240, 150], ['ستيك لحمة', 'beef steak', 235, 150], ['سمك مشوي', 'grilled fish', 150, 150], ['سمك مقلي', 'fried fish', 230, 150], ['شاورما', 'shawarma wrap', 215, 250], ['كبة', 'fried kibbeh', 270, 90], ['نقانق', 'sausages', 290, 100], ['تونة', 'canned tuna', 130, 100],
  ['بيض مسلوق', 'boiled eggs', 155, 100], ['بيض مقلي', 'fried eggs', 195, 100], ['عجة أو أومليت', 'omelette', 170, 130], ['شكشوكة', 'shakshuka, eggs in tomato sauce', 100, 250],
  ['خبز عربي', 'pita bread', 270, 60], ['خبز توست', 'sliced bread toast', 265, 60], ['خبز طابون', 'taboon flatbread', 265, 100], ['كعك بسمسم', 'sesame bread ring', 310, 100], ['كرواسون', 'croissant', 405, 60], ['مناقيش زعتر', 'manakish flatbread with zaatar', 320, 130], ['بيتزا', 'pizza', 265, 200], ['برغر', 'hamburger', 250, 220], ['ساندويش', 'sandwich', 240, 180], ['بطاطا مقلية', 'french fries', 310, 120], ['بطاطا مسلوقة', 'boiled potatoes', 87, 170], ['بطاطا مهروسة', 'mashed potatoes', 110, 180], ['معكرونة', 'pasta with tomato sauce', 140, 250], ['معكرونة بالبشاميل', 'baked pasta with bechamel', 190, 250], ['نودلز', 'noodles', 140, 250],
  ['حمص', 'hummus dip', 170, 100], ['فول', 'ful medames mashed fava beans', 110, 200], ['فلافل', 'falafel', 333, 85], ['متبل', 'mutabbal eggplant dip', 130, 100], ['لبنة', 'labneh strained yogurt with olive oil', 170, 60], ['لبن زبادي', 'bowl of plain yogurt', 62, 200], ['جبنة بيضاء', 'white cheese', 265, 50], ['زيتون', 'olives', 145, 35], ['زيت وزعتر', 'zaatar with olive oil', 450, 25],
  ['سلطة خضار', 'chopped vegetable salad with cucumber and tomato', 45, 150], ['تبولة', 'tabbouleh parsley salad', 120, 150], ['فتوش', 'fattoush salad with fried bread', 110, 180], ['خيار', 'cucumbers', 15, 120], ['بندورة', 'tomatoes', 18, 120], ['جزر', 'carrots', 41, 80], ['خضار مطبوخة', 'steamed mixed vegetables', 55, 180], ['ذرة', 'corn', 96, 130],
  ['شوربة عدس', 'lentil soup', 65, 300], ['شوربة خضار', 'vegetable soup', 40, 300], ['شوربة شعيرية ودجاج', 'chicken noodle soup', 40, 300], ['شوفان', 'oatmeal porridge', 75, 240], ['كورن فليكس بحليب', 'breakfast cereal with milk', 110, 250],
  ['موز', 'bananas', 89, 110], ['تفاح', 'apples', 52, 170], ['برتقال', 'oranges', 47, 150], ['عنب', 'grapes', 69, 150], ['بطيخ', 'watermelon', 30, 300], ['فراولة', 'strawberries', 32, 150], ['مانجا', 'mango', 60, 170], ['تين', 'figs', 74, 100], ['رمان', 'pomegranate', 83, 150], ['خوخ أو دراق', 'peaches', 39, 150], ['أفوكادو', 'avocado', 160, 100], ['تمر', 'dates fruit', 280, 40], ['سلطة فواكه', 'fruit salad', 55, 200],
  ['مكسرات', 'a bowl of mixed nuts', 600, 30], ['كنافة', 'knafeh cheese pastry with syrup', 360, 120], ['بقلاوة', 'baklava', 430, 60], ['قطايف', 'qatayef stuffed pancakes', 330, 90], ['كيك', 'cake slice', 370, 90], ['بسكويت', 'cookies', 480, 40], ['شوكولاتة', 'chocolate bar', 540, 40], ['بوظة', 'ice cream', 205, 100], ['دونات', 'donuts', 420, 60], ['بان كيك', 'pancakes', 230, 120], ['شيبس', 'potato chips', 535, 40], ['بوشار', 'popcorn', 450, 30],
  ['قهوة سوداء', 'cup of black coffee', 2, 150], ['قهوة بحليب', 'latte coffee with milk', 45, 240], ['شاي', 'glass of tea', 1, 200], ['عصير برتقال', 'glass of orange juice', 45, 240], ['كولا', 'glass of cola soda', 42, 330], ['حليب', 'glass of milk', 50, 240]
];
const NOT = ['a person', 'a room with furniture', 'an empty plate', 'a phone or computer screen', 'a page of text', 'a cat', 'a dog', 'an animal', 'a street with buildings', 'a table with nothing on it', 'a hand', 'a floor', 'a glass of water'];
export const TEXTS = FOODS.map((f) => f[1]).concat(NOT);
let lib, model, proc, emb;
const DIM = 512;
export async function load(onProgress, embeddings) {
  if (model) return;
  lib = await import(LIB);
  const o = { dtype: 'q8', device: 'wasm', progress_callback: (p) => { if (p.status === 'progress' && /onnx/.test(p.file)) onProgress && onProgress(Math.round(p.progress)); } };
  if (!emb) emb = embeddings || await fetch(new URL('food-emb.bin?v=1', import.meta.url)).then((r) => { if (!r.ok) throw new Error('emb'); return r.arrayBuffer(); }).then((b) => Array.from({ length: TEXTS.length }, (_, i) => unit(Float32Array.from(new Int8Array(b, i * DIM, DIM)))));
  proc = await lib.AutoProcessor.from_pretrained(ID);
  model = await lib.CLIPVisionModelWithProjection.from_pretrained(ID, o);
}
export function unit(v) { let s = 0; for (const x of v) s += x * x; s = Math.sqrt(s) || 1; return v.map((x) => x / s); }
function crop(img, x, y, w, h) {
  const c = document.createElement('canvas'), s = Math.min(w * img.width, h * img.height), cx = (x + w / 2) * img.width, cy = (y + h / 2) * img.height;
  c.width = c.height = 224;
  c.getContext('2d').drawImage(img, Math.max(0, Math.min(img.width - s, cx - s / 2)), Math.max(0, Math.min(img.height - s, cy - s / 2)), s, s, 0, 0, 224, 224);
  return lib.RawImage.fromCanvas(c);
}
async function score(raw) {
  const out = await model(await proc(raw)), v = unit(Float32Array.from(out.image_embeds.data));
  const z = emb.map((e) => { let s = 0; for (let i = 0; i < DIM; i++) s += e[i] * v[i]; return s * 100; }), m = Math.max(...z), x = z.map((a) => Math.exp(a - m)), t = x.reduce((a, b) => a + b, 0);
  return x.map((a) => a / t);
}
// Whole photo first, then parts of it, so that a plate with several foods gives several names.
export async function look(img) {
  const parts = [[0, 0, 1, 1], [0, 0, .6, .6], [.4, 0, .6, .6], [0, .4, .6, .6], [.4, .4, .6, .6]], ps = [];
  for (const p of parts) { ps.push(await score(crop(img, ...p))); await new Promise((r) => setTimeout(r)); }
  const n = FOODS.length, bad = ps[0].slice(n).reduce((a, b) => a + b, 0);
  const best = FOODS.map((_, i) => ({ i, whole: ps[0][i], part: Math.max(...ps.slice(1).map((p) => p[i])) }));
  const rank = best.map((b) => ({ i: b.i, s: Math.max(b.whole, b.part * 0.7), whole: b.whole, part: b.part })).sort((a, b) => b.s - a.s);
  return { bad, rank };
}
