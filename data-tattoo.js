// data-tattoo.js - everything the tattoo assistant knows about one studio.
// Same shape as the clinic bot's data.js so the proven engine, guardrails, sheet
// and daily report all work unchanged. Only the content is different.
// Every name, price and booking row here is invented for the demo.
(function () {
  const STUDIO = {
    nameAr: "استوديو إنك (ديمو)",
    nameEn: "Ink Studio (demo)",
    tagAr: "ديمو · بيانات وهمية",
    phone: "0100 000 0000",
    hoursAr: "من السبت للخميس، من 1 الضهر لـ 10 بالليل. الجمعة بمواعيد بس.",
    hoursShortAr: "1 ظهرًا – 10 مساءً، السبت للخميس",
    openFromHour: 13,
    openToHour: 22,
    holdMinutes: 20,          // a slot is held for 20 minutes while the customer decides
    graceMinutes: 15,
    callBackHours: 2,
    depositAr: "العربون 500 جنيه، بيتخصم من سعر التاتو، وبيتحول على فودافون كاش أو إنستاباي. العربون مش بيرجع لو اتلغى قبل الميعاد بأقل من 48 ساعة.",

    branches: [
      { id: "zamalek", ar: "فرع الزمالك", shortAr: "الزمالك", en: "Zamalek",
        addressAr: "14 شارع البرازيل، الزمالك، القاهرة",
        landmarkAr: "الدور الأول، فوق الكافيه، قبل شارع 26 يوليو",
        maps: "https://maps.google.com/?q=30.0609,31.2197",
        phone: "0100 000 0001" },
      { id: "newcairo", ar: "فرع القاهرة الجديدة", shortAr: "التجمع", en: "New Cairo",
        addressAr: "شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
        landmarkAr: "الدور التاني، عمارة البنك، قبل مول كايرو بلازا",
        maps: "https://maps.google.com/?q=30.0086,31.4913",
        phone: "0100 000 0002" }
    ],

    sources: [
      { id: "whatsapp", ar: "واتساب", en: "WhatsApp" },
      { id: "tryon", ar: "صفحة التجربة", en: "Try-on page" },
      { id: "instagram", ar: "إنستجرام", en: "Instagram" },
      { id: "walkin", ar: "زيارة", en: "Walk-in" }
    ],

    // what the studio actually charges. The assistant quotes only these numbers.
    services: [
      { id: "consult", ar: "استشارة وتصميم", en: "Consultation and design", price: 300, mins: 30 },
      { id: "small", ar: "تاتو صغير (لحد 8 سم)", en: "Small tattoo (up to 8 cm)", price: 1500, mins: 60 },
      { id: "medium", ar: "تاتو متوسط (8 لـ 15 سم)", en: "Medium tattoo (8 to 15 cm)", price: 3000, mins: 120 },
      { id: "large", ar: "تاتو كبير (15 لـ 25 سم)", en: "Large tattoo (15 to 25 cm)", price: 5000, mins: 180 },
      { id: "sleeve", ar: "نص دراع", en: "Half sleeve", price: 9000, mins: 300 },
      { id: "cover", ar: "تغطية تاتو قديم", en: "Cover-up", price: 0, mins: 60, quoteOnly: true },
      { id: "touchup", ar: "ريتاتش (خلال 3 شهور)", en: "Touch-up (within 3 months)", price: 0, mins: 30, free: true }
    ],

    artists: [
      { ar: "سارة", en: "Sara", specAr: "فاين لاين وكتابة", specEn: "fine line and script", branch: "zamalek", daysAr: "السبت والاتنين والأربع" },
      { ar: "أحمد", en: "Ahmed", specAr: "رياليزم وبورتريه", specEn: "realism and portrait", branch: "newcairo", daysAr: "الأحد والتلات والخميس" },
      { ar: "نور", en: "Nour", specAr: "أورينتال وتغطيات", specEn: "oriental and cover-ups", branch: "newcairo", daysAr: "السبت والتلات" }
    ],

    faq: {
      // price drivers: the question that decides most bookings
      priceAr: "السعر بيتحدد بحاجتين: المقاس بالسنتيمتر، ومقدار التفاصيل. تاتو 8 سم بسيط بـ 1,500، من 8 لـ 15 سم بـ 3,000، ومن 15 لـ 25 سم بـ 5,000. لو التصميم فيه تفاصيل كتير أو ألوان، الاستوديو بيقولك السعر النهائي قبل ما تحجز، ومفيش سعر بيتغير بعد الحجز.",
      sizeAr: "المقاس بنقيسه بالسنتيمتر على الجسم، مش بالصورة. لو عندك صورة للتصميم ابعتها، ولو عايز تعرف المقاس بالظبط، صفحة التجربة عندنا بتوريك التاتو على جسمك بالمقاس الحقيقي.",
      coverAr: "تغطية التاتو القديم بتحتاج نشوفه الأول، عشان كده بنحجز استشارة 300 جنيه بتتخصم من سعر الشغل. مش بنوعد بسعر تغطية قبل ما نشوف القديم.",
      afterAr: "بعد الجلسة بنغطيه بفيلم طبي لمدة 24 ساعة، بتغسله بمية فاترة وصابون سائل مرتين في اليوم، وكريم مرطب خفيف 3 مرات. ممنوع الشمس والبحر وحمام السباحة لمدة أسبوعين، وممنوع تحك أو تقشر.",
      painAr: "الألم بيختلف حسب المكان. الذراع والكتف أسهل من الضلوع والكعب. بنستخدم كريم مخدر لو المكان حساس، وبنقسم الجلسات الطويلة على أكتر من مرة.",
      ageAr: "التاتو من 18 سنة وطالع، وبنطلب بطاقة رقم قومي في أول جلسة. أقل من 18 محتاج ولي أمر حاضر، والاستوديو بيقرر.",
      hygieneAr: "إبرة جديدة ومغلقة لكل عميل، وبنفتحها قدامك. كل حاجة بتلمس الجلد بتتعقم، والأدوات بتتخلص بعد كل جلسة.",
      depositAr: "العربون 500 جنيه بيتخصم من السعر، وبيتحول فودافون كاش أو إنستاباي. لو اتلغى الميعاد قبل 48 ساعة بيرجع، أقل من كده بيتحسب.",
      cancelAr: "تقدر تأجل أو تلغي من غير رسوم لو قبل الميعاد بـ 48 ساعة. أقل من كده العربون بيتحسب.",
      payAr: "كاش أو فودافون كاش أو إنستاباي. تقسيط على 3 شهور للشغل اللي فوق 8,000 جنيه.",
      parkAr: "الزمالك: باركينج الشارع بعد 8 بالليل أسهل. التجمع: جراج المبنى، أول ساعتين على الاستوديو.",
      walkInAr: "بنستقبل بدون ميعاد لو في فاضي، بس الجلسات محجوزة، فالأفضل تحجز.",
      waitAr: "بنمشي على الميعاد، ومتوسط الانتظار أقل من 10 دقايق.",
      offerAr: "مفيش عروض دلوقتي. الأسعار ثابتة، واللي بيحدد السعر النهائي هو المقاس والتفاصيل.",
      resultAr: "الشكل النهائي بيبان بعد ما يقشر ويشفى، من 2 لـ 4 أسابيع. الريتاتش مجاني خلال 3 شهور."
    },

    // what the studio received yesterday (invented), used to fill the daily report
    yesterday: {
      in: 34,
      intents: { price: 14, size: 6, book: 7, cover: 3, after: 2, handoff: 2 },
      bookings: 7,
      attended: 5,
      noshow: 1,
      cancel: 1,
      fromTryon: 4,
      handoffs: 2,
      handoffTexts: [
        "سؤال عن تاتو على جلد فيه حساسية قديمة",
        "عايز يعمل تاتو وهو عنده 17 سنة"
      ]
    }
  };
  if (typeof module !== "undefined") module.exports = STUDIO;
  if (typeof window !== "undefined") window.CLINIC = STUDIO;  // the engine reads window.CLINIC
})();
