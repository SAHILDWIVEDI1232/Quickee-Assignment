
const products = [
  {id:1,brand:"NORTH BASIC",name:"Classic Cotton Tee",category:"Fashion",price:499,mrp:799,variant:"S",options:["S","M","L","XL"],image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"},
  {id:2,brand:"URBAN STEP",name:"Everyday Sneakers",category:"Fashion",price:1299,mrp:1999,variant:"7",options:["6","7","8","9","10"],image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"},
  {id:3,brand:"CARRY CO.",name:"Canvas Tote Bag",category:"Fashion",price:399,mrp:599,variant:"Natural",options:["Natural","Black","Blue"],image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"},
  {id:4,brand:"HOME DAYS",name:"Ceramic Coffee Mug",category:"Home",price:299,mrp:449,variant:"White",options:["White","Beige","Green"],image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=700"},
  {id:5,brand:"SOFT SPACE",name:"Cushion Cover Set",category:"Home",price:549,mrp:899,variant:"Set of 2",options:["Set of 2","Set of 4"],image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=700"},
  {id:6,brand:"GLOW LAB",name:"Daily Face Wash",category:"Beauty",price:249,mrp:349,variant:"100 ml",options:["100 ml","200 ml"],image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"},
  {id:7,brand:"PURE CARE",name:"Body Lotion",category:"Beauty",price:349,mrp:499,variant:"200 ml",options:["200 ml","400 ml"],image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"},
  {id:8,brand:"SOUND ON",name:"Wireless Earbuds",category:"Tech",price:1499,mrp:2499,variant:"Black",options:["Black","White"],image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700"},
  {id:9,brand:"DESK MATE",name:"LED Desk Lamp",category:"Home",price:899,mrp:1299,variant:"Black",options:["Black","White"],image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700"},
  {id:10,brand:"TECH NEST",name:"Phone Stand",category:"Tech",price:199,mrp:299,variant:"Silver",options:["Silver","Black"],image:"https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=700"},
  {id:11,brand:"MOVE EASY",name:"Yoga Mat",category:"Home",price:699,mrp:999,variant:"Blue",options:["Blue","Purple","Black"],image:"https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=700"},
  {id:12,brand:"DAILY FIT",name:"Steel Water Bottle",category:"Home",price:449,mrp:699,variant:"750 ml",options:["500 ml","750 ml","1 L"],image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700"}
];

const coupons = [
  {code:"SAVE200",title:"Flat ₹200 off",description:"Get ₹200 off on your order.",min:1499,type:"flat",value:200,expiry:"31 Dec 2026"},
  {code:"QUICK15",title:"15% off up to ₹300",description:"Save 15% on your purchase, up to ₹300.",min:999,type:"percent",value:15,cap:300,expiry:"31 Dec 2026"},
  {code:"FIRST10",title:"10% off up to ₹150",description:"A little welcome discount for your order.",min:499,type:"percent",value:10,cap:150,expiry:"31 Dec 2026"},
  {code:"HOME100",title:"Flat ₹100 off",description:"Special savings on your order.",min:799,type:"flat",value:100,expiry:"31 Dec 2026"},
  {code:"MEGA300",title:"Flat ₹300 off",description:"Save more on a larger cart.",min:2499,type:"flat",value:300,expiry:"31 Dec 2026"}
];

let bag = JSON.parse(localStorage.getItem("quickeeeBag") || "[]");
let appliedCoupon = localStorage.getItem("quickeeeCoupon") || "";
let paymentMethod = "upi";
let upiApp = "Google Pay";
let processing = false;

let address = JSON.parse(localStorage.getItem("quickeeeAddress") || "null") || {
  name: "Your Name",
  phone: "9876543210",
  line: "12, Green Park",
  city: "New Delhi - 110016"
};

function money(n) {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

function saveState() {
  localStorage.setItem("quickeeeBag", JSON.stringify(bag));
  localStorage.setItem("quickeeeCoupon", appliedCoupon);
  updateCount();
}

function updateCount() {
  document.getElementById("bagCount").textContent =
    bag.reduce((s, i) => s + i.qty, 0);
}

function showScreen(name) {
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.add("hidden");
  });

  document.getElementById(name + "Screen").classList.remove("hidden");

  document.getElementById("shopNav").classList.toggle(
    "active", name === "listing"
  );

  if (name === "listing") renderProducts();
  if (name === "bag") renderBag();
  if (name === "coupon") renderCoupons();
  if (name === "checkout") renderCheckout();

  window.scrollTo(0, 0);
}

// PRODUCT LISTING

function renderProducts() {
  const category = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortBy").value;

  let list = products.filter(p =>
    category === "All" || p.category === category
  );

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  if (sort === "discount") {
    list.sort((a, b) =>
      (b.mrp - b.price) / b.mrp -
      (a.mrp - a.price) / a.mrp
    );
  }

  document.getElementById("productGrid").innerHTML =
    list.map(p => {
      const discount = Math.round((1 - p.price / p.mrp) * 100);

      return `
        <article class="product-card">
          <div class="product-image">
            <img src="${p.image}" alt="${p.name}"
              onerror="this.style.display='none'">
            <span class="discount-tag">${discount}% OFF</span>
          </div>

          <div class="product-info">
            <p class="brand">${p.brand}</p>
            <h3>${p.name}</h3>

            <div class="price">
              ${money(p.price)}
              <span class="mrp">${money(p.mrp)}</span>
            </div>

            <div class="variant-row">
              <label for="variant${p.id}">Option</label>
              <select id="variant${p.id}">
                ${p.options.map(o =>
                  `<option ${o === p.variant ? "selected" : ""}>${o}</option>`
                ).join("")}
              </select>
            </div>

            <button class="button dark small-button"
              onclick="addToBag(${p.id})">
              Add to bag
            </button>
          </div>
        </article>
      `;
    }).join("");
}

function addToBag(id) {
  const p = products.find(x => x.id === id);
  const variant = document.getElementById("variant" + id).value;

  const found = bag.find(x =>
    x.id === id && x.variant === variant
  );

  if (found) {
    found.qty++;
  } else {
    bag.push({ id, variant, qty: 1 });
  }

  saveState();
  alert(p.name + " added to your bag");
}

// PRICE CALCULATION

function totals() {
  let mrp = 0;
  let subtotal = 0;

  bag.forEach(i => {
    const p = products.find(x => x.id === i.id);
    mrp += p.mrp * i.qty;
    subtotal += p.price * i.qty;
  });

  const coupon = coupons.find(c => c.code === appliedCoupon);
  let couponDiscount = 0;

  if (coupon && subtotal >= coupon.min) {
    couponDiscount = coupon.type === "flat"
      ? coupon.value
      : Math.min(subtotal * coupon.value / 100, coupon.cap);
  }

  const delivery = subtotal === 0 ? 0 : (subtotal >= 999 ? 0 : 49);

  return {
    mrp,
    subtotal,
    discount: mrp - subtotal,
    couponDiscount,
    delivery,
    total: Math.max(0, subtotal - couponDiscount + delivery)
  };
}

function summaryHTML() {
  const t = totals();

  return `
    <div class="summary-row">
      <span>Total MRP</span>
      <strong>${money(t.mrp)}</strong>
    </div>

    <div class="summary-row">
      <span>Product discount</span>
      <strong class="green">-${money(t.discount)}</strong>
    </div>

    <div class="summary-row">
      <span>Coupon discount</span>
      <strong class="green">-${money(t.couponDiscount)}</strong>
    </div>

    <div class="summary-row">
      <span>Delivery fee</span>
      <strong>${t.delivery ? money(t.delivery) : "FREE"}</strong>
    </div>

    <div class="summary-row summary-total">
      <span>Amount payable</span>
      <strong>${money(t.total)}</strong>
    </div>
  `;
}

// SHOPPING BAG

function renderBag() {
  const root = document.getElementById("bagContent");

  if (!bag.length) {
    root.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🛍️</div>
        <h2>Your bag is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <button class="button dark" onclick="showScreen('listing')">
          Continue shopping
        </button>
      </div>
    `;
    return;
  }

  const t = totals();
  const remaining = Math.max(0, 999 - t.subtotal);
  const coupon = coupons.find(c => c.code === appliedCoupon);

  root.innerHTML = `
    <div class="bag-layout">
      <div class="bag-items">
        ${bag.map((i, index) => {
          const p = products.find(x => x.id === i.id);

          return `
            <article class="bag-item">
              <img src="${p.image}" alt="${p.name}">

              <div>
                <p class="brand">${p.brand}</p>
                <h3>${p.name}</h3>
                <p>Variant: ${i.variant} · ${money(p.price)}</p>

                <div class="item-controls">
                  <select onchange="changeVariant(${index},this.value)">
                    ${p.options.map(o =>
                      `<option ${o === i.variant ? "selected" : ""}>${o}</option>`
                    ).join("")}
                  </select>

                  <div class="stepper">
                    <button onclick="changeQty(${index},-1)">−</button>
                    <span>${i.qty}</span>
                    <button onclick="changeQty(${index},1)">+</button>
                  </div>

                  <button class="remove" onclick="removeItem(${index})">
                    Remove
                  </button>
                </div>
              </div>

              <strong>${money(p.price * i.qty)}</strong>
            </article>
          `;
        }).join("")}
      </div>

      <aside>
        <div class="panel">
          <h3>Price details</h3>
          ${summaryHTML()}

          ${remaining
            ? `<div class="delivery-note">Add ${money(remaining)} more for free delivery.</div>`
            : `<div class="delivery-note">You have unlocked free delivery!</div>`
          }

          <button class="button outline full"
            onclick="showScreen('coupon')">
            View coupons / apply code
          </button>

          ${coupon ? `
            <div class="applied-coupon">
              <span>Applied: <b>${coupon.code}</b></span>
              <button onclick="removeCoupon()">Remove</button>
            </div>
          ` : ""}

          <button class="button dark full"
            style="margin-top:12px"
            onclick="showScreen('checkout')">
            Proceed to checkout
          </button>
        </div>
      </aside>
    </div>
  `;
}

function changeQty(index, delta) {
  bag[index].qty += delta;

  if (bag[index].qty <= 0) {
    bag.splice(index, 1);
  }

  saveState();
  renderBag();
}

function changeVariant(index, value) {
  const item = bag[index];

  const duplicate = bag.find((x, i) =>
    i !== index && x.id === item.id && x.variant === value
  );

  if (duplicate) {
    duplicate.qty += item.qty;
    bag.splice(index, 1);
  } else {
    item.variant = value;
  }

  saveState();
  renderBag();
}

function removeItem(index) {
  bag.splice(index, 1);
  saveState();
  renderBag();
}

// COUPONS

function renderCoupons() {
  const subtotal = totals().subtotal;

  const available = coupons.filter(c => subtotal >= c.min);
  const unavailable = coupons.filter(c => subtotal < c.min);

  const card = (c, disabled) => `
    <div class="coupon-card ${disabled ? "unavailable" : ""}">
      <div class="coupon-top">
        <span class="coupon-code">${c.code}</span>
        <small>Expires ${c.expiry}</small>
      </div>

      <h4>${c.title}</h4>
      <p>${c.description}</p>

      <small>
        Minimum order ${money(c.min)}
        ${disabled ? ` · Add ${money(c.min - subtotal)} more to unlock` : ""}
      </small>

      ${disabled ? "" : `
        <button class="button outline full"
          onclick="applyCoupon('${c.code}')">
          ${appliedCoupon === c.code ? "Applied" : "Apply coupon"}
        </button>
      `}
    </div>
  `;

  document.getElementById("availableCoupons").innerHTML =
    available.length
      ? available.map(c => card(c, false)).join("")
      : "<p class='small-note'>No offers available yet. Add products to unlock offers.</p>";

  document.getElementById("unavailableCoupons").innerHTML =
    unavailable.map(c => card(c, true)).join("") ||
    "<p class='small-note'>All offers are available.</p>";

  document.getElementById("couponInput").value = "";

  document.getElementById("couponMessage").textContent =
    appliedCoupon ? "Currently applied: " + appliedCoupon : "";
}

function applyCoupon(code) {
  const c = coupons.find(x => x.code === code.toUpperCase());
  const subtotal = totals().subtotal;
  const msg = document.getElementById("couponMessage");

  if (!c) {
    msg.textContent = "Invalid coupon code. Please check and try again.";
    return;
  }

  if (subtotal < c.min) {
    msg.textContent = `Add ${money(c.min - subtotal)} more to use this coupon.`;
    return;
  }

  appliedCoupon = c.code;
  saveState();
  msg.textContent = "Coupon applied successfully!";
  renderCoupons();
}

function applyManualCoupon() {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const c = coupons.find(x => x.code === code);

  if (!c) {
    document.getElementById("couponMessage").textContent =
      "Invalid coupon code. Please check and try again.";
    return;
  }

  if (totals().subtotal < c.min) {
    document.getElementById("couponMessage").textContent =
      `Add ${money(c.min - totals().subtotal)} more to unlock ${c.code}.`;
    return;
  }

  appliedCoupon = c.code;
  saveState();

  document.getElementById("couponMessage").textContent =
    "Coupon applied successfully!";

  renderCoupons();
}

function removeCoupon() {
  appliedCoupon = "";
  saveState();
  renderBag();
}

// ADDRESS

function toggleAddressForm() {
  document.getElementById("addressForm").classList.toggle("hidden");
}

function saveAddress() {
  const name = document.getElementById("addressName").value.trim();
  const phone = document.getElementById("addressPhone").value.trim();
  const line = document.getElementById("addressLine").value.trim();
  const city = document.getElementById("addressCity").value.trim();
  const msg = document.getElementById("addressMessage");

  if (!name || !/^\d{10}$/.test(phone) || !line || !city) {
    msg.textContent =
      "Enter name, valid 10-digit phone, address and city/PIN.";
    return;
  }

  address = { name, phone, line, city };

  localStorage.setItem("quickeeeAddress", JSON.stringify(address));

  renderAddress();
  document.getElementById("addressForm").classList.add("hidden");
  msg.textContent = "";
}

function renderAddress() {
  document.getElementById("savedAddress").innerHTML = `
    <strong>${address.name} · ${address.phone}</strong>
    ${address.line}, ${address.city}
  `;
}

// CHECKOUT

function renderCheckout() {
  if (!bag.length) {
    showScreen("bag");
    return;
  }

  renderAddress();

  document.getElementById("checkoutSummary").innerHTML =
    summaryHTML();

  validatePayment();
}

function selectPayment(method) {
  paymentMethod = method;

  ["upi", "card", "netbanking", "cod"].forEach(m => {
    document.getElementById(m + "Fields").classList.toggle(
      "hidden", m !== method
    );

    document.querySelector(`[data-method="${m}"]`).classList.toggle(
      "selected", m === method
    );
  });

  validatePayment();
}

function selectUpiApp(app, button) {
  upiApp = app;

  document.querySelectorAll(".app-pick").forEach(b => {
    b.classList.remove("selected");
  });

  button.classList.add("selected");
  validatePayment();
}

// CARD FORMATTING

function formatCard() {
  const el = document.getElementById("cardNumber");

  el.value = el.value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

  const n = el.value.replace(/\s/g, "");

  document.getElementById("cardType").textContent =
    "Card type: " +
    (n.startsWith("4")
      ? "Visa"
      : (/^5[1-5]/.test(n)
          ? "Mastercard"
          : (/^6/.test(n) ? "RuPay / Other" : "—")
        )
    );
}

function formatExpiry() {
  const el = document.getElementById("cardExpiry");

  let v = el.value.replace(/\D/g, "").slice(0, 4);

  if (v.length > 2) {
    v = v.slice(0, 2) + "/" + v.slice(2);
  }

  el.value = v;
}

// PAYMENT VALIDATION

function validatePayment() {
  const t = totals();
  let valid = false;
  let msg = "";

  if (paymentMethod === "upi") {
    valid = /^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(
      document.getElementById("upiId").value.trim()
    );
  }

  if (paymentMethod === "card") {
    const number = document.getElementById("cardNumber").value.replace(/\s/g, "");
    const expiry = document.getElementById("cardExpiry").value;
    const cvv = document.getElementById("cardCvv").value;
    const name = document.getElementById("cardName").value.trim();

    const [mm, yy] = expiry.split("/");

    valid =
      /^\d{16}$/.test(number) &&
      /^(0[1-9]|1[0-2])$/.test(mm || "") &&
      /^\d{2}$/.test(yy || "") &&
      /^\d{3,4}$/.test(cvv) &&
      name.length > 1;
  }

  if (paymentMethod === "netbanking") {
    valid = !!document.getElementById("bankSelect").value;
  }

  if (paymentMethod === "cod") {
    valid = t.total < 5000;

    if (!valid) {
      msg = "Cash on delivery is available only for orders below ₹5,000.";
    }
  }

  document.getElementById("paymentMessage").textContent = msg;

  const btn = document.getElementById("payButton");

  btn.disabled = !valid || processing;
  btn.textContent = "Pay " + money(t.total);

  return valid;
}

// PLACE ORDER

function placeOrder() {
  if (processing || !validatePayment()) return;

  if (!address.name || !address.phone) {
    alert("Please add a delivery address.");
    return;
  }

  processing = true;

  const btn = document.getElementById("payButton");
  btn.disabled = true;
  btn.textContent = "Processing...";

  setTimeout(() => {
    const t = totals();

    const method =
      paymentMethod === "upi" ? `UPI (${upiApp})` :
      paymentMethod === "card" ? "Card" :
      paymentMethod === "netbanking" ? "Net banking" :
      "Cash on delivery";

    const orderId = "QK" + Date.now().toString().slice(-8);
    const date = new Date().toLocaleString("en-IN");

    const items = bag.map(i => {
      const p = products.find(x => x.id === i.id);
      return `${p.name} (${i.variant}) × ${i.qty}`;
    });

    document.getElementById("successDetails").innerHTML = `
      <div><b>Order ID:</b> ${orderId}</div>
      <div><b>Amount paid:</b> ${money(t.total)}</div>
      <div><b>Payment method:</b> ${method}</div>
      <div><b>Date & time:</b> ${date}</div>
      <div><b>Deliver to:</b> ${address.name}, ${address.city}</div>

      <h3>Items ordered</h3>
      <ul>
        ${items.map(x => `<li>${x}</li>`).join("")}
      </ul>

      <div>
        <b>Estimated delivery:</b>
        ${new Date(Date.now() + 5 * 86400000).toLocaleDateString(
          "en-IN",
          {day:"numeric", month:"short", year:"numeric"}
        )}
      </div>
    `;

    bag = [];
    appliedCoupon = "";

    saveState();
    processing = false;

    showScreen("success");
  }, 1400);
}

function continueShopping() {
  bag = [];
  appliedCoupon = "";

  saveState();
  showScreen("listing");
}

// INITIAL LOAD

updateCount();
renderProducts();
