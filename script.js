const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const languageButtons = Array.from(document.querySelectorAll(".lang-btn"));
const heroBgA = document.getElementById("heroBgA");
const heroBgB = document.getElementById("heroBgB");
const slider = document.getElementById("slider");
const slides = slider ? Array.from(slider.querySelectorAll(".slide")) : [];
const counters = Array.from(document.querySelectorAll(".counter"));
const sections = Array.from(document.querySelectorAll(".section, .hero-content > *"));
const chatbotBtn = document.getElementById("chatbot");
const images = Array.from(document.querySelectorAll(".masonry-grid img"));
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox ? lightbox.querySelector("img") : null;
const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

const i18n = {
  fr: {
    nav_services: "Services", nav_about: "À propos", nav_projects: "Projets", nav_gallery: "Galerie", nav_contact: "Contact",
    topline_1: "À votre service 24h/24 et 7j/7 ! - info@gambiaitservices.com",
    topline_2: "Rejoignez-nous au +220 678 30 30",
    get_support: "Obtenir de l'aide", contact_whatsapp: "Contacter WhatsApp",
    hero_pill: "Solutions IT modernes en Gambie", hero_title: "Le partenaire IT de confiance en Gambie",
    hero_subtitle: "Support, infrastructure, croissance digitale et innovation à travers toute la Gambie.",
    stats_clients: "Interventions réalisées", stats_support: "Assistance technique", stats_satisfaction: "Retours positifs",
    services_pill: "Notre expertise", services_title: "Services IT fiables pour entreprises en croissance",
    about_pill: "À propos", about_title: "Basés en Gambie, avec des méthodes professionnelles internationales.",
    about_text_1: "Gambia.IT.Services a été fondée par deux ingénieurs gambiens de la diaspora avec une mission claire : accélérer l’écosystème numérique du pays avec des services IT concrets et à fort impact.",
    about_text_2: "Nous combinons compréhension du marché local et standards internationaux d’exécution pour offrir un support technologique fiable aux entreprises de Banjul, Kanifing, Serrekunda et partout en Gambie.",
    projects_pill: "Études de cas", projects_title: "Résultats concrets pour nos clients en Gambie",
    testimonials_pill: "Témoignages", testimonials_title: "Avis clients vérifiables sur des interventions réelles", testimonials_rating: "4.9 / 5 Note moyenne",
    gallery_pill: "Médiathèque", gallery_title: "Environnements de travail, réseau et digital en Gambie",
    contact_pill: "Contact", contact_title: "Construisons votre prochain cap IT",
    form_name: "Nom", form_email: "Email", form_phone: "Téléphone", form_project: "Projet", form_message: "Message",
    form_name_ph: "Votre nom", form_email_ph: "votre@email.com", form_phone_ph: "+220 ...", form_project_ph: "Titre de votre projet", form_message_ph: "Décrivez votre besoin",
    form_submit: "Envoyer la demande", contact_side_text: "Nous renforçons les entreprises avec une infrastructure fiable et une innovation digitale concrète.",
    footer_tagline: "Nous accélérons les entreprises gambiennes grâce à la technologie.", footer_links: "Liens rapides", footer_social: "Réseaux sociaux",
    mobile_cta: "Support IT immédiat",
    srv1_t: "Support IT 24/7", srv1_d: "Assistance fiable pour incidents, maintenance et supervision proactive.",
    srv2_t: "Réparation informatique", srv2_d: "Diagnostic et réparation rapides des postes fixes et portables.",
    srv3_t: "Installation réseau", srv3_d: "Wi-Fi sécurisé, câblage structuré, routage et connectivité stable.",
    srv4_t: "Conseil IT entreprise", srv4_d: "Stratégie, audit et feuille de route alignés sur vos objectifs.",
    srv5_t: "Solutions cloud", srv5_d: "Migration, sauvegarde et collaboration cloud pour mieux opérer.",
    srv6_t: "Développement web", srv6_d: "Sites performants conçus pour la confiance et la conversion.",
    srv7_t: "Cybersécurité", srv7_d: "Réduction des risques et continuité d'activité avec protections pragmatiques.",
    srv8_t: "Transformation digitale", srv8_d: "Modernisation de bout en bout pour PME prêtes à scaler.",
    tl1: "Création et premiers contrats de support entreprise.", tl2: "Extension cloud, réseaux et cybersécurité.",
    tl3: "Présence nationale dans les zones business clés.", tl4: "Partenaire premium de transformation pour PME et institutions.",
    p1_t: "Professeur Signateh", p1_d: "Remplacement d’un environnement obsolète par une infrastructure sécurisée et performante.",
    p2_t: "Pharmacie Serrekunda", p2_d: "Intervention d’urgence pour rétablir les systèmes critiques sans interruption client.",
    p3_t: "Cabinet architecture Banjul", p3_d: "Mise en place d’outils cloud pour fluidifier collaboration et coordination d’équipe.",
    p4_t: "AGITS UK", p4_d: "Déploiement serveurs et préparation data center avec standards élevés de fiabilité.",
    t1: "\"Équipe très professionnelle. Problème réseau résolu en un temps record.\"", t1a: "- Mariama C., Responsable Retail",
    t2: "\"Ils ont modernisé nos systèmes avec une excellente qualité d’accompagnement.\"", t2a: "- Lamin S., Dirigeant PME",
    t3: "\"Réponse rapide, exécution sérieuse et livraison de qualité. Partenaire fiable.\"", t3a: "- Fatou J., Responsable Opérations"
  },
  en: {
    nav_services: "Services", nav_about: "About", nav_projects: "Projects", nav_gallery: "Gallery", nav_contact: "Contact",
    topline_1: "At your service 24/7! - info@gambiaitservices.com",
    topline_2: "Reach us at +220 678 30 30",
    get_support: "Get Support", contact_whatsapp: "Contact WhatsApp",
    hero_pill: "Modern IT Solutions in The Gambia", hero_title: "Gambia's Trusted IT Partner",
    hero_subtitle: "Support, infrastructure, digital growth and innovation across The Gambia.",
    stats_clients: "Completed Interventions", stats_support: "Technical Assistance", stats_satisfaction: "Positive Feedback",
    services_pill: "Our Expertise", services_title: "Reliable IT Services For Growing Businesses",
    about_pill: "About Us", about_title: "Based in The Gambia with international professional methods.",
    about_text_1: "Gambia.IT.Services was founded by two Gambian diaspora engineers with a clear mission: accelerate the country's digital ecosystem through practical, high-impact IT services.",
    about_text_2: "We combine local market understanding with international execution standards to deliver dependable technology support for companies in Banjul, Kanifing, Serrekunda and across The Gambia.",
    projects_pill: "Case Studies", projects_title: "Concrete Results For Clients Across The Gambia",
    testimonials_pill: "Testimonials", testimonials_title: "Verified client feedback from real interventions", testimonials_rating: "4.9 / 5 Average Rating",
    gallery_pill: "Media", gallery_title: "Workspaces, network and digital business in The Gambia",
    contact_pill: "Contact", contact_title: "Let's Build Your Next IT Milestone",
    form_name: "Name", form_email: "Email", form_phone: "Phone", form_project: "Project", form_message: "Message",
    form_name_ph: "Your name", form_email_ph: "your@email.com", form_phone_ph: "+220 ...", form_project_ph: "Project title", form_message_ph: "Describe your needs",
    form_submit: "Send Request", contact_side_text: "Empowering businesses through reliable technology infrastructure and digital innovation.",
    footer_tagline: "Empowering Businesses Across The Gambia Through Technology.", footer_links: "Quick Links", footer_social: "Social",
    mobile_cta: "Get Immediate IT Support",
    srv1_t: "24/7 IT Support", srv1_d: "Reliable assistance for incidents, maintenance and proactive monitoring.",
    srv2_t: "Computer Repairs", srv2_d: "Fast diagnosis and repairs for desktop and laptop systems.",
    srv3_t: "Network Setup", srv3_d: "Secure Wi-Fi, structured cabling, routing and stable connectivity.",
    srv4_t: "Business IT Consulting", srv4_d: "Strategy, audits and roadmaps aligned with your objectives.",
    srv5_t: "Cloud Solutions", srv5_d: "Migration, backup and cloud collaboration for smoother operations.",
    srv6_t: "Website Development", srv6_d: "High-performance websites designed for trust and conversion.",
    srv7_t: "Cybersecurity", srv7_d: "Risk reduction and continuity planning with practical protection.",
    srv8_t: "Digital Transformation", srv8_d: "End-to-end modernization for SMEs ready to scale.",
    tl1: "Company launch and first enterprise support contracts.", tl2: "Expansion into cloud, networking and cybersecurity.",
    tl3: "Nationwide support footprint in key business areas.", tl4: "Trusted transformation partner for SMEs and institutions.",
    p1_t: "Professor Signateh", p1_d: "Modernized an obsolete workstation environment into a secure and performant setup.",
    p2_t: "Serrekunda Pharmacy", p2_d: "Urgent intervention to restore critical systems with no customer interruption.",
    p3_t: "Banjul Architecture Office", p3_d: "Deployed cloud tools to improve collaboration and team coordination.",
    p4_t: "AGITS UK", p4_d: "Supported server deployment and data center readiness with high reliability standards.",
    t1: "\"Very professional team. They solved our network issue in record time.\"", t1a: "- Mariama C., Retail Manager",
    t2: "\"They modernized our systems with clear and practical guidance.\"", t2a: "- Lamin S., SME Owner",
    t3: "\"Fast response, serious execution and quality delivery.\"", t3a: "- Fatou J., Operations Lead"
  },
  zh: {
    nav_services: "服务", nav_about: "关于我们", nav_projects: "项目案例", nav_gallery: "图库", nav_contact: "联系",
    topline_1: "我们全天候 24/7 为您服务！- info@gambiaitservices.com",
    topline_2: "欢迎联系我们：+220 678 30 30",
    get_support: "获取支持", contact_whatsapp: "WhatsApp 联系",
    hero_pill: "冈比亚现代 IT 解决方案", hero_title: "冈比亚值得信赖的 IT 合作伙伴",
    hero_subtitle: "在冈比亚全国提供支持、基础设施、数字增长与创新。",
    stats_clients: "已完成项目", stats_support: "技术支持", stats_satisfaction: "积极反馈",
    services_pill: "我们的专长", services_title: "面向成长企业的可靠 IT 服务",
    about_pill: "关于我们", about_title: "扎根冈比亚，采用国际专业方法。",
    about_text_1: "Gambia.IT.Services 由两位冈比亚侨居工程师创立，使命明确：通过高影响力的 IT 服务推动国家数字生态发展。",
    about_text_2: "我们结合本地市场经验与国际执行标准，为班珠尔、卡尼芬、塞雷昆达及全国企业提供可靠技术支持。",
    projects_pill: "案例研究", projects_title: "为冈比亚客户带来的实际成果",
    testimonials_pill: "客户评价", testimonials_title: "来自真实服务项目的可验证反馈", testimonials_rating: "平均评分 4.9 / 5",
    gallery_pill: "媒体", gallery_title: "冈比亚的办公环境、网络与数字业务",
    contact_pill: "联系", contact_title: "共建您的下一个 IT 里程碑",
    form_name: "姓名", form_email: "邮箱", form_phone: "电话", form_project: "项目", form_message: "留言",
    form_name_ph: "请输入姓名", form_email_ph: "your@email.com", form_phone_ph: "+220 ...", form_project_ph: "项目标题", form_message_ph: "描述您的需求",
    form_submit: "发送请求", contact_side_text: "通过可靠基础设施与数字创新赋能企业。",
    footer_tagline: "以科技赋能冈比亚企业。", footer_links: "快速链接", footer_social: "社交媒体",
    mobile_cta: "立即获取 IT 支持",
    srv1_t: "7x24 IT 支持", srv1_d: "为故障、维护与主动监控提供可靠支持。",
    srv2_t: "电脑维修", srv2_d: "快速诊断并维修台式机和笔记本。",
    srv3_t: "网络部署", srv3_d: "安全 Wi-Fi、结构化布线与稳定连接。",
    srv4_t: "企业 IT 咨询", srv4_d: "根据业务目标制定策略、审计与路线图。",
    srv5_t: "云解决方案", srv5_d: "云迁移、备份与协作，提高效率。",
    srv6_t: "网站开发", srv6_d: "高性能网站，提升信任与转化。",
    srv7_t: "网络安全", srv7_d: "以实用防护降低风险并保障连续运营。",
    srv8_t: "数字化转型", srv8_d: "面向成长型企业的端到端现代化升级。",
    tl1: "公司成立并签下首批企业支持合同。", tl2: "扩展云、网络与安全服务。",
    tl3: "在重点商业区域形成全国服务能力。", tl4: "成为中小企业与机构的可信转型伙伴。",
    p1_t: "Signateh 教授", p1_d: "将过时工作环境升级为安全高效系统。",
    p2_t: "Serrekunda 药房", p2_d: "紧急恢复关键系统，保障业务连续。",
    p3_t: "班珠尔建筑事务所", p3_d: "部署云协作工具，提升团队协同效率。",
    p4_t: "AGITS UK", p4_d: "支持服务器部署与数据中心准备，确保高可靠性。",
    t1: "\"团队非常专业，网络问题很快解决。\"", t1a: "- Mariama C., 零售经理",
    t2: "\"他们用清晰务实的方式完成了系统现代化。\"", t2a: "- Lamin S., 中小企业主",
    t3: "\"响应快、执行稳、交付质量高。\"", t3a: "- Fatou J., 运营负责人"
  },
  de: {
    nav_services: "Leistungen", nav_about: "Über uns", nav_projects: "Projekte", nav_gallery: "Galerie", nav_contact: "Kontakt",
    topline_1: "24/7 für Sie da! - info@gambiaitservices.com",
    topline_2: "Kontaktieren Sie uns unter +220 678 30 30",
    get_support: "Support anfordern", contact_whatsapp: "WhatsApp Kontakt",
    hero_pill: "Moderne IT-Lösungen in Gambia", hero_title: "Gambias vertrauenswürdiger IT-Partner",
    hero_subtitle: "Support, Infrastruktur, digitales Wachstum und Innovation in ganz Gambia.",
    stats_clients: "Abgeschlossene Einsätze", stats_support: "Technischer Support", stats_satisfaction: "Positives Feedback",
    services_pill: "Unsere Expertise", services_title: "Zuverlässige IT-Services für wachsende Unternehmen",
    about_pill: "Über uns", about_title: "In Gambia verankert, mit internationalen professionellen Methoden.",
    about_text_1: "Gambia.IT.Services wurde von zwei gambischen Diaspora-Ingenieuren gegründet, mit einer klaren Mission: das digitale Ökosystem des Landes mit praxisnahen IT-Services zu beschleunigen.",
    about_text_2: "Wir verbinden lokales Marktverständnis mit internationalen Ausführungsstandards für zuverlässigen Technologie-Support in Banjul, Kanifing, Serrekunda und ganz Gambia.",
    projects_pill: "Fallstudien", projects_title: "Konkrete Ergebnisse für Kunden in ganz Gambia",
    testimonials_pill: "Referenzen", testimonials_title: "Verifiziertes Kundenfeedback aus realen Einsätzen", testimonials_rating: "4,9 / 5 Durchschnitt",
    gallery_pill: "Medien", gallery_title: "Arbeitsumgebungen, Netzwerke und Digital-Business in Gambia",
    contact_pill: "Kontakt", contact_title: "Lassen Sie uns Ihren nächsten IT-Meilenstein bauen",
    form_name: "Name", form_email: "E-Mail", form_phone: "Telefon", form_project: "Projekt", form_message: "Nachricht",
    form_name_ph: "Ihr Name", form_email_ph: "ihre@email.de", form_phone_ph: "+220 ...", form_project_ph: "Projekttitel", form_message_ph: "Beschreiben Sie Ihr Anliegen",
    form_submit: "Anfrage senden", contact_side_text: "Wir stärken Unternehmen mit zuverlässiger Infrastruktur und digitaler Innovation.",
    footer_tagline: "Wir stärken Unternehmen in Gambia durch Technologie.", footer_links: "Schnellzugriff", footer_social: "Soziale Netzwerke",
    mobile_cta: "Sofort IT-Support erhalten",
    srv1_t: "IT-Support 24/7", srv1_d: "Zuverlässige Hilfe bei Vorfällen, Wartung und proaktivem Monitoring.",
    srv2_t: "Computer-Reparaturen", srv2_d: "Schnelle Diagnose und Reparatur von Desktop- und Laptop-Systemen.",
    srv3_t: "Netzwerk-Setup", srv3_d: "Sicheres Wi-Fi, strukturierte Verkabelung und stabile Konnektivität.",
    srv4_t: "IT-Beratung für Unternehmen", srv4_d: "Strategie, Audits und Roadmaps passend zu Ihren Zielen.",
    srv5_t: "Cloud-Lösungen", srv5_d: "Migration, Backup und Cloud-Kollaboration für effizientere Abläufe.",
    srv6_t: "Webentwicklung", srv6_d: "Leistungsstarke Websites für Vertrauen und Conversion.",
    srv7_t: "Cybersicherheit", srv7_d: "Risikoreduktion und Business-Continuity mit pragmatischen Maßnahmen.",
    srv8_t: "Digitale Transformation", srv8_d: "End-to-End-Modernisierung für skalierende KMU.",
    tl1: "Gründung und erste Enterprise-Support-Verträge.", tl2: "Erweiterung um Cloud, Netzwerk und Cybersicherheit.",
    tl3: "Landesweite Präsenz in wichtigen Business-Zonen.", tl4: "Verlässlicher Transformationspartner für KMU und Institutionen.",
    p1_t: "Professor Signateh", p1_d: "Modernisierung einer veralteten Arbeitsumgebung zu einem sicheren, leistungsfähigen Setup.",
    p2_t: "Apotheke Serrekunda", p2_d: "Dringender Eingriff zur Wiederherstellung geschäftskritischer Systeme.",
    p3_t: "Architekturbüro Banjul", p3_d: "Einführung von Cloud-Tools für bessere Zusammenarbeit und Koordination.",
    p4_t: "AGITS UK", p4_d: "Support bei Server-Rollout und Data-Center-Vorbereitung mit hoher Zuverlässigkeit.",
    t1: "\"Sehr professionelles Team. Unser Netzwerkproblem wurde schnell gelöst.\"", t1a: "- Mariama C., Retail Managerin",
    t2: "\"Unsere Systeme wurden mit klarer und praxisnaher Begleitung modernisiert.\"", t2a: "- Lamin S., KMU-Inhaber",
    t3: "\"Schnelle Reaktion, saubere Umsetzung und starke Qualität.\"", t3a: "- Fatou J., Operations Lead"
  }
};

const applyLanguage = (lang) => {
  const dict = i18n[lang] || i18n.fr;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const value = dict[key] || i18n.fr[key];
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const value = dict[key] || i18n.fr[key];
    if (value) el.setAttribute("placeholder", value);
  });
};

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  localStorage.setItem("gis-theme", body.classList.contains("light-mode") ? "light" : "dark");
});

const savedTheme = localStorage.getItem("gis-theme");
if (savedTheme === "light") {
  body.classList.add("light-mode");
}

const savedLanguage = localStorage.getItem("gis-language") || "fr";
applyLanguage(savedLanguage);
languageButtons.forEach((button) => {
  if (button.dataset.lang === savedLanguage) {
    button.classList.add("active");
  } else {
    button.classList.remove("active");
  }
});
languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextLang = button.dataset.lang || "fr";
    languageButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  localStorage.setItem("gis-language", nextLang);
  applyLanguage(nextLang);
});
});

const sectionById = new Map(
  ["services", "about", "projects", "gallery", "contact"].map((id) => [id, document.getElementById(id)])
);

const setActiveNav = (id) => {
  navLinks.forEach((link) => {
    const linkId = link.getAttribute("href")?.slice(1);
    link.classList.toggle("active", linkId === id);
  });
};

const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (visible[0]?.target?.id) {
      setActiveNav(visible[0].target.id);
    }
  },
  { rootMargin: "-35% 0px -45% 0px", threshold: [0.2, 0.35, 0.5, 0.7] }
);

sectionById.forEach((section) => {
  if (section) navObserver.observe(section);
});
setActiveNav("services");

const heroImages = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1800&q=80"
];
const heroOverlay = "linear-gradient(to right, rgba(2, 13, 34, 0.72), rgba(2, 13, 34, 0.5))";
let heroIndex = 0;
let activeHero = heroBgA;
let inactiveHero = heroBgB;
if (heroBgA && heroBgB) {
  heroBgA.style.backgroundImage = `${heroOverlay}, url("${heroImages[0]}")`;
  heroBgB.style.backgroundImage = `${heroOverlay}, url("${heroImages[1]}")`;
  setInterval(() => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    inactiveHero.style.backgroundImage = `${heroOverlay}, url("${heroImages[heroIndex]}")`;
    inactiveHero.style.opacity = "1";
    activeHero.style.opacity = "0";
    const previousActive = activeHero;
    activeHero = inactiveHero;
    inactiveHero = previousActive;
  }, 5000);
}

let currentSlide = 0;
if (slides.length > 1) {
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }, 5000);
}

const countAnimation = (entry) => {
  const target = Number(entry.dataset.target || 0);
  const duration = 1100;
  let start = null;

  const tick = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    entry.textContent = `${Math.floor(progress * target)}${target === 98 ? "%" : "+"}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const observed = new Set();
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        if (entry.target.classList.contains("counter") && !observed.has(entry.target)) {
          observed.add(entry.target);
          countAnimation(entry.target);
        }
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach((section) => {
  section.setAttribute("data-reveal", "");
  io.observe(section);
});
counters.forEach((counter) => io.observe(counter));

chatbotBtn?.addEventListener("click", () => {
  window.open("https://wa.me/2206783030", "_blank", "noopener,noreferrer");
});

images.forEach((img) => {
  img.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.showModal();
  });
});

lightbox?.addEventListener("click", () => lightbox.close());

// Lightweight particle effect for hero immersion.
const canvas = document.getElementById("particles");
const ctx = canvas?.getContext("2d");
let particles = [];

const resizeCanvas = () => {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
};

const initParticles = () => {
  if (!canvas) return;
  particles = Array.from({ length: Math.min(70, Math.floor(window.innerWidth / 20)) }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3
  }));
};

const animateParticles = () => {
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(152, 220, 255, 0.65)";
  particles.forEach((p) => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
};

resizeCanvas();
initParticles();
animateParticles();
window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});
