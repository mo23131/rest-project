document.addEventListener('DOMContentLoaded', () => {
    const addBtns = document.querySelectorAll('.btn.cta');
    const modal = document.getElementById('confirmation-modal');
    const cartCountElement = document.getElementById('cart-count');
    const confirmBtn = modal ? modal.querySelector('#confirm-add') : null;
    const closeModalBtn = modal ? modal.querySelector('.close-btn') : null;
    const itemNameSpan = modal ? modal.querySelector('#item-name') : null;

    let currentItem = {};

    function isLoggedIn() {
        const user = JSON.parse(localStorage.getItem('user'));
        return user && user.loggedIn;
    }

    function updateCartUI() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cartCountElement) cartCountElement.textContent = cart.length;
    }

    updateCartUI();

    addBtns.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            if (!isLoggedIn()) {
                alert('يرجى تسجيل الدخول أولاً لإضافة منتجات إلى سلة التسوق.');
                window.location.href = 'login.html';
                return;
            }

            const card = e.target.closest('.card');
            const itemName = card.querySelector('.title') ? card.querySelector('.title').textContent : '';
            const itemPrice = card.querySelector('.price .new, .meta .price') ? card.querySelector('.price .new, .meta .price').textContent : '';
            const itemDesc = card.querySelector('.desc') ? card.querySelector('.desc').textContent : '';

            currentItem = {
                name: itemName,
                price: itemPrice,
                desc: itemDesc
            };

            if (modal) {
                modal.style.display = 'block';
                if (itemNameSpan) itemNameSpan.textContent = itemName;
            } else {
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                cart.push(currentItem);
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartUI();
                alert('تمت إضافة المنتج بنجاح!');
            }
        });
    });

    if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart.push(currentItem);
            localStorage.setItem('cart', JSON.stringify(cart));
            if (modal) modal.style.display = 'none';
            updateCartUI();
            alert('تمت إضافة المنتج بنجاح!');
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (modal && e.target === modal) {
            modal.style.display = 'none';
        }
    });
});


// Default menu data
  const defaultMenu = [
    { category: "Meats", name: "BBQ Ribs", desc: "Tender BBQ ribs with sauce.", price: 14.50, img: "OIP.jpeg" },
    { category: "Meats", name: "Steak", desc: "Juicy grilled steak.", price: 18.00, img: "OIP.jpeg" },
    { category: "Main Dishes", name: "Pizza Margherita", desc: "Classic cheese and tomato pizza.", price: 10.00, img: "OIP.jpeg" },
    { category: "Sandwiches", name: "Veggie Salad", desc: "Garden vegetables with dressing.", price: 6.00, img: "OIP.jpeg" },
    { category: "Offers", name: "Special Offer", desc: "Discounted meal for limited time.", price: 8.00, img: "OIP.jpeg" }
  ];

  // Load from localStorage or fallback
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

  // Render menu
  function renderMenu() {
    const container = document.getElementById("menu");
    container.innerHTML = "";
    const grouped = groupByCategory(menuData);

    for (let category in grouped) {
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
  }

  renderMenu();
