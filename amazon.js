// ----- NAVBARS -----
const navbar = document.createElement("nav");
navbar.classList.add("navbar");

navbar.innerHTML = `
  <section class="left-nav">
    <div class="logo"></div>
    <div class="location">
      <i class="fa-solid fa-location-dot location-icon"></i>
      <div class="location-text">
        <small>Deliver to</small>
        <span>Bhopal</span>
      </div>
    </div>
  </section>
  <section class="search-container">
    <button class="search-sltr">All</button>
    <input type="text" class="search-bar" placeholder="Search Amazon">
    <button class="search-btn"><i class="fa-solid fa-magnifying-glass"></i></button>
  </section>
  <section class="right-nav">
    <div class="cart-order"><i class="fa-solid fa-cart-shopping"></i></div>
    <div class="prime-btn">Prime</div>
    <button class="prf-btn">Sign In</button>
  </section>
`;
document.body.appendChild(navbar);

// ----- SECONDARY NAVBAR -----
const snavbar = document.createElement("div");
snavbar.classList.add("snav");
["MX Player", "Sell", "Bestsellers", "Today's Deals"].forEach(name => {
  const btn = document.createElement("button");
  btn.classList.add("snav-btn");
  btn.textContent = name;
  snavbar.appendChild(btn);
});
document.body.appendChild(snavbar);

// ----- HERO CAROUSEL -----
const hero = document.createElement("div");
hero.classList.add("hero");

const heroInner = document.createElement("div");
heroInner.classList.add("hero-inner");

const heroImages = [
  "https://images.unsplash.com/photo-1723905103559-f2af9240200a?q=80&w=1076&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1170&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1170&auto=format&fit=crop",
  "https://plus.unsplash.com/premium_photo-1670537994863-5ad53a3214e0?q=80&w=1935&auto=format&fit=crop"
];

heroImages.forEach(src => {
  const img = document.createElement("img");
  img.src = src;
  heroInner.appendChild(img);
});

const controls = document.createElement("div");
controls.classList.add("carousel-controls");
controls.innerHTML = `
  <button id="btn-prev" class="carousel-btn">⬆</button>
  <button id="btn-next" class="carousel-btn">⬇</button>
`;

hero.appendChild(heroInner);
hero.appendChild(controls);
document.body.appendChild(hero);

// ----- FLOATING BOXES -----
const floatingImages = [
  [
    "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=600",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600",
    "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=600"
  ],
  [
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=880&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1615396899839-c99c121888b0?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1549049950-48d5887197a0?q=80&w=764&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=60"
  ],
  [
    "https://images.unsplash.com/photo-1564466809058-bf4114d55352?q=80&w=686&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1564466809058-bf4114d55352?q=80&w=686&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=687&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=687&auto=format&fit=crop"
  ]
];

const floatingContainer = document.createElement("div");
floatingContainer.classList.add("floating-container", "hidden");

floatingImages.forEach(imgGroup => {
  const box = document.createElement("div");
  box.classList.add("float-box");

  imgGroup.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Floating product image";
    box.appendChild(img);
  });

  floatingContainer.appendChild(box);
});

hero.appendChild(floatingContainer);

// ----- CAROUSEL FUNCTIONALITY -----
let currentIndex = 0;
const totalSlides = heroImages.length;

const updateCarousel = () => {
  heroInner.style.transform = `translateX(-${currentIndex * 100}%)`;
};

document.querySelector("#btn-prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateCarousel();
});

document.querySelector("#btn-next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateCarousel();
});

// ----- SCROLL REVEAL EFFECT -----
window.addEventListener("scroll", () => {
  const triggerPoint = window.innerHeight * 0.4;
  const scrollPos = window.scrollY;

  if (scrollPos > triggerPoint) {
    floatingContainer.classList.add("visible");
  } else {
    floatingContainer.classList.remove("visible");
  }
});

// ----- CATEGORY SECTION -----
const categorySection = document.createElement("section");
categorySection.classList.add("category-section");

const categories = [
  { title: "Electronics", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600" },
  { title: "Fashion", img: "https://images.unsplash.com/photo-1521334884684-d80222895322?q=80&w=600" },
  { title: "Home Decor", img: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=600" },
  { title: "Gaming", img: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=1170" },
  { title: "Fitness", img: "https://plus.unsplash.com/premium_photo-1661962342128-505f8032ea45?q=80&w=2070" }
];

categories.forEach(cat => {
  const card = document.createElement("div");
  card.classList.add("category-card");

  const img = document.createElement("img");
  img.src = cat.img;
  img.alt = cat.title;

  const title = document.createElement("h3");
  title.textContent = cat.title;

  card.appendChild(img);
  card.appendChild(title);
  categorySection.appendChild(card);
});

window.addEventListener("scroll", () => {
  const revealPoint = window.innerHeight * 0.9;
  const sectionTop = categorySection.getBoundingClientRect().top;

  if (sectionTop < revealPoint) {
    categorySection.classList.add("visible");
  }
});

document.body.appendChild(categorySection);

// ===== Amazon Footer =====
const footer = document.createElement("footer");
footer.classList.add("amazon-footer");

const bigBrand = document.createElement("div");
bigBrand.classList.add("footer-brand");
bigBrand.innerText = "amazon";
footer.appendChild(bigBrand);

const footerLinksContainer = document.createElement("div");
footerLinksContainer.classList.add("footer-links");

const footerSections = [
  {
    title: "Get to Know Us",
    links: ["About Us", "Careers", "Press Releases", "Amazon Science"]
  },
  {
    title: "Connect with Us",
    links: ["Facebook", "Twitter", "Instagram"]
  },
  {
    title: "Make Money with Us",
    links: [
      "Sell on Amazon",
      "Sell under Amazon Accelerator",
      "Protect and Build Your Brand",
      "Amazon Global Selling"
    ]
  },
  {
    title: "Let Us Help You",
    links: [
      "COVID-19 and Amazon",
      "Your Account",
      "Returns Centre",
      "100% Purchase Protection",
      "Amazon App Download",
      "Help"
    ]
  }
];

footerSections.forEach(section => {
  const sectionDiv = document.createElement("div");
  sectionDiv.classList.add("footer-section");

  const title = document.createElement("h3");
  title.innerText = section.title;
  sectionDiv.appendChild(title);

  section.links.forEach(linkText => {
    const link = document.createElement("a");
    link.href = "#";
    link.innerText = linkText;
    sectionDiv.appendChild(link);
  });

  footerLinksContainer.appendChild(sectionDiv);
});

footer.appendChild(footerLinksContainer);

const footerBottom = document.createElement("div");
footerBottom.classList.add("footer-bottom");
footerBottom.innerHTML = `
  <p>Conditions of Use & Sale&nbsp;|&nbsp;Privacy Notice&nbsp;|&nbsp;Interest-Based Ads</p>
  <p>© 1996–2025, Amazon Clone Project, Inc. or its affiliates</p>
`;

footer.appendChild(footerBottom);
document.body.appendChild(footer);
