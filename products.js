const CATEGORIES = [
  {
    id: 'dairy',
    name: { ar: 'الألبان والجبن والبيض', en: 'Dairy, Cheese & Eggs' },
    image: 'images/w1.jpeg'
  },
  {
    id: 'grocery',
    name: { ar: 'البقالة والسلع الأساسية', en: 'Grocery & Essentials' },
    image: 'images/w2.jpeg'
  },
  {
    id: 'canned',
    name: { ar: 'المعلبات والصلصة', en: 'Canned Goods & Sauces' },
    image: 'images/w3.jpeg'
  },
  {
    id: 'snacks',
    name: { ar: 'السناكس والشيبسي والشوكولاتة', en: 'Snacks, Chips & Chocolate' },
    image: 'images/w4.jpeg'
  },
  {
    id: 'drinks',
    name: { ar: 'المشروبات والعصائر', en: 'Drinks & Juices' },
    image: 'images/w5.jpeg'
  }
];

const PRODUCTS = [
  {
    id: 'p1',
    category: 'dairy',
    name: { ar: 'حليب جهينة كامل الدسم 1 لتر', en: 'Juhayna Full Cream Milk 1L' },
    desc: { ar: 'حليب طبيعي معقم طازج عالي الجودة', en: 'Fresh sterilized natural milk' },
    image: 'images/w1.jpeg'
  },
  {
    id: 'p2',
    category: 'dairy',
    name: { ar: 'جبنة عبور لاند فيتا 500 جم', en: 'Obour Land Feta Cheese 500g' },
    desc: { ar: 'جبنة بيضاء ناعمة بطعم غني', en: 'Creamy white feta cheese' },
    image: 'images/w7.jpeg'
  },
  {
    id: 'p3',
    category: 'dairy',
    name: { ar: 'كرتونة بيض أبيض / أحمر طازج', en: 'Fresh Farm Eggs Carton (30 pcs)' },
    desc: { ar: 'بيض مزارع طازج يومياً (30 بيضة)', en: 'Daily fresh farm eggs' },
    image: 'images/w8.jpeg'
  },
  {
    id: 'p4',
    category: 'grocery',
    name: { ar: 'أرز مصري فاخر 1 كجم', en: 'Premium Egyptian Rice 1kg' },
    desc: { ar: 'أرز أبيض حبة عريضة نظيف ومنقى', en: 'Clean white short-grain rice' },
    image: 'images/w2.jpeg'
  },
  {
    id: 'p5',
    category: 'grocery',
    name: { ar: 'زيت طهي كريستال / عافية 800 مل', en: 'Crystal / Afia Cooking Oil 800ml' },
    desc: { ar: 'زيت ذرة وعباد شمس نقي للقلي والطهي', en: 'Pure corn & sunflower oil' },
    image: 'images/w9.jpeg'
  },
  {
    id: 'p6',
    category: 'grocery',
    name: { ar: 'مكرونة الملكة أنواع مختلفة 400 جم', en: 'El Maleka Pasta Assorted 400g' },
    desc: { ar: 'قلم، اسباجتي، ومرمرية من أجود أنواع القمح', en: 'Penne, spaghetti & rings' },
    image: 'images/w10.jpeg'
  },
  {
    id: 'p7',
    category: 'canned',
    name: { ar: 'تونة قطعة واحدة / مفتتة 185 جم', en: 'Canned Tuna Chunks / Shredded 185g' },
    desc: { ar: 'تونة فاخرة في زيت نباتي', en: 'Premium tuna in vegetable oil' },
    image: 'images/w3.jpeg'
  },
  {
    id: 'p8',
    category: 'canned',
    name: { ar: 'صلصة طماطم هاينز / هارفست 360 جم', en: 'Heinz / Harvest Tomato Paste 360g' },
    desc: { ar: 'صلصة طماطم مركزة طبيعية 100%', en: '100% natural concentrated tomato paste' },
    image: 'images/w12.jpeg'
  },
  {
    id: 'p9',
    category: 'snacks',
    name: { ar: 'شيبسي عائلي أطعم متنوعة', en: 'Chipsy Family Pack Assorted' },
    desc: { ar: 'جبنة متبلة، خل وملح، وطماطم', en: 'Spiced cheese, salt & vinegar, tomato' },
    image: 'images/w4.jpeg'
  },
  {
    id: 'p10',
    category: 'snacks',
    name: { ar: 'بسكويت وشوكولاتة مستوردة ومحلية', en: 'Local & Imported Chocolates & Biscuits' },
    desc: { ar: 'تشكيلة متنوعة من الحلويات والسناكس', en: 'Wide variety of sweets and snacks' },
    image: 'images/w13.jpeg'
  },
  {
    id: 'p11',
    category: 'drinks',
    name: { ar: 'بيبسي / كوكاكولا 1 لتر وكنز', en: 'Pepsi / Coca-Cola 1L & Cans' },
    desc: { ar: 'مشروبات غازية منعشة بجميع الأحجام', en: 'Refreshing soft drinks in all sizes' },
    image: 'images/w5.jpeg'
  },
  {
    id: 'p12',
    category: 'drinks',
    name: { ar: 'عصير جهينة / بيتي 1 لتر', en: 'Juhayna / Beyti Juice 1L' },
    desc: { ar: 'مانجو، جوافة، تفاح، وبرتقال', en: 'Mango, guava, apple & orange' },
    image: 'images/w14.jpeg'
  }
];