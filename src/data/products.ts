import type { Product } from '../types/product';

export const PRODUCTS_DATA: Product[] = [
  {
    id: 1,
    name: 'Arhanova Eau de Parfum 50ml',
    category: 'Parfum',
    price: 385000,
    originalPrice: 450000,
    rating: 4.9,
    stock: 9,
    isNew: true,
    emoji: '🧴',
    image: '/parfumnocturne.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#21221F', '#C89B3C', '#7288A7'],
    variants: [
      {
        name: 'Nocturne',
        colorHex: '#21221F',
        image: '/parfumnocturne.jpeg',
        notes: 'Bergamot, Black Pepper, Cedarwood & Warm Amber',
        description:
          'Arhanova Nocturne menghadirkan karakter woody aromatic yang dalam dan tenang. Perpaduan segar bergamot di semprotan awal perlahan menyatu dengan hangatnya cedarwood dan amber resinous, dirancang untuk menemani aktivitas sore hingga malam hari dengan jejak aroma yang berkelas dan tahan lama.',
        ingredients: [
          'Alcohol Denat. (Food Grade)',
          'Parfum (Fragrance)',
          'Aqua (Water)',
          'Citrus Aurantium Bergamia (Bergamot) Fruit Oil',
          'Cedrus Atlantica (Cedarwood) Bark Oil',
          'Amber Extract',
          'Pogostemon Cablin (Patchouli) Leaf Oil',
          'Limonene, Linalool, Coumarin',
        ],
      },
      {
        name: 'Solis',
        colorHex: '#C89B3C',
        image: '/parfumsolis.jpeg',
        notes: 'Mandarin Zest, Neroli, Golden Honey & Sandalwood',
        description:
          'Arhanova Solis memancarkan kehangatan sinar matahari pagi melalui kombinasi citrus mandarin yang cerah, bunga neroli lembut, dan sentuhan sandalwood krem. Memberikan kesan bersih, optimis, dan berenergi sepanjang aktivitas siang hari.',
        ingredients: [
          'Alcohol Denat. (Food Grade)',
          'Parfum (Fragrance)',
          'Aqua (Water)',
          'Citrus Nobilis (Mandarin Orange) Peel Oil',
          'Citrus Aurantium Amara (Neroli) Flower Oil',
          'Santalum Album (Sandalwood) Oil',
          'Vanilla Planifolia Fruit Extract',
          'Limonene, Citral, Geraniol',
        ],
      },
      {
        name: 'Ventus',
        colorHex: '#7288A7',
        image: '/parfumventus.jpeg',
        notes: 'Sea Salt, Calabrian Bergamot, White Tea & Driftwood',
        description:
          'Arhanova Ventus terinspirasi dari hembusan angin pesisir yang sejuk dan jernih. Menggabungkan mineral sea salt, teh putih, dan driftwood ringan untuk menciptakan sensasi segar, rapi, dan menenangkan di cuaca tropis.',
        ingredients: [
          'Alcohol Denat. (Food Grade)',
          'Parfum (Fragrance)',
          'Aqua (Water)',
          'Maris Sal (Sea Salt) Mineral Accord',
          'Camellia Sinensis (White Tea) Leaf Extract',
          'Juniperus Virginiana Wood Oil',
          'Vetiveria Zizanoides Root Oil',
          'Linalool, Limonene, Alpha-Isomethyl Ionone',
        ],
      },
    ],
    sizes: ['50ml'],
    description:
      'Koleksi Eau de Parfum ikonik Arhanova dengan tiga karakter aroma berbeda—Nocturne, Solis, dan Ventus—yang diracik untuk menemani ritme harian Anda dari pagi hingga malam.',
    ingredients: [
      'Alcohol Denat. (Food Grade)',
      'Parfum (Fragrance)',
      'Aqua (Water)',
      'Essential Botanical Oils',
    ],
    specs: [
      'Konsentrasi: Eau de Parfum (EDP) 20% Fragrance Oil',
      'Ketahanan Aroma: 8 – 10 jam pada kulit & pakaian',
      'Botol kaca tebal presisi dengan atomizer fine-mist',
    ],
  },
  {
    id: 2,
    name: 'Heavyweight Boxy Tee - Olive',
    category: 'Baju',
    price: 189000,
    rating: 4.8,
    stock: 14,
    emoji: '👕',
    image: '/boxyhijau.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#7288A7', '#A49A8E', '#21221F', '#4D5130'],
    variants: [
      {
        name: 'Dusty Blue',
        colorHex: '#7288A7',
        image: '/boxybiru.jpeg',
        notes: '100% Cotton Combed 24s • Dusty Blue • Modern Boxy',
        description:
          'Sentuhan warna Dusty Blue yang kalem dan segar untuk tampilan santai yang tetap rapi. Mudah dipadukan dengan warna netral seperti Black, Taupe, atau Olive untuk aktivitas kuliah, kerja, maupun nongkrong.',
        ingredients: [
          '100% Cotton Combed 24s (235 gsm)',
          'Finishing kain lembut & tidak kaku',
          'Potongan boxy nyaman untuk gerak bebas',
        ],
      },
      {
        name: 'Taupe',
        colorHex: '#A49A8E',
        image: '/boxykrem.jpeg',
        notes: '100% Cotton Combed 24s • Warm Taupe • Relaxed Boxy',
        description:
          'Nuansa Taupe hangat yang lembut dan bersih untuk melengkapi outfit harian bernuansa netral. Tekstur rajutan katunnya terasa halus di kulit dan memberi kesan ringan namun tetap bervolume pada potongan boxy.',
        ingredients: [
          '100% Cotton Combed 24s (235 gsm)',
          'Serat katun pilihan lembut & breathable',
          'Potongan boxy proporsional dengan bahu turun',
        ],
      },
      {
        name: 'Black',
        colorHex: '#21221F',
        image: '/boxyhitam.jpeg',
        notes: '100% Cotton Combed 24s • Deep Black • Boxy Fit',
        description:
          'Varian warna Black pekat yang serbaguna untuk berbagai gaya kasual maupun smart-casual. Potongan boxy modern menjaga siluet tetap bersih dan proporsional sepanjang hari, cocok dijadikan base layer maupun atasan utama.',
        ingredients: [
          '100% Cotton Combed 24s (235 gsm)',
          'Pewarnaan reaktif tahan pudar',
          'Kerah rib tebal dengan jahitan penguat',
        ],
      },
      {
        name: 'Olive',
        colorHex: '#4D5130',
        image: '/boxyhijau.jpeg',
        notes: '100% Cotton Combed 24s • Olive • Boxy Cut & Rib Neck',
        description:
          'Kaos potongan boxy warna Olive yang jatuh rapi di bahu dan nyaman dipakai seharian. Bahan katun combed 24s heavyweight memberi struktur kain yang tegas tanpa terasa gerah, mudah dipadukan dengan celana tailored maupun denim untuk tampilan harian yang tenang.',
        ingredients: [
          '100% Cotton Combed 24s (235 gsm)',
          'Kerah rib katun padat anti-melar',
          'Jahitan overdeck rapi di bagian lengan & bawah',
        ],
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Kaos potongan boxy berbahan katun combed 24s heavyweight yang jatuh rapi di bahu dan nyaman dipakai seharian. Tersedia dalam empat pilihan warna: Dusty Blue, Taupe, Black, dan Olive.',
    ingredients: [
      '100% Cotton Combed 24s (235 gsm)',
      'Kerah rib katun padat anti-melar',
      'Jahitan overdeck rapi di bagian lengan & bawah',
    ],
    specs: [
      'Material: 100% Cotton Combed 24s (235 gsm)',
      'Potongan: Relaxed Boxy Fit',
      'Kerah rib tebal tidak mudah melar',
    ],
  },
  {
    id: 3,
    name: 'Relaxed Pleated Trousers',
    category: 'Celana',
    price: 329000,
    originalPrice: 379000,
    rating: 4.9,
    stock: 6,
    isNew: true,
    emoji: '👖',
    image: '/trousersblack.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#21221F', '#4A4D4F', '#7D8084'],
    variants: [
      {
        name: 'Black',
        colorHex: '#21221F',
        image: '/trousersblack.jpeg',
        notes: 'Semi-Wool Twill • Deep Black • Single Pleat',
        description:
          'Celana panjang pleated warna Black dengan jatuhan kain yang tegas dan bersih. Lipatan depan memberikan ruang gerak yang nyaman sekaligus menjaga siluet kaki tetap rapi untuk kuliah, presentasi, maupun acara semi-formal.',
        ingredients: [
          'Semi-Wool Twill ringan & tidak mudah kusut',
          'Single pleat di bagian depan dengan crease rapi',
          'Karet pinggang tersembunyi & saku samping dalam',
        ],
      },
      {
        name: 'Charcoal',
        colorHex: '#4A4D4F',
        image: '/trouserscharcoal.jpeg',
        notes: 'Semi-Wool Twill • Charcoal Grey • Relaxed Tapered',
        description:
          'Nuansa Charcoal abu tua yang berkarakter dan mudah dipadukan dengan atasan terang maupun gelap. Memberikan kesan dewasa dan terstruktur tanpa terasa kaku untuk aktivitas seharian.',
        ingredients: [
          'Semi-Wool Twill bertekstur halus & adem',
          'Potongan relaxed tapered dengan lipatan depan rapi',
          'Jahitan kuat pada bagian selangkangan & pinggang',
        ],
      },
      {
        name: 'Medium Grey',
        colorHex: '#7D8084',
        image: '/trousersmediumgrey.jpeg',
        notes: 'Semi-Wool Twill • Medium Grey • Clean Tailored',
        description:
          'Warna Medium Grey yang terang dan bersih untuk tampilan kasual-rapi di siang hari. Cocok dipasangkan dengan kaus boxy, kemeja overshirt, atau loafer untuk gaya modern yang ringan.',
        ingredients: [
          'Semi-Wool Twill breathable untuk iklim tropis',
          'Crease depan presisi yang mempertahankan bentuk',
          'Pinggang fleksibel dengan kancing & resleting rapi',
        ],
      },
    ],
    sizes: ['28', '30', '32', '34'],
    description:
      'Celana panjang dengan lipatan depan (pleated) yang memberikan siluet rapi namun tetap leluasa untuk bergerak. Tersedia dalam varian warna Black, Charcoal, dan Medium Grey.',
    ingredients: [
      'Semi-Wool Twill ringan & anti-kusut',
      'Potongan Relaxed Tapered dengan single pleat',
      'Karet pinggang tersembunyi di bagian belakang',
    ],
    specs: [
      'Material: Semi-Wool Twill ringan & anti-kusut',
      'Potongan: Relaxed Tapered dengan single pleat',
      'Karet pinggang tersembunyi di bagian belakang',
    ],
  },
  {
    id: 4,
    name: 'Arhanova Court Sneakers',
    category: 'Sepatu',
    price: 649000,
    rating: 4.7,
    stock: 7,
    emoji: '👟',
    image: '/sneakerswhite.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#F4F5F7', '#21221F', '#7288A7'],
    variants: [
      {
        name: 'White',
        colorHex: '#F4F5F7',
        image: '/sneakerswhite.jpeg',
        notes: 'Microfiber Leather • Clean White • Low-Top Cup Sole',
        description:
          'Sneakers low-top warna White yang bersih dan minimalis untuk tampilan sehari-hari yang rapi. Mudah dipadukan dengan trousers, denim, maupun boxy tee tanpa memberi kesan berlebihan.',
        ingredients: [
          'Upper kulit sintetis microfiber halus warna White',
          'Insole EVA empuk untuk peredam langkah harian',
          'Outsole karet vulkanisir dengan traksi stabil',
        ],
      },
      {
        name: 'Black',
        colorHex: '#21221F',
        image: '/sneakersblack.jpeg',
        notes: 'Microfiber Leather • Matte Black & White Sole • Low-Top',
        description:
          'Perpaduan upper warna Black yang tegas dengan midsole putih kontras untuk karakter kasual modern. Praktis digunakan sepanjang hari dengan perawatan yang ringkas.',
        ingredients: [
          'Upper kulit sintetis microfiber warna Black',
          'Lining dalam nyaman & tidak mudah lecet',
          'Midsole & outsole karet solid anti-slip',
        ],
      },
      {
        name: 'Dusty Blue',
        colorHex: '#7288A7',
        image: '/sneakersdustyblue.jpeg',
        notes: 'Microfiber Leather • Dusty Blue • Minimalist Court',
        description:
          'Sentuhan warna Dusty Blue yang kalem dan berbeda dari sneakers netral biasa. Memberikan aksen warna yang halus namun tetap mudah diselaraskan dengan outfit harian.',
        ingredients: [
          'Upper kulit sintetis microfiber warna Dusty Blue',
          'Bantalan tumit empuk untuk mobilitas seharian',
          'Jahitan samping rapi dengan sol karet tahan aus',
        ],
      },
    ],
    sizes: ['40', '41', '42', '43'],
    description:
      'Sneakers low-top minimalis dengan kombinasi kulit sintetis microfiber dan sol karet empuk untuk mobilitas harian. Tersedia dalam varian warna White, Black, dan Dusty Blue.',
    ingredients: [
      'Upper kulit sintetis microfiber halus',
      'Insole EVA foam empuk untuk kenyamanan langkah',
      'Outsole karet vulkanisir anti-slip',
    ],
    specs: [
      'Upper: Microfiber Leather low-top',
      'Insole: High-density EVA foam empuk',
      'Outsole: Vulcanized rubber anti-slip',
    ],
  },
  {
    id: 5,
    name: 'Structured Knit Polo - Forest',
    category: 'Baju',
    price: 249000,
    rating: 4.8,
    stock: 11,
    emoji: '🧶',
    image: '/knitolive.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#4D5130', '#21221F', '#DDE2E8'],
    variants: [
      {
        name: 'Olive',
        colorHex: '#4D5130',
        image: '/knitolive.jpeg',
        notes: 'Combed Cotton Knit • Olive • Textured Polo Collar',
        description:
          'Polo rajut bertekstur halus warna Olive dengan kerah rapi yang memberi kesan santai namun tetap terstruktur. Nyaman dipakai seharian untuk kuliah, rapat, maupun hangout sore dengan jatuh kain yang seimbang.',
        ingredients: [
          '100% Combed Cotton Knit bertekstur twill halus',
          'Kerah polo rib padat dengan placket berkancing',
          'Manset dan keliman rajut rapi anti-melar',
        ],
      },
      {
        name: 'Black',
        colorHex: '#21221F',
        image: '/knitblack.jpeg',
        notes: 'Combed Cotton Knit • Deep Black • Structured Knit',
        description:
          'Varian warna Black pekat yang menonjolkan tekstur rajutan halus secara elegan dan serbaguna. Mudah dipadankan dengan trousers maupun denim untuk tampilan kasual-rapi yang ringkas.',
        ingredients: [
          '100% Combed Cotton Knit warna Black pekat',
          'Rajutan breathable yang nyaman di cuaca tropis',
          'Potongan relaxed-regular dengan jahitan presisi',
        ],
      },
      {
        name: 'White',
        colorHex: '#DDE2E8',
        image: '/knitwhite.jpeg',
        notes: 'Combed Cotton Knit • Ice White • Clean Knit Polo',
        description:
          'Nuansa White bersih dan segar yang memberikan kesan ringan serta rapi sepanjang hari. Cocok dipakai sendiri maupun sebagai layer di balik outer netral.',
        ingredients: [
          '100% Combed Cotton Knit warna White lembut',
          'Kerah dan placket rapi dengan finishing halus',
          'Nyaman di kulit untuk aktivitas harian',
        ],
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Kaos polo rajut bertekstur halus yang memberi kesan santai namun tetap terstruktur untuk harian maupun kuliah. Tersedia dalam varian warna Olive, Black, dan White.',
    ingredients: [
      '100% Combed Cotton Knit 12-gauge ringan & sejuk',
      'Kerah rajut rapat dengan placket berkancing',
      'Potongan regular-relaxed dengan manset lengan elastis',
    ],
    specs: [
      'Material: 100% Combed Cotton Knit 12-gauge ringan & sejuk',
      'Kerah polo rajut dengan rib rapat',
      'Potongan regular-relaxed dengan manset lengan elastis',
    ],
  },
  {
    id: 6,
    name: 'Poplin Button-Down Shirt - Slate Blue',
    category: 'Baju',
    price: 299000,
    originalPrice: 349000,
    rating: 4.8,
    stock: 8,
    isNew: true,
    emoji: '👔',
    image: '/kemejastateblue.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#7288A7', '#21221F', '#4D5130'],
    variants: [
      {
        name: 'Slate Blue',
        colorHex: '#7288A7',
        image: '/kemejastateblue.jpeg',
        notes: 'Cotton Poplin • Slate Blue • Relaxed Collar',
        description:
          'Kemeja kancing depan berbahan katun poplin yang ringan, adem, dan rapi dengan nuansa biru keabu-abuan. Nyaman dipakai sendiri maupun dipadukan sebagai outer kasual untuk kuliah, rapat, atau aktivitas harian.',
        ingredients: [
          '100% Cotton Poplin halus & adem',
          'Kerah button-down / point collar rapi',
          'Kancing senada dengan jahitan presisi',
        ],
      },
      {
        name: 'Black',
        colorHex: '#21221F',
        image: '/kemejablack.jpeg',
        notes: 'Cotton Poplin • Deep Black • Clean Tailored',
        description:
          'Varian kemeja warna hitam bersih yang memberi kesan tegas dan minimalis. Cocok dipasangkan dengan celana pleated maupun denim untuk gaya smart-casual yang ringkas.',
        ingredients: [
          '100% Cotton Poplin ringan & tidak mudah kusut',
          'Potongan relaxed fit dengan bahu proporsional',
          'Manset lengan berkancing dengan lipatan rapi',
        ],
      },
      {
        name: 'Olive',
        colorHex: '#4D5130',
        image: '/kemejaolive.jpeg',
        notes: 'Cotton Poplin • Olive • Everyday Shirt',
        description:
          'Kemeja bernuansa hijau olive kalem yang memadukan kerapian kemeja dengan kenyamanan santai. Mudah dipadankan dengan warna netral seperti krem, abu-abu, atau hitam.',
        ingredients: [
          '100% Cotton Poplin breathable',
          'Saku dada fungsional dengan jahitan rata',
          'Nyaman dipakai seharian di cuaca tropis',
        ],
      },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Kemeja kancing depan berbahan katun poplin yang ringan, adem, dan rapi untuk aktivitas harian maupun semi-formal. Tersedia dalam varian warna Slate Blue, Black, dan Olive.',
    ingredients: [
      '100% Cotton Poplin halus & adem',
      'Kerah rapi dengan jahitan presisi',
      'Potongan nyaman untuk gerak bebas',
    ],
    specs: [
      'Material: 100% Cotton Poplin',
      'Model: Kemeja kancing depan (Button-Down Shirt)',
      'Potongan: Relaxed Fit nyaman seharian',
    ],
  },
  {
    id: 7,
    name: 'Selvedge Straight Denim',
    category: 'Celana',
    price: 419000,
    rating: 4.7,
    stock: 5,
    emoji: '👖',
    image: '/denimhitam.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#21221F', '#556B82'],
    variants: [
      {
        name: 'Black',
        colorHex: '#21221F',
        image: '/denimhitam.jpeg',
        notes: '13.5 oz Selvedge Denim • Dark Indigo Black • Straight Fit',
        description:
          'Celana selvedge denim potongan straight klasik dengan kain 13.5 oz yang kokoh dan membentuk karakter lipatan alami seiring pemakaian. Dilengkapi detail tepi selvedge rapi saat dilipat serta konstruksi jahitan yang kuat untuk harian.',
        ingredients: [
          '100% Cotton Selvedge Denim 13.5 oz',
          'Potongan straight fit klasik & seimbang',
          'Jahitan rantai (chain-stitch) pada keliman bawah',
        ],
      },
      {
        name: 'Blue',
        colorHex: '#556B82',
        image: '/denimbiru.jpeg',
        notes: '13.5 oz Selvedge Denim • Washed Indigo Blue • Straight Fit',
        description:
          'Varian warna biru denim klasik yang mudah dipadukan dengan kaus boxy, knit polo, maupun sneakers. Memberikan kesan kasual yang rapi dengan tekstur kain denim yang tahan lama.',
        ingredients: [
          '100% Cotton Selvedge Denim 13.5 oz',
          'Kancing & rivet logam kokoh di titik rawan tarik',
          'Nyaman dipakai seharian untuk kuliah maupun santai',
        ],
      },
    ],
    sizes: ['28', '30', '32', '34'],
    description:
      'Celana denim potongan straight klasik dengan bahan 13.5 oz yang kokoh dan membentuk karakter seiring pemakaian. Tersedia dalam varian warna Black dan Blue.',
    ingredients: [
      '100% Cotton Denim 13.5 oz',
      'Potongan Classic Straight Fit',
      'Jahitan rantai (chain-stitch) pada keliman bawah',
    ],
    specs: [
      'Material: 100% Cotton Denim 13.5 oz',
      'Potongan: Classic Straight Fit',
      'Jahitan rantai (chain-stitch) pada keliman bawah',
    ],
  },
  {
    id: 8,
    name: 'Suede Penny Loafers - Taupe',
    category: 'Sepatu',
    price: 729000,
    originalPrice: 820000,
    rating: 4.9,
    stock: 4,
    emoji: '👞',
    image: '/loaferskrem.jpeg',
    accentBg: '#E4E6EE',
    colors: ['#8F8980', '#21221F'],
    variants: [
      {
        name: 'Taupe',
        colorHex: '#8F8980',
        image: '/loaferskrem.jpeg',
        notes: 'Suede Leather • Warm Taupe • Penny Loafer',
        description:
          'Sepatu penny loafers berbahan suede lembut warna Taupe dengan siluet klasik modern dan aksen sol kayu hangat. Nyaman dipakai untuk tampilan kasual rapi, kuliah, maupun acara semi-formal.',
        ingredients: [
          'Upper suede lembut warna Taupe dengan strap penny klasik',
          'Lining kulit yang nyaman untuk sirkulasi kaki',
          'Sol kokoh dengan traksi stabil untuk aktivitas harian',
        ],
      },
      {
        name: 'Black',
        colorHex: '#21221F',
        image: '/loafersblack.jpeg',
        notes: 'Suede Leather • Deep Black • Penny Loafer',
        description:
          'Varian warna Black pekat yang tegas dan serbaguna untuk dipadukan dengan trousers, denim, maupun kemeja. Memberikan kesan rapi dan dewasa tanpa terasa kaku.',
        ingredients: [
          'Upper suede lembut warna Black dengan jahitan rapi',
          'Bantalan kaki empuk untuk kenyamanan pemakaian lama',
          'Outsole hitam selaras yang tahan aus',
        ],
      },
    ],
    sizes: ['40', '41', '42', '43'],
    description:
      'Sepatu loafers berbahan suede lembut dengan siluet klasik modern untuk tampilan kasual rapi maupun semi-formal. Tersedia dalam varian warna Taupe dan Black.',
    ingredients: [
      'Upper: Water-repellent Calf Suede',
      'Lining: Breathable leather lining',
      'Outsole: Flexible rubber lug sole',
    ],
    specs: [
      'Upper: Water-repellent Calf Suede',
      'Lining: Breathable leather lining',
      'Outsole: Flexible rubber lug sole',
    ],
  },
];