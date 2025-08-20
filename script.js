//================ header =====================

// Nav Active State
document.querySelectorAll(".navbar li").forEach(li => {
  li.addEventListener("click", function () {
    document.querySelector(".navbar li.active").classList.remove("active");
    this.classList.add("active");
  });
});



//=====================================
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  let index = 0;
  slides[index].classList.add("active");

  function showSlide(newIndex) {
    slides[index].classList.remove("active");
    index = (newIndex + slides.length) % slides.length;
    slides[index].classList.add("active");
  }

  document.getElementById("heroNext").addEventListener("click", () => {
    showSlide(index + 1);
  });

  document.getElementById("heroPrev").addEventListener("click", () => {
    showSlide(index - 1);
  });

  setInterval(() => {
    showSlide(index + 1);
  }, 4000);
});


// ============= footer 

 
  const scrollBtn = document.getElementById("scrollTopBtn");

  window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  };

  scrollBtn.onclick = function() {
    window.scrollTo({top: 0, behavior: "smooth"});
  };
 

const defaultMenu = [
  { category: "Meats", name: "BBQ Ribs", desc: "Tender BBQ ribs with sauce.", price: 14.50, img: "OIP.jpeg" },
  { category: "Meats", name: "Steak", desc: "Juicy grilled steak.", price: 18.00, img: "OIP.jpeg" },
  { category: "Main Dishes", name: "Pizza Margherita", desc: "Classic cheese and tomato pizza.", price: 10.00, img: "OIP.jpeg" },
  { category: "Sandwiches", name: "Veggie Salad", desc: "Garden vegetables with dressing.", price: 6.00, img: "OIP.jpeg" },
  { category: "Offers", name: "Special Offer", desc: "Discounted meal for limited time.", price: 8.00, img: "OIP.jpeg" }
];

// load from localStorage or fallback
let menuData = JSON.parse(localStorage.getItem("menuData")) || defaultMenu;
if (!localStorage.getItem("menuData")) {
  localStorage.setItem("menuData", JSON.stringify(defaultMenu));
}
 
function groupByCategory(items) {
  return items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}




// Render only Offers and Main Dishes for home
function renderHomeMenu() {
  const container = document.getElementById("menu");
  container.innerHTML = "";
  const grouped = groupByCategory(menuData);

  const allowedCategories = ["Offers", "Main Dishes"];

  allowedCategories.forEach(category => {
    if (grouped[category]) {
      let section = document.createElement("section");
      section.className = "menu-section";
      section.innerHTML = `
        <div class="section-head">
          <h3 id="${category.toLowerCase().replace(" ", "-")}">${category}</h3>
        </div>
      `;

      let grid = document.createElement("div");
      grid.className = "grid";

      grouped[category].forEach(item => {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <div class="media"><img src="${item.img}" alt="${item.name}"></div>
          <div class="content">
            <h4 class="title">${item.name}</h4>
            <p class="desc">${item.desc}</p>
            <div class="meta"><span class="price">$${item.price.toFixed(2)}</span></div>
            <a href="#" class="btn cta">Add</a>
          </div>
        `;
        grid.appendChild(card);
      });

      section.appendChild(grid);
      container.appendChild(section);
    }
  });
}

// Call this on home page
renderHomeMenu();


