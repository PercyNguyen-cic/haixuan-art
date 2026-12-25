/* ------------------------------------------------------------------
   EDIT THIS FILE to change titles, sizes, years and the exhibition.
   vi = tiếng Việt, en = English.

   Titles are placeholders. Sizes were estimated from the shape of each
   photo, so the site shows "khoảng / approx." in front of them. When you
   have the real size, change it and set  exact: true.
   ------------------------------------------------------------------ */

const EXHIBITION = {
  // Leave these as null and the site says "coming soon".
  // Fill in dates and venue and they appear in their place.
  title: null,   // e.g. { vi: 'Tên triển lãm', en: 'Exhibition name' }
  dates: null,   // e.g. { vi: '1–15 tháng 3, 2027', en: '1–15 March 2027' }
  venue: null    // e.g. { vi: 'Tên phòng tranh, Hà Nội', en: 'Gallery name, Hanoi' }
};

/* size = [width, height] in cm. px = image size in pixels.
   year and medium are optional: medium: { vi: 'Sơn dầu trên vải', en: 'Oil on canvas' } */
const WORKS = {
  'chim-1':       { vi: 'Chim 1',       en: 'Bird 1',      size: [60, 120], px: [989, 2000],  wall: '#14213d',
                    alt: { vi: 'Đôi chim giữa cành vàng, quả lựu đính hạt đỏ và nền xanh đêm', en: 'Two birds among golden branches, with beaded red pomegranates on a night-blue ground' } },
  'chim-2':       { vi: 'Chim 2',       en: 'Bird 2',      size: [60, 120], px: [986, 2000],  wall: '#42102b',
                    alt: { vi: 'Chim và hoa phủ vàng, đính đá trên nền đỏ rượu', en: 'Birds and flowers in gold and set stones on a wine-red ground' } },
  'chim-3':       { vi: 'Chim 3',       en: 'Bird 3',      size: [60, 120], px: [1038, 2000], wall: '#17403a',
                    alt: { vi: 'Phượng hoàng đỏ cam xòe cánh, đứng trên mây hồng', en: 'A red and orange phoenix with raised wings, standing on a pink cloud' } },
  'ngua-1':       { vi: 'Ngựa 1',       en: 'Horse 1',     size: [60, 90],  px: [1321, 2000], wall: '#17403a',
                    alt: { vi: 'Ngựa hồng bờm nổi giữa hoa sen', en: 'A coral horse with a raised, textured mane among lotus flowers' } },
  'phu-nu-1':     { vi: 'Phụ nữ 1',     en: 'Woman 1',     size: [80, 80],  px: [2000, 1962], wall: '#2c2a66',
                    alt: { vi: 'Cô gái gánh hai giỏ hoa đỏ trước vầng trăng vàng, chuồn chuồn đỏ bay phía sau', en: 'A woman carrying two baskets of red flowers on a shoulder pole before a yellow moon, red dragonflies behind her' } },
  'phu-nu-2':     { vi: 'Phụ nữ 2',     en: 'Woman 2',     size: [60, 90],  px: [1288, 1960], wall: '#6a1030',
                    alt: { vi: 'Chân dung phụ nữ mắt xanh, khăn hoa đính đá và chim bồ câu', en: 'Portrait of a green-eyed woman with a headscarf of jewelled flowers and a dove' } },
  'phu-nu-3':     { vi: 'Phụ nữ 3',     en: 'Woman 3',     size: [60, 90],  px: [1341, 2000], wall: '#173a4d',
                    alt: { vi: 'Cô gái tóc ngắn áo cam bên ngựa trắng bờm đắp nổi', en: 'A short-haired woman in orange beside a white horse with a sculpted mane' } },
  'phu-nu-4':     { vi: 'Phụ nữ 4',     en: 'Woman 4',     size: [50, 70],  px: [1052, 1495], wall: '#173a4d',
                    alt: { vi: 'Cô gái váy đỏ gảy đàn tỳ bà bên hồ lúc hoàng hôn', en: 'A woman in a red dress playing a lute beside a lake at dusk' } },
  'phu-nu-5':     { vi: 'Phụ nữ 5',     en: 'Woman 5',     size: [60, 90],  px: [1308, 2000], wall: '#0d4a4e',
                    alt: { vi: 'Thiếu nữ áo dài trắng ngủ trên ghế bên cửa sổ, mèo nằm dưới chân', en: 'A young woman in a white áo dài asleep in a chair by a window, a cat at her feet' } },
  'phu-nu-6':     { vi: 'Phụ nữ 6',     en: 'Woman 6',     size: [70, 100], px: [1388, 2000], wall: '#0d4a4e',
                    alt: { vi: 'Hai thiếu nữ áo dài xanh và đỏ cầm hoa loa kèn trắng', en: 'Two young women in blue and red áo dài holding white lilies' } },
  'phong-canh-1': { vi: 'Phong cảnh 1', en: 'Landscape 1', size: [90, 60],  px: [2000, 1311], wall: '#1b2f63',
                    alt: { vi: 'Nhà mái ngói, giếng nước và vườn hoa dưới trời đêm', en: 'A tiled-roof house, a well and a flower garden under a night sky' } },
  'phong-canh-2': { vi: 'Phong cảnh 2', en: 'Landscape 2', size: [90, 60],  px: [2000, 1339], wall: '#4a3a78',
                    alt: { vi: 'Ngôi nhà trắng bên biển lúc mặt trời mọc, người mặc váy trắng trên lối đi', en: 'A white house by the sea at sunrise, a figure in white on the path' } },
  'hoa-1':        { vi: 'Hoa 1',        en: 'Flower 1',    size: [120, 60], px: [2000, 968],  wall: '#33284d',
                    alt: { vi: 'Đầm sen tối với hoa hồng và trắng', en: 'A dark lotus pond with pink and white flowers' } },
  'hoa-2':        { vi: 'Hoa 2',        en: 'Flower 2',    size: [50, 70],  px: [1284, 1807], wall: '#f1c6de',
                    alt: { vi: 'Đôi chim, đèn lồng và hoa trên nền hồng tím', en: 'Two birds, a lantern and flowers on a pink and violet ground' } },
  'hoa-3':        { vi: 'Hoa 3',        en: 'Flower 3',    size: [60, 90],  px: [1359, 2000], wall: '#f1c6de',
                    alt: { vi: 'Ba đóa sen hồng, đèn dầu và mây vàng', en: 'Three pink lotuses with an oil lamp and golden clouds' } },
  'hoa-4':        { vi: 'Hoa 4',        en: 'Flower 4',    size: [60, 90],  px: [1359, 2000], wall: '#f3cb6d',
                    alt: { vi: 'Sen hồng và đài sen giữa lá nhiều màu trên nền cam', en: 'Pink lotuses and seed pods among many-coloured leaves on an orange ground' } },
  'hoa-5':        { vi: 'Hoa 5',        en: 'Flower 5',    size: [70, 100], px: [1375, 2000], wall: '#f3cb6d',
                    alt: { vi: 'Hoa cánh hồng sọc trên nền vàng đất với hoa văn chữ thọ', en: 'Striped pink flowers on an ochre ground with longevity motifs' } },
  'hoa-6':        { vi: 'Hoa 6',        en: 'Flower 6',    size: [70, 100], px: [1423, 2000], wall: '#a9dde4',
                    alt: { vi: 'Cành hoa hồng và cam trên nền xanh ngọc', en: 'A branch of pink and orange blossom on turquoise' } },
  'hoa-7':        { vi: 'Hoa 7',        en: 'Flower 7',    size: [90, 60],  px: [1517, 1037], wall: '#f8cfb2',
                    alt: { vi: 'Đức Phật ngồi trên lá sen giữa hồ lúc bình minh', en: 'The Buddha seated on a lotus leaf on a lake at sunrise' } },
  'hoa-8':        { vi: 'Hoa 8',        en: 'Flower 8',    size: [90, 60],  px: [2000, 1320], wall: '#f0b83a', year: 2025,
                    alt: { vi: 'Hoa lớn đắp nổi màu trắng và vàng kim trên nền xám', en: 'Large flowers in white and gold relief on grey' } }
};

/* The order of the walk. Each row is one wall.
   hang: 'detail' = one work beside a close-up, 'pair' = two works,
         'wide-left' / 'wide-right' = landscape format, 'bleed' = edge to edge.
   detail: [x%, y%] is the point of the painting shown in the close-up. */
const DARK_ROWS = [
  { group: { id: 'chim', vi: 'Chim và ngựa', en: 'Birds and horses' }, hang: 'detail', works: ['chim-2'], detail: [62, 74] },
  { hang: 'pair', works: ['chim-3', 'ngua-1'] },
  { group: { id: 'phu-nu', vi: 'Phụ nữ', en: 'Women' }, hang: 'wide-right', works: ['phu-nu-1'] },
  { hang: 'detail', works: ['phu-nu-2'], detail: [84, 22], flip: true },
  { hang: 'pair', works: ['phu-nu-3', 'phu-nu-4'] },
  { hang: 'pair', works: ['phu-nu-5', 'phu-nu-6'] },
  { group: { id: 'phong-canh', vi: 'Phong cảnh', en: 'Landscapes' }, hang: 'wide-left', works: ['phong-canh-1'] },
  { hang: 'wide-right', works: ['phong-canh-2'] },
  { group: { id: 'hoa', vi: 'Hoa', en: 'Flowers' }, hang: 'bleed', works: ['hoa-1'] }
];
const LIGHT_ROWS = [
  { hang: 'pair', works: ['hoa-2', 'hoa-3'] },
  { hang: 'pair', works: ['hoa-4', 'hoa-5'] },
  { hang: 'detail', works: ['hoa-6'], detail: [46, 38] },
  { hang: 'wide-left', works: ['hoa-7'] }
];
