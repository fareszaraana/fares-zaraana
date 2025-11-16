// Navigation toggle for mobile - Enhanced for all pages
document.addEventListener('DOMContentLoaded', function () {
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('active');
    });

    var links = navLinks.querySelectorAll('a');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('active');
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
      }
    });
  }

  // ==== Language Switch (EN / AR) ====
  var langButtons = document.querySelectorAll('.lang-btn');

  var translations = {
    en: {
      // nav
      navMain: 'Main',
      navProjects: 'Projects',
      navAbout: 'About',
      navTestimonials: 'Testimonials',
      navFaq: 'FAQ',
      navContact: 'Contact',

      // hero
      heroTitle: 'Where Vision Meets Visuals',
      heroSubtitle: 'Transforming ideas into compelling visual stories that captivate, communicate, and convert.',
      heroBtnExplore: 'Explore My Portfolio',
      heroBtnContact: 'Start a Project',
      heroExpNum: '5+',
      heroExpLabel: 'Years Experience',
      heroProjectsNum: '120+',
      heroProjectsLabel: 'Projects Delivered',
      heroClientsNum: '40+',
      heroClientsLabel: 'Happy Clients',
      heroBadgeText: 'Available for freelance projects worldwide',
      heroScroll: 'Scroll to explore',

      // projects
      projectsBadge: 'Selected Work',
      projectsTitle: 'Design That Makes Brands Unforgettable',
      projectsSubtitle: 'A curation of branding, identity, and visual design projects crafted for impactful storytelling and strong market presence.',
      proj1Tag: 'Brand Identity',
      proj1Duration: '3-week sprint',
      proj1Title: 'Luxe Aura – Premium Brand Identity System',
      proj1Desc: 'Developed a complete brand system including logo, color palette, typography, and social media identity for a luxury skincare line.',
      proj1Item1: 'Custom logotype and monogram',
      proj1Item2: 'Complete packaging and label design',
      proj1Item3: 'Social media templates and guidelines',
      proj1Link: 'View Case Study',
      proj2Title: 'Bold Social Media Campaign',
      proj2Desc: 'A cohesive and impactful campaign for a tech startup launch, focusing on motion graphics and engaging layouts.',
      proj2Link: 'View Project',
      proj3Title: 'Brand Strategy Visual Deck',
      proj3Desc: 'Designed a clean, professional presentation deck for a corporate brand strategy proposal.',
      proj3Link: 'View Presentation',
      proj4Title: 'Artisan Coffee Packaging',
      proj4Desc: 'Sustainable packaging design for a specialty coffee brand, focusing on eco-friendly materials and premium aesthetics.',
      proj4Link: 'View Case Study',

      // about
      aboutBadge: 'About Me',
      aboutTitle: 'Turning Concepts into Visual Systems',
      aboutSubtitle: 'I specialize in creating strategic visual identities that help brands communicate their message clearly and memorably across all platforms.',
      aboutRole: 'Creative Director & Visual Designer',
      aboutText: 'With a strong foundation in branding, layout, and digital design, I build visual narratives that connect with audiences and elevate businesses.',
      aboutStat1Num: '50+',
      aboutStat1Label: 'Brand Identities',
      aboutStat2Num: '300+',
      aboutStat2Label: 'Design Deliverables',
      aboutBtnWork: "Let's Work Together",
      aboutBtnCv: 'Download CV',
      skillsTitle: 'Core Skills & Tools',
      skillsGroup1Title: 'Branding & Identity',
      skills1Item1: 'Logo Design & Wordmarks',
      skills1Item2: 'Brand Guidelines',
      skills1Item3: 'Visual Systems & Assets',
      skills1Item4: 'Rebranding & Refresh',
      skillsGroup2Title: 'Digital & Print',
      skills2Item1: 'Social Media Content',
      skills2Item2: 'Posters & Banners',
      skills2Item3: 'Flyers & Brochures',
      skills2Item4: 'Presentation Design',
      skillsGroup3Title: 'Tools',
      processTitle: 'My Design Process',
      process1Title: 'Discovery & Strategy',
      process1Text: 'Understanding your brand, goals, and target audience to build a strong creative direction.',
      process2Title: 'Concept Development',
      process2Text: 'Exploring multiple visual approaches and presenting polished concepts for feedback.',
      process3Title: 'Design Execution',
      process3Text: 'Refining chosen direction and building all necessary assets across platforms.',
      process4Title: 'Delivery & Support',
      process4Text: 'Providing organized files, guidelines, and optional support for future needs.',

      // testimonials
      testimonialsBadge: 'Client Feedback',
      testimonialsTitle: 'What Clients Are Saying',
      testimonialsSubtitle: "I've had the privilege of working with ambitious brands and dedicated business owners across different industries.",
      test1Text: '“Fares completely transformed our brand identity. The new logo and visual direction helped us appear more professional and trustworthy to our clients.”',
      test1Name: 'Ahmad Al-Sayed',
      test1Role: 'Founder, NovaTech Solutions',
      test2Text: '“Fast, professional, and creative. The social media designs helped us grow our engagement and create a consistent online presence.”',
      test2Name: 'Rania Mansour',
      test2Role: 'Marketing Manager, Bloom Beauty',
      test3Text: '“The attention to detail and understanding of our brand values made the collaboration very smooth. Highly recommended!”',
      test3Name: 'Khaled Samir',
      test3Role: 'Owner, Craft Coffee Roasters',

      // FAQ
      faqBadge: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      faqSubtitle: 'Here are some common questions clients ask before we start working together.',
      faqQ1: 'What is your typical project timeline?',
      faqA1: 'Most branding projects take between 2–4 weeks depending on the scope. Smaller design tasks can be completed in a few days.',
      faqQ2: 'How do we communicate during the project?',
      faqA2: 'We can communicate through email, WhatsApp, or scheduled video calls depending on your preference.',
      faqQ3: 'Do you offer ongoing design support?',
      faqA3: 'Yes, I offer ongoing support packages for social media content, print materials, and brand updates.',
      faqQ4: 'What files do I receive at the end of the project?',
      faqA4: "You'll receive all necessary files for print and digital use (PNG, JPG, PDF, SVG, etc.), as well as editable source files if requested.",

      // contact
      contactBadge: 'Contact',
      contactTitle: "Let's Create Something Memorable",
      contactSubtitle: "Share your project details and I'll get back to you with next steps and availability.",
      contactBoxTitle: 'Tell Me About Your Project',
      contactBoxText: "Whether you're building a new brand or refreshing an existing one, I'm here to help bring your vision to life.",
      contactLocTitle: 'Based in',
      contactLocText: 'Gaza, Palestine – working with clients worldwide',
      contactEmailTitle: 'Email',
      contactTimeTitle: 'Response Time',
      contactTimeText: 'Within 24–48 hours',
      labelName: 'Full Name',
      labelEmail: 'Email Address',
      labelCompany: 'Company / Brand (optional)',
      labelBudget: 'Estimated Budget',
      budgetOpt0: 'Select a range',
      budgetOpt1: '$200 - $500',
      budgetOpt2: '$500 - $1000',
      budgetOpt3: '$1000+',
      labelHelp: 'What do you need help with?',
      help1: 'Brand Identity',
      help2: 'Social Media Design',
      help3: 'Print Materials',
      help4: 'Presentation Design',
      labelTimeline: 'Ideal Timeline',
      timeOpt1: 'Flexible',
      timeOpt2: '1–2 weeks',
      timeOpt3: '3–4 weeks',
      timeOpt4: '1–2 months',
      labelMessage: 'Project Details',
      formSubmit: 'Submit Request',
      formFootnote: "By submitting this form, you're not committing to anything yet — this is just the first step to start the conversation.",
      contactFooterText: 'Prefer email? Reach me directly at fares@graphicdesigner.com',
      footerCopy: '© 2025 Fares Zaraana. All rights reserved.'
    },

    ar: {
      // nav
      navMain: 'الرئيسية',
      navProjects: 'الأعمال',
      navAbout: 'من أنا',
      navTestimonials: 'آراء العملاء',
      navFaq: 'الأسئلة الشائعة',
      navContact: 'تواصل',

      // hero
      heroTitle: 'حيث تلتقي الرؤية بالإبداع البصري',
      heroSubtitle: 'أحوّل أفكارك إلى قصص بصرية جذابة توصل رسالتك وتلفت الانتباه وتخلق تأثيراً حقيقياً.',
      heroBtnExplore: 'استعرض أعمالي',
      heroBtnContact: 'ابدأ مشروعك',
      heroExpNum: '5+',
      heroExpLabel: 'سنوات خبرة',
      heroProjectsNum: '120+',
      heroProjectsLabel: 'مشروع منجز',
      heroClientsNum: '40+',
      heroClientsLabel: 'عميل سعيد',
      heroBadgeText: 'متاح للعمل الحر مع عملاء من مختلف أنحاء العالم',
      heroScroll: 'اسحب للأسفل للاستكشاف',

      // projects
      projectsBadge: 'الأعمال المختارة',
      projectsTitle: 'تصاميم تجعل علامتك لا تُنسى',
      projectsSubtitle: 'مجموعة من أعمال الهوية البصرية والعلامات التجارية المصممة لرواية قصة قوية وترك انطباع مميز.',
      proj1Tag: 'هوية بصرية',
      proj1Duration: 'تنفيذ خلال 3 أسابيع',
      proj1Title: 'Luxe Aura – نظام هوية بصرية فاخرة',
      proj1Desc: 'تطوير نظام هوية كامل يشمل الشعار، الألوان، الخطوط، وهوية منصات التواصل لعلامة عناية بالبشرة.',
      proj1Item1: 'شعار مخصص وMonogram',
      proj1Item2: 'تصميم عبوات وملصقات متكامل',
      proj1Item3: 'قوالب وتصميمات للسوشيال ميديا',
      proj1Link: 'عرض دراسة الحالة',
      proj2Title: 'حملة سوشيال ميديا جريئة',
      proj2Desc: 'حملة متكاملة لإطلاق شركة تقنية ناشئة مع تركيز على الموشن والـ Layouts الجذابة.',
      proj2Link: 'عرض المشروع',
      proj3Title: 'عرض استراتيجي للعلامة التجارية',
      proj3Desc: 'تصميم عرض تقديمي احترافي لاستراتيجية علامة تجارية لشركة كبرى.',
      proj3Link: 'عرض العرض التقديمي',
      proj4Title: 'تغليف قهوة مختصة',
      proj4Desc: 'تصميم عبوات مستدامة لعلامة قهوة مختصة مع مظهر بصري أنيق ومميز.',
      proj4Link: 'عرض دراسة الحالة',

      // about
      aboutBadge: 'عنّي',
      aboutTitle: 'أحوّل الأفكار إلى أنظمة بصرية متكاملة',
      aboutSubtitle: 'متخصص في بناء هويات بصرية استراتيجية تساعد العلامات على إيصال رسالتها بوضوح وبأسلوب يبقى في الذاكرة.',
      aboutRole: 'مخرج فني ومصمم جرافيك',
      aboutText: 'أعمل على دمج الهوية، التكوين، والتصميم الرقمي لصناعة تجربة بصرية توصل رسالتك وتخدم أهداف عملك.',
      aboutStat1Num: '50+',
      aboutStat1Label: 'هوية بصرية',
      aboutStat2Num: '300+',
      aboutStat2Label: 'قطعة تصميمية منجزة',
      aboutBtnWork: 'خلينا نشتغل مع بعض',
      aboutBtnCv: 'تحميل السيرة الذاتية',
      skillsTitle: 'المهارات والأدوات الأساسية',
      skillsGroup1Title: 'البراند والهوية البصرية',
      skills1Item1: 'تصميم الشعارات والـ Wordmarks',
      skills1Item2: 'دليل استخدام الهوية البصرية',
      skills1Item3: 'أنظمة وعناصر بصرية كاملة',
      skills1Item4: 'تطوير وتحسين هوية قائمة',
      skillsGroup2Title: 'رقمي ومطبوع',
      skills2Item1: 'تصميم محتوى السوشيال ميديا',
      skills2Item2: 'بوسترات وبنرات إعلانية',
      skills2Item3: 'فلاير وبروشورات',
      skills2Item4: 'تصميم العروض التقديمية',
      skillsGroup3Title: 'الأدوات',
      processTitle: 'طريقة عملي في التصميم',
      process1Title: 'فهم المشروع والاستراتيجية',
      process1Text: 'فهم علامتك، أهدافك، والجمهور المستهدف لوضع اتجاه بصري قوي.',
      process2Title: 'تطوير الأفكار',
      process2Text: 'استكشاف أكثر من اتجاه بصري وعرضها بشكل احترافي للمراجعة.',
      process3Title: 'تنفيذ التصميم',
      process3Text: 'تطوير الاختيار النهائي وبناء جميع الأصول المطلوبة لكل المنصات.',
      process4Title: 'التسليم والدعم',
      process4Text: 'تسليم الملفات منظمة مع إرشادات الاستخدام وإمكانية تقديم دعم لاحق.',

      // testimonials
      testimonialsBadge: 'آراء العملاء',
      testimonialsTitle: 'ماذا يقول العملاء عني',
      testimonialsSubtitle: 'تشرفت بالعمل مع علامات تجارية وأصحاب أعمال طموحين في مجالات مختلفة.',
      test1Text: '«فارس غيّر شكل هويتنا بالكامل. الشعار الجديد والاتجاه البصري أعطونا مظهر أكثر احترافية وثقة أمام العملاء.»',
      test1Name: 'أحمد السيد',
      test1Role: 'مؤسس، NovaTech Solutions',
      test2Text: '«سريع، محترف، ومبدع. التصاميم الخاصة بالسوشيال ميديا ساعدتنا نكبر التفاعل ونظهر بصورة موحدة.»',
      test2Name: 'رانية منصور',
      test2Role: 'مديرة تسويق، Bloom Beauty',
      test3Text: '«الاهتمام بالتفاصيل وفهم قيم العلامة جعل التجربة سهلة ومريحة. أنصح بالتعامل معه بشدة.»',
      test3Name: 'خالد سمير',
      test3Role: 'مالك، Craft Coffee Roasters',

      // FAQ
      faqBadge: 'الأسئلة الشائعة',
      faqTitle: 'أسئلة تتكرر من العملاء',
      faqSubtitle: 'إجابات على أهم الأسئلة قبل ما نبدأ العمل معاً.',
      faqQ1: 'كم يستغرق تنفيذ المشروع عادة؟',
      faqA1: 'معظم مشاريع الهوية تستغرق من 2–4 أسابيع حسب حجم العمل. المهام الصغيرة ممكن تنجز خلال أيام.',
      faqQ2: 'كيف راح نتواصل أثناء المشروع؟',
      faqA2: 'ممكن نتواصل عبر الإيميل، الواتساب، أو مكالمات أونلاين حسب اللي بناسبك.',
      faqQ3: 'هل تقدم دعم واستمرار بعد تسليم المشروع؟',
      faqA3: 'نعم، أقدم باقات دعم مستمرة لمحتوى السوشيال ميديا، المواد المطبوعة، وتحديثات الهوية.',
      faqQ4: 'شو الملفات اللي بستلمها في النهاية؟',
      faqA4: 'راح تستلم كل الملفات اللازمة للطباعة والاستخدام الرقمي (PNG, JPG, PDF, SVG, …) مع ملفات قابلة للتعديل لو حاب.',

      // contact
      contactBadge: 'تواصل',
      contactTitle: 'خلينا نخلق شيء بصري مميز',
      contactSubtitle: 'احكيلي عن مشروعك، وأنا برجع لك بخطوات العمل والمدة المتوقعة.',
      contactBoxTitle: 'احكي عن مشروعك',
      contactBoxText: 'سواءً بتبني علامة جديدة أو بتطوّر هوية موجودة، أنا جاهز أساعدك توصل لصورة بصرية تعبر عنك.',
      contactLocTitle: 'مكاني',
      contactLocText: 'غزة - فلسطين، أعمل مع عملاء حول العالم',
      contactEmailTitle: 'البريد الإلكتروني',
      contactTimeTitle: 'وقت الرد',
      contactTimeText: 'عادة خلال 24–48 ساعة',
      labelName: 'الاسم الكامل',
      labelEmail: 'البريد الإلكتروني',
      labelCompany: 'الشركة / البراند (اختياري)',
      labelBudget: 'الميزانية المتوقعة',
      budgetOpt0: 'اختر المدى التقريبي',
      budgetOpt1: '$200 - $500',
      budgetOpt2: '$500 - $1000',
      budgetOpt3: '$1000+',
      labelHelp: 'شو نوع المساعدة اللي تحتاجها؟',
      help1: 'هوية بصرية',
      help2: 'تصاميم سوشيال ميديا',
      help3: 'مواد مطبوعة',
      help4: 'عروض تقديمية',
      labelTimeline: 'المدة المفضلة للتنفيذ',
      timeOpt1: 'مرن / غير محدد',
      timeOpt2: '1–2 أسبوع',
      timeOpt3: '3–4 أسابيع',
      timeOpt4: '1–2 شهر',
      labelMessage: 'تفاصيل المشروع',
      formSubmit: 'إرسال الطلب',
      formFootnote: 'إرسال النموذج لا يعني التزام رسمي، هو مجرد خطوة أولى لبدء الحديث عن مشروعك.',
      contactFooterText: 'تفضل الإيميل؟ تقدر تراسلني مباشرة على fares@graphicdesigner.com',
      footerCopy: '© 2025 فارس زرعنا. جميع الحقوق محفوظة.'
    }
  };

  function applyTranslations(lang) {
    var dict = translations[lang];
    if (!dict) return;

    // نصوص داخل عناصر لها id
    Object.keys(dict).forEach(function (key) {
      var el = document.getElementById(key);
      if (!el) return;

      // لو العنصر زر submit أو button أو رابط
      if (el.tagName === 'BUTTON' || el.tagName === 'A') {
        el.firstChild.nodeValue = dict[key] + ' ';
      } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    // اللغة الحالية على html
    document.documentElement.lang = lang;

    // تفعيل الزر المناسب
    langButtons.forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  if (langButtons.length) {
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.dataset.lang || 'en';
        applyTranslations(lang);
      });
    });

    // الافتراضي EN
    applyTranslations('en');
  }
});
