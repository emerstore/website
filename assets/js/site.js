const SUPPORTED_LANGS = ["en", "pt", "es", "fr", "de", "it"];

const LANG_PATHS = {
  en: "/",
  pt: "/pt/",
  es: "/es/",
  fr: "/fr/",
  de: "/de/",
  it: "/it/"
};

const translations = {
  en: {
    meta_title: "EMER STORE | International Shopping",
    meta_description: "Discover carefully selected products at EMER STORE. Explore our international shopping collection.",
    og_title: "EMER STORE | International Shopping",
    og_description: "Discover a carefully selected international collection.",
    announcement: "A world of great finds, thoughtfully selected.",
    nav_collection: "Collection",
    nav_about: "About",
    nav_contact: "Contact",
    lang_label: "Language",
    eyebrow: "A MORE THOUGHTFUL WAY TO SHOP",
    hero_title: "Discover something<br><em>worth keeping.</em>",
    hero_description: "Explore a curated collection of products selected to bring value, inspiration and convenience to everyday life.",
    hero_cta: "Explore the collection",
    art_small: "DISCOVER MORE",
    collection_eyebrow: "THE EMER EDIT",
    collection_title: "A collection with purpose.",
    collection_description: "We are building a selection of products from trusted partners. New discoveries will be featured here.",
    coming_title: "Something good is on its way.",
    coming_description: "Our first product features are being prepared. Please visit again soon.",
    promise_one_title: "Carefully selected",
    promise_one_text: "Products chosen with attention to quality and usefulness.",
    promise_two_title: "Clear information",
    promise_two_text: "Straightforward product details and transparent links to our partners.",
    promise_three_title: "International outlook",
    promise_three_text: "A shopping experience designed for visitors around the world.",
    footer_about: "About",
    footer_contact: "Contact",
    footer_privacy: "Privacy",
    footer_terms: "Terms",
    footer_disclaimer: "Disclaimer",
    rights: "All rights reserved."
  },
  pt: {
    meta_title: "EMER STORE | Compras Internacionais",
    meta_description: "Descubra produtos cuidadosamente selecionados na EMER STORE. Explore nossa coleção internacional de compras.",
    og_title: "EMER STORE | Compras Internacionais",
    og_description: "Descubra uma coleção internacional cuidadosamente selecionada.",
    announcement: "Uma seleção especial de boas descobertas.",
    nav_collection: "Coleção",
    nav_about: "Sobre",
    nav_contact: "Contato",
    lang_label: "Idioma",
    eyebrow: "UMA NOVA FORMA DE DESCOBRIR",
    hero_title: "Descubra algo<br><em>que vale a pena.</em>",
    hero_description: "Explore uma seleção cuidadosa de produtos escolhidos para trazer valor, inspiração e praticidade ao dia a dia.",
    hero_cta: "Explorar a coleção",
    art_small: "DESCUBRA MAIS",
    collection_eyebrow: "A SELEÇÃO EMER",
    collection_title: "Uma coleção com propósito.",
    collection_description: "Estamos preparando uma seleção de produtos de parceiros confiáveis. Em breve, novas descobertas estarão aqui.",
    coming_title: "Tem novidade a caminho.",
    coming_description: "Estamos preparando a apresentação dos nossos primeiros produtos. Volte em breve.",
    promise_one_title: "Escolha cuidadosa",
    promise_one_text: "Produtos selecionados com atenção à qualidade e utilidade.",
    promise_two_title: "Informação clara",
    promise_two_text: "Detalhes objetivos e links transparentes para nossos parceiros.",
    promise_three_title: "Visão internacional",
    promise_three_text: "Uma experiência de compras pensada para visitantes do mundo todo.",
    footer_about: "Sobre",
    footer_contact: "Contato",
    footer_privacy: "Privacidade",
    footer_terms: "Termos",
    footer_disclaimer: "Aviso legal",
    rights: "Todos os direitos reservados."
  },
  es: {
    meta_title: "EMER STORE | Compras Internacionales",
    meta_description: "Descubre productos cuidadosamente seleccionados en EMER STORE. Explora nuestra colección internacional de compras.",
    og_title: "EMER STORE | Compras Internacionales",
    og_description: "Descubre una colección internacional cuidadosamente seleccionada.",
    announcement: "Un mundo de buenos hallazgos, cuidadosamente seleccionados.",
    nav_collection: "Colección",
    nav_about: "Nosotros",
    nav_contact: "Contacto",
    lang_label: "Idioma",
    eyebrow: "UNA FORMA MÁS CUIDADOSA DE COMPRAR",
    hero_title: "Descubre algo<br><em>que vale la pena.</em>",
    hero_description: "Explora una selección de productos elegidos para aportar valor, inspiración y comodidad a la vida cotidiana.",
    hero_cta: "Explorar la colección",
    art_small: "DESCUBRE MÁS",
    collection_eyebrow: "LA SELECCIÓN EMER",
    collection_title: "Una colección con propósito.",
    collection_description: "Estamos creando una selección de productos de socios de confianza. Pronto encontrarás nuevos descubrimientos aquí.",
    coming_title: "Algo bueno está por llegar.",
    coming_description: "Estamos preparando nuestros primeros productos. Vuelve pronto.",
    promise_one_title: "Selección cuidadosa",
    promise_one_text: "Productos elegidos con atención a la calidad y utilidad.",
    promise_two_title: "Información clara",
    promise_two_text: "Detalles sencillos y enlaces transparentes a nuestros socios.",
    promise_three_title: "Visión internacional",
    promise_three_text: "Una experiencia de compra diseñada para visitantes de todo el mundo.",
    footer_about: "Nosotros",
    footer_contact: "Contacto",
    footer_privacy: "Privacidad",
    footer_terms: "Términos",
    footer_disclaimer: "Aviso legal",
    rights: "Todos os derechos reservados."
  },
  fr: {
    meta_title: "EMER STORE | Shopping International",
    meta_description: "Découvrez des produits soigneusement sélectionnés chez EMER STORE. Explorez notre collection internationale.",
    og_title: "EMER STORE | Shopping International",
    og_description: "Découvrez une collection internationale soigneusement sélectionnée.",
    announcement: "Un monde de belles découvertes, sélectionnées avec soin.",
    nav_collection: "Collection",
    nav_about: "À propos",
    nav_contact: "Contact",
    lang_label: "Langue",
    eyebrow: "UNE FAÇON PLUS RÉFLÉCHIE D'ACHETER",
    hero_title: "Découvrez quelque chose<br><em>qui mérite d'être gardé.</em>",
    hero_description: "Explorez une collection de produits choisis pour apporter valeur, inspiration et praticité au quotidien.",
    hero_cta: "Explorer la collection",
    art_small: "DÉCOUVRIR PLUS",
    collection_eyebrow: "LA SÉLECTION EMER",
    collection_title: "Une collection qui a du sens.",
    collection_description: "Nous préparons une sélection de produits issus de partenaires de confiance. De nouvelles découvertes seront bientôt présentées ici.",
    coming_title: "Quelque chose de beau arrive.",
    coming_description: "Nos premiers produits sont en cours de préparation. Revenez bientôt.",
    promise_one_title: "Sélection rigoureuse",
    promise_one_text: "Des produits choisis avec une attention particulière à la qualité et à l'utilité.",
    promise_two_title: "Information claire",
    promise_two_text: "Des détails simples et des liens transparents vers nos partenaires.",
    promise_three_title: "Ouverture internationale",
    promise_three_text: "Une expérience d'achat pensée pour les visiteurs du monde entier.",
    footer_about: "À propos",
    footer_contact: "Contact",
    footer_privacy: "Confidentialité",
    footer_terms: "Conditions",
    footer_disclaimer: "Mentions légales",
    rights: "Tous droits réservés."
  },
  de: {
    meta_title: "EMER STORE | Internationales Einkaufen",
    meta_description: "Entdecken Sie sorgfältig ausgewählte Produkte bei EMER STORE. Erkunden Sie unsere internationale Kollektion.",
    og_title: "EMER STORE | Internationales Einkaufen",
    og_description: "Entdecken Sie eine sorgfältig ausgewählte internationale Kollektion.",
    announcement: "Eine Welt großartiger Fundstücke, mit Bedacht ausgewählt.",
    nav_collection: "Kollektion",
    nav_about: "Über uns",
    nav_contact: "Kontakt",
    lang_label: "Sprache",
    eyebrow: "EINE BEWUSSTERE ART EINZUKAUFEN",
    hero_title: "Entdecken Sie etwas,<br><em>das es wert ist, behalten zu werden.</em>",
    hero_description: "Erkunden Sie eine kuratierte Auswahl an Produkten, die Mehrwert, Inspiration und Komfort in den Alltag bringen.",
    hero_cta: "Kollektion entdecken",
    art_small: "MEHR ENTDECKEN",
    collection_eyebrow: "DIE EMER-AUSWAHL",
    collection_title: "Eine Kollektion mit Anspruch.",
    collection_description: "Wir stellen eine Auswahl an Produkten vertrauenswürdiger Partner zusammen. Neue Entdeckungen werden bald hier vorgestellt.",
    coming_title: "Etwas Gutes ist auf dem Weg.",
    coming_description: "Unsere ersten Produktvorstellungen werden vorbereitet. Schauen Sie bald wieder vorbei.",
    promise_one_title: "Sorgfältig ausgewählt",
    promise_one_text: "Produkte, die mit Blick auf Qualität und Nutzen ausgewählt wurden.",
    promise_two_title: "Klare Informationen",
    promise_two_text: "Verständliche Produktdetails und transparente Links zu unseren Partnern.",
    promise_three_title: "Internationale Ausrichtung",
    promise_three_text: "Ein Einkaufserlebnis für Besucher aus der ganzen Welt.",
    footer_about: "Über uns",
    footer_contact: "Kontakt",
    footer_privacy: "Datenschutz",
    footer_terms: "AGB",
    footer_disclaimer: "Haftungsausschluss",
    rights: "Alle Rechte vorbehalten."
  },
  it: {
    meta_title: "EMER STORE | Shopping Internazionale",
    meta_description: "Scopri prodotti accuratamente selezionati su EMER STORE. Esplora la nostra collezione internazionale.",
    og_title: "EMER STORE | Shopping Internazionale",
    og_description: "Scopri una collezione internazionale accuratamente selezionata.",
    announcement: "Un mondo di grandi scoperte, selezionate con cura.",
    nav_collection: "Collezione",
    nav_about: "Chi siamo",
    nav_contact: "Contatti",
    lang_label: "Lingua",
    eyebrow: "UN MODO PIÙ CONSAPEVOLE DI ACQUISTARE",
    hero_title: "Scopri qualcosa<br><em>che vale la pena conservare.</em>",
    hero_description: "Esplora una selezione curata di prodotti scelti per portare valore, ispirazione e praticità nella vita quotidiana.",
    hero_cta: "Esplora la collezione",
    art_small: "SCOPRI DI PIÙ",
    collection_eyebrow: "LA SELEZIONE EMER",
    collection_title: "Una collezione con uno scopo.",
    collection_description: "Stiamo preparando una selezione di prodotti da partner affidabili. Presto troverai nuove scoperte qui.",
    coming_title: "Qualcosa di bello sta arrivando.",
    coming_description: "Stiamo preparando i nostri primi prodotti. Torna a trovarci presto.",
    promise_one_title: "Selezione accurata",
    promise_one_text: "Prodotti scelti con attenzione alla qualità e all'utilità.",
    promise_two_title: "Informazioni chiare",
    promise_two_text: "Dettagli semplici e link trasparenti verso i nostri partner.",
    promise_three_title: "Visione internazionale",
    promise_three_text: "Un'esperienza di acquisto pensata per i visitatori di tutto il mondo.",
    footer_about: "Chi siamo",
    footer_contact: "Contatti",
    footer_privacy: "Privacy",
    footer_terms: "Termini",
    footer_disclaimer: "Note legali",
    rights: "Tutti i diritti riservati."
  }
};

// Fix typo in es rights
translations.es.rights = "Todos los derechos reservados.";

function getLangFromPath() {
  const path = window.location.pathname.toLowerCase();
  for (const lang of SUPPORTED_LANGS) {
    if (lang !== "en" && (path === `/${lang}` || path.startsWith(`/${lang}/`))) {
      return lang;
    }
  }
  return null;
}

function getInitialLanguage() {
  // 1. Se o visitante entrou diretamente em uma URL de idioma (/pt/, /es/, /fr/, /de/, /it/), respeita a URL
  const pathLang = getLangFromPath();
  if (pathLang) {
    localStorage.setItem("emer-language", pathLang);
    return pathLang;
  }

  // 2. Se já escolheu um idioma anteriormente na sessão/navegação, mantém a escolha
  const saved = localStorage.getItem("emer-language");
  if (saved && SUPPORTED_LANGS.includes(saved)) {
    return saved;
  }

  // 3. Regra obrigatória: NUNCA usar navigator.language. Sempre abrir em inglês ("en") por padrão.
  return "en";
}

function getCurrentSubRoute() {
  const managedRoutes = ["/about/", "/contact/", "/privacy-policy/", "/terms/", "/disclaimer/"];
  let path = window.location.pathname.toLowerCase();
  if (!path.endsWith("/")) path += "/";
  for (const l of SUPPORTED_LANGS) {
    if (l !== "en" && path.startsWith(`/${l}/`)) {
      path = path.slice(l.length + 1);
      break;
    }
  }
  return managedRoutes.includes(path) ? path : null;
}

function updateInternalLinks(lang) {
  const prefix = lang === "en" ? "" : `/${lang}`;
  const managedRoutes = ["/about/", "/contact/", "/privacy-policy/", "/terms/", "/disclaimer/"];

  document.querySelectorAll("a[href]").forEach((anchor) => {
    const rawHref = anchor.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("http") || rawHref.startsWith("mailto:")) {
      return;
    }

    // Normaliza links da marca/home e âncora #collection
    if (rawHref === "/#collection" || SUPPORTED_LANGS.some((l) => l !== "en" && rawHref === `/${l}/#collection`)) {
      anchor.setAttribute("href", `${LANG_PATHS[lang]}#collection`);
      return;
    }

    if (rawHref === "/" || SUPPORTED_LANGS.some((l) => l !== "en" && (rawHref === `/${l}` || rawHref === `/${l}/`))) {
      anchor.setAttribute("href", LANG_PATHS[lang]);
      return;
    }

    // Preserva o idioma ao navegar para páginas internas
    for (const route of managedRoutes) {
      if (rawHref === route || SUPPORTED_LANGS.some((l) => l !== "en" && rawHref === `/${l}${route}`)) {
        anchor.setAttribute("href", `${prefix}${route}`);
        break;
      }
    }
  });
}

function applyTranslations(lang) {
  const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const dict = translations[activeLang];
  const isSubPage = Boolean(getCurrentSubRoute());

  document.documentElement.lang = activeLang;

  // Atualiza textos visíveis com data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // Atualiza SEO meta tags dinâmicas apenas na Home para não sobrescrever subpáginas
  if (!isSubPage) {
    if (dict.meta_title) document.title = dict.meta_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_description) metaDesc.setAttribute("content", dict.meta_description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && dict.og_title) ogTitle.setAttribute("content", dict.og_title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && dict.og_description) ogDesc.setAttribute("content", dict.og_description);
  }

  const select = document.getElementById("language-select");
  if (select) select.value = activeLang;

  localStorage.setItem("emer-language", activeLang);
  updateInternalLinks(activeLang);
}

function handleLanguageChange(newLang) {
  const targetLang = SUPPORTED_LANGS.includes(newLang) ? newLang : "en";
  localStorage.setItem("emer-language", targetLang);

  const subRoute = getCurrentSubRoute();
  const targetPrefix = targetLang === "en" ? "" : `/${targetLang}`;

  if (subRoute) {
    const targetSubUrl = `${targetPrefix}${subRoute}`;
    if (window.location.pathname !== targetSubUrl) {
      window.location.assign(targetSubUrl);
    }
    return;
  }

  applyTranslations(targetLang);

  const targetPath = LANG_PATHS[targetLang];
  if (window.location.pathname !== targetPath) {
    const isHome = window.location.pathname === "/" || SUPPORTED_LANGS.some(
      (l) => l !== "en" && (window.location.pathname === `/${l}` || window.location.pathname === `/${l}/`)
    );
    if (isHome) {
      window.location.assign(targetPath);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const initialLang = getInitialLanguage();
  applyTranslations(initialLang);

  const select = document.getElementById("language-select");
  if (select) {
    select.addEventListener("change", (e) => handleLanguageChange(e.target.value));
  }

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
