// كل كلام الموقع وشغلك هنا. All site text and work lives in this file.
// en إنجليزي، ar عربي، tr تركي. أي اسم من غير tr بيظهر بالإنجليزي في النسخة التركية.
// لما تجهز فيديو: حط الملف في فولدر media واكتب مساره هنا.
window.SITE = {
  // true: الأماكن الفاضية بتظهر للمعاينة. false: بتختفي وقت النشر.
  showPlaceholders: false,

  whatsapp: "201501017605",
  whatsappText: "+20 150 101 7605",
  instagram: "ahmedk.elabd",
  email: "",          // example: "name@gmail.com"
  cv: "",             // example: "media/cv.pdf"

  // الورك شوب: السعر بالجنيه ورقم إنستاباي. اكتب null بدل القوس كله عشان تخفي القسم.
  workshop: { price: 3000, instapay: "01501017605" },

  // حساب المحتوى والملفات المجانية والمهارة
  contentInstagram: "xak__v",
  resources: [
    { id: "shots", link: "free/30-shots.pdf", image: "media/30-shots.webp" },
    { id: "hooks", link: "free/20-hooks.pdf", image: "media/20-hooks.webp" },
    { id: "director", link: "ad-director/" }
  ],

  showreel: { video: "media/showreel.mp4", poster: "media/showreel.jpg" },
  // أمثلة قبل وبعد. كل فيديو ليه صورة jpg بنفس الاسم، و ratio هو مقاس الفيديو.
  raw: [
    { title: { en: "Super Gym", ar: "Super Gym" }, sub: { en: "Boxing and grappling, with color and an x-ray effect added in the edit.", ar: "ملاكمة ومصارعة، والألوان وتأثير الأشعة اتعملوا في المونتاج.", tr: "Boks ve güreş. Renkler ve röntgen efekti kurguda eklendi." }, before: "media/gym-before.mp4", after: "media/gym-after.mp4", ratio: "16/9", film: "media/v63.mp4" },
    { title: { en: "Dayz", ar: "Dayz" }, sub: { en: "Property shots, edited and color graded.", ar: "لقطات عقارية بعد المونتاج والألوان.", tr: "Kurgusu ve renk düzenlemesi yapılmış emlak çekimleri." }, before: "media/before.mp4", after: "media/after.mp4", ratio: "9/16" }
  ],
  // ملف MP3، و peaks هي شكل الموجة الحقيقي للصوت
  voice: {
    documentary: { src: "media/voice-documentary.mp3", peaks: [12, 13, 12, 12, 60, 73, 12, 50, 71, 69, 39, 18, 92, 71, 72, 30, 14, 81, 62, 76, 66, 27, 37, 82, 70, 72, 73, 57, 22, 14, 64, 62, 68, 46, 14, 61, 65, 23, 71, 71, 66, 66, 66, 20, 51, 78, 58, 74, 66, 61, 19, 36, 83, 56, 74, 51, 65, 71, 63, 63, 59, 69, 64, 62, 20, 58, 81, 58, 46, 63, 52, 59, 66, 52, 41, 71, 63, 60, 61, 22, 70, 61, 68, 44, 48, 43, 54, 72, 98, 50] },
    ad: { src: "media/voice-advert.mp3", peaks: [12, 94, 66, 90, 52, 76, 98, 48, 72, 76, 61, 44, 41, 51, 44, 69, 44, 12, 55, 30, 59, 56, 78, 37, 42, 49, 58, 41, 80, 63, 56, 32, 70, 43, 39, 37, 49, 62, 82, 69, 57, 90, 43, 74, 56, 72, 89, 12, 40, 65, 46, 73, 47, 73, 15, 28, 61, 81, 69, 31, 66, 75, 45, 75, 24, 53, 54, 73, 44, 50, 36, 52, 56, 66, 34, 36, 64, 39, 43, 39, 55, 48, 18, 42, 71, 74, 54, 33, 85, 33] },
    news: null
  },
  clients: [
    { en: "Hossni", ar: "حسني" }, { en: "Retro", ar: "Retro" }, { en: "Rubix Park", ar: "Rubix Park" },
    { en: "Kamona", ar: "كمنة" }, { en: "Triple Seven", ar: "Triple Seven" }, { en: "El Ola Steel Group", ar: "مجموعة العلا للصلب" },
    { en: "Kader Factory", ar: "مصنع قادر", tr: "Kader Fabrikası" }
  ],

  // كل فيديو هنا ليه ملفين في media: الفيديو id.mp4 وصورته id.jpg
  // القسم المختار: كل صف فيه أرقام الفيديوهات اللي تظهر جنب بعض
  featured: [
    { cat: "realestate", items: ["v22", "v21", "v20", "v18"] },
    { cat: "fashion",    items: ["v64", "v65", "v66", "v67"] },
    { cat: "food",       items: ["v3", "v7", "v8", "v6"] },
    { cat: "industry",   items: ["v60"] }
  ],
  // جلسات التصوير: الصور بتتعرض جنب بعض بالترتيب
  photos: [
    { title: { en: "VZN", ar: "VZN" }, sub: { en: "A clothing photoshoot, joined into one four-slide post that you swipe through.", ar: "جلسة تصوير ملابس، متجمعة في بوست واحد من 4 صور ماشيين ورا بعض.", tr: "Kaydırarak izlenen, dört kareyi birleştiren tek gönderilik bir giyim çekimi." }, items: ["media/vzn-1.webp", "media/vzn-2.webp", "media/vzn-3.webp", "media/vzn-4.webp"] }
  ],
  work: [
    { id: "v64", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Collection details", ar: "تفاصيل الكوليكشن", tr: "Koleksiyon detayları" } },
    { id: "v22", cat: "realestate", title: { en: "Dayz", ar: "Dayz" }, sub: { en: "North Coast project ad", ar: "إعلان مشروع في الساحل الشمالي", tr: "Kuzey Sahili'nde proje reklamı" } },
    { id: "v3", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "A tray straight from the oven", ar: "صينية من الفرن", tr: "Fırından yeni çıkmış bir tepsi" } },
    { id: "v28", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "A tour of the place", ar: "جولة في المكان", tr: "Mekân turu" } },
    { id: "v63", cat: "gym", title: { en: "Super Gym", ar: "Super Gym" }, sub: { en: "Gym promo film", ar: "فيديو إعلاني للجيم", tr: "Spor salonu tanıtım filmi" } },
    { id: "v1", cat: "gym", title: { en: "Gym workout", ar: "تمرين في الجيم", tr: "Spor salonunda antrenman" }, sub: { en: "Training film", ar: "فيديو تدريب", tr: "Antrenman filmi" } },
    { id: "v10", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Seafood pasta", ar: "باستا سي فود", tr: "Deniz ürünlü makarna" } },
    { id: "v60", cat: "industry", title: { en: "El Ola Steel Group", ar: "مجموعة العلا للصلب" }, sub: { en: "Factory film", ar: "فيلم المصنع", tr: "Fabrika filmi" } },
    { id: "v62", cat: "industry", title: { en: "Kader Factory", ar: "مصنع قادر", tr: "Kader Fabrikası" }, sub: { en: "History film with motion graphics", ar: "فيلم تاريخ المصنع بالموشن جرافيك", tr: "Hareketli grafiklerle tarihçe filmi" } },
    { id: "v40", cat: "food", title: { en: "Kamona", ar: "كمنة" }, sub: { en: "A grill dinner", ar: "عشا مشويات", tr: "Izgara akşam yemeği" } },
    { id: "v21", cat: "realestate", title: { en: "Q Bay", ar: "Q Bay" }, sub: { en: "North Coast chalets", ar: "شاليهات في الساحل الشمالي", tr: "Kuzey Sahili'nde yazlık evler" } },
    { id: "v13", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Match day ad", ar: "إعلان يوم الماتش", tr: "Maç günü reklamı" } },
    { id: "v37", cat: "food", title: { en: "Triple Seven", ar: "Triple Seven" }, sub: { en: "Iced latte break", ar: "بريك آيس لاتيه", tr: "Buzlu latte molası" } },
    { id: "v23", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Grand opening", ar: "الافتتاح الكبير", tr: "Büyük açılış" } },
    { id: "v65", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Sweater and sweatpants look", ar: "لوك السويتر والبنطلون", tr: "Kazak ve eşofman altı kombini" } },
    { id: "v66", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Studio film in purple light", ar: "فيديو استوديو بإضاءة بنفسجي", tr: "Mor ışıkta stüdyo filmi" } },
    { id: "v67", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "One look after another", ar: "لوك ورا لوك", tr: "Art arda kombinler" } },
    { id: "v68", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Launch teaser", ar: "تيزر الإطلاق", tr: "Lansman tanıtımı" } },
    { id: "v36", cat: "food", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Sushi, step by step", ar: "السوشي خطوة بخطوة", tr: "Adım adım suşi" } },
    { id: "v20", cat: "realestate", title: { en: "Porto Alamein", ar: "بورتو علمين" }, sub: { en: "Project ad", ar: "إعلان المشروع", tr: "Proje reklamı" } },
    { id: "v7", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Charcoal grills", ar: "مشويات على الفحم", tr: "Kömürde ızgaralar" } },
    { id: "v24", cat: "food", title: { en: "Kcal's", ar: "Kcal's" }, sub: { en: "Burger film", ar: "فيديو البرجر", tr: "Burger filmi" } },
    { id: "v29", cat: "food", title: { en: "Takhyal", ar: "Takhyal" }, sub: { en: "Specialty coffee", ar: "قهوة مختصة", tr: "Nitelikli kahve" } },
    { id: "v15", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Our happy place", ar: "إعلان البرجر", tr: "Burger reklamı" } },
    { id: "v31", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Lunch in the park", ar: "غدا في البارك", tr: "Parkta öğle yemeği" } },
    { id: "v18", cat: "realestate", title: { en: "North Coast", ar: "الساحل الشمالي", tr: "Kuzey Sahili" }, sub: { en: "Project ad near New Alamein", ar: "إعلان مشروع قريب من العلمين", tr: "Yeni Alameyn yakınında proje reklamı" } },
    { id: "v8", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Clay pot with meat", ar: "طاجن باللحمة", tr: "Etli güveç" } },
    { id: "v42", cat: "food", title: { en: "Kamona", ar: "كمنة" }, sub: { en: "Dinner for two", ar: "عشا مع الصحاب", tr: "İki kişilik akşam yemeği" } },
    { id: "v38", cat: "food", title: { en: "Triple Seven", ar: "Triple Seven" }, sub: { en: "Summer essentials", ar: "مشروبات الصيف", tr: "Yaz içecekleri" } },
    { id: "v2", cat: "gym", title: { en: "Gym workout", ar: "تمرين في الجيم", tr: "Spor salonunda antrenman" }, sub: { en: "One more rep", ar: "عدة كمان", tr: "Bir tekrar daha" } },
    { id: "v27", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Billboard campaign", ar: "حملة إعلانات الطرق", tr: "Açık hava reklam kampanyası" } },
    { id: "v12", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Lemon chicken", ar: "تشيكن ليمون", tr: "Limonlu tavuk" } },
    { id: "v17", cat: "realestate", title: { en: "Beachfront resort", ar: "منتجع على البحر", tr: "Denize sıfır tatil köyü" }, sub: { en: "Two-presenter ad", ar: "إعلان بمقدمين اتنين", tr: "İki sunuculu reklam" } },
    { id: "v26", cat: "food", title: { en: "Pamo", ar: "Pamo" }, sub: { en: "Lunch at Pamo", ar: "غدا في Pamo", tr: "Pamo'da öğle yemeği" } },
    { id: "v6", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Baked pasta", ar: "طاجن مكرونة", tr: "Fırında makarna" } },
    { id: "v11", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Pizza ad", ar: "إعلان البيتزا", tr: "Pizza reklamı" } },
    { id: "v30", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Opening night concert", ar: "حفلة ليلة الافتتاح", tr: "Açılış gecesi konseri" } },
    { id: "v41", cat: "food", title: { en: "Kamona", ar: "كمنة" }, sub: { en: "The full table", ar: "السفرة كاملة", tr: "Dolu dolu bir sofra" } },
    { id: "v19", cat: "realestate", title: { en: "Smouha", ar: "سموحة" }, sub: { en: "Talking-head ad", ar: "إعلان بمتحدث", tr: "Kameraya konuşmalı reklam" } },
    { id: "v33", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Dopamine", ar: "Dopamine" } },
    { id: "v9", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Hot chocolate season", ar: "موسم الهوت شوكليت", tr: "Sıcak çikolata mevsimi" } },
    { id: "v4", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Meat over rice", ar: "لحمة على الرز", tr: "Pilav üstü et" } },
    { id: "v25", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Out of office", ar: "Out of office" } },
    { id: "v16", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Pizza, step by step", ar: "البيتزا خطوة بخطوة", tr: "Adım adım pizza" } },
    { id: "v61", cat: "realestate", title: { en: "Property shots", ar: "لقطات من مشاريع", tr: "Emlak çekimleri" }, sub: { en: "Interiors and exteriors", ar: "تصوير داخلي وخارجي", tr: "İç ve dış mekânlar" } },
    { id: "v39", cat: "food", title: { en: "Triple Seven", ar: "Triple Seven" }, sub: { en: "Ice latte", ar: "آيس لاتيه", tr: "Buzlu latte" } },
    { id: "v32", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "An evening out", ar: "سهرة في البارك", tr: "Parkta bir akşam" } },
    { id: "v5", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "From the kitchen", ar: "من المطبخ", tr: "Mutfaktan" } },
    { id: "v14", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Student discount ad", ar: "إعلان خصم الطلبة", tr: "Öğrenci indirimi reklamı" } },
    { id: "v35", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Sunset visit", ar: "زيارة وقت الغروب", tr: "Gün batımında ziyaret" } },
    { id: "v34", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Logo reveal", ar: "ظهور اللوجو", tr: "Logo animasyonu" } }
  ],

  cats: {
    realestate: { en: "Real estate", ar: "عقارات", tr: "Emlak" },
    hotels:     { en: "Hotels", ar: "فنادق", tr: "Oteller" },
    food:       { en: "Restaurants & cafés", ar: "مطاعم وكافيهات", tr: "Restoran ve kafeler" },
    fashion:    { en: "Fashion", ar: "ملابس", tr: "Giyim" },
    fabrics:    { en: "Fabrics", ar: "أقمشة", tr: "Kumaş" },
    perfume:    { en: "Perfume", ar: "برفيوم", tr: "Parfüm" },
    gym:        { en: "Gyms", ar: "جيم", tr: "Spor salonları" },
    places:     { en: "Leisure venues", ar: "أماكن ترفيه", tr: "Eğlence mekânları" },
    industry:   { en: "Industry", ar: "مصانع", tr: "Sanayi" }
  },

  text: {
    en: {
      name: "Ahmed Elabd",
      nav: { featured: "Featured", voice: "Voice", work: "Work", workshop: "Workshop", learn: "Learn", services: "Services", faq: "FAQ", contact: "Contact" },
      language: "Language",
      roles: ["Videographer", "Video editor", "Voice-over artist"],
      kicker: "Filming, editing, voice and ads",
      intro: "I film it, cut it, voice it and run the ads behind it. Six years marketing for real-estate brokers and developers in Egypt, plus work for restaurants, fabric and perfume brands, gyms and hotels.",
      start: "Start on WhatsApp", see: "See the work",
      reel: "Showreel", reelPh: "Your showreel goes here",
      stats: [["6", "years in real-estate marketing"], ["9", "industries"], ["5", "skills, one person"], ["Same day", "fastest delivery"]],
      sectors: "Industries I've worked in", clients: "Clients",
      featuredH: "Featured projects",
      featuredP: "Property on the North Coast, a clothing launch, a grill house in Cairo and a steel factory.",
      featuredItems: {
        realestate: ["Brokers and developers", "The field I know best. Six years of marketing for brokerage and property development companies in Egypt."],
        fashion: ["SWAG", "Studio films for a clothing brand: the fit, the prints and the fabric up close."],
        industry: ["El Ola Steel Group", "A film inside the factory: the machines, the steel and the people who run them."],
        food: ["Hossni restaurant", "Fire, trays and clay pots, filmed close enough to smell."]
      },
      photoTag: "Photography", openPhoto: "Open photo", watch: "Watch the video", videoPh: "Project video goes here",
      voiceH: "A voice for the story",
      voiceP: "I record the voice-over too, so the read and the edit fit each other from the start.",
      voiceItems: { documentary: ["Documentary", "Calm, steady narration that carries a long story."], ad: ["Advertising", "Quick and warm, with the offer landing clearly."], news: ["News", "Even pace, clear words, no decoration."] },
      play: "Play", pause: "Pause", voicePh: "Sample goes here",
      rawH: "From raw footage to a finished video",
      rawP: "The same shots, straight from the camera and after the edit.", film: "Watch the full film",
      before: "Before", after: "After",
      workH: "All work", workP: "Pick an industry, then press a video to watch it.", all: "All", more: "Show more",
      ws: {
        kick: "Workshop: Mobile Videography", join: "Join the workshop",
        h: "Learn to film with your phone",
        p: "A practical start for anyone who wants better video from the phone they already own.",
        items: [
          ["Filming basics", "How to set up your phone, frame the shot and keep it steady."],
          ["Camera movement", "The main moves, and when each one helps the shot."],
          ["Lighting", "Different lighting styles, and where to place each light."]
        ],
        priceL: "Workshop price", cur: "EGP",
        bookH: "Book your place", book: "Book on WhatsApp",
        payH: "Or pay by InstaPay", payP: "Transfer to this mobile number. It is linked to a bank account.",
        copy: "Copy number", copied: "Copied",
        sent: "Then send me the transfer receipt on WhatsApp",
        msgBook: "Hi Ahmed, I'd like to book the Mobile Videography workshop.",
        msgPaid: "Hi Ahmed, I paid for the Mobile Videography workshop by InstaPay. Here is the receipt:"
      },
      learn: {
        h: "Make your own ads",
        p: "On my content account I explain how to film and write ads for your own product, in Arabic.",
        follow: "Follow",
        items: {
          shots: ["30 shots for any product", "Free Arabic PDF. Shots you can film with your phone, no equipment.", "Open the PDF"],
          hooks: ["20 lines to open your ad", "Free Arabic PDF. Fill in the blank with your product and film the first shot.", "Open the PDF"],
          director: ["Ad Director", "A ready-made Claude skill, in Arabic. Send a product photo and get an ad ready to film.", "See how it works"]
        }
      },
      igContent: "Tips and tutorials",
      aboutH: "One person from the shoot to the ad",
      aboutP: "I'm Ahmed Elabd, a videographer, editor, content creator, media buyer and voice-over artist in Egypt. Because I also run the ads, I film and edit with the customer in mind, not only the picture.",
      deliveryH: "Delivery time",
      delivery: [["Same day", "Quick projects", 20], ["3 days", "Regular projects", 60], ["5 days", "Large projects", 100]],
      cv: "Download my CV (PDF)", cert: "Certificate: Digital Marketing Camp, Iromi Elite, grade A+",
      services: [
        ["Filming", "Property, hotels, food and products."],
        ["Editing", "Cutting, pacing and sound, ready to post."],
        ["Content creation", "Ideas and scripts that fit your brand and audience."],
        ["Media buying", "Setting up and running the paid ads for your videos."],
        ["Voice-over", "Documentary, advertising and news reads."]
      ],
      processH: "How we work",
      process: [["Brief", "You tell me the goal, the audience and the date."], ["Shoot", "We agree on the idea, then I film or take your footage."], ["Edit", "Cut, sound and voice-over if the video needs it."], ["Delivery", "You get the final video, ready to post or advertise."]],
      faqH: "Questions",
      faq: [
        ["How long does a video take?", "It depends on the project: the same day or within 3 days. Large projects take 5 days."],
        ["Can you film and edit the same project?", "Yes. I can film, edit, record the voice-over and run the ads, or do only the part you need."],
        ["Which industries have you worked in?", "Mostly real estate, with brokers and developers. Also restaurants, cafés, fashion, fabrics, perfume, gyms, hotels, leisure venues and industry."],
        ["What kind of voice-over do you do?", "Documentary, advertising and news."],
        ["How much does it cost?", "It depends on the project. Send me the details on WhatsApp and I'll reply with a price."]
      ],
      contactH: "Got a video to make?",
      contactP: "Tell me what it's for and when you need it.",
      wa: "Message me on WhatsApp", igMain: "My Instagram",
      f: { name: "Your name", type: "Project type", brief: "Project details", hint: "What is the video for, and when do you need it?", send: "Send on WhatsApp", note: "WhatsApp opens with your message filled in. You press send." },
      types: ["Filming", "Editing", "Content creation", "Media buying", "Voice-over", "Full project"],
      msg: ["Hi Ahmed, I'm", "Project type:", "Details:"],
      close: "Close", menu: "Menu", foot: "Videographer and editor"
    },
    ar: {
      name: "أحمد العبد",
      nav: { featured: "مختارات", voice: "التعليق الصوتي", work: "الأعمال", workshop: "الورك شوب", learn: "اتعلّم", services: "الخدمات", faq: "الأسئلة", contact: "تواصل" },
      language: "اللغة",
      roles: ["مصور فيديو", "مونتير", "معلق صوتي"],
      kicker: "تصوير ومونتاج وصوت وإعلانات",
      intro: "بصوّر الفيديو، وبمنتجه، وبسجّل صوته، وبدير إعلاناته. 6 سنين خبرة في التسويق لشركات البروكر والتطوير العقاري في مصر، وشغل مع مطاعم وكافيهات وبراندات أقمشة وبرفيوم وجيمات وفنادق.",
      start: "ابدأ على واتساب", see: "شوف الأعمال",
      reel: "الشوريل", reelPh: "مكان الشوريل بتاعك",
      stats: [["6", "سنين في التسويق العقاري"], ["9", "مجالات مختلفة"], ["5", "مهارات عند شخص واحد"], ["نفس اليوم", "أسرع تسليم"]],
      sectors: "مجالات اشتغلت فيها", clients: "عملاء",
      featuredH: "أعمال مختارة",
      featuredP: "عقارات في الساحل الشمالي، وإطلاق براند ملابس، ومطعم مشويات في مصر الجديدة، ومصنع صلب.",
      featuredItems: {
        realestate: ["شركات البروكر والتطوير العقاري", "أكتر مجال أعرفه. 6 سنين تسويق لشركات البروكر والتطوير العقاري في مصر."],
        fashion: ["SWAG", "فيديوهات استوديو لبراند ملابس: القصّة والرسومات والخامة من قريب."],
        industry: ["مجموعة العلا للصلب", "فيلم من جوه المصنع: المكن والصلب والناس اللي بتشغّله."],
        food: ["مطعم حسني", "نار وصواني وطواجن، متصورين من قريب لدرجة إنك تشم الريحة."]
      },
      photoTag: "تصوير فوتوغرافي", openPhoto: "افتح الصورة", watch: "شاهد الفيديو", videoPh: "مكان فيديو المشروع",
      voiceH: "صوت يليق بالحكاية",
      voiceP: "بسجّل التعليق الصوتي بنفسي، فالصوت والمونتاج ماشيين مع بعض من البداية.",
      voiceItems: { documentary: ["وثائقي", "سرد هادي وثابت يشيل حكاية طويلة."], ad: ["إعلاني", "سريع ودافي، والعرض يوصل بوضوح."], news: ["إخباري", "إيقاع ثابت وكلام واضح من غير زيادات."] },
      play: "تشغيل", pause: "إيقاف", voicePh: "مكان العينة",
      rawH: "من الخام للفيديو النهائي",
      rawP: "نفس اللقطات، زي ما طلعت من الكاميرا وبعد المونتاج.", film: "شوف الفيديو كامل",
      before: "قبل", after: "بعد",
      workH: "كل الأعمال", workP: "اختار المجال، واضغط على أي فيديو عشان تشوفه.", all: "الكل", more: "اعرض أكتر",
      ws: {
        kick: "ورك شوب Mobile Videography", join: "اشترك في الورك شوب",
        h: "اتعلم تصوّر بموبايلك",
        p: "بداية عملية لأي حد عايز يطلّع فيديو أحسن بالموبايل اللي معاه.",
        items: [
          ["أساسيات التصوير بالموبايل", "إزاي تظبط الموبايل والكادر وتثبّت اللقطة."],
          ["حركات الكاميرا", "الحركات الأساسية، وإمتى تستخدم كل واحدة."],
          ["الإضاءة وتوزيعها", "أساليب الإضاءة المختلفة، ومكان كل مصدر نور."]
        ],
        priceL: "سعر الورك شوب", cur: "جنيه",
        bookH: "احجز مكانك", book: "احجز على واتساب",
        payH: "أو حوّل على إنستاباي", payP: "التحويل على رقم الموبايل ده، وهو مربوط بحساب بنكي.",
        copy: "انسخ الرقم", copied: "اتنسخ",
        sent: "وبعدها ابعتلي صورة التحويل على واتساب",
        msgBook: "أهلًا أحمد، عايز أحجز في ورك شوب Mobile Videography.",
        msgPaid: "أهلًا أحمد، حوّلت سعر ورك شوب Mobile Videography على إنستاباي. دي صورة التحويل:"
      },
      learn: {
        h: "اعمل إعلانك بنفسك",
        p: "على حساب المحتوى بشرح إزاي تصوّر وتكتب إعلانات لمنتجك.",
        follow: "تابع",
        items: {
          shots: ["30 لقطة لأي منتج", "ملف PDF مجاني. لقطات تصوّرها بموبايلك ومن غير معدات.", "افتح الملف"],
          hooks: ["20 جملة تبدأ بيها إعلانك", "ملف PDF مجاني. املا الفراغ بكلام منتجك وصوّر أول لقطة.", "افتح الملف"],
          director: ["مخرج الإعلانات", "مهارة جاهزة بتركّبها في Claude. ابعت صورة منتجك واستلم إعلان جاهز للتصوير.", "شوف بتشتغل إزاي"]
        }
      },
      igContent: "إنستجرام المحتوى",
      aboutH: "شخص واحد من التصوير للإعلان",
      aboutP: "أنا أحمد العبد، مصور فيديو ومونتير وكونتنت كريتور وميديا باير ومعلق صوتي في مصر. ولأني بدير الإعلانات كمان، بصوّر وبمنتج وأنا بفكر في العميل اللي هيشوف، مش في الصورة بس.",
      deliveryH: "مدة التسليم",
      delivery: [["نفس اليوم", "المشاريع السريعة", 20], ["3 أيام", "المشاريع العادية", 60], ["5 أيام", "المشاريع الكبيرة", 100]],
      cv: "حمّل السيرة الذاتية (PDF)", cert: "شهادة Digital Marketing Camp من Iromi Elite بتقدير A+",
      services: [
        ["التصوير", "عقارات وفنادق وأكل ومنتجات."],
        ["المونتاج", "قص وإيقاع وصوت، والفيديو جاهز للنشر."],
        ["صناعة المحتوى", "أفكار وسكريبتات مناسبة للبراند وجمهوره."],
        ["ميديا باينج", "تجهيز وإدارة الإعلانات الممولة لفيديوهاتك."],
        ["التعليق الصوتي", "وثائقي وإعلاني وإخباري."]
      ],
      processH: "بنشتغل إزاي",
      process: [["الفكرة", "تقولي الهدف والجمهور والميعاد."], ["التصوير", "نتفق على الفكرة، وأصوّر أو أستلم المادة منك."], ["المونتاج", "قص وصوت، وتعليق صوتي لو الفيديو محتاجه."], ["التسليم", "تستلم الفيديو النهائي جاهز للنشر أو الإعلان."]],
      faqH: "أسئلة متكررة",
      faq: [
        ["الفيديو بياخد وقت قد إيه؟", "على حسب المشروع: في نفس اليوم أو خلال 3 أيام. والمشاريع الكبيرة 5 أيام."],
        ["ينفع تصوّر وتمنتج نفس المشروع؟", "أيوه. ممكن أصوّر وأمنتج وأسجّل الصوت وأدير الإعلانات، أو أعمل الجزء اللي محتاجه بس."],
        ["اشتغلت في مجالات إيه؟", "أكتر شغلي في العقارات مع شركات البروكر والتطوير. وكمان مطاعم وكافيهات وملابس وأقمشة وبرفيوم وجيمات وفنادق وأماكن ترفيه ومصانع."],
        ["بتقدم أنواع تعليق صوتي إيه؟", "وثائقي وإعلاني وإخباري."],
        ["السعر كام؟", "على حسب المشروع. ابعتلي التفاصيل على واتساب وأرد عليك بالسعر."]
      ],
      contactH: "عندك فيديو عايز تعمله؟",
      contactP: "قولي الفيديو لإيه ومحتاجه إمتى.",
      wa: "كلمني على واتساب", igMain: "إنستجرام",
      f: { name: "اسمك", type: "نوع المشروع", brief: "تفاصيل المشروع", hint: "الفيديو لإيه؟ ومحتاجه إمتى؟", send: "ابعت على واتساب", note: "واتساب هيفتح والرسالة مكتوبة، وإنت تضغط إرسال." },
      types: ["تصوير", "مونتاج", "صناعة محتوى", "ميديا باينج", "تعليق صوتي", "مشروع كامل"],
      msg: ["أهلًا أحمد، أنا", "نوع المشروع:", "التفاصيل:"],
      close: "إغلاق", menu: "القائمة", foot: "مصور فيديو ومونتير"
    },
    tr: {
      name: "Ahmed Elabd",
      nav: { featured: "Seçmeler", voice: "Seslendirme", work: "İşler", workshop: "Atölye", learn: "Öğren", services: "Hizmetler", faq: "SSS", contact: "İletişim" },
      language: "Dil",
      roles: ["Videograf", "Video editörü", "Seslendirme sanatçısı"],
      kicker: "Çekim, kurgu, seslendirme ve reklam",
      intro: "Videoyu çekiyor, kurguluyor, seslendiriyor ve reklamlarını yönetiyorum. Mısır'da emlak danışmanlık ve geliştirme şirketleri için altı yıllık pazarlama deneyimim var. Restoranlar, kumaş ve parfüm markaları, spor salonları ve otellerle de çalıştım.",
      start: "WhatsApp'tan yazın", see: "İşlere göz atın",
      reel: "Showreel", reelPh: "Showreel buraya gelecek",
      stats: [["6", "yıl emlak pazarlaması"], ["9", "farklı sektör"], ["5", "beceri, tek kişi"], ["Aynı gün", "en hızlı teslimat"]],
      sectors: "Çalıştığım sektörler", clients: "Müşteriler",
      featuredH: "Seçilmiş projeler",
      featuredP: "Mısır'ın Kuzey Sahili'nde konut projeleri, bir giyim markasının lansmanı, Kahire'de bir ızgara restoranı ve bir çelik fabrikası.",
      featuredItems: {
        realestate: ["Emlak danışmanları ve geliştiriciler", "En iyi bildiğim alan. Mısır'da emlak danışmanlık ve geliştirme şirketleri için altı yıl pazarlama yaptım."],
        fashion: ["SWAG", "Bir giyim markası için stüdyo filmleri: kesim, baskılar ve kumaş yakından."],
        industry: ["El Ola Steel Group", "Fabrikanın içinden bir film: makineler, çelik ve onları çalıştıran insanlar."],
        food: ["Hossni Restoran", "Ateş, tepsiler ve güveçler. Kokusunu alacak kadar yakından çekildi."]
      },
      photoTag: "Fotoğraf", openPhoto: "Fotoğrafı aç", watch: "Videoyu izle", videoPh: "Proje videosu buraya gelecek",
      voiceH: "Hikâyeye yakışan bir ses",
      voiceP: "Seslendirmeyi de kendim yapıyorum. Böylece ses ve kurgu en baştan birbirine uyuyor.",
      voiceItems: { documentary: ["Belgesel", "Uzun bir hikâyeyi taşıyan sakin ve dengeli bir anlatım."], ad: ["Reklam", "Hızlı ve sıcak. Teklif net bir şekilde anlaşılıyor."], news: ["Haber", "Dengeli tempo, net sözler, süssüz anlatım."] },
      play: "Oynat", pause: "Duraklat", voicePh: "Örnek buraya gelecek",
      rawH: "Ham görüntüden bitmiş videoya",
      rawP: "Aynı çekimler: kameradan çıktığı gibi ve kurgudan sonra.", film: "Filmin tamamını izle",
      before: "Önce", after: "Sonra",
      workH: "Tüm işler", workP: "Bir sektör seçin, izlemek için videoya dokunun.", all: "Tümü", more: "Daha fazla göster",
      ws: {
        kick: "Atölye: Mobile Videography", join: "Atölyeye katılın",
        h: "Telefonunuzla video çekmeyi öğrenin",
        p: "Elindeki telefonla daha iyi video çekmek isteyen herkes için uygulamalı bir başlangıç.",
        items: [
          ["Çekimin temelleri", "Telefonu ayarlama, kadrajı kurma ve görüntüyü sabit tutma."],
          ["Kamera hareketleri", "Temel hareketler ve hangisinin ne zaman işe yaradığı."],
          ["Işık", "Farklı ışık tarzları ve her ışığın nereye konacağı."]
        ],
        priceL: "Atölye ücreti", cur: "EGP",
        bookH: "Yerinizi ayırtın", book: "WhatsApp'tan yer ayırtın",
        payH: "Ya da InstaPay ile ödeyin", payP: "Bu cep telefonu numarasına havale yapın. Numara bir banka hesabına bağlı.",
        copy: "Numarayı kopyala", copied: "Kopyalandı",
        sent: "Sonra dekontu WhatsApp'tan bana gönderin",
        msgBook: "Merhaba Ahmed, Mobile Videography atölyesinde yer ayırtmak istiyorum.",
        msgPaid: "Merhaba Ahmed, Mobile Videography atölyesinin ücretini InstaPay ile ödedim. Dekont ekte:"
      },
      learn: {
        h: "Reklamınızı kendiniz yapın",
        p: "İçerik hesabımda kendi ürününüz için nasıl reklam çekip yazacağınızı Arapça anlatıyorum.",
        follow: "Takip et:",
        items: {
          shots: ["Her ürün için 30 çekim", "Ücretsiz Arapça PDF. Telefonunuzla, ekipmansız yapabileceğiniz çekimler.", "PDF'i aç"],
          hooks: ["Reklamınızı açacak 20 cümle", "Ücretsiz Arapça PDF. Boşluğu ürününüzle doldurun ve ilk sahneyi çekin.", "PDF'i aç"],
          director: ["Reklam Yönetmeni", "Claude için hazır bir beceri, Arapça. Ürün fotoğrafını gönderin, çekime hazır bir reklam alın.", "Nasıl çalıştığını görün"]
        }
      },
      igContent: "İpuçları ve dersler",
      aboutH: "Çekimden reklama kadar tek kişi",
      aboutP: "Ben Ahmed Elabd. Mısır'da videograf, video editörü, içerik üreticisi, medya satın alma uzmanı ve seslendirme sanatçısıyım. Reklamları da ben yönettiğim için çekerken ve kurgularken yalnızca görüntüyü değil, izleyecek müşteriyi de düşünüyorum.",
      deliveryH: "Teslim süresi",
      delivery: [["Aynı gün", "Hızlı projeler", 20], ["3 gün", "Standart projeler", 60], ["5 gün", "Büyük projeler", 100]],
      cv: "Özgeçmişimi indirin (PDF)", cert: "Sertifika: Digital Marketing Camp, Iromi Elite, A+ derece",
      services: [
        ["Çekim", "Emlak, otel, yemek ve ürün çekimleri."],
        ["Kurgu", "Kesim, tempo ve ses. Paylaşıma hazır."],
        ["İçerik üretimi", "Markanıza ve kitlenize uygun fikirler ve senaryolar."],
        ["Medya satın alma", "Videolarınızın ücretli reklamlarını kurma ve yönetme."],
        ["Seslendirme", "Belgesel, reklam ve haber seslendirmesi."]
      ],
      processH: "Nasıl çalışıyoruz",
      process: [["Brief", "Hedefi, kitleyi ve tarihi anlatırsınız."], ["Çekim", "Fikirde anlaşırız, sonra çekerim ya da görüntülerinizi alırım."], ["Kurgu", "Kesim, ses ve gerekiyorsa seslendirme."], ["Teslim", "Paylaşıma veya reklama hazır son videoyu alırsınız."]],
      faqH: "Sık sorulan sorular",
      faq: [
        ["Bir video ne kadar sürer?", "Projeye bağlı: aynı gün ya da 3 gün içinde. Büyük projeler 5 gün sürer."],
        ["Aynı projeyi hem çekip hem kurgulayabilir misiniz?", "Evet. Çekim, kurgu, seslendirme ve reklam yönetiminin hepsini ya da yalnızca ihtiyacınız olan kısmı yapabilirim."],
        ["Hangi sektörlerde çalıştınız?", "Çoğunlukla emlakta, danışmanlık ve geliştirme şirketleriyle. Ayrıca restoran, kafe, giyim, kumaş, parfüm, spor salonu, otel, eğlence mekânı ve sanayi."],
        ["Ne tür seslendirmeler yapıyorsunuz?", "Belgesel, reklam ve haber."],
        ["Fiyatı ne kadar?", "Projeye göre değişir. Ayrıntıları WhatsApp'tan gönderin, size fiyatı yazayım."]
      ],
      contactH: "Çekilecek bir videonuz mu var?",
      contactP: "Ne için olduğunu ve ne zaman gerektiğini yazın.",
      wa: "WhatsApp'tan yazın", igMain: "Instagram hesabım",
      f: { name: "Adınız", type: "Proje türü", brief: "Proje ayrıntıları", hint: "Video ne için ve ne zaman gerekiyor?", send: "WhatsApp'tan gönder", note: "WhatsApp, mesajınız yazılmış olarak açılır. Gönder'e siz basarsınız." },
      types: ["Çekim", "Kurgu", "İçerik üretimi", "Medya satın alma", "Seslendirme", "Projenin tamamı"],
      msg: ["Merhaba Ahmed, ben", "Proje türü:", "Ayrıntılar:"],
      close: "Kapat", menu: "Menü", foot: "Videograf ve video editörü"
    }
  }
};
