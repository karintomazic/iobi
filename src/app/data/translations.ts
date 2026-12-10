const sl = {
  navigation: {
    home: "Domov",
    about: "Izdelki",
    contact: "Kontakt",
    callUs: "Pokličite nas",
    openMenu: "Odpri meni",
    closeMenu: "Zapri meni",
    menu: "Meni",
    mainNavigation: "Glavna navigacija",
    skipToContent: "Skoči na vsebino",
  },
  hero: {
    badge: "Ročno Izdelano",
    title: "Okrasni Betonski Izdelki Za Vaš Dom",
    subtitle:
      "Odkrijte našo raznoliko ponudbo, ki bodo obogatili vaš dom in ustvarili čarobno okolico. V našem izboru boste našli kakovostne betonske klopi, žare, fontane ter druge manjše okrasne izdelke.",
    heroButton: "Oglej si izdelke",
    heroButton2: "Kako do nas",
  },
  categories: {
    title: "Kategorije",
    subtitle: "Odkrijte naše izdelke",
    viewCategory: "Poglej",
    categories: {
      allProducts: "Vsi izdelki",
      zivali: "Živali",
      fontane: "Fontane",
      korita: "Korita",
      palcki: "Palčki",
      angelcki: "Angelčki",
      kipci: "Kipci",
      stebri: "Stebri",
    },
    descriptions: {
      fontane: "Okrasne vodne fontane za vrt",
      korita: "Betonska korita in posode",
      palcki: "Ročno izdelani palčki in fontane",
      zivali: "Figure in kipci živali",
      angelcki: "Angelčki in verski kipci",
      kipci: "Okrasne figure in skulpture",
      stebri: "Stebri in postamenti",
    },
  },
  contact: {
    title: "Kontakt",
    subtitle: "Obiščite nas ali nas pokličite",
    description:
      "Smo v Benediktu v Slovenskih goricah. Dobrodošli ste, da nas obiščete osebno, pokličete ali nam pišete — z veseljem vam pomagamo pri izbiri pravega izdelka.",
    adress: "Naslov",
    phone: "Telefon",
    email: "E-pošta",
    workHours: "Delovni čas",
    workHoursContent: "Pon - Pet: 08:00 - 17:00",
    country: "Slovenija",
    directionsLabel: "Odpri v Google Zemljevidih",
  },
  notFound: {
    title: "Strani ni mogoče najti",
    text: "Stran, ki jo iščete, ne obstaja ali je bila premaknjena.",
    home: "Na domačo stran",
    products: "Oglej si izdelke",
  },
  errors: {
    imageLoad: "Napaka pri nalaganju slike",
    categoriesLoad: "Napaka pri nalaganju kategorij. Prosimo, poskusite znova.",
    productsLoad: "Napaka pri nalaganju izdelkov. Prosimo, poskusite znova.",
  },
  products: {
    price: "Cena",
    size: "Velikost",
    weight: "Teža",
    inquire: "Povpraševanje",
    productId: "Šifra",
    itemSingular: "izdelek",
    itemPlural: "izdelkov",
    emptyTitle: "V tej kategoriji trenutno ni izdelkov",
    emptyHint: "Poskusite izbrati drugo kategorijo",
    image: "Slika",
  },
  gardenGallery: {
    title: "Naši izdelki v vaših vrtovih",
    subtitle: "Navdih za vaš dom",
    description:
      "Poglejte, kako naši betonski izdelki izgledajo v resničnih vrtovih. Vsak kos je ročno izdelan in prilagojen vašim željam.",
    viewAll: "Oglej si celotno galerijo",
  },
  featuredProducts: {
    subtitle: "Iz naše ponudbe",
    title: "Izpostavljeni izdelki",
    viewAll: "Vsi izdelki",
  },
  ctaBanner: {
    title: "Iščete kaj posebnega?",
    subtitle: "Oglejte si celotno ponudbo ali nas kontaktirajte za povpraševanje.",
    button1: "Vsi izdelki",
    button2: "Kontaktirajte nas",
  },
  footerText: {
    text: "Stojan Tomažič s.p. - vse pravice pridržane",
    tagline: "Ročno z ljubeznijo",
    description: "Ročno izdelani betonski okrasni izdelki iz Benedikta v Slovenskih goricah.",
  },
  imageAlts: {
    hero1: "Vrtna greda z betonskimi kipi",
    hero2: "Betonski kipi na kamniti gredi v vrtu",
    hero3: "Kip dečka s cvetličnim koritom na rami",
    hero4: "Kip deklice s samokolnico, polno rož",
    hero5: "Kip ženske s košaro v vrtu",
    hero6: "Betonski kipec pod drevesom v vrtu",
    category1: "Betonska miza in dva stola",
    category2: "Betonska fontana s koritom",
    category3: "Kip orla na skali",
    category4: "Kip ptiča",
  },
  meta: {
    homeTitle: "IOBI | Okrasni betonski izdelki za vrt",
    ogTitle: "Okrasni betonski izdelki za vrt",
    homeDescription:
      "Ročno izdelani okrasni betonski izdelki iz Benedikta v Slovenskih goricah: fontane, korita, palčki, živali, angelčki in drugi okraski za vaš vrt.",
    productsTitle: "Izdelki",
    productsDescription:
      "Oglejte si naše betonske fontane, korita, palčke, živali, angelčke, kipce in stebre. Vsi izdelki so ročno izdelani v Benediktu.",
    galleryTitle: "Galerija",
    galleryDescription: "Fotografije naših betonskih okrasnih izdelkov na vrtovih in okoli hiše.",
    contactTitle: "Kontakt",
    contactDescription:
      "Pokličite ali pišite nam za povpraševanje. Najdete nas na naslovu Drvanja 29, 2234 Benedikt.",
  },
  pagination: {
    previous: "Nazaj",
    next: "Naprej",
    // the name of the list of page numbers, for screen readers
    label: "Strani",
    page: "Stran",
    of: "od",
  },
};

export type Translation = typeof sl;

const en: Translation = {
  navigation: {
    home: "Home",
    about: "Products",
    contact: "Contact",
    callUs: "Call us",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    mainNavigation: "Main navigation",
    skipToContent: "Skip to content",
  },
  hero: {
    badge: "Handcrafted",
    title: "Decorative Concrete Products For Your Home",
    subtitle:
      "Discover our diverse range of products that will enrich your home and create magical surroundings. In our selection you will find quality concrete benches, grills, fountains and other small decorative items.",
    heroButton: "View products",
    heroButton2: "How to find us",
  },
  categories: {
    title: "Categories",
    subtitle: "Discover our products",
    viewCategory: "View",
    categories: {
      allProducts: "All products",
      zivali: "Animals",
      fontane: "Fountains",
      korita: "Planters",
      palcki: "Gnomes",
      angelcki: "Angels",
      kipci: "Figurines",
      stebri: "Columns",
    },
    descriptions: {
      fontane: "Decorative water fountains for the garden",
      korita: "Concrete planters and pots",
      palcki: "Handcrafted gnomes and fountains",
      zivali: "Animal figures and statues",
      angelcki: "Angels and religious figures",
      kipci: "Decorative figurines and sculptures",
      stebri: "Columns and pedestals",
    },
  },
  contact: {
    title: "Contact",
    subtitle: "Visit us or give us a call",
    description:
      "We are located in Benedikt in the Slovenian Hills. You are welcome to visit us in person, call, or write to us — we are happy to help you choose the right product.",
    adress: "Address",
    phone: "Phone",
    email: "Email",
    workHours: "Opening hours",
    workHoursContent: "Mon - Fri: 08:00 - 17:00",
    country: "Slovenia",
    directionsLabel: "Open in Google Maps",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for doesn't exist or has been moved.",
    home: "Go to the home page",
    products: "View products",
  },
  errors: {
    imageLoad: "Error loading image",
    categoriesLoad: "Could not load the categories. Please try again.",
    productsLoad: "Could not load the products. Please try again.",
  },
  products: {
    price: "Price",
    size: "Size",
    weight: "Weight",
    inquire: "Inquire",
    productId: "Product ID",
    itemSingular: "product",
    itemPlural: "products",
    emptyTitle: "There are no products in this category yet",
    emptyHint: "Try choosing another category",
    image: "Image",
  },
  gardenGallery: {
    title: "Our products in your gardens",
    subtitle: "Inspiration for your home",
    description:
      "See how our concrete products look in real gardens. Each piece is handmade and tailored to your wishes.",
    viewAll: "View full gallery",
  },
  featuredProducts: {
    subtitle: "From our range",
    title: "Featured Products",
    viewAll: "All products",
  },
  ctaBanner: {
    title: "Looking for something special?",
    subtitle: "Browse our full range or get in touch for a custom inquiry.",
    button1: "All products",
    button2: "Contact us",
  },
  footerText: {
    text: "Stojan Tomažič s.p. - All rights reserved",
    tagline: "Handmade with love",
    description: "Handmade decorative concrete products from Benedikt in the Slovenian Hills.",
  },
  imageAlts: {
    hero1: "Garden bed with concrete statues",
    hero2: "Concrete statues on a stone bed in a garden",
    hero3: "Statue of a boy with a flower planter on his shoulder",
    hero4: "Statue of a girl with a wheelbarrow full of flowers",
    hero5: "Statue of a woman with a basket in a garden",
    hero6: "Small concrete statue under a tree in a garden",
    category1: "Concrete table and two chairs",
    category2: "Concrete fountain with a trough",
    category3: "Eagle statue on a rock",
    category4: "Bird statue",
  },
  meta: {
    homeTitle: "IOBI | Decorative Concrete Garden Products",
    ogTitle: "Decorative concrete garden products",
    homeDescription:
      "Handmade decorative concrete products from Benedikt in the Slovenian Hills: fountains, planters, gnomes, animals, angels and more for your garden.",
    productsTitle: "Products",
    productsDescription:
      "Browse our concrete fountains, planters, gnomes, animals, angels, figurines and columns. Every piece is handmade in Benedikt, Slovenia.",
    galleryTitle: "Gallery",
    galleryDescription:
      "Photos of our decorative concrete products in gardens and around the home.",
    contactTitle: "Contact",
    contactDescription:
      "Call or email us with your inquiry. You can find us at Drvanja 29, 2234 Benedikt, Slovenia.",
  },
  pagination: {
    previous: "Previous",
    next: "Next",
    // the name of the list of page numbers, for screen readers
    label: "Pages",
    page: "Page",
    of: "of",
  },
};

const de: Translation = {
  navigation: {
    home: "Startseite",
    about: "Produkte",
    contact: "Kontakt",
    callUs: "Rufen Sie uns an",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    menu: "Menü",
    mainNavigation: "Hauptnavigation",
    skipToContent: "Zum Inhalt springen",
  },
  hero: {
    badge: "Handgefertigt",
    title: "Dekorative Betonprodukte für Ihr Zuhause",
    subtitle:
      "Entdecken Sie unser vielfältiges Sortiment, das Ihr Zuhause bereichert und eine zauberhafte Umgebung schafft. In unserer Auswahl finden Sie hochwertige Betonbänke, Grills, Brunnen und andere kleinere Dekorationsartikel.",
    heroButton: "Produkte anzeigen",
    heroButton2: "So finden Sie uns",
  },
  categories: {
    title: "Kategorien",
    subtitle: "Entdecken Sie unsere Produkte",
    viewCategory: "Ansehen",
    categories: {
      allProducts: "Alle Produkte",
      zivali: "Tiere",
      fontane: "Brunnen",
      korita: "Pflanzgefäße",
      palcki: "Gartenzwerge",
      angelcki: "Engel",
      kipci: "Figuren",
      stebri: "Säulen",
    },
    descriptions: {
      fontane: "Dekorative Wasserbrunnen für den Garten",
      korita: "Betonpflanzkübel und Pflanzgefäße",
      palcki: "Handgefertigte Gartenzwerge und Brunnen",
      zivali: "Tierfiguren und Statuen",
      angelcki: "Engel und religiöse Figuren",
      kipci: "Dekorative Figuren und Skulpturen",
      stebri: "Säulen und Sockel",
    },
  },
  contact: {
    title: "Kontakt",
    subtitle: "Besuchen Sie uns oder rufen Sie uns an",
    description:
      "Wir befinden uns in Benedikt in den Slowenischen Hügeln. Sie sind herzlich eingeladen, uns persönlich zu besuchen, anzurufen oder zu schreiben — wir helfen Ihnen gerne bei der Auswahl des richtigen Produkts.",
    adress: "Adresse",
    phone: "Telefon",
    email: "E-Mail",
    workHours: "Öffnungszeiten",
    workHoursContent: "Mo - Fr: 08:00 - 17:00",
    country: "Slowenien",
    directionsLabel: "In Google Maps öffnen",
  },
  notFound: {
    title: "Seite nicht gefunden",
    text: "Die gesuchte Seite existiert nicht oder wurde verschoben.",
    home: "Zur Startseite",
    products: "Produkte anzeigen",
  },
  errors: {
    imageLoad: "Fehler beim Laden des Bildes",
    categoriesLoad: "Die Kategorien konnten nicht geladen werden. Bitte versuchen Sie es erneut.",
    productsLoad: "Die Produkte konnten nicht geladen werden. Bitte versuchen Sie es erneut.",
  },
  products: {
    price: "Preis",
    size: "Größe",
    weight: "Gewicht",
    inquire: "Anfrage",
    productId: "Artikelnummer",
    itemSingular: "Produkt",
    itemPlural: "Produkte",
    emptyTitle: "In dieser Kategorie gibt es derzeit keine Produkte",
    emptyHint: "Wählen Sie eine andere Kategorie",
    image: "Bild",
  },
  gardenGallery: {
    title: "Unsere Produkte in Ihren Gärten",
    subtitle: "Inspiration für Ihr Zuhause",
    description:
      "Sehen Sie, wie unsere Betonprodukte in echten Gärten aussehen. Jedes Stück wird handgefertigt und nach Ihren Wünschen angepasst.",
    viewAll: "Gesamte Galerie ansehen",
  },
  featuredProducts: {
    subtitle: "Aus unserem Sortiment",
    title: "Ausgewählte Produkte",
    viewAll: "Alle Produkte",
  },
  ctaBanner: {
    title: "Suchen Sie etwas Besonderes?",
    subtitle: "Stöbern Sie in unserem Sortiment oder kontaktieren Sie uns für eine Anfrage.",
    button1: "Alle Produkte",
    button2: "Kontaktieren Sie uns",
  },
  footerText: {
    text: "Stojan Tomažič s.p. - Alle Rechte vorbehalten",
    tagline: "Mit Liebe handgemacht",
    description: "Handgefertigte Betondekorationen aus Benedikt in den Slowenischen Hügeln.",
  },
  imageAlts: {
    hero1: "Gartenbeet mit Betonfiguren",
    hero2: "Betonfiguren auf einem Steinbeet im Garten",
    hero3: "Figur eines Jungen mit Blumentopf auf der Schulter",
    hero4: "Figur eines Mädchens mit Schubkarre voller Blumen",
    hero5: "Frauenfigur mit Korb im Garten",
    hero6: "Kleine Betonfigur unter einem Baum im Garten",
    category1: "Betontisch mit zwei Stühlen",
    category2: "Betonbrunnen mit Trog",
    category3: "Adlerfigur auf einem Felsen",
    category4: "Vogelfigur",
  },
  meta: {
    homeTitle: "IOBI | Dekorative Betonprodukte für den Garten",
    ogTitle: "Dekorative Betonprodukte für den Garten",
    homeDescription:
      "Handgefertigte Betondekorationen aus Benedikt in den Slowenischen Hügeln: Brunnen, Pflanzgefäße, Gartenzwerge, Tiere, Engel und mehr für Ihren Garten.",
    productsTitle: "Produkte",
    productsDescription:
      "Entdecken Sie unsere Brunnen, Pflanzgefäße, Gartenzwerge, Tiere, Engel, Figuren und Säulen aus Beton. Jedes Stück wird in Benedikt handgefertigt.",
    galleryTitle: "Galerie",
    galleryDescription: "Fotos unserer dekorativen Betonprodukte in Gärten und rund ums Haus.",
    contactTitle: "Kontakt",
    contactDescription:
      "Rufen Sie uns an oder schreiben Sie uns eine E-Mail. Unsere Adresse: Drvanja 29, 2234 Benedikt, Slowenien.",
  },
  pagination: {
    previous: "Zurück",
    next: "Weiter",
    // the name of the list of page numbers, for screen readers
    label: "Seiten",
    page: "Seite",
    of: "von",
  },
};

export const translations = { sl, en, de };

// "sl" | "en" | "de"
export type Language = keyof typeof translations;

export const languages = Object.keys(translations) as Language[];

// Checks if any text (e.g. the first part of the URL) is one of our languages.
export function isLanguage(value: string | null): value is Language {
  return languages.includes(value as Language);
}

export type CategoryKey = keyof Translation["categories"]["categories"];

export function isCategoryKey(value: string): value is CategoryKey {
  return Object.hasOwn(sl.categories.categories, value);
}
