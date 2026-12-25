/* ------------------------------------------------------------------
   EDIT THIS FILE to change titles, sizes, years and the exhibition.
   vi = tiếng Việt, en = English.

   Titles are placeholders. Sizes were estimated from the shape of each
   photo, so the site shows "khoảng / approx." in front of them. When you
   have the real size, change it and set  exact: true.
   ------------------------------------------------------------------ */

const EXHIBITION = {
  // While these are null the site says "Solo exhibition 2027" and that details are coming.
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
  'hoa-8':        { vi: 'Hoa 8',        en: 'Flower 8',    size: [90, 60],  px: [2000, 1320], wall: '#ef4e50', year: 2025,
                    alt: { vi: 'Hoa lớn đắp nổi màu trắng và vàng kim trên nền xám', en: 'Large flowers in white and gold relief on grey' } }
};

/* The main page shows eight chosen paintings: chim-1 opens, then these rows.
   Each row is one wall. To swap a painting, change its name here.
   hang: 'detail' = one work beside a close-up, 'pair' = two works,
         'wide-left' / 'wide-right' = landscape format, 'bleed' = edge to edge.
   detail: [x%, y%] is the point of the painting shown in the close-up. */
const DARK_ROWS = [
  { hang: 'pair', works: ['chim-3', 'phu-nu-3'], beads: 'main-birds' },
  { hang: 'wide-right', works: ['phu-nu-1'] },
  { hang: 'detail', works: ['phu-nu-2'], detail: [84, 22], flip: true },
  { hang: 'bleed', works: ['hoa-1'] }
];
const LIGHT_ROWS = [
  { hang: 'pair', works: ['hoa-6', 'hoa-4'], beads: 'main-flowers' }
];

/* The page with every painting ("Tất cả tác phẩm"), from night into spring. */
const ALL_DARK = [
  { group: { id: 'chim', vi: 'Chim và ngựa', en: 'Birds and horses' }, hang: 'pair', works: ['chim-1', 'chim-2'], beads: 'all-birds' },
  { hang: 'pair', works: ['chim-3', 'ngua-1'] },
  { group: { id: 'phu-nu', vi: 'Phụ nữ', en: 'Women' }, hang: 'wide-right', works: ['phu-nu-1'] },
  { hang: 'detail', works: ['phu-nu-2'], detail: [84, 22], flip: true },
  { hang: 'pair', works: ['phu-nu-3', 'phu-nu-4'] },
  { hang: 'pair', works: ['phu-nu-5', 'phu-nu-6'] },
  { group: { id: 'phong-canh', vi: 'Phong cảnh', en: 'Landscapes' }, hang: 'wide-left', works: ['phong-canh-1'] },
  { hang: 'wide-right', works: ['phong-canh-2'] },
  { group: { id: 'hoa', vi: 'Hoa', en: 'Flowers' }, hang: 'bleed', works: ['hoa-1'] }
];
const ALL_LIGHT = [
  { hang: 'pair', works: ['hoa-2', 'hoa-3'] },
  { hang: 'pair', works: ['hoa-4', 'hoa-5'] },
  { hang: 'detail', works: ['hoa-6'], detail: [46, 38] },
  { hang: 'wide-left', works: ['hoa-7'] },
  { hang: 'wide-right', works: ['hoa-8'] }
];

/* Round close-ups, cut from the real paintings like beads.
   [painting, x%, y%, size]  where x and y pick the spot in the painting. */
// around the red moon on the opening screen
const RING = [['chim-1', 79, 12, 34], ['phu-nu-2', 90, 4, 64], ['hoa-8', 47, 36, 26], ['chim-3', 47, 71, 80], ['chim-1', 46, 68, 44], ['hoa-4', 63, 26, 30], ['phu-nu-2', 57, 12, 56], ['chim-2', 71, 78, 38], ['hoa-1', 54, 33, 70], ['chim-3', 45, 55, 28], ['phu-nu-2', 90, 83, 48], ['chim-2', 15, 84, 32]];
const STRANDS = {
  end: [['hoa-8', 24, 30, 26], ['chim-3', 45, 55, 40], ['phu-nu-2', 57, 12, 60], ['chim-2', 71, 78, 92], ['chim-1', 46, 68, 150], ['phu-nu-3', 10, 82, 92], ['hoa-4', 63, 26, 60], ['chim-1', 11, 90, 40], ['chim-2', 15, 84, 26]],
  more: [['chim-2', 71, 78, 96], ['ngua-1', 62, 63, 96], ['phu-nu-4', 18, 52, 96], ['phu-nu-5', 52, 91, 96], ['phu-nu-6', 48, 70, 96], ['phong-canh-1', 88, 25, 96], ['phong-canh-2', 62, 30, 96], ['hoa-2', 62, 47, 96], ['hoa-3', 45, 25, 96], ['hoa-5', 91, 91, 96], ['hoa-7', 25, 27, 96], ['hoa-8', 47, 36, 96]],
  show: [['hoa-8', 60, 50, 44], ['hoa-4', 63, 26, 84], ['chim-3', 47, 71, 56], ['chim-1', 46, 68, 118], ['phu-nu-2', 57, 12, 48]]
};
/* Beads scattered on the gallery walls. Key = "beads" of the row, or its first painting.
   [painting, x%, y%, size in vw, left%, top%] */
const SCATTER = {
  'main-birds': [['chim-3', 47, 71, 14, 34, 77], ['chim-3', 45, 55, 6, 50, 68], ['phu-nu-3', 80, 38, 8, 46, 9]],
  'main-flowers': [['hoa-6', 58, 76, 12, 15, 86], ['hoa-6', 25, 66, 5, 31, 93], ['hoa-4', 14, 14, 8, 65, 7]],
  'all-birds': [['chim-2', 15, 84, 11, 36, 72], ['chim-1', 46, 68, 7, 45, 40], ['chim-2', 24, 38, 5, 50, 60]],
  'chim-2': [['chim-2', 15, 84, 9, 43, 34], ['chim-2', 36, 15, 4, 53, 47], ['chim-2', 24, 38, 5.5, 45, 63]],
  'chim-3': [['chim-3', 47, 71, 15, 38, 74], ['chim-3', 45, 55, 6, 52, 66], ['ngua-1', 62, 63, 9, 45, 8], ['ngua-1', 90, 35, 4, 55, 20]],
  'phu-nu-1': [['phu-nu-1', 16, 58, 13, 8, 52], ['phu-nu-1', 85, 28, 6, 22, 42], ['phu-nu-1', 80, 68, 4, 20, 80]],
  'phu-nu-2': [['phu-nu-2', 57, 12, 10, 45, 58], ['phu-nu-2', 90, 83, 5, 47, 20]],
  'phu-nu-3': [['phu-nu-3', 10, 82, 14, 14, 87], ['phu-nu-3', 80, 38, 6, 31, 93], ['phu-nu-4', 18, 52, 5, 61, 9]],
  'phu-nu-5': [['phu-nu-6', 48, 70, 12, 18, 86], ['phu-nu-5', 52, 91, 6, 34, 93], ['phu-nu-6', 60, 34, 5, 72, 9]],
  'phong-canh-1': [['phong-canh-1', 24, 82, 9, 86, 40], ['phong-canh-1', 88, 25, 4.5, 84, 60]],
  'phong-canh-2': [['phong-canh-2', 62, 30, 10, 5, 42], ['phong-canh-2', 35, 28, 5, 13, 64]],
  'hoa-2': [['hoa-2', 22, 80, 11, 24, 87], ['hoa-2', 62, 47, 6, 40, 92], ['hoa-3', 90, 28, 6, 66, 9]],
  'hoa-4': [['hoa-4', 14, 14, 14, 16, 86], ['hoa-4', 13, 66, 6, 34, 92], ['hoa-5', 91, 91, 7, 67, 8]],
  'hoa-6': [['hoa-6', 58, 76, 6.4, 50.5, 24], ['hoa-6', 25, 66, 3.6, 52.5, 52]],
  'hoa-7': [['hoa-7', 25, 27, 9, 87, 30], ['hoa-7', 78, 78, 5, 85, 58]]
};

/* Event photos in assets/news: [width, height] and descriptions */
const PHOTOS = {
  paintings: { px: [1600, 990],  vi: 'Hải Xuân đứng giữa năm bức tranh trên giá vẽ', en: 'Hải Xuân standing among five paintings on easels' },
  talk:      { px: [1279, 908],  vi: 'Hải Xuân cầm micro giới thiệu bức tranh đôi chim', en: 'Hải Xuân with a microphone, presenting her painting of two birds' },
  easels:    { px: [1430, 903],  vi: 'Bốn bức tranh của Hải Xuân trưng bày trên giá vẽ', en: 'Four paintings by Hải Xuân shown on easels' },
  banner:    { px: [1390, 1176], vi: 'Hải Xuân tại sự kiện Business Network Global Leaders', en: 'Hải Xuân at the Business Network Global Leaders event' }
};

/* News. The first item is shown large with its photos; add new ones at the top.
   title stays in Vietnamese because it is the headline of the article. */
const NEWS = [
  { date: '02/02/2026', source: 'thuonghieuvasacdep.net',
    url: 'https://thuonghieuvasacdep.net/dau-an-tro-lai-tai-business-network-global-leaders-2025-1488.html',
    title: 'Họa sĩ Hải Xuân: Dấu ấn trở lại tại Business Network Global Leaders 2025',
    vi: 'Bài phỏng vấn về lần trở lại của chị với hội họa, về tranh đính hạt và dát vàng, và mong muốn đưa tác phẩm ra thị trường quốc tế.',
    en: 'An interview about her return to painting, her beaded and gilded works, and her hope of taking them to an international audience.',
    photos: ['paintings', 'talk', 'banner'] },
  { date: '19/01/2025', source: 'Nhân Vật Đời Sống',
    url: 'https://nhanvatdoisong.com/phong-van-a-hau-hoa-si-hai-xuan-18-nam-dong-hanh-cung-tre-em-va-hanh-trinh-mang-lai-gia-tri-qua-hoi-hoa/',
    title: 'Phỏng vấn Á hậu, họa sĩ Hải Xuân: 18 năm đồng hành cùng trẻ em và hành trình mang lại giá trị qua hội họa',
    vi: 'Chị kể về các lớp vẽ trực tuyến và kế hoạch trại hè nghệ thuật tại Ba Vì.',
    en: 'She talks about her online drawing classes and plans for a summer art camp in Ba Vì.' },
  { date: '13/01/2025', source: 'Người Đưa Tin',
    url: 'https://www.nguoiduatin.vn/hoa-si-hai-xuan-con-duong-cua-mot-hoa-si-den-voi-san-dien-hoa-hau-doanh-nhan-chau-a-2024-204250113184916747.htm',
    title: 'Họa sĩ Hải Xuân: Con đường của một họa sĩ đến với sàn diễn Hoa hậu Doanh nhân châu Á 2024',
    vi: 'Từ giá vẽ đến danh hiệu Á hậu.', en: 'From the easel to a runner-up title.' },
  { date: '29/08/2017', source: 'Dân Sinh',
    url: 'https://dansinh.dantri.com.vn/dien-dan-dan-sinh/hoa-si-vu-hai-xuan-khoi-nguon-dam-me-va-su-sang-tao-cho-tre-20170829154500000.htm',
    title: 'Họa sĩ Vũ Hải Xuân: Khơi nguồn đam mê và sự sáng tạo cho trẻ',
    vi: 'Về dòng tranh đính hạt và việc dạy vẽ cho trẻ em.', en: 'On her beaded paintings and teaching children to draw.' }
];
