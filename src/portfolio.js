const ar = window.localStorage.getItem("lang") === "ar";
const t = (en, arabic) => (ar ? arabic : en);
document.documentElement.lang = ar ? "ar" : "en";
document.documentElement.dir = ar ? "rtl" : "ltr";
const settings = { isSplash: true };
const seo = {title: t("Amr Al-Mukardi | Portfolio", "عمرو المكردي | معرض الأعمال"), description: t("An educator and front-end developer who combines English teaching with web development and interactive digital content.", "معلّم ومطوّر واجهات أمامية، أجمع بين تعليم الإنجليزية وتطوير الويب والمحتوى الرقمي التفاعلي."), og: {title: "Amr Al-Mukardi", type: "website", url: "https://amr-portfolio-template.vercel.app/"}};
const greeting = {title: t("Amr Al-Mukardi", "عمرو المكردي"), logo_name: t("Amr Al-Mukardi", "عمرو المكردي"), nickname: "amr_mukardi", subTitle: t("An educator and front-end developer who combines English teaching with web development and interactive digital content.", "معلّم ومطوّر واجهات أمامية، أجمع بين تعليم الإنجليزية وتطوير الويب والمحتوى الرقمي التفاعلي."), resumeLink: t("/resume/Amr_CV_EN.pdf", "/resume/Amr_CV_AR.pdf"), portfolio_repository: "https://github.com/amr-mukardi", githubProfile: "https://github.com/amr-mukardi"};
const socialMediaLinks = [
  {name: "Github", link: "https://github.com/amr-mukardi", fontAwesomeIcon: "fa-github", backgroundColor: "#181717"},
  {name: "LinkedIn", link: "https://www.linkedin.com/in/amr-mukardi", fontAwesomeIcon: "fa-linkedin-in", backgroundColor: "#0077B5"},
  {name: "WhatsApp", link: "https://wa.me/967737168038", fontAwesomeIcon: "fa-whatsapp", backgroundColor: "#25D366"},
  {name: "Gmail", link: "mailto:amralmukardi@gmail.com", fontAwesomeIcon: "fa-google", backgroundColor: "#D14836"},
  {name: "Facebook", link: "https://facebook.com/amr_mukardi", fontAwesomeIcon: "fa-facebook-f", backgroundColor: "#1877F2"},
  {name: "Instagram", link: "https://instagram.com/amr_mukardi", fontAwesomeIcon: "fa-instagram", backgroundColor: "#E4405F"}
];
const skills = {data: [
  {title: t("Front-End Development", "تطوير الواجهات الأمامية"), fileName: "FullStackImg", skills: [t("⚡ Responsive websites and digital portfolios", "⚡ مواقع متجاوبة ومعارض أعمال رقمية"), t("⚡ Interactive web interfaces", "⚡ واجهات ويب تفاعلية")], softwareSkills: [
  {skillName: "HTML5", fontAwesomeClassname: "simple-icons:html5", style: {color: "#E34F26"}},
  {skillName: "CSS3", fontAwesomeClassname: "fa-css3", style: {color: "#1572B6"}},
  {skillName: "JavaScript", fontAwesomeClassname: "simple-icons:javascript", style: {color: "#d4b800"}},
  {skillName: "React", fontAwesomeClassname: "simple-icons:react", style: {color: "#61DAFB"}},
  {skillName: "Astro", fontAwesomeClassname: "simple-icons:astro", style: {color: "#BC52EE"}},
  {skillName: "Tailwind", fontAwesomeClassname: "simple-icons:tailwindcss", style: {color: "#06B6D4"}},
  {skillName: "Python", fontAwesomeClassname: "ion-logo-python", style: {color: "#3776AB"}}
]},
  {title: t("Education & Design", "التعليم والتصميم"), fileName: "DesignImg", skills: [t("⚡ English teaching and digital lesson design", "⚡ تعليم الإنجليزية وتصميم الدروس الرقمية"), t("⚡ Presentations, infographics and UI design", "⚡ العروض والإنفوجرافيك وتصميم الواجهات")], softwareSkills: [
  {skillName: "Git", fontAwesomeClassname: "simple-icons:git", style: {color: "#F05032"}},
  {skillName: "GitHub", fontAwesomeClassname: "simple-icons:github", style: {color: "#888888"}}
]}
]};
const competitiveSites = { competitiveSites: [] };
const degrees = {degrees: [
  {title: t("New Yemen Tech Institute", "معهد نيو يمن تك"), subtitle: t("Advanced Diploma in English", "الدبلوم العالي للغة الإنجليزية"), logo_path: "amr_edu.png", alt_name: "New Yemen Tech Institute", duration: "2021", descriptions: [t("⚡ 200-hour intensive program. Grade: Good (74%).", "⚡ برنامج مكثّف 200 ساعة. التقدير: جيد (74%).")], website_link: "https://amr-portfolio-template.vercel.app/"},
  {title: t("Secondary School", "الثانوية العامة"), subtitle: t("Scientific Section", "القسم العلمي"), logo_path: "amr_edu.png", alt_name: "Secondary School", duration: "2018 - 2019", descriptions: [t("⚡ Final result: 90.50%.", "⚡ المعدل: 90.50%.")], website_link: "https://amr-portfolio-template.vercel.app/"}
]};
const certifications = {certifications: [
  {title: t("AI for Employment", "الذكاء الاصطناعي من أجل التوظيف"), subtitle: t("Edraak Specialization", "تخصص · إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/ai-for-employment-specialization-en.pdf", "/certificates/ar/ai-for-employment-specialization-ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Customer Service Mastery", "خدمة العملاء"), subtitle: t("Edraak Specialization · 3 courses", "تخصص · إدراك · 3 دورات"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/customer_service_Specialization_en.pdf", "/certificates/ar/customer_service_Specialization_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Digital Marketing", "التسويق الرقمي"), subtitle: t("SEO, Analytics & Online Presence · Edraak", "تحسين محركات البحث والتحليلات والتواجد الرقمي · إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/digital_marketing_specialization_en.pdf", "/certificates/ar/digital_marketing_specialization_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("AI for Juniors", "الذكاء الاصطناعي للمبتدئين"), subtitle: t("ITI · Mahara-Tech", "ITI · مهارة تك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/ai_for_juniors_en.pdf", "/certificates/en/ai_for_juniors_en.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Freelancing Basics", "أساسيات العمل الحر"), subtitle: t("ITI · Mahara-Tech", "ITI · مهارة تك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/freelancing_basics_en.pdf", "/certificates/ar/freelancing_basics_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Getting Started on Upwork", "ابدأ طريقك في Upwork"), subtitle: t("ITI · Mahara-Tech", "ITI · مهارة تك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/getting_started_upwork_en.pdf", "/certificates/ar/getting_started_upwork_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Getting Started on Khamsat", "ابدأ طريقك في خمسات"), subtitle: t("ITI · Mahara-Tech", "ITI · مهارة تك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/getting_started_khamsat_en.pdf", "/certificates/ar/getting_started_khamsat_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Intro to Graphic Design", "مقدمة في التصميم الجرافيكي"), subtitle: t("Edraak", "إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/intro_to_graphic_design_en.pdf", "/certificates/ar/intro_to_graphic_design_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Accounting for Non-Accountants", "المحاسبة لغير المحاسبين"), subtitle: t("Edraak", "إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/accounting_basics_en.pdf", "/certificates/ar/accounting_basics_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Emotional Intelligence", "الذكاء العاطفي"), subtitle: t("Edraak", "إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/emotional_intelligence_en.pdf", "/certificates/ar/emotional_intelligence_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Digital Advertising", "التسويق الإلكتروني: الحملات المدفوعة"), subtitle: t("Edraak", "إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/digital_advertising_en.pdf", "/certificates/ar/digital_advertising_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Cyber Security Basics", "أساسيات الأمن السيبراني"), subtitle: t("Edraak", "إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/cyber_security_basics_en.pdf", "/certificates/ar/cyber_security_basics_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"},
  {title: t("Internet of Things", "إنترنت الأشياء"), subtitle: t("Edraak", "إدراك"), logo_path: "amr_cert.png", certificate_link: t("/certificates/en/internet_of_things_en.pdf", "/certificates/ar/internet_of_things_ar.pdf"), alt_name: "Certificate", color_code: "#2a73cc99"}
]};
const experience = {title: t("Experience", "الخبرات"), subtitle: t("Teaching and development", "التعليم والتطوير"), description: t("An educator and front-end developer who combines English teaching with web development and interactive digital content.", "معلّم ومطوّر واجهات أمامية، أجمع بين تعليم الإنجليزية وتطوير الويب والمحتوى الرقمي التفاعلي."), header_image_path: "experience.svg", sections: [
  {title: t("Work", "العمل"), work: true, experiences: [
  {title: t("Front-End & Interactive Content Developer", "مطوّر واجهات أمامية ومحتوى تفاعلي"), company: t("Freelance", "عمل حر"), company_url: "https://amr-portfolio-template.vercel.app/", logo_path: "amr_edu.png", duration: t("2025 - Present", "2025 - الآن"), location: t("Taiz, Yemen", "تعز، اليمن"), description: t("Websites, portfolios, bilingual interactive lessons and presentations.", "مواقع ومعارض أعمال ودروس وعروض تفاعلية ثنائية اللغة."), color: "#1f7a5c"},
  {title: t("English Language Educator", "مدرّس لغة إنجليزية"), company: t("Private Tutoring", "دروس خصوصية"), company_url: "https://amr-portfolio-template.vercel.app/", logo_path: "amr_edu.png", duration: t("2022 - Present", "2022 - الآن"), location: t("Taiz, Yemen", "تعز، اليمن"), description: t("Personalized lessons built around each learner's level and goals.", "دروس مخصّصة حسب مستوى كل متعلّم وأهدافه."), color: "#1f7a5c"}
]}
]};
const projectsHeader = {title: t("Projects", "المشاريع"), description: t("Interactive lessons, portfolio templates and presentations.", "دروس تفاعلية وقوالب معارض أعمال وعروض تقديمية."), avatar_image_path: "projects_image.svg"};
const myProjects = [
  {name: t("The Floating Magnet", "المغناطيس العائم"), description: t("A bilingual interactive English lesson.", "درس إنجليزي تفاعلي ثنائي اللغة."), url: "https://the-floating-magnet.vercel.app", image: "/projects/the-floating-magnet.jpg"},
  {name: t("Robotics Lesson Lab", "مختبر درس الروبوتات"), description: t("An interactive robotics learning experience.", "تجربة تعلّم تفاعلية عن الروبوتات."), url: "https://robotics-lesson-lab.vercel.app", image: "/projects/robotics-lesson-lab.jpg"},
  {name: t("Signal · English for AI", "Signal · الإنجليزية للذكاء الاصطناعي"), description: t("Learn English through artificial intelligence.", "تعلّم الإنجليزية من خلال الذكاء الاصطناعي."), url: "https://signal-englishforai.vercel.app", image: "/projects/signal-englishforai.jpg"},
  {name: t("Ahmed Portfolio", "معرض أعمال أحمد"), description: t("Digital portfolio template.", "قالب معرض أعمال رقمي."), url: "https://ahmed-portfolio-template.vercel.app", image: "/projects/ahmed-portfolio-template.jpg"},
  {name: t("Sarah Portfolio", "معرض أعمال سارة"), description: t("Digital portfolio template.", "قالب معرض أعمال رقمي."), url: "https://sarah-portfolio-template.vercel.app", image: "/projects/sarah-portfolio-template.jpg"},
  {name: t("Lama Al-Otaibi Portfolio", "معرض أعمال لمى العتيبي"), description: t("Portfolio template for a graphic designer.", "قالب معرض أعمال لمصممة جرافيك."), url: "https://lama-alotaibi-template.vercel.app", image: "/projects/lama-alotaibi-template.jpg"},
  {name: t("Ufuq Presentation", "عرض الأفق التفاعلي"), description: t("An interactive web-based presentation.", "عرض تقديمي تفاعلي على الويب."), url: "https://ufuq-presentation.vercel.app", image: "/projects/ufuq-presentation.jpg"}
];
const publicationsHeader = { title: "", description: "" };
const publications = { data: [] };
const contactPageData = {contactSection: {title: t("Contact Me", "تواصل معي"), profile_image_path: "amr.jpg", description: t("Message me about web development, interactive content or English lessons.", "راسلني بخصوص تطوير الويب أو المحتوى التفاعلي أو دروس الإنجليزية.")}, blogSection: {title: t("My Code", "أعمالي البرمجية"), subtitle: t("Follow my work on GitHub.", "تابع أعمالي على GitHub."), link: "https://github.com/amr-mukardi"}, addressSection: {title: t("Location", "الموقع"), subtitle: t("Taiz, Yemen", "تعز، اليمن"), locality: "Taiz", country: "Yemen", region: "Taiz", postalCode: "", streetAddress: "", location_map_link: "https://maps.google.com/?q=Taiz,Yemen"}, phoneSection: {title: t("Phone", "الهاتف"), subtitle: "⁦+967 737 168 038⁩"}};
export { t, ar, settings, seo, greeting, socialMediaLinks, skills, competitiveSites, degrees, certifications, experience, projectsHeader, myProjects, publicationsHeader, publications, contactPageData };
