// ALBAIK (البيك) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: Ninja teslimat menüsü (23.12.2026). Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/albaik/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=albaik (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/albaik/qr-fonts.css"><link rel="icon" href="brands/albaik/sq/t/bigbaik.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#cf3437");
window.BRAND = {
  name: "البيك",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#fff8ea", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#cf3437", "accent2": "#fff3d6", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"phone": "800 244 2245", "address": {"ar": "ظهرة لبن، الرياض 13782"}, "mapsUrl": "https://maps.google.com/?cid=15143871375666776935", "rating": {"score": "4.3", "count": 24555}, "hours": {"ar": [["السبت – الأربعاء", "9:00 ص – 3:00 ص"], ["الخميس والجمعة", "9:00 ص – 3:30 ص"]]}},
  menu: {
    "c0": [
      ["بيج بيك", 17.5, null, "bigbaik.webp", {"ar": "شريحة صدر دجاج كبير مع سلطة ملفوف والخيار المخلل وصلصة البيك المميّزة"}],
      ["دبل بيك حرّاق", 10.5, null, "double.webp", {"ar": "قطعتين من فيليه دجاج البيك الحراق الذهبية المقرمشة وشريحتين من الجبنة الذائبة الممزوجة بصوص كوكتيل البيك. لكل لقمة لها جوها"}],
      ["دبل كرسبي بيك حرّاق", 15.5, null, "doublecrispy.webp", {"ar": "دبل كرسبي فيليه دجاج حرّاق المقرمش، بطبقات من صلصات البيك المميزة، مع المخلل، الهالابينو، سلطة الملفوف وشريحة جبنة"}],
      ["كرسبي بيك فيليه حرّاق", 8, null, "crispy.webp", {"ar": "فيليه الدجاج الحراق المقرمش، في خبز البيك، بين طبقات من الصوص الحرّاق المميز وقطع الهالابينو"}],
      ["برجر بيكيز بصلصة لهاليبو", 10.5, null, "buffalo.webp", {"ar": "برجر بيكيز من أفخاذ الدجاج المقرمشة، مغطاة بصلصلة لهاليبو"}],
      ["برجر فيليه دجاج", 7, null, "fillet.webp", {"ar": "برجر فيليه دجاج، مع خيار مخلل، وصلصة مميزة"}],
      ["ساندوتش فيليه الدجاج", 10.5, null, "musahab.webp", {"ar": "دجاج مسحب ملفوف بالخبز العربي، صلصة الثوم والخيار المخلل والبطاطس"}]
    ],
    "c1": [
      ["سوبر بيك دجاج مشوي", 19.5, null, "supergrill.webp", {"ar": "دجاج مشوي سوبر في خبز صاج كبير الحجم وشريحتين من الجبنة الذائبة الممزوجة بصوص البيك الخاص بكميات سوبر من سلطة الملفوف، الخيار المخلل والبطاطس"}],
      ["شاورما البيك", 8.5, null, "shawarma.webp", {"ar": "ساندوتش شاورما دجاج مشوي"}],
      ["صاج دي لايت", 10.5, null, "delight.webp", {"ar": "ساندوتش فيليه الدجاج المشوي مع صلصة دي لايت المميزة"}],
      ["طاووق", 10.5, null, "tawook.webp", {"ar": "ساندوتش فيليه الدجاج المشوي مع صلصة ثوم البيك الشهيرة، المخلل، البطاطس"}]
    ],
    "c2": [
      ["ساندوتش جمبري", 16, null, "shrimpsand.webp", {"ar": "قطع جمبري ملفوف بالخبز العربي مع سلطة ملفوف، مخلل، صلصة مميزة"}],
      ["ساندوتش فيليه سمك حراق", 12, null, "fish.webp", {"ar": "فيليه سمك حراق ملفوف بالخبز العربي مع صلصة مميزة، مخلل، بطاطس"}],
      ["ساندوتش بيض مع الدجاج والجبنة", 9.5, null, "eggs.webp", {"ar": "ساندوتش بيض مع فيليه دجاج مشوي و ٢ شرائح جبنة"}]
    ],
    "c3": [
      ["وجبة دجاج مسحب – ١٠ قطع", 22, null, "nuggetsmeal.webp", {"ar": "قطع دجاج مقرمشة وفقًالأعلى معايير الجودة تتضمن الوجبة: قطعة خبز، بطاطس، ٢ صلصة مسحب"}],
      ["بيكيز صدور الدجاج", 16.5, null, "bikez.webp", {"ar": "5 قطع مقرمشة من صدور الدجاج بدون عظم و بدون جلد تتضمن الوجبة: خبز، شيبس البيك، صلصة مسحب وصلصة ثوم"}],
      ["وجبة فيليه السمك حرّاق – 10قطع", 27.5, null, "fishmeal.webp", {"ar": "١٠ قطع من فيليه السمك الحراق يقدم مع البطاطس، قطعة خبز ٢ صلصة كوكتيل"}],
      ["وجبة الجمبري الجامبو – ١٢ قطعة", 51.5, null, "shrimp.webp", {"ar": "١٢ قطعة جمبري جامبو تقدم مع البطاطس، قطعة خبز، ٢ سلطة ملفوف، ٢ صلصة كوكتيل"}]
    ],
    "c4": [
      ["كرنشي فرايز", 8, null, "crunchy.webp", {"ar": "بطاطس ذهبية مقرمشة بنكهة فريدة وغنية"}],
      ["بطاطس مع صلصة الثوم", 8, null, "gfries.webp", {"ar": "بطاطس ذهبية مقرمشة ومقلية تقدم مع صلصة ثوم البيك المميزة"}],
      ["سناك فلافل البيك", 4, null, "falafel.webp", {"ar": "٥ قطع لذيدة ومقرمشة من الفلافل تقدم مع صلصة طحينة"}],
      ["حمّص", 7, null, "hummus.webp", {"ar": "حمص البيك المميز الذي يتم اعداده بالحمص المهروسة، الطحينة، وزيت الزيتون. يقدم مع الخبز"}],
      ["سلطة ملفوف", 7, null, "slaw.webp", {"ar": "شرائح الملفوف والجزر الطازجة ممزوجة بصلصة مميزة"}],
      ["صلصة الثوم", 2, null, "garlic.webp", {"ar": "الصلصة اللذيذة ذات الشهرة العالمية التي ينفرد بها البيك"}]
    ],
    "c5": [
      ["معمول البيك", 1.5, null, "maamoul.webp", {"ar": "معمول بالتمر السعودي الفاخر - حبتان"}]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo-ar.webp",
    title: {"ar": "البيك"},
    subtitle: {"ar": "دجاج مقرمش · من 1974"},
    note: {"ar": "الأسعار كما ظهرت في تطبيق نينجا للتوصيل، ديسمبر 2026، وقد تختلف في الفروع. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "ساندويتشات الدجاج", "from": ["c0"], "icon": "bigbaik.webp"},
      {"ar": "المشوي والشاورما", "from": ["c1"], "icon": "supergrill.webp"},
      {"ar": "البحريات والبيض", "from": ["c2"], "icon": "shrimpsand.webp"},
      {"ar": "الوجبات", "from": ["c3"], "icon": "nuggetsmeal.webp"},
      {"ar": "الطلبات الجانبية", "from": ["c4"], "icon": "crunchy.webp"},
      {"ar": "الحلى", "from": ["c5"], "icon": "maamoul.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
