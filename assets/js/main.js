
/* ==========================================
   SYLVARA — MAIN JAVASCRIPT
   Luxury responsive experience
========================================== */


/* 01. TRANSLATIONS */



const translations = {
    bg: {
        // NAVIGATION
        navConcept: "Концепция",
        navPlan: "Мастърплан",
        navVilla: "Резиденция",
        navGallery: "Галерия",
        navContact: "Контакт",

        // HERO
        heroEyebrow: "ЕКСКЛУЗИВНИ ГОРСКИ РЕЗИДЕНЦИИ",
        heroTitle: "Личен свят<br>сред тишината на гората.",
        heroSubtitle: "ЕКСКЛУЗИВНИ ГОРСКИ РЕЗИДЕНЦИИ",
        heroButton: "РАЗГЛЕДАЙ КОМПЛЕКСА",

        // CONCEPT
        conceptEyebrow: "ИЗЖИВЯВАНЕТО SYLVARA",
        conceptTitle: "Повече от дом.<br>Начин на живот.",
        conceptText: "SYLVARA съчетава съвременна архитектура, естествена среда и лично пространство в една хармонична жилищна концепция. Място, в което спокойствието на гората се превръща в естествена част от ежедневието, а всеки детайл е създаден с мисъл за комфорта, уединението и качеството на живот.",
        discoverVilla: "ОТКРИЙ ВИЛАТА",
        conceptQuote: "Архитектура с характер.<br>Природа без компромис.",

        // MASTERPLAN
        planEyebrow: "ПРОСТРАНСТВО И ХАРМОНИЯ",
        planTitle: "Създадено около природата.",
        planText: "Всяка резиденция е разположена с внимание към релефа, растителността и естествените гледки. Пространството между домовете осигурява уединение, спокойствие и усещане за свобода.",
        expand: "УВЕЛИЧИ",
        planCaption: "Илюстративен план на комплекса",

        // VILLA
        villaEyebrow: "АРХИТЕКТУРА",
        villaTitle: "Триетажна резиденция<br>с хармония към природата",
        villaText: "Простор, светлина и модерен комфорт в съвършена симбиоза с гората.",
        factLevels: "ЕТАЖА",
        factBedrooms: "СПАЛНИ",
        factGarden: "ЧАСТЕН ДВОР",
        floorButton: "РАЗГЛЕДАЙ РАЗПРЕДЕЛЕНИЕТО",

        // SEASONS
        seasonEyebrow: "ПРЕЗ СЕЗОНИТЕ",
        seasonTitle: "Една архитектура.<br>Четири сезона.",
        seasonText: "Природата променя своя облик, а домът остава естествено продължение на средата.",

        // FLOOR PLANS
        floorEyebrow: "ПРОСТРАНСТВО И ФУНКЦИОНАЛНОСТ",
        floorTitle: "Разгледай вилата<br>етаж по етаж.",
        floorText: "Всяко ниво е проектирано с внимание към функционалността, комфорта и естествената светлина.",
        levels: "НИВА",
        bedrooms: "СПАЛНИ",
        floorNote: "Пространство, създадено около начина на живот.",
        floor1: "Етаж -1",
        floor2: "Етаж 0",
        floor3: "Етаж 1",
        floorDesc0: "Ниво -1 · Допълнителни пространства",
        floorDesc1: "Ниво 0 · Основна жилищна зона",
        floorDesc2: "Ниво 1 · Спални и лични пространства",
        planLabel: "АРХИТЕКТУРЕН ПЛАН",
        viewLabel: "3D ИЗГЛЕД",
        viewDetail: "РАЗГЛЕДАЙ В ДЕТАЙЛ",

        // GALLERY
        galleryEyebrow: "АТМОСФЕРА И ДЕТАЙЛ",
        galleryTitle: "Галерия",
        galleryText: "Архитектура, природа и детайли, които изграждат характера на SYLVARA.",

        // CONTACT
        contactEyebrow: "СВЪРЖЕТЕ СЕ С НАС",
        contactTitle: "Открийте своето<br>място сред природата.",
        contactText: "Свържете се с нас, за да научите повече за SYLVARA и възможностите за собствена резиденция.",
        name: "ИМЕ",
        email: "ИМЕЙЛ",
        message: "СЪОБЩЕНИЕ",
        send: "ИЗПРАТИ ЗАПИТВАНЕ",
        successMessage: "Успешно изпратено запитване.",

        // FOOTER
        rights: "Всички права запазени.",
        backTop: "НАГОРЕ"
    },

    en: {
        // NAVIGATION
        navConcept: "Concept",
        navPlan: "Masterplan",
        navVilla: "Residence",
        navGallery: "Gallery",
        navContact: "Contact",

        // HERO
        heroEyebrow: "EXCLUSIVE FOREST RESIDENCES",
        heroTitle: "A World of Your Own. Surrounded by Nature.",
        heroSubtitle: "EXCLUSIVE FOREST RESIDENCES",
        heroButton: "EXPLORE THE RESIDENCES",

        // CONCEPT
        conceptEyebrow: "THE SYLVARA EXPERIENCE",
        conceptTitle: "More than a home.<br>A way of life.",
        conceptText: "SYLVARA brings together contemporary architecture, a natural setting and private space in one harmonious residential concept. A place where the tranquillity of the forest becomes part of everyday life, and every detail is designed around comfort, privacy and quality of living.",
        discoverVilla: "DISCOVER THE RESIDENCE",
        conceptQuote: "Architecture with character.<br>Nature without compromise.",

        // MASTERPLAN
        planEyebrow: "SPACE AND HARMONY",
        planTitle: "Designed around nature.",
        planText: "Each residence is carefully positioned in response to the terrain, existing vegetation and natural views. The spaces between homes provide privacy, tranquillity and a sense of freedom.",
        expand: "EXPAND",
        planCaption: "Illustrative masterplan of the residences",

        // VILLA
        villaEyebrow: "ARCHITECTURE",
        villaTitle: "A three-storey residence<br>in harmony with nature",
        villaText: "Space, natural light and contemporary comfort in perfect harmony with the forest.",
        factLevels: "STOREYS",
        factBedrooms: "BEDROOMS",
        factGarden: "PRIVATE GARDEN",
        floorButton: "EXPLORE THE FLOOR PLANS",

        // SEASONS
        seasonEyebrow: "THROUGH THE SEASONS",
        seasonTitle: "One architecture.<br>Four seasons.",
        seasonText: "Nature changes its appearance throughout the year, while the home remains a natural extension of its surroundings.",

        // FLOOR PLANS
        floorEyebrow: "SPACE AND FUNCTIONALITY",
        floorTitle: "Explore the residence<br>floor by floor.",
        floorText: "Every level is thoughtfully designed with a focus on functionality, comfort and natural light.",
        levels: "LEVELS",
        bedrooms: "BEDROOMS",
        floorNote: "Space designed around the way you live.",
        floor1: "Level -1",
        floor2: "Level 0",
        floor3: "Level 1",
        floorDesc0: "Level -1 · Additional living spaces",
        floorDesc1: "Level 0 · Main living area",
        floorDesc2: "Level 1 · Bedrooms and private spaces",
        planLabel: "ARCHITECTURAL PLAN",
        viewLabel: "3D VIEW",
        viewDetail: "VIEW IN DETAIL",

        // GALLERY
        galleryEyebrow: "ATMOSPHERE AND DETAIL",
        galleryTitle: "Gallery",
        galleryText: "Architecture, nature and carefully considered details that define the character of SYLVARA.",

        // CONTACT
        contactEyebrow: "PRIVATE ENQUIRIES",
        contactTitle: "Discover your<br>place in nature.",
        contactText: "Get in touch to learn more about SYLVARA and the opportunity to own a private residence.",
        name: "NAME",
        email: "EMAIL",
        message: "MESSAGE",
        send: "SEND AN ENQUIRY",
        successMessage: "Your enquiry has been sent successfully.",

        // FOOTER
        rights: "All rights reserved.",
        backTop: "BACK TO TOP"
    }
};


/* 02. FLOOR DATA */

const floors = [
    {
        number: "-1",
        plan: "floor-minus-1-plan.jpg",
        view: "floor-minus-1-3d.jpg"
    },
    {
        number: "0",
        plan: "floor-0-plan.jpg",
        view: "floor-0-3d.jpg"
    },
    {
        number: "1",
        plan: "floor-1-plan.jpg",
        view: "floor-1-3d.jpg"
    }
];


/* 03. STATE */

let lang = "bg";
let activeFloor = 1;
let previousFocus = null;

try {
    const savedLang = localStorage.getItem("sylvara-lang");

    if (savedLang && translations[savedLang]) {
        lang = savedLang;
    }
} catch (error) {
    console.warn("Language preference unavailable.");
}


/* 04. ELEMENTS */

const header = document.getElementById("header");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

const compare = document.getElementById("compare");
const summer = document.getElementById("summer");
const divider = document.getElementById("divider");
const seasonRange = document.getElementById("seasonRange");

const planImage = document.getElementById("planImage");
const viewImage = document.getElementById("viewImage");
const floorDescription = document.getElementById("floorDescription");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightboxButton = document.getElementById("closeLightbox");

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");


/* 05. LANGUAGE */

function updateFloorDescription() {

    if (!floorDescription) return;

    floorDescription.textContent =
        translations[lang]["floorDesc" + activeFloor];

}


function setLang(nextLang) {

    if (!translations[nextLang]) return;

    lang = nextLang;

    try {
        localStorage.setItem("sylvara-lang", lang);
    } catch (error) {
        console.warn("Could not save language preference.");
    }

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-t]").forEach(element => {

        const key = element.dataset.t;

        if (translations[lang][key] !== undefined) {
            element.innerHTML = translations[lang][key];
        }

    });

    document.querySelectorAll(".lang").forEach(button => {

        const active = button.dataset.lang === lang;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));

    });

    updateFloorDescription();

}


document.querySelectorAll(".lang").forEach(button => {

    button.addEventListener("click", () => {
        setLang(button.dataset.lang);
    });

});


/* 06. MOBILE NAVIGATION */

function closeMenu() {

    if (!nav || !menuToggle) return;

    nav.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}


function toggleMenu() {

    if (!nav || !menuToggle) return;

    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

}


if (menuToggle) {

    menuToggle.addEventListener("click", event => {
        event.stopPropagation();
        toggleMenu();
    });

}


if (nav) {

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

}


document.addEventListener("click", event => {

    if (
        nav &&
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }

});


window.addEventListener("resize", () => {

    if (window.innerWidth > 850) {
        closeMenu();
    }

});


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();

        if (lightbox && lightbox.classList.contains("open")) {
            closeBox();
        }
    }

});


/* 07. STICKY HEADER */

let lastScroll = 0;

window.addEventListener("scroll", () => {

    const currentScroll = window.scrollY;

    if (header) {
        header.classList.toggle("scrolled", currentScroll > 70);
    }

    lastScroll = currentScroll;

}, { passive: true });


/* 08. SEASON COMPARISON */

function setSeason(value) {

    if (!compare || !summer || !divider) return;

    const position = Math.max(0, Math.min(100, Number(value)));

    const summerImage = summer.querySelector("img");

    summer.style.width = position + "%";

    if (summerImage) {
        summerImage.style.width = compare.clientWidth + "px";
        summerImage.style.maxWidth = "none";
    }

    divider.style.left = position + "%";

}


if (seasonRange) {

    seasonRange.addEventListener("input", event => {
        setSeason(event.target.value);
    });

    window.addEventListener("resize", () => {
        setSeason(seasonRange.value);
    });

    setSeason(seasonRange.value);

}


/* 09. FLOOR SELECTOR */

function changeFloor(index) {

    if (!floors[index] || !planImage || !viewImage) return;

    activeFloor = index;

    const floor = floors[index];

    const base = "assets/images/floors/";

    planImage.style.opacity = "0.25";
    viewImage.style.opacity = "0.25";

    planImage.onload = () => {
        planImage.style.opacity = "1";
    };

    viewImage.onload = () => {
        viewImage.style.opacity = "1";
    };

    planImage.src = base + floor.plan;
    viewImage.src = base + floor.view;

    planImage.alt =
        "SYLVARA Floor " + floor.number + " Architectural Plan";

    viewImage.alt =
        "SYLVARA Floor " + floor.number + " 3D View";

    document.querySelectorAll(".floor-tab").forEach((button, i) => {

        const active = i === index;

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));

    });

    updateFloorDescription();

}


document.querySelectorAll(".floor-tab").forEach(button => {

    button.addEventListener("click", () => {
        changeFloor(Number(button.dataset.floor));
    });

});


changeFloor(1);


/* 10. LIGHTBOX */

function openBox(src, caption = "") {

    if (!lightbox || !lightboxImage || !src) return;

    previousFocus = document.activeElement;

    lightboxImage.src = src;
    lightboxCaption.textContent = caption;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

    if (closeLightboxButton) {
        closeLightboxButton.focus();
    }

}


function closeBox() {

    if (!lightbox) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

    if (lightboxImage) {
        lightboxImage.src = "";
    }

    if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus();
    }

}


document.querySelectorAll("[data-expand]").forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        openBox(
            button.dataset.expand,
            button.dataset.caption || button.textContent.trim()
        );

    });

});


if (planImage) {

    planImage.addEventListener("click", () => {

        openBox(
            planImage.src,
            "SYLVARA — Floor " + floors[activeFloor].number + " — Architectural Plan"
        );

    });

}


if (viewImage) {

    viewImage.addEventListener("click", () => {

        openBox(
            viewImage.src,
            "SYLVARA — Floor " + floors[activeFloor].number + " — 3D View"
        );

    });

}


const floorExpand = document.getElementById("floorExpand");

if (floorExpand) {

    floorExpand.addEventListener("click", () => {

        if (viewImage && viewImage.src) {
            openBox(
                viewImage.src,
                "SYLVARA — Floor " + floors[activeFloor].number + " — 3D View"
            );
        }

    });

}


if (closeLightboxButton) {
    closeLightboxButton.addEventListener("click", closeBox);
}


if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeBox();
        }

    });

}


/* 11. FOOTER YEAR */

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


/* 12. CONTACT FORM */

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        if (formSuccess) {
            formSuccess.classList.remove("visible");
        }

        /*
         * DEMO MODE
         *
         * The form currently displays a local confirmation.
         * Connect FormSubmit, EmailJS or a backend for real delivery.
         */

        if (formSuccess) {
            formSuccess.classList.add("visible");
        }

        contactForm.reset();

    });

    contactForm.addEventListener("input", () => {

        if (formSuccess) {
            formSuccess.classList.remove("visible");
        }

    });

}


/* 13. INITIALIZATION */

setLang(lang);

console.log("SYLVARA — Luxury experience initialized.");
