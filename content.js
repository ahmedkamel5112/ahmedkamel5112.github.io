// كل كلام الموقع وشغلك هنا. All site text and work lives in this file.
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
    { title: { en: "Super Gym", ar: "Super Gym" }, sub: { en: "Boxing and grappling, with color and an x-ray effect added in the edit.", ar: "ملاكمة ومصارعة، والألوان وتأثير الأشعة اتعملوا في المونتاج." }, before: "media/gym-before.mp4", after: "media/gym-after.mp4", ratio: "16/9", film: "media/v63.mp4" },
    { title: { en: "Dayz", ar: "Dayz" }, sub: { en: "Property shots, edited and color graded.", ar: "لقطات عقارية بعد المونتاج والألوان." }, before: "media/before.mp4", after: "media/after.mp4", ratio: "9/16" }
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
    { en: "Kader Factory", ar: "مصنع قادر" }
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
    { title: { en: "VZN", ar: "VZN" }, sub: { en: "A clothing photoshoot, joined into one four-slide post that you swipe through.", ar: "جلسة تصوير ملابس، متجمعة في بوست واحد من 4 صور ماشيين ورا بعض." }, items: ["media/vzn-1.webp", "media/vzn-2.webp", "media/vzn-3.webp", "media/vzn-4.webp"] }
  ],
  work: [
    { id: "v64", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Collection details", ar: "تفاصيل الكوليكشن" } },
    { id: "v22", cat: "realestate", title: { en: "Dayz", ar: "Dayz" }, sub: { en: "North Coast project ad", ar: "إعلان مشروع في الساحل الشمالي" } },
    { id: "v3", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "A tray straight from the oven", ar: "صينية من الفرن" } },
    { id: "v28", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "A tour of the place", ar: "جولة في المكان" } },
    { id: "v63", cat: "gym", title: { en: "Super Gym", ar: "Super Gym" }, sub: { en: "Gym promo film", ar: "فيديو إعلاني للجيم" } },
    { id: "v1", cat: "gym", title: { en: "Gym workout", ar: "تمرين في الجيم" }, sub: { en: "Training film", ar: "فيديو تدريب" } },
    { id: "v10", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Seafood pasta", ar: "باستا سي فود" } },
    { id: "v60", cat: "industry", title: { en: "El Ola Steel Group", ar: "مجموعة العلا للصلب" }, sub: { en: "Factory film", ar: "فيلم المصنع" } },
    { id: "v62", cat: "industry", title: { en: "Kader Factory", ar: "مصنع قادر" }, sub: { en: "History film with motion graphics", ar: "فيلم تاريخ المصنع بالموشن جرافيك" } },
    { id: "v40", cat: "food", title: { en: "Kamona", ar: "كمنة" }, sub: { en: "A grill dinner", ar: "عشا مشويات" } },
    { id: "v21", cat: "realestate", title: { en: "Q Bay", ar: "Q Bay" }, sub: { en: "North Coast chalets", ar: "شاليهات في الساحل الشمالي" } },
    { id: "v13", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Match day ad", ar: "إعلان يوم الماتش" } },
    { id: "v37", cat: "food", title: { en: "Triple Seven", ar: "Triple Seven" }, sub: { en: "Iced latte break", ar: "بريك آيس لاتيه" } },
    { id: "v23", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Grand opening", ar: "الافتتاح الكبير" } },
    { id: "v65", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Sweater and sweatpants look", ar: "لوك السويتر والبنطلون" } },
    { id: "v66", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Studio film in purple light", ar: "فيديو استوديو بإضاءة بنفسجي" } },
    { id: "v67", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "One look after another", ar: "لوك ورا لوك" } },
    { id: "v68", cat: "fashion", title: { en: "SWAG", ar: "SWAG" }, sub: { en: "Launch teaser", ar: "تيزر الإطلاق" } },
    { id: "v36", cat: "food", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Sushi, step by step", ar: "السوشي خطوة بخطوة" } },
    { id: "v20", cat: "realestate", title: { en: "Porto Alamein", ar: "بورتو علمين" }, sub: { en: "Project ad", ar: "إعلان المشروع" } },
    { id: "v7", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Charcoal grills", ar: "مشويات على الفحم" } },
    { id: "v24", cat: "food", title: { en: "Kcal's", ar: "Kcal's" }, sub: { en: "Burger film", ar: "فيديو البرجر" } },
    { id: "v29", cat: "food", title: { en: "Takhyal", ar: "Takhyal" }, sub: { en: "Specialty coffee", ar: "قهوة مختصة" } },
    { id: "v15", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Our happy place", ar: "إعلان البرجر" } },
    { id: "v31", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Lunch in the park", ar: "غدا في البارك" } },
    { id: "v18", cat: "realestate", title: { en: "North Coast", ar: "الساحل الشمالي" }, sub: { en: "Project ad near New Alamein", ar: "إعلان مشروع قريب من العلمين" } },
    { id: "v8", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Clay pot with meat", ar: "طاجن باللحمة" } },
    { id: "v42", cat: "food", title: { en: "Kamona", ar: "كمنة" }, sub: { en: "Dinner for two", ar: "عشا مع الصحاب" } },
    { id: "v38", cat: "food", title: { en: "Triple Seven", ar: "Triple Seven" }, sub: { en: "Summer essentials", ar: "مشروبات الصيف" } },
    { id: "v2", cat: "gym", title: { en: "Gym workout", ar: "تمرين في الجيم" }, sub: { en: "One more rep", ar: "عدة كمان" } },
    { id: "v27", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Billboard campaign", ar: "حملة إعلانات الطرق" } },
    { id: "v12", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Lemon chicken", ar: "تشيكن ليمون" } },
    { id: "v17", cat: "realestate", title: { en: "Beachfront resort", ar: "منتجع على البحر" }, sub: { en: "Two-presenter ad", ar: "إعلان بمقدمين اتنين" } },
    { id: "v26", cat: "food", title: { en: "Pamo", ar: "Pamo" }, sub: { en: "Lunch at Pamo", ar: "غدا في Pamo" } },
    { id: "v6", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Baked pasta", ar: "طاجن مكرونة" } },
    { id: "v11", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Pizza ad", ar: "إعلان البيتزا" } },
    { id: "v30", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Opening night concert", ar: "حفلة ليلة الافتتاح" } },
    { id: "v41", cat: "food", title: { en: "Kamona", ar: "كمنة" }, sub: { en: "The full table", ar: "السفرة كاملة" } },
    { id: "v19", cat: "realestate", title: { en: "Smouha", ar: "سموحة" }, sub: { en: "Talking-head ad", ar: "إعلان بمتحدث" } },
    { id: "v33", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Dopamine", ar: "Dopamine" } },
    { id: "v9", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Hot chocolate season", ar: "موسم الهوت شوكليت" } },
    { id: "v4", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "Meat over rice", ar: "لحمة على الرز" } },
    { id: "v25", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Out of office", ar: "Out of office" } },
    { id: "v16", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Pizza, step by step", ar: "البيتزا خطوة بخطوة" } },
    { id: "v61", cat: "realestate", title: { en: "Property shots", ar: "لقطات من مشاريع" }, sub: { en: "Interiors and exteriors", ar: "تصوير داخلي وخارجي" } },
    { id: "v39", cat: "food", title: { en: "Triple Seven", ar: "Triple Seven" }, sub: { en: "Ice latte", ar: "آيس لاتيه" } },
    { id: "v32", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "An evening out", ar: "سهرة في البارك" } },
    { id: "v5", cat: "food", title: { en: "Hossni", ar: "حسني" }, sub: { en: "From the kitchen", ar: "من المطبخ" } },
    { id: "v14", cat: "food", title: { en: "Retro", ar: "Retro" }, sub: { en: "Student discount ad", ar: "إعلان خصم الطلبة" } },
    { id: "v35", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Sunset visit", ar: "زيارة وقت الغروب" } },
    { id: "v34", cat: "places", title: { en: "Rubix Park", ar: "Rubix Park" }, sub: { en: "Logo reveal", ar: "ظهور اللوجو" } }
  ],

  cats: {
    realestate: { en: "Real estate", ar: "عقارات" },
    hotels:     { en: "Hotels", ar: "فنادق" },
    food:       { en: "Restaurants & cafés", ar: "مطاعم وكافيهات" },
    fashion:    { en: "Fashion", ar: "ملابس" },
    fabrics:    { en: "Fabrics", ar: "أقمشة" },
    perfume:    { en: "Perfume", ar: "برفيوم" },
    gym:        { en: "Gyms", ar: "جيم" },
    places:     { en: "Leisure venues", ar: "أماكن ترفيه" },
    industry:   { en: "Industry", ar: "مصانع" }
  },

  text: {
    en: {
      name: "Ahmed Elabd",
      nav: { featured: "Featured", voice: "Voice", work: "Work", workshop: "Workshop", learn: "Learn", services: "Services", faq: "FAQ", contact: "Contact" },
      other: "عربي",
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
      other: "English",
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
    }
  }
};
