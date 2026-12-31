window.WORDS = {
  en: {
    dir: 'ltr', lang: 'العربية', skip: 'Skip to products', all: 'All', fringe: 'Fringe', winter: 'Winter', summer: 'Summer', jalabiya: 'Jalabiyas', clothes: 'Clothes', cats: 'Categories',
    search: 'Search', wish: 'Wishlist', bag: 'Bag', close: 'Close', menu: 'Menu',
    sort: 'Sort', s0: 'Featured', s1: 'Price: low to high', s2: 'Price: high to low', mySize: 'Size', anySize: 'All sizes', stock: 'In stock', none: 'Nothing in this size.', clear: 'Clear',
    cur: n => `SAR ${n}`, sold: 'Sold out', left: s => `Only ${s} left`, quick: 'Choose size', save: 'Save', saved: 'Saved',
    colour: 'Colour', cut: 'Cut', size: 'Size', free: 'One size', guide: 'Size guide', qty: 'Quantity', less: 'One less', more: 'One more',
    buy: 'Buy now', add: 'Add to bag', see: 'Shop now', fringeT: 'Fringe Collection', viewAll: 'View all', coll: 'The Collection', toWish: 'Add to wishlist', inWish: 'In your wishlist', tell: 'Tell me when it’s back', pick: { c: 'Choose a colour', u: 'Choose a cut', s: 'Choose a size' }, added: 'In your bag', view: 'View bag', share: 'Share', copied: 'Link copied', photo: 'Photo', zoom: 'Enlarge photo',
    ret: 'Returns', retT: d => `${d} days from delivery, unworn. You pay return shipping unless the fault is ours. Made-to-order pieces are not returnable unless faulty.`, del: 'Delivery', delT: n => n == null ? 'Price and time are confirmed before you pay.' : `By DHL anywhere in Saudi Arabia, SAR ${n}. We message you on WhatsApp when it ships.`, like: 'More', recent: 'Recently viewed',
    bagE: 'Your bag is empty.', wishE: 'No saved pieces yet.', shop: 'Shop', remove: 'Remove', undo: 'Undo', removed: 'Removed', total: 'Total', checkout: 'Checkout', sub: 'Subtotal', later: 'Confirmed before you pay', moveAll: 'Add to bag',
    co: 'Checkout', pay: 'Payment', card: 'Card, Apple Pay, STC Pay', cardS: 'mada, Visa, Mastercard', cardSalla: 'On our Salla checkout', wa: 'WhatsApp', waS: 'We confirm and send the payment link', you: 'Your details', name: 'Name', phone: 'Mobile', city: 'City', addr: 'Address', note: 'Note (optional)', payN: n => `Pay ${n}`, payOne: 'Pay', sendWa: 'Order on WhatsApp', waHint: 'WhatsApp opens with your order. Press send there.', sallaHint: 'Opens our Salla store. Choose the same size there.',
    err: { name: 'Write your name', phone: 'Write a valid mobile number', city: 'Write your city', addr: 'Write your address' }, wait: 'One moment', fail: 'The payment page did not open. Try again or order on WhatsApp.', order: 'Your order', edit: 'Edit',
    paid: 'Paid. Thank you.', paidS: 'We’ll message you on WhatsApp about delivery.', pend: 'Payment not completed.', check: 'Checking payment', back: 'Back to checkout',
    gT: 'Size guide', gP: 'Abaya length in inches, shoulder to hem.', gL: 'Shoulder to floor', cm: 'cm', gY: 'Your size', gN: 'S to XL are for jalabiyas and clothes. Not sure? Ask us on WhatsApp.',
    find: 'Search by name, fabric or colour', noHit: 'No match.', help: 'Help', follow: 'Follow', made: 'Made in Saudi Arabia', cert: 'Freelance certificate', email: 'Email',
    m: { hi: 'Hi RAIA, I’d like to order:', name: 'Name', phone: 'Mobile', city: 'City', addr: 'Address', note: 'Note', sub: 'Subtotal', del: 'Delivery', total: 'Total', back: 'Hi RAIA, please tell me when this is back:', help: 'Hi RAIA!' }
  },
  ar: {
    dir: 'rtl', lang: 'English', skip: 'انتقلي إلى المنتجات', all: 'الكل', fringe: 'هدب', winter: 'الشتاء', summer: 'الصيف', jalabiya: 'جلابيات', clothes: 'ملابس', cats: 'الأقسام',
    search: 'بحث', wish: 'المفضلة', bag: 'السلة', close: 'إغلاق', menu: 'القائمة',
    sort: 'الترتيب', s0: 'المختارة', s1: 'السعر: من الأقل', s2: 'السعر: من الأعلى', mySize: 'المقاس', anySize: 'كل المقاسات', stock: 'المتوفر', none: 'ما فيه قطع بهذا المقاس.', clear: 'مسح',
    cur: n => `${n} ر.س`, sold: 'نفدت', left: s => `باقي ${s} فقط`, quick: 'اختاري المقاس', save: 'حفظ', saved: 'محفوظة',
    colour: 'اللون', cut: 'القصة', size: 'المقاس', free: 'مقاس واحد', guide: 'دليل المقاسات', qty: 'العدد', less: 'أقل', more: 'أكثر',
    buy: 'اشتري الآن', add: 'أضيفي للسلة', see: 'تسوّقي الآن', fringeT: 'مجموعة الهدب', viewAll: 'عرض الكل', coll: 'المجموعة', toWish: 'أضيفي للمفضلة', inWish: 'في المفضلة', tell: 'بلّغوني إذا توفرت', pick: { c: 'اختاري اللون', u: 'اختاري القصة', s: 'اختاري المقاس' }, added: 'انضافت للسلة', view: 'عرض السلة', share: 'مشاركة', copied: 'انتسخ الرابط', photo: 'صورة', zoom: 'تكبير الصورة',
    ret: 'الاسترجاع', retT: d => `خلال ${d} أيام من الاستلام وغير مستخدمة. شحن الإرجاع عليكِ إلا إذا كان الخطأ منا. القطع المفصّلة حسب الطلب لا تُسترجع إلا لعيب.`, del: 'التوصيل', delT: n => n == null ? 'نؤكد لك السعر والمدة قبل الدفع.' : `عن طريق DHL لكل مناطق المملكة، ${n} ريال. نرسل لك على الواتساب إذا انشحنت.`, like: 'المزيد', recent: 'شاهدتِها مؤخراً',
    bagE: 'سلتك فاضية.', wishE: 'ما حفظتِ شي للحين.', shop: 'تسوّقي', remove: 'إزالة', undo: 'تراجع', removed: 'انحذفت', total: 'المجموع', checkout: 'إتمام الطلب', sub: 'المجموع الفرعي', later: 'نأكده لك قبل الدفع', moveAll: 'أضيفي للسلة',
    co: 'إتمام الطلب', pay: 'الدفع', card: 'بطاقة أو Apple Pay أو STC Pay', cardS: 'مدى وفيزا وماستركارد', cardSalla: 'عن طريق متجرنا في سلة', wa: 'واتساب', waS: 'نأكد الطلب ونرسل لك رابط الدفع', you: 'بياناتك', name: 'الاسم', phone: 'الجوال', city: 'المدينة', addr: 'العنوان', note: 'ملاحظة (اختياري)', payN: n => `ادفعي ${n}`, payOne: 'ادفعي', sendWa: 'اطلبي على الواتساب', waHint: 'يفتح الواتساب وطلبك مكتوب. اضغطي إرسال هناك.', sallaHint: 'يفتح متجرنا في سلة. اختاري نفس المقاس هناك.',
    err: { name: 'اكتبي اسمك', phone: 'اكتبي رقم جوال صحيح', city: 'اكتبي مدينتك', addr: 'اكتبي عنوانك' }, wait: 'لحظة', fail: 'ما فتحت صفحة الدفع. جرّبي مرة ثانية أو اطلبي على الواتساب.', order: 'طلبك', edit: 'تعديل',
    paid: 'تم الدفع. شكراً لك.', paidS: 'بنراسلك على الواتساب بخصوص التوصيل.', pend: 'ما اكتمل الدفع.', check: 'نتأكد من الدفع', back: 'الرجوع لإتمام الطلب',
    gT: 'دليل المقاسات', gP: 'طول العباية بالإنش، من الكتف إلى الطرف.', gL: 'من الكتف إلى الأرض', cm: 'سم', gY: 'مقاسك', gN: 'من S إلى XL للجلابيات والملابس. محتارة؟ اسألينا على الواتساب.',
    find: 'ابحثي بالاسم أو القماش أو اللون', noHit: 'ما لقينا شي.', help: 'المساعدة', follow: 'تابعينا', made: 'صنع في السعودية', cert: 'وثيقة العمل الحر', email: 'الإيميل',
    m: { hi: 'السلام عليكم رايا، أبغى أطلب:', name: 'الاسم', phone: 'الجوال', city: 'المدينة', addr: 'العنوان', note: 'ملاحظة', sub: 'المجموع الفرعي', del: 'التوصيل', total: 'المجموع', back: 'السلام عليكم رايا، بلّغوني إذا توفرت:', help: 'السلام عليكم رايا!' }
  }
};
window.CUTS = { en: ['Quarter bisht', 'Half bisht', 'Flared'], ar: ['ربع بشت', 'نص بشت', 'كلوش'] };
