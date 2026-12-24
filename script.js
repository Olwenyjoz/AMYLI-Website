"use strict";

/* ==========================================================================
   SECURITY HELPERS
   ========================================================================== */
function escapeHTML(value) {
    if (value === null || value === undefined) return "";
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function sanitizeURL(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (!/^https:\/\//i.test(trimmed)) return "";
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "https:") return "";
        return parsed.href;
    } catch (e) {
        return "";
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim());
}

function safeStorageGet(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch (e) {
        return fallback;
    }
}

function safeStorageSet(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {}
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initializeNavigation();
    initializeTheme();
    initializeLanguage();
    initializeTeam();
    initializeContactForm();
    initializeInvolvedButtons();
    initializeBackToTop();
    initializeFooterYear();
});

/* ==========================================================================
   NAVIGATION
   ========================================================================== */
function initializeNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const dropdowns = document.querySelectorAll(".nav-dropdown");

    if (!menuToggle || !mainNav) return;

    menuToggle.addEventListener("click", () => {
        const open = mainNav.classList.toggle("open");
        menuToggle.classList.toggle("active", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });

    dropdowns.forEach((dropdown) => {
        const trigger = dropdown.querySelector(".nav-drop-trigger");
        if (!trigger) return;

        trigger.addEventListener("click", (event) => {
            event.stopPropagation();
            const shouldOpen = !dropdown.classList.contains("open");
            closeDropdowns();
            if (shouldOpen) {
                dropdown.classList.add("open");
                trigger.setAttribute("aria-expanded", "true");
            }
        });
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".nav-dropdown")) closeDropdowns();
        if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) closeMobileMenu();
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            closeMobileMenu();
            closeDropdowns();
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeDropdowns();
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMobileMenu();
            closeDropdowns();
        }
    });

    function closeMobileMenu() {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    function closeDropdowns() {
        dropdowns.forEach((dropdown) => {
            dropdown.classList.remove("open");
            const trigger = dropdown.querySelector(".nav-drop-trigger");
            if (trigger) trigger.setAttribute("aria-expanded", "false");
        });
    }
}

/* ==========================================================================
   THEME TOGGLE
   ========================================================================== */
let currentTheme = "light";

function initializeTheme() {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;

    let savedTheme = safeStorageGet("amyli-theme", "light");
    if (savedTheme !== "dark" && savedTheme !== "light") savedTheme = "light";

    applyTheme(savedTheme);

    toggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-mode");
        applyTheme(isDark ? "light" : "dark");
    });

    function applyTheme(theme) {
        currentTheme = theme;
        const isDark = theme === "dark";
        document.body.classList.toggle("dark-mode", isDark);
        toggle.textContent = isDark ? "☀" : "☾";
        toggle.setAttribute("aria-pressed", String(isDark));
        toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        safeStorageSet("amyli-theme", theme);
    }
}

/* ==========================================================================
   TRANSLATIONS
   ========================================================================== */
const translations = {
    en: {
        meta_title: "AMYLI | Educate. Grow. Connect.",
        skip_link: "Skip to content",
        announcement_text: "Educate. Grow. Connect.",
        announcement_link: "Be part of the journey ↗",
        brand_subtitle: "Academic Mentorship &amp; Youth Leadership Initiative",
        nav_home: "Home",
        nav_about: "About",
        nav_about_who: "Who we are",
        nav_about_mission: "Mission and vision",
        nav_about_values: "Our core values",
        nav_about_journey: "Our development journey",
        nav_about_team: "Our team",
        nav_programmes: "Programmes",
        nav_explore: "Explore",
        nav_get_involved: "Get involved",
        nav_contact: "Contact",
        nav_all_programs: "All Programmes",
        nav_all_explore: "All Resources",
        nav_exp_platform: "Digital platform",
        nav_exp_stories: "Learning resources",
        nav_exp_impact: "Global Goals Contribution",

        hero_eyebrow: "Academic mentorship and youth leadership",
        hero_title: "Empower minds.<br><em>Shape futures.</em>",
        hero_desc: "Building a generation of knowledgeable, confident and socially responsible young leaders.",
        hero_btn_discover: "Discover AMYLI ↗",
        hero_btn_programmes: "Explore our programmes",
        hero_label: "Educate. Grow. Connect.",

        about_logo_text: "Educate. Grow. Connect.",
        about_kicker: "WHO WE ARE",
        about_title: "Building knowledgeable, confident and <em>responsible leaders.</em>",
        about_p1: "AMYLI (Academic Mentorship &amp; Youth Leadership Initiative) is a youth-focused, non-profit and non-political initiative dedicated to empowering students, young professionals, aspiring researchers, and emerging leaders through academic mentorship, education, personal development, research support, leadership training, and community engagement.",
        about_p2: "We believe that every young person deserves access to guidance, opportunities, knowledge, and supportive networks that enable them to realise their potential. Through mentorship, educational programmes, webinars, workshops, research activities, and collaborative partnerships, AMYLI helps young people navigate academic life, develop practical skills, build meaningful connections, and prepare for successful professional and personal futures.",
        about_history_title: "Our story",
        about_history_intro: "AMYLI was founded by <strong>Mohammed Alpha Jalloh</strong>, who was inspired by his own experience as a young student navigating the challenges of academic life and professional development.",
        about_history_vision: "What began as a personal vision has grown into a collaborative initiative bringing together students, educators, researchers, and professionals from diverse backgrounds.",
        about_link: "Discover our mission ↗",

        mission_kicker: "OUR MISSION",
        mission_title: "Empowering people through learning.",
        mission_desc: "To empower students and young professionals through accessible academic mentorship, education, research development, leadership training, and community engagement.",
        vision_kicker: "OUR VISION",
        vision_title: "A generation ready to lead.",
        vision_desc: "To build a generation of academically strong, socially responsible, internationally minded, and confident young professionals.",

        values_kicker: "WHAT GUIDES US",
        values_title: "Our core <em>values.</em>",
        values_desc: "Our values shape how we learn, work together, serve communities and support the next generation.",
        value_1_title: "Academic excellence",
        value_1_desc: "Promoting continuous learning, intellectual growth, knowledge development, and the pursuit of high academic and professional standards.",
        value_2_title: "Mentorship and mutual support",
        value_2_desc: "Encouraging knowledge-sharing, guidance, peer learning, and meaningful relationships that support personal, academic, and professional development.",
        value_3_title: "Youth empowerment",
        value_3_desc: "Equipping young people with the knowledge, skills, confidence, and opportunities to become independent, capable, and impactful individuals.",
        value_4_title: "Inclusion and equal opportunity",
        value_4_desc: "Creating an inclusive environment where everyone, regardless of background, nationality, gender, or socioeconomic status, has equal access to opportunities and participation.",
        value_5_title: "Leadership and responsibility",
        value_5_desc: "Developing ethical, visionary, and accountable leaders who take initiative, make informed decisions, and contribute positively to society.",
        value_6_title: "Research and innovation",
        value_6_desc: "Encouraging scientific inquiry, critical thinking, creativity, evidence-based solutions, and innovative approaches to addressing societal challenges.",
        value_7_title: "Volunteerism and community service",
        value_7_desc: "Promoting a culture of selfless service, civic engagement, compassion, and active participation in community development.",
        value_8_title: "Integrity and respect",
        value_8_desc: "Upholding honesty, transparency, accountability, dignity, and mutual respect in all relationships and activities.",
        value_9_title: "Professional ethics and intercultural understanding",
        value_9_desc: "Promoting professional conduct, ethical standards, cultural awareness, mutual understanding, and respect for diversity across communities.",
        value_10_title: "Partnership and international cooperation",
        value_10_desc: "Building sustainable partnerships and cross-cultural networks that encourage collaboration, exchange of knowledge, shared opportunities, and international development.",

        programs_kicker: "OUR PROGRAMMES",
        programs_title: "Turning potential into <em>progress.</em>",
        programs_desc: "We connect young people with knowledge, guidance, skills and supportive networks.",
        prog_1_title: "Academic mentorship",
        prog_1_summary: "Connecting students with experienced mentors for academic guidance.",
        prog_2_title: "Student adaptation",
        prog_2_summary: "Helping students navigate university life and new environments.",
        prog_3_title: "Health &amp; wellbeing",
        prog_3_summary: "Promoting mental well-being, stress management, and healthy habits.",
        read_more: "Read more ↗",
        view_all_programs: "View All Programmes",

        journey_kicker: "THE AMYLI DEVELOPMENT JOURNEY",
        journey_title: "From learning to <em>leadership.</em>",
        journey_desc: "Our approach to youth development is guided by six interconnected stages.",
        journey_1_title: "Adapt",
        journey_1_desc: "Understand new environments, navigate challenges, and develop the confidence to participate in academic and social communities.",
        journey_2_title: "Learn",
        journey_2_desc: "Acquire knowledge, strengthen academic skills, and embrace continuous personal and professional development.",
        journey_3_title: "Connect",
        journey_3_desc: "Build meaningful relationships with mentors, peers, educators, researchers, and professional networks.",
        journey_4_title: "Lead",
        journey_4_desc: "Develop initiative, communication, teamwork, decision-making, and responsible leadership.",
        journey_5_title: "Serve",
        journey_5_desc: "Apply knowledge and skills through volunteering, community engagement, and activities that benefit others.",
        journey_6_title: "Mentor",
        journey_6_desc: "Share experience, support others, and contribute to a sustainable culture of guidance, learning, and mutual growth.",

        sdg_kicker: "OUR AREAS OF CONTRIBUTION",
        sdg_title: "Learning today.<br><em>Contributing tomorrow.</em>",
        sdg_desc: "AMYLI's activities align with several United Nations Global Goals.",
        sdg_num_4: "Global Goal 04",
        sdg_4_title: "Quality education",
        sdg_4_desc: "Supporting inclusive learning, academic development, mentorship, and lifelong learning opportunities.",
        sdg_num_8: "Global Goal 08",
        sdg_8_title: "Decent work and economic growth",
        sdg_8_desc: "Strengthening employability, career readiness, professional skills, and youth leadership.",
        sdg_num_10: "Global Goal 10",
        sdg_10_title: "Reduced inequalities",
        sdg_10_desc: "Promoting inclusive access to mentorship, educational resources, and personal development opportunities.",
        sdg_num_16: "Global Goal 16",
        sdg_16_title: "Peace, justice and strong institutions",
        sdg_16_desc: "Encouraging responsible leadership, accountability, ethical conduct, and constructive civic participation.",
        sdg_num_17: "Global Goal 17",
        sdg_17_title: "Partnerships for the goals",
        sdg_17_desc: "Developing cooperation among educational institutions, civil society, professional communities, and youth organisations.",
        sdg_num_3: "Global Goal 03",
        sdg_3_title: "Good health and well-being",
        sdg_3_desc: "Promoting health awareness, mental well-being, stress management, and healthy lifestyles.",
        sdg_extra: "By aligning our work with these global objectives, we ensure that our local actions contribute to a broader, sustainable impact.",

        team_kicker: "THE PEOPLE BEHIND THE MISSION",
        team_title: "People make the <em>mission.</em>",
        team_desc: "Meet the people who help advance AMYLI's work.",
        team_note: "Only verified team information should be published.",
        team_view_profile: "View profile",
        team_modal_close: "Close profile",
        team_linkedin: "LinkedIn",
        team_x: "X",
        label_competencies: "Competencies",
        label_experience: "Experience",
        team_more_link: "Meet the Implementation Team →",
        implementation_team_title: "Implementation Team",
        implementation_executive_title: "Executive Team",
        implementation_members_title: "Implementation members",
        implementation_team_desc: "Meet the full AMYLI team, including the executive leads and implementation members.",
        implementation_close: "Close",

        involved_kicker: "JOIN THE MISSION",
        involved_title: "There is a place for <em>everyone.</em>",
        involved_desc: "Whether you want to learn, lead, or give back, you can make a difference with AMYLI.",
        involved_volunteer_title: "Volunteer &amp; Mentor",
        involved_volunteer_desc: "Share your expertise, guide a student, or help us organize events.",
        involved_volunteer_btn: "Volunteer with us",
        involved_partner_title: "Partner with us",
        involved_partner_desc: "We collaborate with universities, civil society, and professional organizations.",
        involved_partner_btn: "Explore Partnerships",
        involved_donate_title: "Support our work",
        involved_donate_desc: "Your financial contribution helps us keep our educational programmes accessible.",
        involved_donate_btn: "Donate or Support",

        faq_kicker: "FREQUENTLY ASKED QUESTIONS",
        faq_title: "Your questions, <em>answered.</em>",
        faq_desc: "Find answers to the most common questions about AMYLI.",
        faq_q1: "Who can become a member of AMYLI?",
        faq_a1: "AMYLI welcomes young people interested in academic development, mentorship, leadership, research, volunteering, and personal growth.",
        faq_q2: "Is AMYLI only for international students?",
        faq_a2: "No. While international students are an important target group, AMYLI welcomes young people from all backgrounds.",
        faq_q3: "Is AMYLI a non-profit, non-political organisation?",
        faq_a3: "Yes. AMYLI is a voluntary, non-political, non-commercial, and socially oriented initiative.",
        faq_q4: "How can I get involved with AMYLI?",
        faq_a4: "You can get involved by volunteering, serving as a mentor, participating in our programmes, partnering with us, or supporting our work.",

        contact_kicker: "GET IN TOUCH",
        contact_title: "Let's start a<br><em>conversation.</em>",
        contact_desc: "Have a question about mentorship, research, volunteering, educational activities or a potential partnership? Contact AMYLI.",
        contact_email_title: "Email us",
        contact_phone_title: "Call us",
        contact_social_title: "Follow AMYLI",
        form_title: "Send us a message",
        form_desc: "Complete the form below to send your message directly to AMYLI.",
        form_name: "Your name",
        form_email: "Your email",
        form_topic: "Subject",
        form_topic_placeholder: "Select a topic",
        form_topic_general: "General inquiry",
        form_topic_mentorship: "Mentorship",
        form_topic_volunteering: "Volunteering",
        form_topic_partnership: "Partnership",
        form_topic_donation: "Donation",
        form_message: "Message",
        form_submit: "Send email ↗",
        form_status: "We will reply to the email address you provide.",
        form_status_success: "Thank you! Your message has been sent.",
        form_status_error: "Sorry, something went wrong. Please try again or email us directly.",
        form_status_mailto: "Opening your email client...",
        form_status_invalid: "Please check your name, email, and message before sending.",
        form_placeholder_name: "Enter your name",
        form_placeholder_email: "Enter your email",
        form_placeholder_message: "Write your message...",

        footer_desc: "Educate. Grow. Connect. Empowering young people to turn their potential into meaningful progress.",
        footer_explore: "Explore",
        footer_about: "About AMYLI",
        footer_programmes: "Our programmes",
        footer_get_involved: "Get involved",
        footer_rights: "All rights reserved.",
        footer_back_top: "Back to top ↑",

        prog_1_desc: "AMYLI connects students and young professionals with experienced mentors, researchers, educators, and other suitably qualified individuals who can provide guidance based on participants' interests, goals, and development needs.",
        prog_1_extra: "Our mentorship model is built on trust, consistency, and mutual respect.",
        prog_2_desc: "Beginning university or studying in a new country can be a significant transition. AMYLI helps students better understand academic expectations, navigate university life, build social connections, and develop the confidence to participate actively in their educational communities.",
        prog_2_extra: "We provide practical support for international students and those entering higher education for the first time.",
        prog_3_desc: "We recognise that academic success and personal growth are closely connected to physical health, mental well-being, emotional resilience, and healthy daily habits.",
        prog_3_extra: "Our wellbeing initiatives include expert-led webinars, mindfulness sessions, and resources on managing academic pressure.",
        prog_4_title: "Research development",
        prog_4_desc: "AMYLI encourages young people to develop their research interests, strengthen academic writing skills, and participate in scientific and intellectual activities.",
        prog_4_extra: "We offer workshops on research methodologies, academic integrity, and publishing.",
        prog_5_title: "Educational webinars and seminars",
        prog_5_desc: "AMYLI organises educational webinars and seminars designed to broaden perspectives, build practical knowledge, and connect young people with experts and thought leaders from various academic and professional fields.",
        prog_5_extra: "Our webinars cover a wide range of topics, from study skills and research methods to career planning and personal development.",
        prog_6_title: "Leadership and personal development training",
        prog_6_desc: "AMYLI offers leadership and personal development training that equips young people with the essential skills needed to lead teams, communicate effectively, and take initiative in academic, professional, and community settings.",
        prog_6_extra: "Our training sessions focus on practical skills such as public speaking, conflict resolution, time management, and emotional intelligence.",

        explore_title: "Resources &amp; <em>Opportunities.</em>",
        explore_desc: "Discover our digital platforms, learning resources, and how we are contributing to global goals.",
        platform_p1: "AMYLI aims to develop a digital platform that makes mentorship, learning, research development and personal growth more accessible and coordinated.",
        platform_p2: "The proposed platform will bring together participant profiles, mentor matching, personalised development plans, educational resources, research support, and progress monitoring. This centralized hub will allow users to track their growth, connect with the right people, and access materials tailored to their specific needs, regardless of their geographical location.",
        stories_desc: "Explore the learning themes at the heart of AMYLI's work. This section will feature approved articles, stories, guides and educational resources as they become available.",
        stories_extra: "We believe in open access to knowledge. Here, you will find a growing library of materials covering topics from study strategies to career readiness."
    },

    ru: {
        meta_title: "AMYLI | Образование. Развитие. Связь.",
        skip_link: "Перейти к содержанию",
        announcement_text: "Образование. Развитие. Связь.",
        announcement_link: "Присоединяйтесь ↗",
        brand_subtitle: "Инициатива академического наставничества и молодёжного лидерства",
        nav_home: "Главная",
        nav_about: "О нас",
        nav_about_who: "Кто мы",
        nav_about_mission: "Миссия и видение",
        nav_about_values: "Наши ценности",
        nav_about_journey: "Наш путь развития",
        nav_about_team: "Наша команда",
        nav_programmes: "Программы",
        nav_explore: "Исследовать",
        nav_get_involved: "Принять участие",
        nav_contact: "Контакты",
        nav_all_programs: "Все программы",
        nav_all_explore: "Все ресурсы",
        nav_exp_platform: "Цифровая платформа",
        nav_exp_stories: "Учебные ресурсы",
        nav_exp_impact: "Вклад в глобальные цели",

        hero_eyebrow: "Академическое наставничество и молодёжное лидерство",
        hero_title: "Развивайте умы.<br><em>Формируйте будущее.</em>",
        hero_desc: "Воспитываем поколение знающих, уверенных и социально ответственных молодых лидеров.",
        hero_btn_discover: "Узнать об AMYLI ↗",
        hero_btn_programmes: "Наши программы",
        hero_label: "Образование. Развитие. Связь.",

        about_logo_text: "Образование. Развитие. Связь.",
        about_kicker: "КТО МЫ",
        about_title: "Воспитываем знающих, уверенных и <em>ответственных лидеров.</em>",
        about_p1: "AMYLI (Инициатива академического наставничества и молодёжного лидерства) — молодёжная некоммерческая и неполитическая инициатива, которая расширяет возможности студентов, молодых специалистов, начинающих исследователей и будущих лидеров через академическое наставничество, образование, личностное развитие, исследовательскую поддержку, обучение лидерству и вовлечение в сообщество.",
        about_p2: "Мы верим, что каждый молодой человек заслуживает доступа к наставничеству, возможностям, знаниям и поддерживающим сетям, которые помогают раскрыть потенциал. Через наставничество, образовательные программы, вебинары, мастер-классы, исследовательскую деятельность и партнёрства AMYLI помогает молодым людям ориентироваться в академической жизни, развивать практические навыки, строить полезные связи и готовиться к успешному профессиональному и личному будущему.",
        about_history_title: "Наша история",
        about_history_intro: "AMYLI основана <strong>Мохаммедом Альфа Джалло</strong>, которого вдохновил собственный студенческий опыт преодоления вызовов академической жизни и профессионального развития.",
        about_history_vision: "Начав как личная инициатива, проект вырос в совместную инициативу, объединяющую студентов, преподавателей, исследователей и профессионалов из разных сфер.",
        about_link: "Узнать о нашей миссии ↗",

        mission_kicker: "НАША МИССИЯ",
        mission_title: "Расширяем возможности через обучение.",
        mission_desc: "Расширять возможности студентов и молодых специалистов через доступное академическое наставничество, образование, исследовательское развитие, обучение лидерству и вовлечение в сообщество.",
        vision_kicker: "НАШЕ ВИДЕНИЕ",
        vision_title: "Поколение, готовое вести за собой.",
        vision_desc: "Сформировать поколение академически сильных, социально ответственных, международно мыслящих и уверенных молодых профессионалов.",

        values_kicker: "ЧТО НАМИ РУКОВОДИТ",
        values_title: "Наши ключевые <em>ценности.</em>",
        values_desc: "Наши ценности определяют, как мы учимся, работаем вместе, служим сообществам и поддерживаем следующее поколение.",
        value_1_title: "Академическое совершенство",
        value_1_desc: "Поощряем непрерывное обучение, интеллектуальный рост, развитие знаний и стремление к высоким академическим и профессиональным стандартам.",
        value_2_title: "Наставничество и взаимная поддержка",
        value_2_desc: "Поощряем обмен знаниями, наставничество, взаимное обучение и значимые отношения, поддерживающие личностное, академическое и профессиональное развитие.",
        value_3_title: "Расширение возможностей молодёжи",
        value_3_desc: "Даём молодым людям знания, навыки, уверенность и возможности стать самостоятельными, способными и влиятельными.",
        value_4_title: "Инклюзия и равные возможности",
        value_4_desc: "Создаём инклюзивную среду, где каждый, независимо от происхождения, национальности, пола или социально-экономического статуса, имеет равный доступ к возможностям и участию.",
        value_5_title: "Лидерство и ответственность",
        value_5_desc: "Развиваем этичных, дальновидных и ответственных лидеров, которые проявляют инициативу, принимают обоснованные решения и вносят позитивный вклад в общество.",
        value_6_title: "Исследования и инновации",
        value_6_desc: "Поощряем научный поиск, критическое мышление, креативность, решения на основе доказательств и инновационные подходы к societal challenges.",
        value_7_title: "Волонтёрство и служение обществу",
        value_7_desc: "Продвигаем культуру бескорыстного служения, гражданской активности, сострадания и участия в развитии сообщества.",
        value_8_title: "Честность и уважение",
        value_8_desc: "Соблюдаем честность, прозрачность, подотчётность, достоинство и взаимное уважение во всех отношениях и деятельности.",
        value_9_title: "Профессиональная этика и межкультурное понимание",
        value_9_desc: "Продвигаем профессиональное поведение, этические стандарты, культурную осведомлённость, взаимопонимание и уважение к разнообразию.",
        value_10_title: "Партнёрство и международное сотрудничество",
        value_10_desc: "Строим устойчивые партнёрства и межкультурные сети, способствующие сотрудничеству, обмену знаниями, общим возможностям и международному развитию.",

        programs_kicker: "НАШИ ПРОГРАММЫ",
        programs_title: "Превращаем потенциал в <em>прогресс.</em>",
        programs_desc: "Мы соединяем молодых людей со знаниями, наставничеством, навыками и поддерживающими сетями.",
        prog_1_title: "Академическое наставничество",
        prog_1_summary: "Соединяем студентов с опытными наставниками для академического сопровождения.",
        prog_2_title: "Адаптация студентов",
        prog_2_summary: "Помогаем студентам освоиться в университетской жизни и новой среде.",
        prog_3_title: "Здоровье и благополучие",
        prog_3_summary: "Поддерживаем психическое благополучие, управление стрессом и здоровые привычки.",
        read_more: "Подробнее ↗",
        view_all_programs: "Все программы",

        journey_kicker: "ПУТЬ РАЗВИТИЯ AMYLI",
        journey_title: "От обучения к <em>лидерству.</em>",
        journey_desc: "Наш подход к развитию молодёжи основан на шести взаимосвязанных этапах.",
        journey_1_title: "Адаптироваться",
        journey_1_desc: "Понимать новую среду, преодолевать трудности и развивать уверенность для участия в академических и социальных сообществах.",
        journey_2_title: "Учиться",
        journey_2_desc: "Приобретать знания, укреплять академические навыки и стремиться к непрерывному личностному и профессиональному развитию.",
        journey_3_title: "Соединяться",
        journey_3_desc: "Строить значимые отношения с наставниками, сверстниками, преподавателями, исследователями и профессиональными сетями.",
        journey_4_title: "Вести",
        journey_4_desc: "Развивать инициативу, коммуникацию, командную работу, принятие решений и ответственное лидерство.",
        journey_5_title: "Служить",
        journey_5_desc: "Применять знания и навыки через волонтёрство, вовлечение в сообщество и деятельность на благо других.",
        journey_6_title: "Наставлять",
        journey_6_desc: "Делиться опытом, поддерживать других и способствовать устойчивой культуре наставничества, обучения и взаимного роста.",

        sdg_kicker: "НАШИ НАПРАВЛЕНИЯ ВКЛАДА",
        sdg_title: "Учимся сегодня.<br><em>Вносим вклад завтра.</em>",
        sdg_desc: "Деятельность AMYLI соответствует ряду глобальных целей ООН.",
        sdg_num_4: "Глобальная цель 04",
        sdg_4_title: "Качественное образование",
        sdg_4_desc: "Поддержка инклюзивного обучения, академического развития, наставничества и возможностей обучения на протяжении всей жизни.",
        sdg_num_8: "Глобальная цель 08",
        sdg_8_title: "Достойная работа и экономический рост",
        sdg_8_desc: "Укрепление трудоустраиваемости, карьерной готовности, профессиональных навыков и молодёжного лидерства.",
        sdg_num_10: "Глобальная цель 10",
        sdg_10_title: "Сокращение неравенства",
        sdg_10_desc: "Продвижение инклюзивного доступа к наставничеству, образовательным ресурсам и возможностям личностного развития.",
        sdg_num_16: "Глобальная цель 16",
        sdg_16_title: "Мир, справедливость и сильные институты",
        sdg_16_desc: "Поощрение ответственного лидерства, подотчётности, этичного поведения и конструктивного гражданского участия.",
        sdg_num_17: "Глобальная цель 17",
        sdg_17_title: "Партнёрства для достижения целей",
        sdg_17_desc: "Развитие сотрудничества между образовательными учреждениями, гражданским обществом, профессиональными сообществами и молодёжными организациями.",
        sdg_num_3: "Глобальная цель 03",
        sdg_3_title: "Хорошее здоровье и благополучие",
        sdg_3_desc: "Продвижение осведомлённости о здоровье, психическом благополучии, управлении стрессом и здоровом образе жизни.",
        sdg_extra: "Связывая нашу работу с этими глобальными целями, мы обеспечиваем вклад локальных действий в более широкое устойчивое воздействие.",

        team_kicker: "ЛЮДИ, СТОЯЩИЕ ЗА МИССИЕЙ",
        team_title: "Люди создают <em>миссию.</em>",
        team_desc: "Познакомьтесь c людьми, которые помогают продвигать работу AMYLI.",
        team_note: "Публикуется только проверенная информация о команде.",
        team_view_profile: "Профиль",
        team_modal_close: "Закрыть профиль",
        team_linkedin: "LinkedIn",
        team_x: "X",
        label_competencies: "Компетенции",
        label_experience: "Опыт",
        team_more_link: "Познакомиться с командой реализации →",
        implementation_team_title: "Команда реализации",
        implementation_executive_title: "Исполнительная команда",
        implementation_members_title: "Участники реализации",
        implementation_team_desc: "Познакомьтесь со всей командой AMYLI, включая руководителей и участников реализации.",
        implementation_close: "Закрыть",

        involved_kicker: "ПРИСОЕДИНЯЙТЕСЬ К МИССИИ",
        involved_title: "Здесь есть место <em>для каждого.</em>",
        involved_desc: "Хотите учиться, вести за собой или помогать — вы можете внести вклад вместе с AMYLI.",
        involved_volunteer_title: "Волонтёрство и наставничество",
        involved_volunteer_desc: "Делитесь опытом, помогайте студентам или организуйте мероприятия.",
        involved_volunteer_btn: "Стать волонтёром",
        involved_partner_title: "Сотрудничество",
        involved_partner_desc: "Мы сотрудничаем с университетами, гражданским обществом и профессиональными организациями.",
        involved_partner_btn: "Узнать о партнёрстве",
        involved_donate_title: "Поддержите нашу работу",
        involved_donate_desc: "Ваш финансовый вклад помогает делать образовательные программы доступными.",
        involved_donate_btn: "Поддержать",

        faq_kicker: "ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ",
        faq_title: "Ваши вопросы — <em>наши ответы.</em>",
        faq_desc: "Ответы на самые распространённые вопросы об AMYLI.",
        faq_q1: "Кто может стать членом AMYLI?",
        faq_a1: "AMYLI приветствует молодых людей, интересующихся академическим развитием, наставничеством, лидерством, исследованиями, волонтёрством и личностным ростом.",
        faq_q2: "AMYLI только для иностранных студентов?",
        faq_a2: "Нет. Иностранные студенты — важная целевая группа, но AMYLI открыта для молодых людей из любых слоёв общества.",
        faq_q3: "AMYLI — некоммерческая и неполитическая организация?",
        faq_a3: "Да. AMYLI — добровольческая, неполитическая, некоммерческая и социально ориентированная инициатива.",
        faq_q4: "Как принять участие в AMYLI?",
        faq_a4: "Вы можете стать волонтёром, наставником, участвовать в программах, сотрудничать с нами или поддерживать нашу работу.",

        contact_kicker: "СВЯЗАТЬСЯ С НАМИ",
        contact_title: "Начнём <br><em>разговор.</em>",
        contact_desc: "Есть вопрос о наставничестве, исследованиях, волонтёрстве, образовательных мероприятиях или партнёрстве? Свяжитесь с AMYLI.",
        contact_email_title: "Напишите нам",
        contact_phone_title: "Позвоните нам",
        contact_social_title: "Следите за AMYLI",
        form_title: "Отправьте сообщение",
        form_desc: "Заполните форму, чтобы отправить сообщение напрямую в AMYLI.",
        form_name: "Ваше имя",
        form_email: "Ваш email",
        form_topic: "Тема",
        form_topic_placeholder: "Выберите тему",
        form_topic_general: "Общий вопрос",
        form_topic_mentorship: "Наставничество",
        form_topic_volunteering: "Волонтёрство",
        form_topic_partnership: "Партнёрство",
        form_topic_donation: "Пожертвование",
        form_message: "Сообщение",
        form_submit: "Отправить ↗",
        form_status: "Мы ответим на указанный вами email.",
        form_status_success: "Спасибо! Ваше сообщение отправлено.",
        form_status_error: "Извините, произошла ошибка. Попробуйте снова или напишите нам напрямую.",
        form_status_mailto: "Открываем почтовый клиент...",
        form_status_invalid: "Пожалуйста, проверьте имя, email и сообщение перед отправкой.",
        form_placeholder_name: "Введите имя",
        form_placeholder_email: "Введите email",
        form_placeholder_message: "Напишите сообщение...",

        footer_desc: "Образование. Развитие. Связь. Помогаем молодым людям превращать потенциал в значимый прогресс.",
        footer_explore: "Исследовать",
        footer_about: "Об AMYLI",
        footer_programmes: "Наши программы",
        footer_get_involved: "Принять участие",
        footer_rights: "Все права защищены.",
        footer_back_top: "Наверх ↑",

        prog_1_desc: "AMYLI соединяет студентов и молодых специалистов с опытными наставниками, исследователями, преподавателями и другими квалифицированными специалистами, которые дают рекомендации с учётом интересов, целей и потребностей участников.",
        prog_1_extra: "Наша модель наставничества основана на доверии, последовательности и взаимном уважении.",
        prog_2_desc: "Начало учёбы в университете или обучение в новой стране — значительный переход. AMYLI помогает студентам понять академические ожидания, освоиться в университетской жизни, построить социальные связи и развить уверенность для активного участия в образовательном сообществе.",
        prog_2_extra: "Мы оказываем практическую поддержку иностранным студентам и тем, кто впервые поступает в высшее учебное заведение.",
        prog_3_desc: "Мы признаём, что академический успех и личностный рост тесно связаны с физическим здоровьем, психическим благополучием, эмоциональной устойчивостью и здоровыми ежедневными привычками.",
        prog_3_extra: "Наши инициативы по благополучию включают вебинары экспертов, сессии осознанности и материалы по управлению академическим стрессом.",
        prog_4_title: "Исследовательское развитие",
        prog_4_desc: "AMYLI поощряет молодых людей развивать исследовательские интересы, укреплять навыки академического письма и участвовать в научной и интеллектуальной деятельности.",
        prog_4_extra: "Мы предлагаем мастер-классы по методологии исследований, академической этике и публикациям.",
        prog_5_title: "Образовательные вебинары и семинары",
        prog_5_desc: "AMYLI организует образовательные вебинары и семинары, расширяющие кругозор, дающие практические знания и соединяющие молодых людей с экспертами и лидерами мнений из различных академических и профессиональных сфер.",
        prog_5_extra: "Наши вебинары охватывают широкий круг тем: от учебных навыков и методов исследований до планирования карьеры и личностного развития.",
        prog_6_title: "Обучение лидерству и личностному развитию",
        prog_6_desc: "AMYLI предлагает обучение лидерству и личностному развитию, которое даёт молодым людям необходимые навыки для руководства командами, эффективной коммуникации и проявления инициативы в академической, профессиональной и общественной среде.",
        prog_6_extra: "Наши тренинги сосредоточены на практических навыках: публичных выступлениях, разрешении конфликтов, управлении временем и эмоциональном интеллекте.",

        explore_title: "Ресурсы и <em>возможности.</em>",
        explore_desc: "Откройте для себя наши цифровые платформы, учебные ресурсы и вклад в глобальные цели.",
        platform_p1: "AMYLI стремится создать цифровую платформу, которая сделает наставничество, обучение, исследовательское развитие и личностный рост более доступными и скоординированными.",
        platform_p2: "Предлагаемая платформа объединит профили участников, подбор наставников, персональные планы развития, образовательные ресурсы, исследовательскую поддержку и мониторинг прогресса. Это централизованное пространство позволит пользователям отслеживать рост, связываться с нужными людьми и получать материалы под свои потребности независимо от местоположения.",
        stories_desc: "Изучите темы обучения, лежащие в основе работы AMYLI. Здесь будут публиковаться проверенные статьи, истории, руководства и образовательные ресурсы по мере их появления.",
        stories_extra: "Мы верим в открытый доступ к знаниям. Здесь вы найдёте растущую библиотеку материалов — от стратегий обучения до готовности к карьере."
    },

    fr: {
        meta_title: "AMYLI | Éduquer. Grandir. Connecter.",
        skip_link: "Aller au contenu",
        announcement_text: "Éduquer. Grandir. Connecter.",
        announcement_link: "Faites partie du parcours ↗",
        brand_subtitle: "Initiative de mentorat académique et de leadership des jeunes",
        nav_home: "Accueil",
        nav_about: "À propos",
        nav_about_who: "Qui sommes-nous",
        nav_about_mission: "Mission et vision",
        nav_about_values: "Nos valeurs fondamentales",
        nav_about_journey: "Notre parcours de développement",
        nav_about_team: "Notre équipe",
        nav_programmes: "Programmes",
        nav_explore: "Explorer",
        nav_get_involved: "S’impliquer",
        nav_contact: "Contact",
        nav_all_programs: "Tous les programmes",
        nav_all_explore: "Toutes les ressources",
        nav_exp_platform: "Plateforme numérique",
        nav_exp_stories: "Ressources d’apprentissage",
        nav_exp_impact: "Contribution aux objectifs mondiaux",

        hero_eyebrow: "Mentorat académique et leadership des jeunes",
        hero_title: "Éveillez les esprits.<br><em>Façonnez l’avenir.</em>",
        hero_desc: "Former une génération de jeunes leaders compétents, confiants et socialement responsables.",
        hero_btn_discover: "Découvrir AMYLI ↗",
        hero_btn_programmes: "Explorer nos programmes",
        hero_label: "Éduquer. Grandir. Connecter.",

        about_logo_text: "Éduquer. Grandir. Connecter.",
        about_kicker: "QUI SOMMES-NOUS",
        about_title: "Former des leaders compétents, confiants et <em>responsables.</em>",
        about_p1: "AMYLI (Initiative de mentorat académique et de leadership des jeunes) est une initiative axée sur les jeunes, à but non lucratif et non politique, qui autonomise les étudiants, les jeunes professionnels, les chercheurs en devenir et les futurs leaders par le mentorat académique, l’éducation, le développement personnel, le soutien à la recherche, la formation au leadership et l’engagement communautaire.",
        about_p2: "Nous croyons que chaque jeune mérite d’avoir accès à des conseils, des opportunités, des connaissances et des réseaux de soutien qui lui permettent de réaliser son potentiel. Par le mentorat, les programmes éducatifs, les webinaires, les ateliers, les activités de recherche et les partenariats, AMYLI aide les jeunes à naviguer dans la vie académique, à développer des compétences pratiques, à créer des liens utiles et à préparer un avenir professionnel et personnel réussi.",
        about_history_title: "Notre histoire",
        about_history_intro: "AMYLI a été fondée par <strong>Mohammed Alpha Jalloh</strong>, inspiré par sa propre expérience d’étudiant confronté aux défis de la vie académique et du développement professionnel.",
        about_history_vision: "Ce qui a commencé comme une vision personnelle est devenu une initiative collaborative réunissant étudiants, enseignants, chercheurs et professionnels de divers horizons.",
        about_link: "Découvrir notre mission ↗",

        mission_kicker: "NOTRE MISSION",
        mission_title: "Autonomiser les personnes par l’apprentissage.",
        mission_desc: "Autonomiser les étudiants et les jeunes professionnels grâce à un mentorat académique accessible, à l’éducation, au développement de la recherche, à la formation au leadership et à l’engagement communautaire.",
        vision_kicker: "NOTRE VISION",
        vision_title: "Une génération prête à diriger.",
        vision_desc: "Construire une génération de jeunes professionnels solides sur le plan académique, socialement responsables, ouverts à l’international et confiants.",

        values_kicker: "CE QUI NOUS GUIDE",
        values_title: "Nos <em>valeurs</em> fondamentales.",
        values_desc: "Nos valeurs façonnent notre façon d’apprendre, de travailler ensemble, de servir les communautés et de soutenir la prochaine génération.",
        value_1_title: "Excellence académique",
        value_1_desc: "Promouvoir l’apprentissage continu, la croissance intellectuelle, le développement des connaissances et la recherche de normes académiques et professionnelles élevées.",
        value_2_title: "Mentorat et soutien mutuel",
        value_2_desc: "Encourager le partage des connaissances, l’orientation, l’apprentissage entre pairs et des relations significatives qui soutiennent le développement personnel, académique et professionnel.",
        value_3_title: "Autonomisation des jeunes",
        value_3_desc: "Doter les jeunes des connaissances, des compétences, de la confiance et des opportunités nécessaires pour devenir des individus indépendants, capables et influents.",
        value_4_title: "Inclusion et égalité des chances",
        value_4_desc: "Créer un environnement inclusif où chacun, quel que soit son origine, sa nationalité, son genre ou son statut socio-économique, a un accès égal aux opportunités et à la participation.",
        value_5_title: "Leadership et responsabilité",
        value_5_desc: "Développer des leaders éthiques, visionnaires et responsables qui prennent des initiatives, prennent des décisions éclairées et contribuent positivement à la société.",
        value_6_title: "Recherche et innovation",
        value_6_desc: "Encourager la recherche scientifique, la pensée critique, la créativité, les solutions fondées sur des preuves et les approches innovantes face aux défis sociétaux.",
        value_7_title: "Bénévolat et service communautaire",
        value_7_desc: "Promouvoir une culture de service désintéressé, d’engagement civique, de compassion et de participation active au développement communautaire.",
        value_8_title: "Intégrité et respect",
        value_8_desc: "Maintenir l’honnêteté, la transparence, la responsabilité, la dignité et le respect mutuel dans toutes les relations et activités.",
        value_9_title: "Éthique professionnelle et compréhension interculturelle",
        value_9_desc: "Promouvoir une conduite professionnelle, des normes éthiques, la sensibilisation culturelle, la compréhension mutuelle et le respect de la diversité.",
        value_10_title: "Partenariat et coopération internationale",
        value_10_desc: "Construire des partenariats durables et des réseaux interculturels qui encouragent la collaboration, l’échange de connaissances, les opportunités partagées et le développement international.",

        programs_kicker: "NOS PROGRAMMES",
        programs_title: "Transformer le potentiel en <em>progrès.</em>",
        programs_desc: "Nous connectons les jeunes aux connaissances, à l’orientation, aux compétences et aux réseaux de soutien.",
        prog_1_title: "Mentorat académique",
        prog_1_summary: "Mettre les étudiants en relation avec des mentors expérimentés pour un accompagnement académique.",
        prog_2_title: "Adaptation des étudiants",
        prog_2_summary: "Aider les étudiants à naviguer dans la vie universitaire et les nouveaux environnements.",
        prog_3_title: "Santé et bien-être",
        prog_3_summary: "Promouvoir le bien-être mental, la gestion du stress et les habitudes saines.",
        read_more: "Lire plus ↗",
        view_all_programs: "Voir tous les programmes",

        journey_kicker: "LE PARCOURS DE DÉVELOPPEMENT AMYLI",
        journey_title: "De l’apprentissage au <em>leadership.</em>",
        journey_desc: "Notre approche du développement des jeunes est guidée par six étapes interconnectées.",
        journey_1_title: "S’adapter",
        journey_1_desc: "Comprendre de nouveaux environnements, relever les défis et développer la confiance pour participer aux communautés académiques et sociales.",
        journey_2_title: "Apprendre",
        journey_2_desc: "Acquérir des connaissances, renforcer les compétences académiques et s’engager dans un développement personnel et professionnel continu.",
        journey_3_title: "Se connecter",
        journey_3_desc: "Construire des relations significatives avec des mentors, des pairs, des enseignants, des chercheurs et des réseaux professionnels.",
        journey_4_title: "Diriger",
        journey_4_desc: "Développer l’initiative, la communication, le travail d’équipe, la prise de décision et un leadership responsable.",
        journey_5_title: "Servir",
        journey_5_desc: "Appliquer les connaissances et compétences par le bénévolat, l’engagement communautaire et des activités bénéfiques aux autres.",
        journey_6_title: "Mentorer",
        journey_6_desc: "Partager l’expérience, soutenir les autres et contribuer à une culture durable d’orientation, d’apprentissage et de croissance mutuelle.",

        sdg_kicker: "NOS DOMAINES DE CONTRIBUTION",
        sdg_title: "Apprendre aujourd’hui.<br><em>Contribuer demain.</em>",
        sdg_desc: "Les activités d’AMYLI s’alignent sur plusieurs Objectifs mondiaux des Nations Unies.",
        sdg_num_4: "Objectif mondial 04",
        sdg_4_title: "Éducation de qualité",
        sdg_4_desc: "Soutenir l’apprentissage inclusif, le développement académique, le mentorat et les opportunités d’apprentissage tout au long de la vie.",
        sdg_num_8: "Objectif mondial 08",
        sdg_8_title: "Travail décent et croissance économique",
        sdg_8_desc: "Renforcer l’employabilité, la préparation à la carrière, les compétences professionnelles et le leadership des jeunes.",
        sdg_num_10: "Objectif mondial 10",
        sdg_10_title: "Réduction des inégalités",
        sdg_10_desc: "Promouvoir un accès inclusif au mentorat, aux ressources éducatives et aux opportunités de développement personnel.",
        sdg_num_16: "Objectif mondial 16",
        sdg_16_title: "Paix, justice et institutions efficaces",
        sdg_16_desc: "Encourager un leadership responsable, la responsabilité, une conduite éthique et une participation civique constructive.",
        sdg_num_17: "Objectif mondial 17",
        sdg_17_title: "Partenariats pour la réalisation des objectifs",
        sdg_17_desc: "Développer la coopération entre les établissements d’enseignement, la société civile, les communautés professionnelles et les organisations de jeunesse.",
        sdg_num_3: "Objectif mondial 03",
        sdg_3_title: "Bonne santé et bien-être",
        sdg_3_desc: "Promouvoir la sensibilisation à la santé, le bien-être mental, la gestion du stress et les modes de vie sains.",
        sdg_extra: "En alignant notre travail sur ces objectifs mondiaux, nous veillons à ce que nos actions locales contribuent à un impact plus large et durable.",

        team_kicker: "LES PERSONNES DERRIÈRE LA MISSION",
        team_title: "Les personnes font la <em>mission.</em>",
        team_desc: "Rencontrez les personnes qui font avancer le travail d’AMYLI.",
        team_note: "Seules les informations vérifiées sur l’équipe doivent être publiées.",
        team_view_profile: "Voir le profil",
        team_modal_close: "Fermer le profil",
        team_linkedin: "LinkedIn",
        team_x: "X",
        label_competencies: "Compétences",
        label_experience: "Expérience",
        team_more_link: "Rencontrer l’équipe de mise en œuvre →",
        implementation_team_title: "Équipe de mise en œuvre",
        implementation_executive_title: "Équipe exécutive",
        implementation_members_title: "Membres de mise en œuvre",
        implementation_team_desc: "Rencontrez toute l’équipe AMYLI, y compris les responsables exécutifs et les membres de mise en œuvre.",
        implementation_close: "Fermer",

        involved_kicker: "REJOINDRE LA MISSION",
        involved_title: "Il y a une place pour <em>chacun.</em>",
        involved_desc: "Que vous souhaitiez apprendre, diriger ou donner en retour, vous pouvez faire la différence avec AMYLI.",
        involved_volunteer_title: "Bénévolat et mentorat",
        involved_volunteer_desc: "Partagez votre expertise, guidez un étudiant ou aidez-nous à organiser des événements.",
        involved_volunteer_btn: "Devenir bénévole",
        involved_partner_title: "Devenir partenaire",
        involved_partner_desc: "Nous collaborons avec des universités, la société civile et des organisations professionnelles.",
        involved_partner_btn: "Explorer les partenariats",
        involved_donate_title: "Soutenir notre travail",
        involved_donate_desc: "Votre contribution financière nous aide à garder nos programmes éducatifs accessibles.",
        involved_donate_btn: "Faire un don",

        faq_kicker: "QUESTIONS FRÉQUENTES",
        faq_title: "Vos questions, <em>nos réponses.</em>",
        faq_desc: "Trouvez les réponses aux questions les plus fréquentes sur AMYLI.",
        faq_q1: "Qui peut devenir membre d’AMYLI ?",
        faq_a1: "AMYLI accueille les jeunes intéressés par le développement académique, le mentorat, le leadership, la recherche, le bénévolat et la croissance personnelle.",
        faq_q2: "AMYLI est-elle uniquement pour les étudiants internationaux ?",
        faq_a2: "Non. Les étudiants internationaux sont un public important, mais AMYLI accueille les jeunes de tous horizons.",
        faq_q3: "AMYLI est-elle une organisation à but non lucratif et non politique ?",
        faq_a3: "Oui. AMYLI est une initiative volontaire, non politique, non commerciale et à vocation sociale.",
        faq_q4: "Comment puis-je m’impliquer dans AMYLI ?",
        faq_a4: "Vous pouvez vous impliquer en faisant du bénévolat, en devenant mentor, en participant à nos programmes, en devenant partenaire ou en soutenant notre travail.",

        contact_kicker: "NOUS CONTACTER",
        contact_title: "Commençons une <br><em>conversation.</em>",
        contact_desc: "Une question sur le mentorat, la recherche, le bénévolat, les activités éducatives ou un partenariat potentiel ? Contactez AMYLI.",
        contact_email_title: "Nous écrire",
        contact_phone_title: "Nous appeler",
        contact_social_title: "Suivre AMYLI",
        form_title: "Envoyez-nous un message",
        form_desc: "Remplissez le formulaire ci-dessous pour envoyer votre message directement à AMYLI.",
        form_name: "Votre nom",
        form_email: "Votre email",
        form_topic: "Objet",
        form_topic_placeholder: "Choisissez un objet",
        form_topic_general: "Demande générale",
        form_topic_mentorship: "Mentorat",
        form_topic_volunteering: "Bénévolat",
        form_topic_partnership: "Partenariat",
        form_topic_donation: "Don",
        form_message: "Message",
        form_submit: "Envoyer ↗",
        form_status: "Nous répondrons à l’adresse email que vous fournissez.",
        form_status_success: "Merci ! Votre message a été envoyé.",
        form_status_error: "Désolé, une erreur s’est produite. Veuillez réessayer ou nous écrire directement.",
        form_status_mailto: "Ouverture de votre client email...",
        form_status_invalid: "Veuillez vérifier votre nom, votre email et votre message avant l’envoi.",
        form_placeholder_name: "Entrez votre nom",
        form_placeholder_email: "Entrez votre email",
        form_placeholder_message: "Écrivez votre message...",

        footer_desc: "Éduquer. Grandir. Connecter. Aider les jeunes à transformer leur potentiel en progrès significatif.",
        footer_explore: "Explorer",
        footer_about: "À propos d’AMYLI",
        footer_programmes: "Nos programmes",
        footer_get_involved: "S’impliquer",
        footer_rights: "Tous droits réservés.",
        footer_back_top: "Retour en haut ↑",

        prog_1_desc: "AMYLI met en relation des étudiants et de jeunes professionnels avec des mentors expérimentés, des chercheurs, des enseignants et d’autres personnes qualifiées qui peuvent fournir des conseils adaptés aux intérêts, objectifs et besoins de développement des participants.",
        prog_1_extra: "Notre modèle de mentorat repose sur la confiance, la régularité et le respect mutuel.",
        prog_2_desc: "Commencer l’université ou étudier dans un nouveau pays peut être une transition importante. AMYLI aide les étudiants à mieux comprendre les attentes académiques, à naviguer dans la vie universitaire, à créer des liens sociaux et à développer la confiance nécessaire pour participer activement à leurs communautés éducatives.",
        prog_2_extra: "Nous offrons un soutien pratique aux étudiants internationaux et à ceux qui entrent dans l’enseignement supérieur pour la première fois.",
        prog_3_desc: "Nous reconnaissons que la réussite académique et la croissance personnelle sont étroitement liées à la santé physique, au bien-être mental, à la résilience émotionnelle et à des habitudes quotidiennes saines.",
        prog_3_extra: "Nos initiatives de bien-être comprennent des webinaires dirigés par des experts, des séances de pleine conscience et des ressources sur la gestion de la pression académique.",
        prog_4_title: "Développement de la recherche",
        prog_4_desc: "AMYLI encourage les jeunes à développer leurs intérêts de recherche, à renforcer leurs compétences en rédaction académique et à participer à des activités scientifiques et intellectuelles.",
        prog_4_extra: "Nous proposons des ateliers sur les méthodologies de recherche, l’intégrité académique et la publication.",
        prog_5_title: "Webinaires et séminaires éducatifs",
        prog_5_desc: "AMYLI organise des webinaires et séminaires éducatifs conçus pour élargir les perspectives, renforcer les connaissances pratiques et connecter les jeunes à des experts et des leaders d’opinion de divers domaines académiques et professionnels.",
        prog_5_extra: "Nos webinaires couvrent un large éventail de sujets, des compétences d’étude et méthodes de recherche à la planification de carrière et au développement personnel.",
        prog_6_title: "Formation au leadership et au développement personnel",
        prog_6_desc: "AMYLI propose une formation au leadership et au développement personnel qui équipe les jeunes des compétences essentielles pour diriger des équipes, communiquer efficacement et prendre des initiatives dans les contextes académiques, professionnels et communautaires.",
        prog_6_extra: "Nos sessions de formation se concentrent sur des compétences pratiques telles que la prise de parole en public, la résolution des conflits, la gestion du temps et l’intelligence émotionnelle.",

        explore_title: "Ressources et <em>opportunités.</em>",
        explore_desc: "Découvrez nos plateformes numériques, nos ressources d’apprentissage et notre contribution aux objectifs mondiaux.",
        platform_p1: "AMYLI vise à développer une plateforme numérique qui rend le mentorat, l’apprentissage, le développement de la recherche et la croissance personnelle plus accessibles et coordonnés.",
        platform_p2: "La plateforme proposée réunira des profils de participants, la mise en relation avec des mentors, des plans de développement personnalisés, des ressources éducatives, un soutien à la recherche et un suivi des progrès. Ce hub centralisé permettra aux utilisateurs de suivre leur croissance, de se connecter aux bonnes personnes et d’accéder à des matériaux adaptés à leurs besoins, quelle que soit leur localisation géographique.",
        stories_desc: "Explorez les thèmes d’apprentissage au cœur du travail d’AMYLI. Cette section présentera des articles, histoires, guides et ressources éducatives approuvés au fur et à mesure de leur disponibilité.",
        stories_extra: "Nous croyons en l’accès ouvert à la connaissance. Vous trouverez ici une bibliothèque croissante de matériaux couvrant des sujets allant des stratégies d’étude à la préparation à la carrière."
    },

    es: {
        meta_title: "AMYLI | Educar. Crecer. Conectar.",
        skip_link: "Saltar al contenido",
        announcement_text: "Educar. Crecer. Conectar.",
        announcement_link: "Sé parte del recorrido ↗",
        brand_subtitle: "Iniciativa de mentoría académica y liderazgo juvenil",
        nav_home: "Inicio",
        nav_about: "Acerca de",
        nav_about_who: "Quiénes somos",
        nav_about_mission: "Misión y visión",
        nav_about_values: "Nuestros valores",
        nav_about_journey: "Nuestro recorrido de desarrollo",
        nav_about_team: "Nuestro equipo",
        nav_programmes: "Programas",
        nav_explore: "Explorar",
        nav_get_involved: "Participa",
        nav_contact: "Contacto",
        nav_all_programs: "Todos los programas",
        nav_all_explore: "Todos los recursos",
        nav_exp_platform: "Plataforma digital",
        nav_exp_stories: "Recursos de aprendizaje",
        nav_exp_impact: "Contribución a los Objetivos Globales",

        hero_eyebrow: "Mentoría académica y liderazgo juvenil",
        hero_title: "Impulsa mentes.<br><em>Construye futuros.</em>",
        hero_desc: "Formar una generación de jóvenes líderes conocedores, seguros y socialmente responsables.",
        hero_btn_discover: "Descubrir AMYLI ↗",
        hero_btn_programmes: "Explorar nuestros programas",
        hero_label: "Educar. Crecer. Conectar.",

        about_logo_text: "Educar. Crecer. Conectar.",
        about_kicker: "QUIÉNES SOMOS",
        about_title: "Formar líderes conocedores, seguros y <em>responsables.</em>",
        about_p1: "AMYLI (Iniciativa de mentoría académica y liderazgo juvenil) es una iniciativa enfocada en jóvenes, sin fines de lucro y no política, dedicada a empoderar a estudiantes, jóvenes profesionales, investigadores en formación y líderes emergentes mediante mentoría académica, educación, desarrollo personal, apoyo a la investigación, formación en liderazgo y participación comunitaria.",
        about_p2: "Creemos que cada joven merece acceso a orientación, oportunidades, conocimientos y redes de apoyo que le permitan desarrollar su potencial. A través de mentoría, programas educativos, webinars, talleres, actividades de investigación y alianzas colaborativas, AMYLI ayuda a los jóvenes a navegar la vida académica, desarrollar habilidades prácticas, construir conexiones significativas y prepararse para un futuro profesional y personal exitoso.",
        about_history_title: "Nuestra historia",
        about_history_intro: "AMYLI fue fundada por <strong>Mohammed Alpha Jalloh</strong>, inspirado por su propia experiencia como estudiante joven enfrentando los desafíos de la vida académica y el desarrollo profesional.",
        about_history_vision: "Lo que comenzó como una visión personal se ha convertido en una iniciativa colaborativa que reúne a estudiantes, educadores, investigadores y profesionales de diversos orígenes.",
        about_link: "Descubre nuestra misión ↗",

        mission_kicker: "NUESTRA MISIÓN",
        mission_title: "Empoderar a las personas mediante el aprendizaje.",
        mission_desc: "Empoderar a estudiantes y jóvenes profesionales mediante mentoría académica accesible, educación, desarrollo de la investigación, formación en liderazgo y participación comunitaria.",
        vision_kicker: "NUESTRA VISIÓN",
        vision_title: "Una generación lista para liderar.",
        vision_desc: "Construir una generación de jóvenes profesionales académicamente sólidos, socialmente responsables, con mentalidad internacional y seguros de sí mismos.",

        values_kicker: "LO QUE NOS GUÍA",
        values_title: "Nuestros <em>valores</em> fundamentales.",
        values_desc: "Nuestros valores moldean cómo aprendemos, trabajamos juntos, servimos a las comunidades y apoyamos a la próxima generación.",
        value_1_title: "Excelencia académica",
        value_1_desc: "Promover el aprendizaje continuo, el crecimiento intelectual, el desarrollo del conocimiento y la búsqueda de altos estándares académicos y profesionales.",
        value_2_title: "Mentoría y apoyo mutuo",
        value_2_desc: "Fomentar el intercambio de conocimientos, la orientación, el aprendizaje entre pares y relaciones significativas que apoyen el desarrollo personal, académico y profesional.",
        value_3_title: "Empoderamiento juvenil",
        value_3_desc: "Dotar a los jóvenes de conocimientos, habilidades, confianza y oportunidades para convertirse en individuos independientes, capaces e impactantes.",
        value_4_title: "Inclusión e igualdad de oportunidades",
        value_4_desc: "Crear un entorno inclusivo donde todos, independientemente de su origen, nacionalidad, género o nivel socioeconómico, tengan igual acceso a oportunidades y participación.",
        value_5_title: "Liderazgo y responsabilidad",
        value_5_desc: "Desarrollar líderes éticos, visionarios y responsables que tomen iniciativa, tomen decisiones informadas y contribuyan positivamente a la sociedad.",
        value_6_title: "Investigación e innovación",
        value_6_desc: "Fomentar la investigación científica, el pensamiento crítico, la creatividad, las soluciones basadas en evidencia y enfoques innovadores para abordar desafíos sociales.",
        value_7_title: "Voluntariado y servicio comunitario",
        value_7_desc: "Promover una cultura de servicio desinteresado, participación cívica, compasión y participación activa en el desarrollo comunitario.",
        value_8_title: "Integridad y respeto",
        value_8_desc: "Mantener la honestidad, transparencia, responsabilidad, dignidad y respeto mutuo en todas las relaciones y actividades.",
        value_9_title: "Ética profesional y comprensión intercultural",
        value_9_desc: "Promover la conducta profesional, los estándares éticos, la conciencia cultural, el entendimiento mutuo y el respeto por la diversidad.",
        value_10_title: "Alianzas y cooperación internacional",
        value_10_desc: "Construir alianzas sostenibles y redes interculturales que fomenten la colaboración, el intercambio de conocimientos, oportunidades compartidas y el desarrollo internacional.",

        programs_kicker: "NUESTROS PROGRAMAS",
        programs_title: "Convertir el potencial en <em>progreso.</em>",
        programs_desc: "Conectamos a los jóvenes con conocimientos, orientación, habilidades y redes de apoyo.",
        prog_1_title: "Mentoría académica",
        prog_1_summary: "Conectar a estudiantes con mentores experimentados para orientación académica.",
        prog_2_title: "Adaptación estudiantil",
        prog_2_summary: "Ayudar a los estudiantes a navegar la vida universitaria y nuevos entornos.",
        prog_3_title: "Salud y bienestar",
        prog_3_summary: "Promover el bienestar mental, la gestión del estrés y hábitos saludables.",
        read_more: "Leer más ↗",
        view_all_programs: "Ver todos los programas",

        journey_kicker: "EL RECORRIDO DE DESARROLLO DE AMYLI",
        journey_title: "Del aprendizaje al <em>liderazgo.</em>",
        journey_desc: "Nuestro enfoque de desarrollo juvenil se guía por seis etapas interconectadas.",
        journey_1_title: "Adaptarse",
        journey_1_desc: "Comprender nuevos entornos, superar desafíos y desarrollar la confianza para participar en comunidades académicas y sociales.",
        journey_2_title: "Aprender",
        journey_2_desc: "Adquirir conocimientos, fortalecer habilidades académicas y abrazar el desarrollo personal y profesional continuo.",
        journey_3_title: "Conectar",
        journey_3_desc: "Construir relaciones significativas con mentores, pares, educadores, investigadores y redes profesionales.",
        journey_4_title: "Liderar",
        journey_4_desc: "Desarrollar iniciativa, comunicación, trabajo en equipo, toma de decisiones y liderazgo responsable.",
        journey_5_title: "Servir",
        journey_5_desc: "Aplicar conocimientos y habilidades mediante voluntariado, participación comunitaria y actividades que beneficien a otros.",
        journey_6_title: "Mentorizar",
        journey_6_desc: "Compartir experiencia, apoyar a otros y contribuir a una cultura sostenible de orientación, aprendizaje y crecimiento mutuo.",

        sdg_kicker: "NUESTRAS ÁREAS DE CONTRIBUCIÓN",
        sdg_title: "Aprender hoy.<br><em>Contribuir mañana.</em>",
        sdg_desc: "Las actividades de AMYLI se alinean con varios Objetivos Globales de las Naciones Unidas.",
        sdg_num_4: "Objetivo Global 04",
        sdg_4_title: "Educación de calidad",
        sdg_4_desc: "Apoyar el aprendizaje inclusivo, el desarrollo académico, la mentoría y las oportunidades de aprendizaje a lo largo de la vida.",
        sdg_num_8: "Objetivo Global 08",
        sdg_8_title: "Trabajo decente y crecimiento económico",
        sdg_8_desc: "Fortalecer la empleabilidad, la preparación profesional, las habilidades profesionales y el liderazgo juvenil.",
        sdg_num_10: "Objetivo Global 10",
        sdg_10_title: "Reducción de las desigualdades",
        sdg_10_desc: "Promover el acceso inclusivo a mentoría, recursos educativos y oportunidades de desarrollo personal.",
        sdg_num_16: "Objetivo Global 16",
        sdg_16_title: "Paz, justicia e instituciones sólidas",
        sdg_16_desc: "Fomentar el liderazgo responsable, la rendición de cuentas, la conducta ética y la participación cívica constructiva.",
        sdg_num_17: "Objetivo Global 17",
        sdg_17_title: "Alianzas para lograr los objetivos",
        sdg_17_desc: "Desarrollar la cooperación entre instituciones educativas, sociedad civil, comunidades profesionales y organizaciones juveniles.",
        sdg_num_3: "Objetivo Global 03",
        sdg_3_title: "Salud y bienestar",
        sdg_3_desc: "Promover la conciencia sobre la salud, el bienestar mental, la gestión del estrés y estilos de vida saludables.",
        sdg_extra: "Al alinear nuestro trabajo con estos objetivos globales, aseguramos que nuestras acciones locales contribuyan a un impacto más amplio y sostenible.",

        team_kicker: "LAS PERSONAS DETRÁS DE LA MISIÓN",
        team_title: "Las personas hacen la <em>misión.</em>",
        team_desc: "Conoce a las personas que ayudan a avanzar el trabajo de AMYLI.",
        team_note: "Solo se debe publicar información verificada del equipo.",
        team_view_profile: "Ver perfil",
        team_modal_close: "Cerrar perfil",
        team_linkedin: "LinkedIn",
        team_x: "X",
        label_competencies: "Competencias",
        label_experience: "Experiencia",
        team_more_link: "Conoce al equipo de implementación →",
        implementation_team_title: "Equipo de implementación",
        implementation_executive_title: "Equipo ejecutivo",
        implementation_members_title: "Miembros de implementación",
        implementation_team_desc: "Conoce a todo el equipo de AMYLI, incluidos los líderes ejecutivos y los miembros de implementación.",
        implementation_close: "Cerrar",

        involved_kicker: "ÚNETE A LA MISIÓN",
        involved_title: "Hay un lugar para <em>todos.</em>",
        involved_desc: "Ya sea que quieras aprender, liderar o retribuir, puedes marcar la diferencia con AMYLI.",
        involved_volunteer_title: "Voluntariado y mentoría",
        involved_volunteer_desc: "Comparte tu experiencia, guía a un estudiante o ayúdanos a organizar eventos.",
        involved_volunteer_btn: "Sé voluntario",
        involved_partner_title: "Colabora con nosotros",
        involved_partner_desc: "Colaboramos con universidades, sociedad civil y organizaciones profesionales.",
        involved_partner_btn: "Explorar alianzas",
        involved_donate_title: "Apoya nuestro trabajo",
        involved_donate_desc: "Tu contribución financiera nos ayuda a mantener accesibles nuestros programas educativos.",
        involved_donate_btn: "Donar o apoyar",

        faq_kicker: "PREGUNTAS FRECUENTES",
        faq_title: "Tus preguntas, <em>respondidas.</em>",
        faq_desc: "Encuentra respuestas a las preguntas más comunes sobre AMYLI.",
        faq_q1: "¿Quién puede ser miembro de AMYLI?",
        faq_a1: "AMYLI da la bienvenida a jóvenes interesados en desarrollo académico, mentoría, liderazgo, investigación, voluntariado y crecimiento personal.",
        faq_q2: "¿AMYLI es solo para estudiantes internacionales?",
        faq_a2: "No. Aunque los estudiantes internacionales son un grupo objetivo importante, AMYLI da la bienvenida a jóvenes de todos los orígenes.",
        faq_q3: "¿AMYLI es una organización sin fines de lucro y no política?",
        faq_a3: "Sí. AMYLI es una iniciativa voluntaria, no política, no comercial y de orientación social.",
        faq_q4: "¿Cómo puedo involucrarme con AMYLI?",
        faq_a4: "Puedes involucrarte siendo voluntario, mentor, participando en nuestros programas, colaborando con nosotros o apoyando nuestro trabajo.",

        contact_kicker: "PONTE EN CONTACTO",
        contact_title: "Empecemos una <br><em>conversación.</em>",
        contact_desc: "¿Tienes preguntas sobre mentoría, investigación, voluntariado, actividades educativas o una posible alianza? Contacta a AMYLI.",
        contact_email_title: "Escríbenos",
        contact_phone_title: "Llámanos",
        contact_social_title: "Sigue a AMYLI",
        form_title: "Envíanos un mensaje",
        form_desc: "Completa el formulario para enviar tu mensaje directamente a AMYLI.",
        form_name: "Tu nombre",
        form_email: "Tu email",
        form_topic: "Asunto",
        form_topic_placeholder: "Selecciona un asunto",
        form_topic_general: "Consulta general",
        form_topic_mentorship: "Mentoría",
        form_topic_volunteering: "Voluntariado",
        form_topic_partnership: "Alianza",
        form_topic_donation: "Donación",
        form_message: "Mensaje",
        form_submit: "Enviar ↗",
        form_status: "Responderemos al correo electrónico que proporciones.",
        form_status_success: "¡Gracias! Tu mensaje ha sido enviado.",
        form_status_error: "Lo sentimos, algo salió mal. Inténtalo de nuevo o escríbenos directamente.",
        form_status_mailto: "Abriendo tu cliente de correo...",
        form_status_invalid: "Por favor revisa tu nombre, email y mensaje antes de enviar.",
        form_placeholder_name: "Ingresa tu nombre",
        form_placeholder_email: "Ingresa tu email",
        form_placeholder_message: "Escribe tu mensaje...",

        footer_desc: "Educar. Crecer. Conectar. Empoderando a los jóvenes para convertir su potencial en progreso significativo.",
        footer_explore: "Explorar",
        footer_about: "Acerca de AMYLI",
        footer_programmes: "Nuestros programas",
        footer_get_involved: "Participa",
        footer_rights: "Todos los derechos reservados.",
        footer_back_top: "Volver arriba ↑",

        prog_1_desc: "AMYLI conecta a estudiantes y jóvenes profesionales con mentores experimentados, investigadores, educadores y otras personas calificadas que pueden brindar orientación según los intereses, metas y necesidades de desarrollo de los participantes.",
        prog_1_extra: "Nuestro modelo de mentoría se basa en la confianza, la consistencia y el respeto mutuo.",
        prog_2_desc: "Comenzar la universidad o estudiar en un nuevo país puede ser una transición importante. AMYLI ayuda a los estudiantes a comprender mejor las expectativas académicas, navegar la vida universitaria, construir conexiones sociales y desarrollar la confianza para participar activamente en sus comunidades educativas.",
        prog_2_extra: "Brindamos apoyo práctico a estudiantes internacionales y a quienes ingresan a la educación superior por primera vez.",
        prog_3_desc: "Reconocemos que el éxito académico y el crecimiento personal están estrechamente vinculados con la salud física, el bienestar mental, la resiliencia emocional y los hábitos diarios saludables.",
        prog_3_extra: "Nuestras iniciativas de bienestar incluyen webinars dirigidos por expertos, sesiones de mindfulness y recursos para manejar la presión académica.",
        prog_4_title: "Desarrollo de la investigación",
        prog_4_desc: "AMYLI anima a los jóvenes a desarrollar sus intereses de investigación, fortalecer sus habilidades de escritura académica y participar en actividades científicas e intelectuales.",
        prog_4_extra: "Ofrecemos talleres sobre metodologías de investigación, integridad académica y publicación.",
        prog_5_title: "Webinars y seminarios educativos",
        prog_5_desc: "AMYLI organiza webinars y seminarios educativos diseñados para ampliar perspectivas, construir conocimiento práctico y conectar a los jóvenes con expertos y líderes de opinión de diversos campos académicos y profesionales.",
        prog_5_extra: "Nuestros webinars cubren una amplia variedad de temas, desde habilidades de estudio y métodos de investigación hasta planificación de carrera y desarrollo personal.",
        prog_6_title: "Formación en liderazgo y desarrollo personal",
        prog_6_desc: "AMYLI ofrece formación en liderazgo y desarrollo personal que equipa a los jóvenes con las habilidades esenciales para liderar equipos, comunicarse eficazmente y tomar iniciativa en entornos académicos, profesionales y comunitarios.",
        prog_6_extra: "Nuestras sesiones de formación se centran en habilidades prácticas como hablar en público, resolución de conflictos, gestión del tiempo e inteligencia emocional.",

        explore_title: "Recursos y <em>oportunidades.</em>",
        explore_desc: "Descubre nuestras plataformas digitales, recursos de aprendizaje y cómo contribuimos a los objetivos globales.",
        platform_p1: "AMYLI tiene como objetivo desarrollar una plataforma digital que haga más accesibles y coordinados la mentoría, el aprendizaje, el desarrollo de la investigación y el crecimiento personal.",
        platform_p2: "La plataforma propuesta reunirá perfiles de participantes, emparejamiento con mentores, planes de desarrollo personalizados, recursos educativos, apoyo a la investigación y seguimiento del progreso. Este centro centralizado permitirá a los usuarios seguir su crecimiento, conectarse con las personas adecuadas y acceder a materiales adaptados a sus necesidades, independientemente de su ubicación geográfica.",
        stories_desc: "Explora los temas de aprendizaje en el corazón del trabajo de AMYLI. Esta sección presentará artículos, historias, guías y recursos educativos aprobados a medida que estén disponibles.",
        stories_extra: "Creemos en el acceso abierto al conocimiento. Aquí encontrarás una biblioteca creciente de materiales que cubren temas desde estrategias de estudio hasta preparación profesional."
    },

    ar: {
        meta_title: "AMYLI | تعلّم. انمُ. تواصل.",
        skip_link: "تخطَّ إلى المحتوى",
        announcement_text: "تعلّم. انمُ. تواصل.",
        announcement_link: "كن جزءًا من الرحلة ↗",
        brand_subtitle: "مبادرة الإرشاد الأكاديمي وقيادة الشباب",
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_about_who: "من نحن",
        nav_about_mission: "الرسالة والرؤية",
        nav_about_values: "قيمنا الأساسية",
        nav_about_journey: "مسار تطورنا",
        nav_about_team: "فريقنا",
        nav_programmes: "البرامج",
        nav_explore: "استكشف",
        nav_get_involved: "شارك",
        nav_contact: "اتصل بنا",
        nav_all_programs: "جميع البرامج",
        nav_all_explore: "جميع الموارد",
        nav_exp_platform: "المنصة الرقمية",
        nav_exp_stories: "موارد التعلم",
        nav_exp_impact: "المساهمة في الأهداف العالمية",

        hero_eyebrow: "الإرشاد الأكاديمي وقيادة الشباب",
        hero_title: "نمِّ العقول.<br><em>اصنع المستقبل.</em>",
        hero_desc: "نبني جيلاً من القادة الشباب الواعين والواثقين والمسؤولين اجتماعيًا.",
        hero_btn_discover: "اكتشف AMYLI ↗",
        hero_btn_programmes: "استكشف برامجنا",
        hero_label: "تعلّم. انمُ. تواصل.",

        about_logo_text: "تعلّم. انمُ. تواصل.",
        about_kicker: "من نحن",
        about_title: "نبني قادة واعين وواثقين و<em>مسؤولين.</em>",
        about_p1: "AMYLI (مبادرة الإرشاد الأكاديمي وقيادة الشباب) مبادرة شبابية غير ربحية وغير سياسية، تهدف إلى تمكين الطلاب والشباب المهنيين والباحثين الطموحين والقادة الناشئين من خلال الإرشاد الأكاديمي والتعليم والتطوير الشخصي ودعم البحث والتدريب على القيادة والمشاركة المجتمعية.",
        about_p2: "نؤمن بأن كل شاب يستحق الوصول إلى التوجيه والفرص والمعرفة وشبكات الدعم التي تمكّنه من تحقيق إمكاناته. من خلال الإرشاد والبرامج التعليمية والندوات وورش العمل والأنشطة البحثية والشراكات التعاونية، تساعد AMYLI الشباب على التنقل في الحياة الأكاديمية، وتطوير المهارات العملية، وبناء علاقات هادفة، والاستعداد لمستقبل مهني وشخصي ناجح.",
        about_history_title: "قصتنا",
        about_history_intro: "أسس AMYLI <strong>محمد ألفا جالو</strong>، الذي ألهمته تجربته الخاصة كطالب شاب يواجه تحديات الحياة الأكاديمية والتطوير المهني.",
        about_history_vision: "ما بدأ كرؤية شخصية نما ليصبح مبادرة تعاونية تجمع الطلاب والمعلمين والباحثين والمهنيين من خلفيات متنوعة.",
        about_link: "اكتشف رسالتنا ↗",

        mission_kicker: "رسالتنا",
        mission_title: "تمكين الناس من خلال التعلم.",
        mission_desc: "تمكين الطلاب والشباب المهنيين من خلال الإرشاد الأكاديمي الميسّر والتعليم وتطوير البحث والتدريب على القيادة والمشاركة المجتمعية.",
        vision_kicker: "رؤيتنا",
        vision_title: "جيل مستعد للقيادة.",
        vision_desc: "بناء جيل من الشباب المهنيين الأقوياء أكاديميًا والمسؤولين اجتماعيًا والمنفتحين دوليًا والواثقين.",

        values_kicker: "ما يوجهنا",
        values_title: "قيمنا <em>الأساسية.</em>",
        values_desc: "تشكّل قيمنا طريقة تعلمنا وعملنا معًا وخدمتنا للمجتمعات ودعمنا للجيل القادم.",
        value_1_title: "التميز الأكاديمي",
        value_1_desc: "تعزيز التعلم المستمر والنمو الفكري وتطوير المعرفة والسعي إلى معايير أكاديمية ومهنية عالية.",
        value_2_title: "الإرشاد والدعم المتبادل",
        value_2_desc: "تشجيع تبادل المعرفة والتوجيه والتعلم بين الأقران والعلاقات الهادفة التي تدعم التطوير الشخصي والأكاديمي والمهني.",
        value_3_title: "تمكين الشباب",
        value_3_desc: "تزويد الشباب بالمعرفة والمهارات والثقة والفرص ليصبحوا أفرادًا مستقلين وقادرين ومؤثرين.",
        value_4_title: "الشمول وتكافؤ الفرص",
        value_4_desc: "خلق بيئة شاملة يتمتع فيها الجميع، بغض النظر عن الخلفية أو الجنسية أو الجنس أو الحالة الاجتماعية والاقتصادية، بفرص متكافئة للمشاركة.",
        value_5_title: "القيادة والمسؤولية",
        value_5_desc: "تطوير قادة أخلاقيين وطموحين ومسؤولين يبادرون ويتخذون قرارات مستنيرة ويساهمون بشكل إيجابي في المجتمع.",
        value_6_title: "البحث والابتكار",
        value_6_desc: "تشجيع البحث العلمي والتفكير النقدي والإبداع والحلول القائمة على الأدلة والنهج المبتكرة لمواجهة التحديات المجتمعية.",
        value_7_title: "التطوع وخدمة المجتمع",
        value_7_desc: "تعزيز ثقافة الخدمة غير الأنانية والمشاركة المدنية والتعاطف والمشاركة الفعالة في تنمية المجتمع.",
        value_8_title: "النزاهة والاحترام",
        value_8_desc: "التمسك بالصدق والشفافية والمساءلة والكرامة والاحترام المتبادل في جميع العلاقات والأنشطة.",
        value_9_title: "الأخلاق المهنية والتفاهم بين الثقافات",
        value_9_desc: "تعزيز السلوك المهني والمعايير الأخلاقية والوعي الثقافي والتفاهم المتبادل واحترام التنوع.",
        value_10_title: "الشراكة والتعاون الدولي",
        value_10_desc: "بناء شراكات مستدامة وشبكات متعددة الثقافات تشجع التعاون وتبادل المعرفة والفرص المشتركة والتنمية الدولية.",

        programs_kicker: "برامجنا",
        programs_title: "تحويل الإمكانات إلى <em>تقدم.</em>",
        programs_desc: "نربط الشباب بالمعرفة والتوجيه والمهارات وشبكات الدعم.",
        prog_1_title: "الإرشاد الأكاديمي",
        prog_1_summary: "ربط الطلاب بمرشدين ذوي خبرة للتوجيه الأكاديمي.",
        prog_2_title: "تكيف الطلاب",
        prog_2_summary: "مساعدة الطلاب على التنقل في الحياة الجامعية والبيئات الجديدة.",
        prog_3_title: "الصحة والعافية",
        prog_3_summary: "تعزيز الصحة النفسية وإدارة التوتر والعادات الصحية.",
        read_more: "اقرأ المزيد ↗",
        view_all_programs: "عرض جميع البرامج",

        journey_kicker: "مسار تطور AMYLI",
        journey_title: "من التعلم إلى <em>القيادة.</em>",
        journey_desc: "يعتمد نهجنا في تنمية الشباب على ست مراحل مترابطة.",
        journey_1_title: "التكيف",
        journey_1_desc: "فهم البيئات الجديدة وتجاوز التحديات وتطوير الثقة للمشاركة في المجتمعات الأكاديمية والاجتماعية.",
        journey_2_title: "التعلم",
        journey_2_desc: "اكتساب المعرفة وتعزيز المهارات الأكاديمية وتبني التطوير الشخصي والمهني المستمر.",
        journey_3_title: "التواصل",
        journey_3_desc: "بناء علاقات هادفة مع المرشدين والأقران والمعلمين والباحثين والشبكات المهنية.",
        journey_4_title: "القيادة",
        journey_4_desc: "تطوير المبادرة والتواصل والعمل الجماعي واتخاذ القرار والقيادة المسؤولة.",
        journey_5_title: "الخدمة",
        journey_5_desc: "تطبيق المعرفة والمهارات من خلال التطوع والمشاركة المجتمعية والأنشطة التي تفيد الآخرين.",
        journey_6_title: "الإرشاد",
        journey_6_desc: "مشاركة الخبرة ودعم الآخرين والمساهمة في ثقافة مستدامة من التوجيه والتعلم والنمو المتبادل.",

        sdg_kicker: "مجالات مساهمتنا",
        sdg_title: "نتعلم اليوم.<br><em>نساهم غدًا.</em>",
        sdg_desc: "تتوافق أنشطة AMYLI مع عدة أهداف عالمية للأمم المتحدة.",
        sdg_num_4: "الهدف العالمي 04",
        sdg_4_title: "التعليم الجيد",
        sdg_4_desc: "دعم التعلم الشامل والتطوير الأكاديمي والإرشاد وفرص التعلم مدى الحياة.",
        sdg_num_8: "الهدف العالمي 08",
        sdg_8_title: "العمل اللائق والنمو الاقتصادي",
        sdg_8_desc: "تعزيز قابلية التوظيف والاستعداد المهني والمهارات المهنية وقيادة الشباب.",
        sdg_num_10: "الهدف العالمي 10",
        sdg_10_title: "الحد من أوجه عدم المساواة",
        sdg_10_desc: "تعزيز الوصول الشامل إلى الإرشاد والموارد التعليمية وفرص التطوير الشخصي.",
        sdg_num_16: "الهدف العالمي 16",
        sdg_16_title: "السلام والعدل والمؤسسات القوية",
        sdg_16_desc: "تشجيع القيادة المسؤولة والمساءلة والسلوك الأخلاقي والمشاركة المدنية البناءة.",
        sdg_num_17: "الهدف العالمي 17",
        sdg_17_title: "الشراكات لتحقيق الأهداف",
        sdg_17_desc: "تطوير التعاون بين المؤسسات التعليمية والمجتمع المدني والمجتمعات المهنية ومنظمات الشباب.",
        sdg_num_3: "الهدف العالمي 03",
        sdg_3_title: "الصحة الجيدة والرفاه",
        sdg_3_desc: "تعزيز الوعي الصحي والرفاه النفسي وإدارة التوتر وأنماط الحياة الصحية.",
        sdg_extra: "من خلال مواءمة عملنا مع هذه الأهداف العالمية، نضمن أن إجراءاتنا المحلية تساهم في تأثير أوسع ومستدام.",

        team_kicker: "الأشخاص وراء الرسالة",
        team_title: "الأشخاص يصنعون <em>الرسالة.</em>",
        team_desc: "تعرّف على الأشخاص الذين يساعدون في دفع عمل AMYLI.",
        team_note: "يجب نشر معلومات الفريق الموثقة فقط.",
        team_view_profile: "عرض الملف",
        team_modal_close: "إغلاق الملف",
        team_linkedin: "LinkedIn",
        team_x: "X",
        label_competencies: "الكفاءات",
        label_experience: "الخبرة",
        team_more_link: "تعرّف على فريق التنفيذ →",
        implementation_team_title: "فريق التنفيذ",
        implementation_executive_title: "الفريق التنفيذي",
        implementation_members_title: "أعضاء التنفيذ",
        implementation_team_desc: "تعرّف على فريق AMYLI الكامل، بما في ذلك القادة التنفيذيون وأعضاء التنفيذ.",
        implementation_close: "إغلاق",

        involved_kicker: "انضم إلى الرسالة",
        involved_title: "هناك مكان <em>للجميع.</em>",
        involved_desc: "سواء كنت ترغب في التعلم أو القيادة أو رد الجميل، يمكنك إحداث فرق مع AMYLI.",
        involved_volunteer_title: "التطوع والإرشاد",
        involved_volunteer_desc: "شارك خبرتك أو وجّه طالبًا أو ساعدنا في تنظيم الفعاليات.",
        involved_volunteer_btn: "تطوّع معنا",
        involved_partner_title: "كن شريكًا",
        involved_partner_desc: "نتعاون مع الجامعات والمجتمع المدني والمنظمات المهنية.",
        involved_partner_btn: "استكشف الشراكات",
        involved_donate_title: "ادعم عملنا",
        involved_donate_desc: "مساهمتك المالية تساعدنا في الحفاظ على إمكانية الوصول إلى برامجنا التعليمية.",
        involved_donate_btn: "تبرع أو ادعم",

        faq_kicker: "الأسئلة الشائعة",
        faq_title: "أسئلتك، <em>مجابة.</em>",
        faq_desc: "اعثر على إجابات للأسئلة الأكثر شيوعًا حول AMYLI.",
        faq_q1: "من يمكنه أن يصبح عضوًا في AMYLI؟",
        faq_a1: "ترحب AMYLI بالشباب المهتمين بالتطوير الأكاديمي والإرشاد والقيادة والبحث والتطوع والنمو الشخصي.",
        faq_q2: "هل AMYLI للطلاب الدوليين فقط؟",
        faq_a2: "لا. رغم أن الطلاب الدوليين فئة مستهدفة مهمة، فإن AMYLI ترحب بالشباب من جميع الخلفيات.",
        faq_q3: "هل AMYLI منظمة غير ربحية وغير سياسية؟",
        faq_a3: "نعم. AMYLI مبادرة تطوعية غير سياسية وغير تجارية وذات توجه اجتماعي.",
        faq_q4: "كيف يمكنني المشاركة في AMYLI؟",
        faq_a4: "يمكنك المشاركة عبر التطوع أو العمل كمرشد أو المشاركة في برامجنا أو الشراكة معنا أو دعم عملنا.",

        contact_kicker: "تواصل معنا",
        contact_title: "لنبدأ <br><em>محادثة.</em>",
        contact_desc: "هل لديك سؤال حول الإرشاد أو البحث أو التطوع أو الأنشطة التعليمية أو شراكة محتملة؟ تواصل مع AMYLI.",
        contact_email_title: "راسلنا",
        contact_phone_title: "اتصل بنا",
        contact_social_title: "تابع AMYLI",
        form_title: "أرسل لنا رسالة",
        form_desc: "أكمل النموذج أدناه لإرسال رسالتك مباشرة إلى AMYLI.",
        form_name: "اسمك",
        form_email: "بريدك الإلكتروني",
        form_topic: "الموضوع",
        form_topic_placeholder: "اختر موضوعًا",
        form_topic_general: "استفسار عام",
        form_topic_mentorship: "الإرشاد",
        form_topic_volunteering: "التطوع",
        form_topic_partnership: "الشراكة",
        form_topic_donation: "التبرع",
        form_message: "الرسالة",
        form_submit: "أرسل ↗",
        form_status: "سنرد على البريد الإلكتروني الذي تقدمه.",
        form_status_success: "شكرًا! تم إرسال رسالتك.",
        form_status_error: "عذرًا، حدث خطأ ما. حاول مرة أخرى أو راسلنا مباشرة.",
        form_status_mailto: "جارٍ فتح برنامج البريد...",
        form_status_invalid: "يرجى التحقق من الاسم والبريد الإلكتروني والرسالة قبل الإرسال.",
        form_placeholder_name: "أدخل اسمك",
        form_placeholder_email: "أدخل بريدك الإلكتروني",
        form_placeholder_message: "اكتب رسالتك...",

        footer_desc: "تعلّم. انمُ. تواصل. تمكين الشباب من تحويل إمكاناتهم إلى تقدم هادف.",
        footer_explore: "استكشف",
        footer_about: "عن AMYLI",
        footer_programmes: "برامجنا",
        footer_get_involved: "شارك",
        footer_rights: "جميع الحقوق محفوظة.",
        footer_back_top: "العودة إلى الأعلى ↑",

        prog_1_desc: "تربط AMYLI الطلاب والشباب المهنيين بمرشدين ذوي خبرة وباحثين ومعلمين وأفراد مؤهلين آخرين يمكنهم تقديم التوجيه بناءً على اهتمامات المشاركين وأهدافهم واحتياجاتهم التنموية.",
        prog_1_extra: "يقوم نموذج الإرشاد لدينا على الثقة والاستمرارية والاحترام المتبادل.",
        prog_2_desc: "قد يكون بدء الجامعة أو الدراسة في بلد جديد انتقالًا مهمًا. تساعد AMYLI الطلاب على فهم التوقعات الأكاديمية بشكل أفضل، والتنقل في الحياة الجامعية، وبناء العلاقات الاجتماعية، وتطوير الثقة للمشاركة بنشاط في مجتمعاتهم التعليمية.",
        prog_2_extra: "نقدم دعمًا عمليًا للطلاب الدوليين ولمن يدخلون التعليم العالي لأول مرة.",
        prog_3_desc: "ندرك أن النجاح الأكاديمي والنمو الشخصي مرتبطان ارتباطًا وثيقًا بالصحة الجسدية والرفاه النفسي والمرونة العاطفية والعادات اليومية الصحية.",
        prog_3_extra: "تشمل مبادرات العافية لدينا ندوات يقدمها خبراء وجلسات يقظة وموارد لإدارة الضغط الأكاديمي.",
        prog_4_title: "تطوير البحث",
        prog_4_desc: "تشجع AMYLI الشباب على تطوير اهتماماتهم البحثية وتعزيز مهارات الكتابة الأكاديمية والمشاركة في الأنشطة العلمية والفكرية.",
        prog_4_extra: "نقدم ورش عمل حول منهجيات البحث والنزاهة الأكاديمية والنشر.",
        prog_5_title: "الندوات والندوات التعليمية",
        prog_5_desc: "تنظم AMYLI ندوات وندوات تعليمية تهدف إلى توسيع الآفاق وبناء المعرفة العملية وربط الشباب بالخبراء وقادة الفكر من مختلف المجالات الأكاديمية والمهنية.",
        prog_5_extra: "تغطي ندواتنا مجموعة واسعة من الموضوعات، من مهارات الدراسة وطرق البحث إلى التخطيط الوظيفي والتطوير الشخصي.",
        prog_6_title: "التدريب على القيادة والتطوير الشخصي",
        prog_6_desc: "تقدم AMYLI تدريبًا على القيادة والتطوير الشخصي يزود الشباب بالمهارات الأساسية اللازمة لقيادة الفرق والتواصل بفعالية والمبادرة في البيئات الأكاديمية والمهنية والمجتمعية.",
        prog_6_extra: "تركز جلسات التدريب لدينا على مهارات عملية مثل التحدث أمام الجمهور وحل النزاعات وإدارة الوقت والذكاء العاطفي.",

        explore_title: "الموارد و<em>الفرص.</em>",
        explore_desc: "اكتشف منصاتنا الرقمية وموارد التعلم وكيف نساهم في الأهداف العالمية.",
        platform_p1: "تهدف AMYLI إلى تطوير منصة رقمية تجعل الإرشاد والتعلم وتطوير البحث والنمو الشخصي أكثر سهولة وتنسيقًا.",
        platform_p2: "ستجمع المنصة المقترحة ملفات المشاركين ومطابقة المرشدين وخطط التطوير الشخصية والموارد التعليمية ودعم البحث ومراقبة التقدم. سيتيح هذا المركز الموحد للمستخدمين تتبع نموهم والتواصل مع الأشخاص المناسبين والوصول إلى مواد مصممة خصيصًا لاحتياجاتهم، بغض النظر عن موقعهم الجغرافي.",
        stories_desc: "استكشف موضوعات التعلم في قلب عمل AMYLI. ستعرض هذه المساحة مقالات وقصصًا وأدلة وموارد تعليمية معتمدة عند توفرها.",
        stories_extra: "نؤمن بالوصول المفتوح إلى المعرفة. ستجد هنا مكتبة متنامية من المواد التي تغطي موضوعات من استراتيجيات الدراسة إلى الاستعداد المهني."
    }
};

/* ==========================================================================
   LANGUAGE
   ========================================================================== */
let currentLanguage = "en";

function initializeLanguage() {
    const buttons = document.querySelectorAll(".language-button");
    if (!buttons.length) return;

    const savedLang = safeStorageGet("amyli-language", "");
    const browserLang = (navigator.language || "en").slice(0, 2);
    const allowed = ["en", "ru", "fr", "es", "ar"];
    const initial = allowed.includes(savedLang)
        ? savedLang
        : (allowed.includes(browserLang) ? browserLang : "en");

    applyLanguage(initial);

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            applyLanguage(btn.dataset.language);
        });
    });
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = "en";
    currentLanguage = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.meta_title || translations.en.meta_title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        const value = dict[key] !== undefined ? dict[key] : translations.en[key];
        if (typeof value === "string") {
            el.innerHTML = value;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.dataset.i18nPlaceholder;
        const value = dict[key] !== undefined ? dict[key] : translations.en[key];
        if (typeof value === "string") {
            el.setAttribute("placeholder", value);
        }
    });

    document.querySelectorAll(".language-button").forEach((btn) => {
        const active = btn.dataset.language === lang;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
    });

    safeStorageSet("amyli-language", lang);

    renderTeam(lang);
    closeProfileModal();
    closeImplementationModal();
}

/* ==========================================================================
   TEAM
   ========================================================================== */
const teamMembers = [
    {
        name: "Mohammed Alpha Jalloh",
        photo: "assets/images/mohammed-alpha-jalloh.jpeg",
        executive: true,
        linkedin: "https://www.linkedin.com/in/mohamed-alpha-jalloh-58b07a282/",
        x: "",
        xHandle: "",
        shortRole: {
            en: "CEO, Founder & Project Lead",
            ru: "CEO, основатель и руководитель проекта",
            fr: "CEO, fondateur et chef de projet",
            es: "CEO, fundador y líder del proyecto",
            ar: "الرئيس التنفيذي والمؤسس وقائد المشروع"
        },
        fullRole: {
            en: "CEO, Founder & Project Lead",
            ru: "CEO, основатель и руководитель проекта",
            fr: "CEO, fondateur et chef de projet",
            es: "CEO, fundador y líder del proyecto",
            ar: "الرئيس التنفيذي والمؤسس وقائد المشروع"
        },
        bio: {
            en: "M.D., PhD Researcher (program code 3.2.3) and Founder of AMYLI.",
            ru: "Доктор медицины, PhD-исследователь (код программы 3.2.3) и основатель AMYLI.",
            fr: "M.D., chercheur en doctorat (code du programme 3.2.3) et fondateur d’AMYLI.",
            es: "M.D., investigador de doctorado (código de programa 3.2.3) y fundador de AMYLI.",
            ar: "طبيب، باحث دكتوراه (رمز البرنامج 3.2.3) ومؤسس AMYLI."
        },
        competencies: {
            en: "Medical education; Russian–English interpreter; AI in Python; website developer; public figure; international education and professional development; youth leadership; academic mentoring; research activity; volunteering; work with international students; student self-government; intercultural communication.",
            ru: "Медицинское образование; переводчик русского и английского; ИИ на Python; веб-разработчик; публичная деятельность; международное образование и профессиональное развитие; молодёжное лидерство; академическое наставничество; исследовательская деятельность; волонтёрство; работа с иностранными студентами; студенческое самоуправление; межкультурная коммуникация.",
            fr: "Éducation médicale ; interprète russe–anglais ; IA en Python ; développeur web ; figure publique ; éducation internationale et développement professionnel ; leadership des jeunes ; mentorat académique ; activité de recherche ; bénévolat ; travail avec des étudiants internationaux ; autogouvernance étudiante ; communication interculturelle.",
            es: "Educación médica; intérprete ruso–inglés; IA en Python; desarrollador web; figura pública; educación internacional y desarrollo profesional; liderazgo juvenil; mentoría académica; actividad de investigación; voluntariado; trabajo con estudiantes internacionales; autogobierno estudiantil; comunicación intercultural.",
            ar: "التعليم الطبي؛ الترجمة بين الروسية والإنجليزية؛ الذكاء الاصطناعي بلغة Python؛ تطوير المواقع؛ شخصية عامة؛ التعليم الدولي والتطوير المهني؛ قيادة الشباب؛ الإرشاد الأكاديمي؛ النشاط البحثي؛ التطوع؛ العمل مع الطلاب الدوليين؛ الحكم الطلابي الذاتي؛ التواصل بين الثقافات."
        },
        experience: {
            en: "6+",
            ru: "6+",
            fr: "6+",
            es: "6+",
            ar: "+6"
        }
    },
    {
        name: "Deborah N. Manga",
        photo: "assets/images/deborah-n-manga.jpg",
        executive: true,
        linkedin: "https://tz.linkedin.com/in/deborahnin",
        linkedinHandle: "deborahnin",
        x: "",
        xHandle: "",
        shortRole: {
            en: "Project Coordinator",
            ru: "Координатор проекта",
            fr: "Coordinatrice de projet",
            es: "Coordinadora de proyecto",
            ar: "منسقة المشروع"
        },
        fullRole: {
            en: "Project Coordinator • Resident Physician, Anesthesiology & Intensive Care • Head of Clinical Operations",
            ru: "Координатор проекта • Врач-резидент по анестезиологии и интенсивной терапии • Руководитель клинических операций",
            fr: "Coordinatrice de projet • Médecin résident en anesthésie-réanimation • Responsable des opérations cliniques",
            es: "Coordinadora de proyecto • Médica residente en anestesiología y cuidados intensivos • Jefa de operaciones clínicas",
            ar: "منسقة المشروع • طبيبة مقيمة في التخدير والعناية المركزة • رئيسة العمليات السريرية"
        },
        bio: {
            en: "Resident physician in anesthesiology and intensive care, leading clinical operations and international medical initiatives.",
            ru: "Врач-резидент по анестезиологии и интенсивной терапии, руководит клиническими операциями и международными медицинскими инициативами.",
            fr: "Médecin résident en anesthésie-réanimation, responsable des opérations cliniques et des initiatives médicales internationales.",
            es: "Médica residente en anestesiología y cuidados intensivos, líder de operaciones clínicas e iniciativas médicas internacionales.",
            ar: "طبيبة مقيمة في التخدير والعناية المركزة، تقود العمليات السريرية والمبادرات الطبية الدولية."
        },
        competencies: {
            en: "Medical education and clinical practice; anesthesiology and intensive care; clinical process management; academic and career mentoring; preventive medicine and health coaching; first aid, BLS/ACLS, and medical training; organization of medical and educational events; communication in multicultural environments.",
            ru: "Медицинское образование и клиническая практика; анестезиология и интенсивная терапия; управление клиническими процессами; академическое и карьерное наставничество; профилактическая медицина и коучинг здоровья; первая помощь, BLS/ACLS и медицинское обучение; организация медицинских и образовательных мероприятий; коммуникация в мультикультурной среде.",
            fr: "Éducation médicale et pratique clinique ; anesthésie-réanimation ; gestion des processus cliniques ; mentorat académique et professionnel ; médecine préventive et coaching santé ; premiers secours, BLS/ACLS et formation médicale ; organisation d’événements médicaux et éducatifs ; communication en environnement multiculturel.",
            es: "Educación médica y práctica clínica; anestesiología y cuidados intensivos; gestión de procesos clínicos; mentoría académica y profesional; medicina preventiva y coaching de salud; primeros auxilios, BLS/ACLS y formación médica; organización de eventos médicos y educativos; comunicación en entornos multiculturales.",
            ar: "التعليم الطبي والممارسة السريرية؛ التخدير والعناية المركزة؛ إدارة العمليات السريرية؛ الإرشاد الأكاديمي والمهني؛ الطب الوقائي وتدريب الصحة؛ الإسعافات الأولية وBLS/ACLS والتدريب الطبي؛ تنظيم الفعاليات الطبية والتعليمية؛ التواصل في بيئات متعددة الثقافات."
        },
        experience: {
            en: "3+",
            ru: "3+",
            fr: "3+",
            es: "3+",
            ar: "+3"
        }
    },
    {
        name: "Jibrin Muhammad Usman",
        photo: "assets/images/jibrin-muhammad-usman.jpeg",
        executive: true,
        linkedin: "",
        x: "https://x.com/DrMuhammadTaura",
        xHandle: "@DrMuhammadTaura",
        shortRole: {
            en: "Project Coordinator",
            ru: "Координатор проекта",
            fr: "Coordinateur de projet",
            es: "Coordinador de proyecto",
            ar: "منسق المشروع"
        },
        fullRole: {
            en: "Project Coordinator • Medical Student / Researcher / Public Health Advocate",
            ru: "Координатор проекта • Студент-медик / исследователь / защитник общественного здоровья",
            fr: "Coordinateur de projet • Étudiant en médecine / chercheur / défenseur de la santé publique",
            es: "Coordinador de proyecto • Estudiante de medicina / investigador / defensor de la salud pública",
            ar: "منسق المشروع • طالب طب / باحث / مدافع عن الصحة العامة"
        },
        bio: {
            en: "Medical student / Researcher / Public Health Advocate.",
            ru: "Студент-медик / исследователь / защитник общественного здоровья.",
            fr: "Étudiant en médecine / chercheur / défenseur de la santé publique.",
            es: "Estudiante de medicina / investigador / defensor de la salud pública.",
            ar: "طالب طب / باحث / مدافع عن الصحة العامة."
        },
        competencies: {
            en: "Medical education (RUDN University, General Medicine); research activity (public health, comparative analysis Russia–Nigeria); international education and intercultural communication; public health and hygiene; youth leadership and conference organization; volunteering and social responsibility; academic mentoring; work with international students and organizations.",
            ru: "Медицинское образование (РУДН, лечебное дело); исследовательская деятельность (общественное здравоохранение, сравнительный анализ Россия–Нигерия); международное образование и межкультурная коммуникация; общественное здоровье и гигиена; молодёжное лидерство и организация конференций; волонтёрство и социальная ответственность; академическое наставничество; работа с иностранными студентами и организациями.",
            fr: "Éducation médicale (Université RUDN, médecine générale) ; activité de recherche (santé publique, analyse comparative Russie–Nigéria) ; éducation internationale et communication interculturelle ; santé publique et hygiène ; leadership des jeunes et organisation de conférences ; bénévolat et responsabilité sociale ; mentorat académique ; travail avec des étudiants et organisations internationaux.",
            es: "Educación médica (Universidad RUDN, Medicina General); actividad de investigación (salud pública, análisis comparativo Rusia–Nigeria); educación internacional y comunicación intercultural; salud pública e higiene; liderazgo juvenil y organización de conferencias; voluntariado y responsabilidad social; mentoría académica; trabajo con estudiantes y organizaciones internacionales.",
            ar: "التعليم الطبي (جامعة RUDN، الطب العام)؛ النشاط البحثي (الصحة العامة، تحليل مقارن روسيا–نيجيريا)؛ التعليم الدولي والتواصل بين الثقافات؛ الصحة العامة والنظافة؛ قيادة الشباب وتنظيم المؤتمرات؛ التطوع والمسؤولية الاجتماعية؛ الإرشاد الأكاديمي؛ العمل مع الطلاب والمنظمات الدولية."
        },
        experience: {
            en: "3+",
            ru: "3+",
            fr: "3+",
            es: "3+",
            ar: "+3"
        }
    },
    {
        name: "Ede Maduabuchi Daniel",
        photo: "assets/images/ede-maduabuchi-daniel.jpeg",
        linkedin: "https://www.linkedin.com/in/maduabuchi-daniel-ede-8489485a/",
        x: "",
        xHandle: "",
        shortRole: {
            en: "Advisor",
            ru: "Советник",
            fr: "Conseiller",
            es: "Asesor",
            ar: "مستشار"
        },
        fullRole: {
            en: "Advisor",
            ru: "Советник",
            fr: "Conseiller",
            es: "Asesor",
            ar: "مستشار"
        },
        bio: {
            en: "Provides strategic advice, organizational development support, and partnership guidance to AMYLI.",
            ru: "Оказывает стратегические консультации, поддержку организационного развития и сопровождение партнёрств для AMYLI.",
            fr: "Apporte des conseils stratégiques, un soutien au développement organisationnel et un accompagnement des partenariats à AMYLI.",
            es: "Brinda asesoramiento estratégico, apoyo al desarrollo organizacional y orientación sobre alianzas a AMYLI.",
            ar: "يقدم المشورة الاستراتيجية ودعم التطوير المؤسسي والتوجيه في الشراكات لـ AMYLI."
        },
        competencies: {
            en: "",
            ru: "",
            fr: "",
            es: "",
            ar: ""
        },
        experience: {
            en: "",
            ru: "",
            fr: "",
            es: "",
            ar: ""
        }
    },
    {
        name: "Deogracia Olweny",
        photo: "assets/images/deogracia-olweny.jpeg",
        linkedin: "https://www.linkedin.com/in/deogracia-olweny",
        x: "",
        xHandle: "",
        shortRole: {
            en: "Acting Secretary",
            ru: "И.о. секретаря",
            fr: "Secrétaire par intérim",
            es: "Secretario interino",
            ar: "أمين بالإنابة"
        },
        fullRole: {
            en: "Acting Secretary",
            ru: "И.о. секретаря",
            fr: "Secrétaire par intérim",
            es: "Secretario interino",
            ar: "أمين بالإنابة"
        },
        bio: {
            en: "Supports governance, documentation, scheduling, and team coordination.",
            ru: "Поддерживает управление, документацию, планирование и координацию команды.",
            fr: "Assure le soutien à la gouvernance, à la documentation, à la planification et à la coordination de l’équipe.",
            es: "Apoya la gobernanza, la documentación, la programación y la coordinación del equipo.",
            ar: "يدعم الحوكمة والتوثيق والجدولة وتنسيق الفريق."
        },
        competencies: {
            en: "",
            ru: "",
            fr: "",
            es: "",
            ar: ""
        },
        experience: {
            en: "",
            ru: "",
            fr: "",
            es: "",
            ar: ""
        }
    }
];

function initializeTeam() {
    const row = document.getElementById("teamRow");
    const prevBtn = document.getElementById("teamPrevBtn");
    const nextBtn = document.getElementById("teamNextBtn");
    const moreBtn = document.getElementById("teamMoreBtn");

    if (!row) return;

    renderTeam(currentLanguage);

    if (prevBtn && nextBtn) {
        const scrollAmount = 300;

        prevBtn.addEventListener("click", () => {
            row.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        });

        nextBtn.addEventListener("click", () => {
            row.scrollBy({ left: scrollAmount, behavior: "smooth" });
        });

        const updateButtons = () => {
            const maxScroll = row.scrollWidth - row.clientWidth;
            const noOverflow = maxScroll <= 2;

            row.classList.toggle("is-centered", noOverflow);
            if (row.parentElement) {
                row.parentElement.classList.toggle("is-centered", noOverflow);
            }

            prevBtn.disabled = row.scrollLeft <= 2;
            nextBtn.disabled = row.scrollLeft >= maxScroll - 2;
        };

        row.addEventListener("scroll", updateButtons);
        window.addEventListener("resize", updateButtons);
        updateButtons();
    }

    if (moreBtn) {
        moreBtn.addEventListener("click", () => {
            openImplementationModal(currentLanguage);
        });
    }
}

/* ==========================================================================
   IMPLEMENTATION TEAM MODAL
   ========================================================================== */
let activeImplementationOverlay = null;

function openImplementationModal(lang) {
    const dict = translations[lang] || translations.en;
    closeImplementationModal();

    const overlay = document.createElement("div");
    overlay.className = "implementation-overlay";
    overlay.setAttribute("role", "presentation");

    const renderCard = (member, index) => {
        const role = member.shortRole[lang] || member.shortRole.en;
        return `
            <article class="team-card">
                <img class="team-photo" src="${escapeHTML(member.photo)}" alt="${escapeHTML(member.name)}" loading="lazy"
                     data-member-index="${index}">
                <div class="team-card-content">
                    <h3>${escapeHTML(member.name)}</h3>
                    <p class="team-role">${escapeHTML(role)}</p>
                    <button type="button" class="team-card-cta" data-member-index="${index}">
                        ${escapeHTML(dict.team_view_profile || "View profile")}
                    </button>
                </div>
            </article>
        `;
    };

    const executiveCards = teamMembers
        .map((member, index) => ({ member, index }))
        .filter(({ member }) => member.executive)
        .map(({ member, index }) => renderCard(member, index))
        .join("");

    const memberCards = teamMembers
        .map((member, index) => ({ member, index }))
        .filter(({ member }) => !member.executive)
        .map(({ member, index }) => renderCard(member, index))
        .join("");

    overlay.innerHTML = `
        <div class="implementation-dialog" role="dialog" aria-modal="true" aria-label="${escapeHTML(dict.implementation_team_title || "Implementation Team")}">
            <div class="implementation-header">
                <div>
                    <h2>${escapeHTML(dict.implementation_team_title || "Implementation Team")}</h2>
                    <p>${escapeHTML(dict.implementation_team_desc || "")}</p>
                </div>
                <button class="implementation-close" type="button" aria-label="${escapeHTML(dict.implementation_close || "Close")}">×</button>
            </div>
            <div class="implementation-body">
                <section class="implementation-section">
                    <h3 class="implementation-section-title">${escapeHTML(dict.implementation_executive_title || "Executive Team")}</h3>
                    <div class="implementation-grid">${executiveCards}</div>
                </section>
                <section class="implementation-section">
                    <h3 class="implementation-section-title">${escapeHTML(dict.implementation_members_title || "Implementation members")}</h3>
                    <div class="implementation-grid">${memberCards}</div>
                </section>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);
    activeImplementationOverlay = overlay;

    overlay.querySelectorAll("img.team-photo").forEach((img) => {
        img.addEventListener("error", function () {
            this.onerror = null;
            this.src = "assets/images/amyli-logo.png";
        }, { once: true });
    });

    overlay.querySelectorAll("[data-member-index]").forEach((el) => {
        el.addEventListener("click", () => {
            const index = Number(el.dataset.memberIndex);
            // Keep the implementation modal open behind the profile modal,
            // so closing the profile returns to the implementation screen.
            openProfileModal(index, lang);
        });
    });

    const closeBtn = overlay.querySelector(".implementation-close");
    if (closeBtn) closeBtn.addEventListener("click", closeImplementationModal);

    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) closeImplementationModal();
    });

    document.addEventListener("keydown", handleImplementationEscape);
}
function handleImplementationEscape(event) {
    if (event.key !== "Escape") return;
    // If a profile modal is on top, let its own handler close it first.
    if (activeProfileOverlay) return;
    closeImplementationModal();
}

function closeImplementationModal() {
    if (activeImplementationOverlay) {
        activeImplementationOverlay.remove();
        activeImplementationOverlay = null;
    }
    document.removeEventListener("keydown", handleImplementationEscape);
}

function renderTeam(lang) {
    const row = document.getElementById("teamRow");
    if (!row) return;

    const dict = translations[lang] || translations.en;

    row.innerHTML = teamMembers
        .map((member, index) => ({ member, index }))
        .filter(({ member }) => member.executive)
        .map(({ member, index }) => {
            const role = member.shortRole[lang] || member.shortRole.en;
            return `
                <article class="team-card">
                    <img class="team-photo" src="${escapeHTML(member.photo)}" alt="${escapeHTML(member.name)}" loading="lazy"
                         data-member-index="${index}">
                    <div class="team-card-content">
                        <h3>${escapeHTML(member.name)}</h3>
                        <p class="team-role">${escapeHTML(role)}</p>
                        <button type="button" class="team-card-cta" data-member-index="${index}">
                            ${escapeHTML(dict.team_view_profile || "View profile")}
                        </button>
                    </div>
                </article>
            `;
        }).join("");

    row.querySelectorAll("img.team-photo").forEach((img) => {
        img.addEventListener("error", function () {
            this.onerror = null;
            this.src = "assets/images/amyli-logo.png";
        }, { once: true });
    });

    row.querySelectorAll("[data-member-index]").forEach((el) => {
        el.addEventListener("click", () => {
            openProfileModal(Number(el.dataset.memberIndex), lang);
        });
    });
}

let activeProfileOverlay = null;

function openProfileModal(index, lang) {
    const member = teamMembers[index];
    if (!member) return;

    const dict = translations[lang] || translations.en;
    closeProfileModal();

    const overlay = document.createElement("div");
    overlay.className = "profile-overlay";
    overlay.setAttribute("role", "presentation");

    const safeLinkedIn = sanitizeURL(member.linkedin);
    const safeX = sanitizeURL(member.x);

    const linkedinHandle = member.linkedinHandle
        ? escapeHTML(member.linkedinHandle)
        : (safeLinkedIn ? escapeHTML(safeLinkedIn.split("/").filter(Boolean).pop()) : "");

    const linkedinLink = safeLinkedIn
        ? `<a href="${escapeHTML(safeLinkedIn)}" target="_blank" rel="noopener noreferrer">${escapeHTML(dict.team_linkedin || "LinkedIn")}: ${linkedinHandle} ↗</a>`
        : "";

    const xLink = safeX
        ? `<a href="${escapeHTML(safeX)}" target="_blank" rel="noopener noreferrer">${escapeHTML(dict.team_x || "X")}: ${escapeHTML(member.xHandle || safeX)} ↗</a>`
        : "";

    const bioText = member.bio[lang] || member.bio.en || "";
    const compText = member.competencies[lang] || member.competencies.en || "";
    const expText = member.experience[lang] || member.experience.en || "";
    const fullRole = member.fullRole[lang] || member.fullRole.en || "";

    const competencyBlock = compText
        ? `<li><strong>${escapeHTML(dict.label_competencies || "Competencies")}</strong>${escapeHTML(compText)}</li>`
        : "";

    const experienceBlock = expText
        ? `<li><strong>${escapeHTML(dict.label_experience || "Experience")}</strong>${escapeHTML(expText)}</li>`
        : "";

    overlay.innerHTML = `
        <div class="profile-dialog" role="dialog" aria-modal="true" aria-label="${escapeHTML(member.name)}">
            <button class="profile-dialog-close" type="button" aria-label="${escapeHTML(dict.team_modal_close || "Close")}">×</button>
            <img class="profile-dialog-photo" src="${escapeHTML(member.photo)}" alt="${escapeHTML(member.name)}">
            <div class="profile-dialog-info">
                <h2>${escapeHTML(member.name)}</h2>
                <p class="profile-dialog-role">${escapeHTML(fullRole)}</p>
                <p class="profile-dialog-bio">${escapeHTML(bioText)}</p>
                <ul class="profile-bio-list">
                    ${competencyBlock}
                    ${experienceBlock}
                </ul>
                <div class="profile-dialog-links">
                    ${linkedinLink}
                    ${xLink}
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);
    activeProfileOverlay = overlay;

    const modalImg = overlay.querySelector(".profile-dialog-photo");
    if (modalImg) {
        modalImg.addEventListener("error", function () {
            this.onerror = null;
            this.src = "assets/images/amyli-logo.png";
        }, { once: true });
    }

    const closeBtn = overlay.querySelector(".profile-dialog-close");
    if (closeBtn) closeBtn.addEventListener("click", closeProfileModal);

    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) closeProfileModal();
    });

    document.addEventListener("keydown", handleProfileEscape);
}

function handleProfileEscape(event) {
    if (event.key === "Escape") closeProfileModal();
}

function closeProfileModal() {
    if (activeProfileOverlay) {
        activeProfileOverlay.remove();
        activeProfileOverlay = null;
    }
    document.removeEventListener("keydown", handleProfileEscape);
}

/* ==========================================================================
   CONTACT FORM
   ========================================================================== */
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

function initializeContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    if (!form || !status) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const dict = translations[currentLanguage] || translations.en;
        const fullName = form.querySelector("#fullName")?.value.trim() || "";
        const email = form.querySelector("#email")?.value.trim() || "";
        const topic = form.querySelector("#topic")?.value || "";
        const message = form.querySelector("#message")?.value.trim() || "";

        status.className = "form-status";

        if (fullName.length < 2 || !isValidEmail(email) || !topic || message.length < 5) {
            status.textContent = dict.form_status_invalid || "Please check your name, email, and message before sending.";
            status.classList.add("error");
            return;
        }

        const params = {
            from_name: fullName,
            from_email: email,
            subject: topic,
            message: message
        };

        const hasEmailJs = typeof window.emailjs !== "undefined";
        const configured = !EMAILJS_PUBLIC_KEY.includes("YOUR_") &&
                           !EMAILJS_SERVICE_ID.includes("YOUR_") &&
                           !EMAILJS_TEMPLATE_ID.includes("YOUR_");

        if (hasEmailJs && configured) {
            try {
                emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
                emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
                    .then(() => {
                        status.textContent = dict.form_status_success || "Thank you! Your message has been sent.";
                        status.classList.add("success");
                        form.reset();
                    })
                    .catch(() => {
                        status.textContent = dict.form_status_error || "Sorry, something went wrong.";
                        status.classList.add("error");
                    });
            } catch (err) {
                status.textContent = dict.form_status_error || "Sorry, something went wrong.";
                status.classList.add("error");
            }
        } else {
            const mailto = `mailto:info.amyli26@gmail.com?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(
                message + "\n\n" + fullName + " (" + email + ")"
            )}`;
            window.location.href = mailto;
            status.textContent = dict.form_status_mailto || "Opening your email client...";
            status.classList.add("success");
        }
    });
}

/* ==========================================================================
   INVOLVED BUTTONS
   ========================================================================== */
function initializeInvolvedButtons() {
    const buttons = document.querySelectorAll(".involved-cta");
    if (!buttons.length) return;

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const url = btn.dataset.formUrl;
            const subject = btn.dataset.subject || "";

            if (url && !url.includes("YOUR_GOOGLE_FORM_ID")) {
                window.open(url, "_blank", "noopener,noreferrer");
                return;
            }

            const topicSelect = document.getElementById("topic");
            if (topicSelect && subject) {
                const match = Array.from(topicSelect.options).find(
                    (opt) => opt.value.toLowerCase() === subject.toLowerCase()
                );
                if (match) topicSelect.value = match.value;
            }

            const contactSection = document.getElementById("contact");
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

/* ==========================================================================
   BACK TO TOP
   ========================================================================== */
function initializeBackToTop() {
    const button = document.getElementById("backToTop");
    if (!button) return;

    const toggleVisibility = () => {
        if (window.scrollY > 320) {
            button.classList.add("visible");
        } else {
            button.classList.remove("visible");
        }
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ==========================================================================
   FOOTER YEAR
   ========================================================================== */
function initializeFooterYear() {
    const year = document.getElementById("currentYear");
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }
}