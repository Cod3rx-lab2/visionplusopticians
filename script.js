const serviceButtons = document.querySelectorAll('.service-tabs button');
const servicePanels = document.querySelectorAll('.service-content');

const DEFAULT_WHATSAPP = '+260768130131';
const ADMIN_EMAIL = 'edwardmushili1@gmail.com';
const ADMIN_EMAIL_ALT = 'edwardmushili1,@gmail.com';
const ADMIN_PASSWORD = 'admin1234';
const STORAGE_WHATSAPP = 'visionplus_whatsapp_number';
const STORAGE_CATALOG = 'visionplus_catalog_items';
const STORAGE_CART = 'visionplus_cart';
const STORAGE_USERS = 'visionplus_users';
const SESSION_CUSTOMER = 'visionplus_customer';

function getUsers() { try { const raw = localStorage.getItem(STORAGE_USERS); return raw ? JSON.parse(raw) : []; } catch (e) { return []; } }
function saveUsers(u) { localStorage.setItem(STORAGE_USERS, JSON.stringify(u)); }

function registerCustomer(name, email, password, phone='') {
  const users = getUsers();
  if (users.find(u => u.email === email)) return { ok: false, message: 'Email already registered' };
  const user = { name, email, password, phone };
  users.push(user); saveUsers(users);
  sessionStorage.setItem(SESSION_CUSTOMER, JSON.stringify(user));
  return { ok: true, user };
}

function loginCustomer(email, password) {
  const users = getUsers();
  const u = users.find(x => x.email === email && x.password === password);
  if (!u) return { ok: false };
  sessionStorage.setItem(SESSION_CUSTOMER, JSON.stringify(u));
  return { ok: true, user: u };
}

function logoutCustomer() { sessionStorage.removeItem(SESSION_CUSTOMER); }

function getCurrentCustomer() { try { const raw = sessionStorage.getItem(SESSION_CUSTOMER); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
function isCustomerLoggedIn() { return !!getCurrentCustomer(); }


function setAdminLoggedIn(val) {
  if (val) sessionStorage.setItem('visionplus_admin_logged_in', '1'); else sessionStorage.removeItem('visionplus_admin_logged_in');
}

function isAdminLoggedIn() {
  return sessionStorage.getItem('visionplus_admin_logged_in') === '1';
}

const appointmentForm = document.getElementById('appointment-form');
const formMessage = document.getElementById('form-message');
const whatsappDisplay = document.getElementById('whatsapp-display');
const framesGrid = document.getElementById('frames-grid');
const casesGrid = document.getElementById('cases-grid');
const adminLoginCard = document.getElementById('admin-login-card');
const adminDashboard = document.getElementById('admin-dashboard');
const adminLoginForm = document.getElementById('admin-login-form');
const adminSettingsForm = document.getElementById('admin-settings-form');
const adminAddItemForm = document.getElementById('admin-add-item-form');
const adminRemoveCategoryForm = document.getElementById('admin-remove-category-form');
const adminLogoutButton = document.getElementById('logout-button');
const adminItemList = document.getElementById('admin-item-list');
const adminWhatsappInput = document.getElementById('admin-whatsapp-number');
const adminItemUploadButton = document.getElementById('admin-item-upload-button');
const adminItemImagePreview = document.getElementById('admin-item-image-preview');
const adminRemoveCategorySelect = document.getElementById('admin-remove-category');
const adminRemoveCategoryPreview = document.getElementById('admin-remove-category-items');
const adminRemoveCategoryMessage = document.getElementById('admin-remove-category-message');
const adminSettingsMessage = document.getElementById('admin-settings-message');
const adminAddMessage = document.getElementById('admin-add-message');
const adminLoginError = document.getElementById('admin-login-error');
const adminNavLink = document.getElementById('admin-nav-link');
const cartNavLink = document.getElementById('cart-nav-link');
const cartContents = document.getElementById('cart-contents');
const cartActions = document.getElementById('cart-actions');

const defaultCatalog = [
  {
    id: 'frame-1',
    category: 'frames',
    title: 'Classic Rectangle Frames',
    description: 'Timeless shape, lightweight fit, and polish-ready design for everyday wear.',
    image: 'images/WhatsApp Image 2026-07-23 at 22.22.35.jpeg',
  },
  {
    id: 'frame-2',
    category: 'frames',
    title: 'Modern Round Frames',
    description: 'Bold, fashionable, and perfect for a statement look with clear prescription lenses.',
    image: 'images/WhatsApp Image 2026-07-23 at 22.22.46.jpeg',
  },
  {
    id: 'frame-3',
    category: 'frames',
    title: 'Lightweight Metal Frames',
    description: 'Sleek metal design with adjustable nose pads and a refined finish.',
    image: 'images/WhatsApp Image 2026-07-23 at 22.22.56.jpeg',
  },
  {
    id: 'case-1',
    category: 'cases',
    title: 'Protective Hard Case',
    description: 'Sturdy, impact-resistant case with soft interior for safe storage.',
    image: 'images/WhatsApp Image 2026-07-23 at 22.22.34.jpeg',
  },
  {
    id: 'case-2',
    category: 'cases',
    title: 'Soft Travel Pouch',
    description: 'Light and compact, ideal for a purse or backpack on the go.',
    image: 'images/WhatsApp Image 2026-07-23 at 22.22.47.jpeg',
  },
  {
    id: 'case-3',
    category: 'cases',
    title: 'Luxury Designer Case',
    description: 'Premium finish with a secure magnetic closure and elegant style.',
    image: 'images/WhatsApp Image 2026-07-23 at 22.22.55.jpeg',
  },
];

let catalogItems = loadCatalog();
let currentWhatsApp = loadWhatsAppNumber();

function loadCatalog() {
  try {
    const saved = localStorage.getItem(STORAGE_CATALOG);
    return saved ? JSON.parse(saved) : defaultCatalog;
  } catch (error) {
    console.warn('Unable to parse saved catalog:', error);
    return defaultCatalog;
  }
}

function saveCatalog(items) {
  catalogItems = items;
  localStorage.setItem(STORAGE_CATALOG, JSON.stringify(items));
}

function createToast(message, options = {}) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${options.type || 'info'}`.trim();
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-hidden');
    setTimeout(() => toast.remove(), 200);
  }, options.duration || 3200);
}

function loadWhatsAppNumber() {
  const saved = localStorage.getItem(STORAGE_WHATSAPP);
  return saved || DEFAULT_WHATSAPP;
}

function saveWhatsAppNumber(number) {
  currentWhatsApp = number;
  localStorage.setItem(STORAGE_WHATSAPP, number);
}

function normalizeWhatsApp(number) {
  return number.replace(/[^+0-9]/g, '');
}

function updateWhatsAppDisplay() {
  if (whatsappDisplay) {
    whatsappDisplay.textContent = currentWhatsApp;
  }
  if (adminWhatsappInput) {
    adminWhatsappInput.value = currentWhatsApp;
  }
}

function findCatalogItem(itemId) {
  return catalogItems.find((item) => item.id === itemId);
}

function updateNavLinks() {
  if (adminNavLink) {
    adminNavLink.style.display = 'inline-flex';
  }
  if (cartNavLink) {
    const loggedIn = isCustomerLoggedIn();
    cartNavLink.style.display = loggedIn ? 'inline-flex' : 'none';
    cartNavLink.textContent = loggedIn ? `Cart (${getCartCount()})` : 'Cart';
  }
}

function getCartDetails() {
  return loadCart().map((cartItem) => {
    const catalogItem = findCatalogItem(cartItem.id) || {};
    return {
      id: cartItem.id,
      qty: cartItem.qty,
      title: catalogItem.title || 'Unknown item',
      description: catalogItem.description || '',
      image: catalogItem.image || '',
      price: Number(catalogItem.price || 0),
    };
  });
}

function buildOrderDetailsUrl(payload) {
  const orderUrl = new URL('order.html', window.location.href);
  orderUrl.searchParams.set('cart', JSON.stringify(payload));
  return orderUrl.href;
}

function buildWhatsAppOrderMessage(items, orderLink) {
  const user = getCurrentCustomer();
  const lines = [];
  lines.push(`Order from ${user?.name || 'Customer'} (${user?.email || 'no email'})`);
  if (user?.phone) {
    lines.push(`Phone: ${user.phone}`);
  }
  lines.push('Items:');
  items.forEach((item) => {
    lines.push(`- ${item.title} x${item.qty} @ ZMW ${item.price.toFixed(2)} = ZMW ${(item.price * item.qty).toFixed(2)}`);
  });
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  lines.push(`Total: ZMW ${total.toFixed(2)}`);
  if (orderLink) {
    lines.push('Order details:');
    lines.push(orderLink);
  }
  return lines.join('\n');
}

function sendCartToWhatsApp() {
  const user = getCurrentCustomer();
  if (!user) {
    createAccountModal();
    openAccountModal();
    return;
  }
  const items = getCartDetails();
  if (!items.length) {
    createToast('Add items to cart before sending an order.', { type: 'warning' });
    return;
  }
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const payload = { customer: user, items, total };
  const orderLink = buildOrderDetailsUrl(payload);
  const text = encodeURIComponent(buildWhatsAppOrderMessage(items, orderLink));
  const number = normalizeWhatsApp(currentWhatsApp).replace('+', '');
  const whatsappUrl = `https://wa.me/${number}?text=${text}`;
  window.open(whatsappUrl, '_blank');
}

function reviewOrderSummary() {
  const user = getCurrentCustomer();
  if (!user) {
    createAccountModal();
    openAccountModal();
    return;
  }
  const items = getCartDetails();
  if (!items.length) {
    createToast('Add items to cart before reviewing your order.', { type: 'warning' });
    return;
  }
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const payload = { customer: user, items, total };
  window.location.href = `order.html?cart=${encodeURIComponent(JSON.stringify(payload))}`;
}

function renderCartPage() {
  if (!cartContents) return;
  const items = getCartDetails();
  if (!items.length) {
    cartContents.innerHTML = '<div class="cart-empty"><p>Your cart is empty. Log in and add products to begin.</p></div>';
    if (cartActions) cartActions.innerHTML = '';
    return;
  }
  cartContents.innerHTML = items.map((item) => `
    <div class="cart-item" data-cart-id="${item.id}">
      <img src="${item.image}" alt="${item.title}" />
      <div class="cart-item-details">
        <h4>${item.title}</h4>
        <p>${item.description}</p>
        <p class="price">ZMW ${item.price.toFixed(2)}</p>
      </div>
      <div class="cart-item-actions">
        <div class="cart-row">
          <button class="button-secondary cart-decrease" type="button">−</button>
          <span>${item.qty}</span>
          <button class="button-secondary cart-increase" type="button">+</button>
        </div>
        <button class="button danger-button cart-remove" type="button">Remove</button>
      </div>
    </div>
  `).join('');

  if (cartActions) {
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartActions.innerHTML = `
      <div class="cart-summary">
        <div>
          <strong>${items.length} item${items.length === 1 ? '' : 's'}</strong>
          <div>Total: ZMW ${total.toFixed(2)}</div>
        </div>
        <div class="cart-actions-buttons">
          <button id="clear-cart-button" class="button-secondary" type="button">Clear cart</button>
          <button id="review-order-button" class="button-secondary" type="button">Review summary</button>
          <button id="send-whatsapp-order" class="button" type="button">Send order via WhatsApp</button>
        </div>
      </div>
    `;
  }

  cartContents.querySelectorAll('.cart-increase').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.closest('[data-cart-id]')?.getAttribute('data-cart-id');
      if (!itemId) return;
      const cart = loadCart();
      const entry = cart.find((c) => c.id === itemId);
      if (entry) entry.qty += 1;
      saveCart(cart);
      updateCartButton();
      updateNavLinks();
      renderCartPage();
    });
  });

  cartContents.querySelectorAll('.cart-decrease').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.closest('[data-cart-id]')?.getAttribute('data-cart-id');
      if (!itemId) return;
      const cart = loadCart();
      const entry = cart.find((c) => c.id === itemId);
      if (entry) {
        entry.qty = Math.max(1, entry.qty - 1);
        saveCart(cart);
        updateCartButton();
        updateNavLinks();
        renderCartPage();
      }
    });
  });

  cartContents.querySelectorAll('.cart-remove').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.closest('[data-cart-id]')?.getAttribute('data-cart-id');
      if (!itemId) return;
      const cart = loadCart().filter((c) => c.id !== itemId);
      saveCart(cart);
      updateCartButton();
      updateNavLinks();
      renderCartPage();
    });
  });

  if (cartActions) {
    const clearButton = document.getElementById('clear-cart-button');
    const reviewButton = document.getElementById('review-order-button');
    const sendButton = document.getElementById('send-whatsapp-order');
    clearButton?.addEventListener('click', () => {
      saveCart([]);
      updateCartButton();
      updateNavLinks();
      renderCartPage();
    });
    reviewButton?.addEventListener('click', reviewOrderSummary);
    sendButton?.addEventListener('click', sendCartToWhatsApp);
  }
}

function renderCatalog() {
  if (framesGrid) framesGrid.innerHTML = '';
  if (casesGrid) casesGrid.innerHTML = '';
  catalogItems.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" />
      <h4>${item.title}</h4>
      <p>${item.description}</p>
      <div class="product-meta">
        <span class="price">ZMW ${Number(item.price || 0).toFixed(2)}</span>
      </div>
      <div class="add-to-cart">
        <input type="number" min="1" value="1" class="qty-input" data-item-id="${item.id}" />
        <button class="button add-cart-button" data-add-id="${item.id}">Add to cart</button>
      </div>
    `;

    if (item.category === 'frames' && framesGrid) framesGrid.appendChild(card);
    if (item.category === 'cases' && casesGrid) casesGrid.appendChild(card);

    const addBtn = card.querySelector('[data-add-id]');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const qtyInput = card.querySelector('.qty-input');
        const qty = Math.max(1, parseInt(qtyInput?.value || '1', 10));
        addToCart(item.id, qty);
      });
    }
  });
}

// --- Cart helpers ---
function loadCart() {
  try { const raw = localStorage.getItem(STORAGE_CART); return raw ? JSON.parse(raw) : []; } catch (e) { return []; }
}

function saveCart(cart) { localStorage.setItem(STORAGE_CART, JSON.stringify(cart)); }

function getCartCount() { return loadCart().reduce((s, it) => s + (it.qty || 0), 0); }

function addToCart(itemId, qty = 1) {
  if (!isCustomerLoggedIn()) {
    // prompt customer to login/register
    const btn = document.getElementById('account-button');
    if (btn) btn.click();
    alert('Please log in or register to add items to cart.');
    return;
  }
  const item = catalogItems.find(i => i.id === itemId);
  if (!item) return;
  const cart = loadCart();
  const existing = cart.find(c => c.id === itemId);
  if (existing) existing.qty += qty; else cart.push({ id: itemId, qty });
  saveCart(cart);
  updateCartButton();
  alert('Added to cart');
}

function updateCartButton() {
  const btn = document.getElementById('floating-cart-button');
  const count = getCartCount();
  if (btn) {
    btn.textContent = `Cart (${count})`;
  }
  if (cartNavLink) {
    cartNavLink.style.display = isCustomerLoggedIn() ? 'inline-flex' : 'none';
    cartNavLink.textContent = isCustomerLoggedIn() ? `Cart (${count})` : 'Cart';
  }
}

function createAccountModal() {
  if (document.getElementById('account-modal')) return;
  const div = document.createElement('div');
  div.id = 'account-modal';
  div.className = 'modal hidden';
  div.innerHTML = `
    <div class="modal-content">
      <button type="button" class="modal-close" aria-label="Close account dialog">×</button>
      <h3 id="account-modal-title">Account access</h3>
      <p class="modal-subtitle">Log in or register to start shopping, manage your cart, and book appointments.</p>
      <div id="account-forms">
        <form id="customer-login-form" class="account-card">
          <h4>Log in</h4>
          <div class="input-group"><label for="cust-login-email">Email</label><input id="cust-login-email" type="email" required /></div>
          <div class="input-group password-toggle-wrapper"><label for="cust-login-password">Password</label><input id="cust-login-password" type="password" required /><button type="button" id="toggle-login-password" class="password-toggle">Show</button></div>
          <div class="form-actions"><button class="button" type="submit">Log in</button><button type="button" id="switch-to-register" class="button-secondary">Register</button></div>
          <p id="customer-login-msg" style="display:none;color:#c53030;margin:0;font-weight:600;"></p>
        </form>
        <form id="customer-register-form" class="account-card" style="display:none">
          <h4>Create account</h4>
          <div class="input-group"><label for="cust-name">Full name</label><input id="cust-name" type="text" required /></div>
          <div class="input-group"><label for="cust-email">Email</label><input id="cust-email" type="email" required /></div>
          <div class="input-group"><label for="cust-phone">Phone</label><input id="cust-phone" type="text" /></div>
          <div class="input-group password-toggle-wrapper"><label for="cust-password">Password</label><input id="cust-password" type="password" required /><button type="button" id="toggle-register-password" class="password-toggle">Show</button></div>
          <div class="form-actions"><button class="button" type="submit">Register</button><button type="button" id="switch-to-login" class="button-secondary">Back to log in</button></div>
          <p id="customer-register-msg" style="display:none;color:#0f4c81;margin:0;font-weight:600;"></p>
        </form>
      </div>
      <div id="account-info" class="account-card" style="display:none">
        <h4>Signed in</h4>
        <div id="account-user"></div>
        <div class="form-actions"><button id="customer-logout" class="button-secondary">Logout</button><button id="close-account-modal" class="button">Close</button></div>
      </div>
    </div>
  `;
  document.body.appendChild(div);

  // wiring
  const loginForm = document.getElementById('customer-login-form');
  const regForm = document.getElementById('customer-register-form');
  const switchToReg = document.getElementById('switch-to-register');
  const switchToLogin = document.getElementById('switch-to-login');
  const accountInfo = document.getElementById('account-info');
  const accountForms = document.getElementById('account-forms');
  const closeBtn = document.getElementById('close-account-modal');
  const modalClose = document.querySelector('#account-modal .modal-close');
  const logoutBtn = document.getElementById('customer-logout');

  switchToReg.addEventListener('click', () => { loginForm.style.display = 'none'; regForm.style.display = 'block'; });
  switchToLogin.addEventListener('click', () => { regForm.style.display = 'none'; loginForm.style.display = 'block'; });
  closeBtn.addEventListener('click', closeAccountModal);
  modalClose?.addEventListener('click', closeAccountModal);
  logoutBtn.addEventListener('click', () => { logoutCustomer(); updateAccountDisplay(); closeAccountModal(); });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('cust-login-email').value.trim();
    const pwd = document.getElementById('cust-login-password').value;
    const res = loginCustomer(email, pwd);
    if (!res.ok) { document.getElementById('customer-login-msg').textContent = 'Invalid credentials'; document.getElementById('customer-login-msg').style.display = 'block'; return; }
    document.getElementById('customer-login-msg').style.display = 'none';
    updateAccountDisplay();
    closeAccountModal();
  });

  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cust-name').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const pwd = document.getElementById('cust-password').value;
    const res = registerCustomer(name, email, pwd, phone);
    if (!res.ok) { document.getElementById('customer-register-msg').textContent = res.message; document.getElementById('customer-register-msg').style.display = 'block'; return; }
    document.getElementById('customer-register-msg').textContent = 'Account created'; document.getElementById('customer-register-msg').style.display = 'block';
    updateAccountDisplay();
    setTimeout(() => closeAccountModal(), 900);
  });

  const toggleLoginPassword = document.getElementById('toggle-login-password');
  const toggleRegisterPassword = document.getElementById('toggle-register-password');

  toggleLoginPassword?.addEventListener('click', () => {
    const input = document.getElementById('cust-login-password');
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggleLoginPassword.textContent = isPassword ? 'Hide' : 'Show';
  });

  toggleRegisterPassword?.addEventListener('click', () => {
    const input = document.getElementById('cust-password');
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    toggleRegisterPassword.textContent = isPassword ? 'Hide' : 'Show';
  });
}

function openAccountModal() { const m = document.getElementById('account-modal'); if (!m) return; m.classList.remove('hidden'); }
function closeAccountModal() { const m = document.getElementById('account-modal'); if (!m) return; m.classList.add('hidden'); }

function updateAccountDisplay() {
  const btns = document.querySelectorAll('#account-button');
  const user = getCurrentCustomer();
  btns.forEach(b => {
    b.innerHTML = '<span class="account-icon">👤</span>';
    b.title = user ? `Signed in as ${user.name || user.email}` : 'Account';
  });
  const accountInfo = document.getElementById('account-info');
  const accountForms = document.getElementById('account-forms');
  if (accountInfo && accountForms) {
    if (user) {
      accountForms.style.display = 'none';
      accountInfo.style.display = 'block';
      document.getElementById('account-user').textContent = `${user.name || ''} (${user.email})`;
    } else {
      accountForms.style.display = 'grid';
      accountInfo.style.display = 'none';
    }
  }
  updateNavLinks();
}

function deleteCatalogItem(itemId, itemTitle) {
  const confirmation = confirm(`Delete "${itemTitle}" from the catalog? This action cannot be undone.`);
  if (!confirmation) return;

  const updatedCatalog = catalogItems.filter((product) => product.id !== itemId);
  saveCatalog(updatedCatalog);
  renderCatalog();
  renderAdminItemList();
  createToast(`Removed “${itemTitle}” from the catalog.`, { type: 'success' });
}

function renderAdminItemList() {
  if (!adminItemList) return;
  adminItemList.innerHTML = '';

  catalogItems.forEach((item) => {
    const entry = document.createElement('div');
    entry.className = 'admin-item-entry';
    entry.innerHTML = `
      <div class="admin-item-header">
        <div>
          <strong>${item.title}</strong>
          <p style="margin:0.35rem 0 0; color: var(--muted);">${item.category}</p>
        </div>
        <button class="button danger-button" type="button" data-delete-id="${item.id}">Delete</button>
      </div>
      <p style="margin:0.75rem 0 0; color: var(--text);">${item.description}</p>
      ${item.image ? `<img src="${item.image}" alt="${item.title}" />` : ''}
    `;
    adminItemList.appendChild(entry);

    const deleteButton = entry.querySelector('[data-delete-id]');
    if (deleteButton) {
      deleteButton.addEventListener('click', () => deleteCatalogItem(item.id, item.title));
    }
  });
}

function showAdminDashboard() {
  if (adminLoginCard) adminLoginCard.style.display = 'none';
  if (adminDashboard) adminDashboard.classList.remove('hidden');
}

function hideAdminDashboard() {
  if (adminLoginCard) adminLoginCard.style.display = 'block';
  if (adminDashboard) adminDashboard.classList.add('hidden');
}

function handleAdminLogin(event) {
  event.preventDefault();
  if (!adminLoginForm) return;

  const email = adminLoginForm.querySelector('#admin-email')?.value.trim() || '';
  const password = adminLoginForm.querySelector('#admin-password')?.value || '';

  const normalizedEmail = email.replace(',', '@').toLowerCase();
  const validEmail = normalizedEmail === ADMIN_EMAIL.toLowerCase() || normalizedEmail === ADMIN_EMAIL_ALT.replace(',', '@').toLowerCase();
  const validPassword = password === ADMIN_PASSWORD;

  if (validEmail && validPassword) {
    if (adminLoginError) adminLoginError.style.display = 'none';
    setAdminLoggedIn(true);
    showAdminDashboard();
    updateWhatsAppDisplay();
    renderAdminItemList();
    updateNavLinks();
  } else if (adminLoginError) {
    adminLoginError.style.display = 'block';
  }
}

function handleAdminSettings(event) {
  event.preventDefault();
  if (!adminWhatsappInput) return;
  const number = normalizeWhatsApp(adminWhatsappInput.value) || DEFAULT_WHATSAPP;
  saveWhatsAppNumber(number);
  updateWhatsAppDisplay();
  if (adminSettingsMessage) {
    adminSettingsMessage.style.display = 'block';
    setTimeout(() => {
      adminSettingsMessage.style.display = 'none';
    }, 2500);
  }
}

function updateAdminRemoveCategoryPreview() {
  const category = adminRemoveCategorySelect?.value;
  if (!category || !adminRemoveCategoryPreview) return;
  const matching = catalogItems.filter(item => item.category === category);
  if (!matching.length) {
    adminRemoveCategoryPreview.innerHTML = '<p style="margin:0; color:var(--muted);">No items found in this category.</p>';
    return;
  }
  adminRemoveCategoryPreview.innerHTML = matching.map(item => `
    <div style="padding:0.75rem; border-radius:12px; background:white; border:1px solid rgba(15,76,129,0.08);">
      <strong>${item.title}</strong>
      <p style="margin:0.35rem 0 0; color:var(--muted);">${item.description}</p>
    </div>
  `).join('');
}

function handleAdminRemoveCategory(event) {
  event.preventDefault();
  if (!adminRemoveCategoryForm) return;
  const category = adminRemoveCategoryForm.querySelector('#admin-remove-category')?.value;
  if (!category) return;
  const matching = catalogItems.filter(item => item.category === category);
  if (!matching.length) {
    createToast(`No items found in ${category}.`, { type: 'warning' });
    return;
  }
  const confirmed = confirm(`Remove all ${category} items from the catalog? This cannot be undone.`);
  if (!confirmed) return;
  const updated = catalogItems.filter(item => item.category !== category);
  saveCatalog(updated);
  renderCatalog();
  renderAdminItemList();
  updateAdminRemoveCategoryPreview();
  createToast(`Removed ${matching.length} ${category} item${matching.length === 1 ? '' : 's'}.`, { type: 'success' });
}

async function handleAdminAddItem(event) {
  event.preventDefault();
  if (!adminAddItemForm) return;

  const category = adminAddItemForm.querySelector('#admin-item-category')?.value;
  const fileInput = adminAddItemForm.querySelector('#admin-item-image');
  const title = adminAddItemForm.querySelector('#admin-item-title')?.value.trim();
  const description = adminAddItemForm.querySelector('#admin-item-description')?.value.trim();
  const price = parseFloat(adminAddItemForm.querySelector('#admin-item-price')?.value || '0') || 0;

  if (!category || !title || !description) return;
  const file = fileInput?.files && fileInput.files[0];
  if (!file) return;

  const dataUrl = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });

  const item = {
    id: `${category}-${Date.now()}`,
    category,
    title,
    description,
    image: dataUrl,
    price,
  };

  saveCatalog([...catalogItems, item]);
  renderCatalog();
  renderAdminItemList();

  if (adminAddMessage) {
    adminAddMessage.style.display = 'block';
    setTimeout(() => {
      adminAddMessage.style.display = 'none';
    }, 2500);
  }

  if (adminItemImagePreview) {
    adminItemImagePreview.style.display = 'none';
    adminItemImagePreview.src = '';
  }

  adminAddItemForm.reset();
}

function handleAppointmentSubmit(event) {
  event.preventDefault();
  if (!appointmentForm) return;

  const name = appointmentForm.querySelector('#name')?.value.trim();
  const email = appointmentForm.querySelector('#email')?.value.trim();
  const phonePrefix = appointmentForm.querySelector('#phone-prefix')?.value || '';
  const phone = appointmentForm.querySelector('#phone')?.value.trim() || '';
  const service = appointmentForm.querySelector('#service')?.value;
  const date = appointmentForm.querySelector('#date')?.value;
  const timeSlot = appointmentForm.querySelector('#time-slot')?.value || '';
  const message = appointmentForm.querySelector('#message')?.value.trim();

  const number = normalizeWhatsApp(currentWhatsApp);
  const text = encodeURIComponent(
    `Appointment request from ${name}\n` +
    `Email: ${email}\n` +
    `Phone: ${phonePrefix} ${phone}\n` +
    `Service: ${service}\n` +
    `Preferred date: ${date}\n` +
    `Preferred time: ${timeSlot}\n` +
    `Notes: ${message || 'N/A'}`
  );
  const whatsappUrl = `https://wa.me/${number.replace('+', '')}?text=${text}`;

  if (formMessage) {
    formMessage.textContent = 'Your appointment request is being sent to WhatsApp.';
    formMessage.style.display = 'block';
  }

  window.open(whatsappUrl, '_blank');
  appointmentForm.reset();
}

function initialize() {
  createAccountModal();
  updateAccountDisplay();
  updateWhatsAppDisplay();
  renderCatalog();
  renderAdminItemList();
  updateCartButton();
  // wire account buttons
  document.querySelectorAll('#account-button').forEach(b => b.addEventListener('click', (e) => { e.preventDefault(); updateAccountDisplay(); openAccountModal(); }));

  serviceButtons.forEach((button) => {
    button.addEventListener('click', () => {
      serviceButtons.forEach((btn) => btn.classList.remove('active'));
      servicePanels.forEach((panel) => panel.classList.remove('active'));

      button.classList.add('active');
      const target = document.getElementById(button.dataset.target);
      if (target) {
        target.classList.add('active');
      }
    });
  });

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', handleAppointmentSubmit);
  }

  if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', handleAdminLogin);
  }

  if (adminSettingsForm) {
    adminSettingsForm.addEventListener('submit', handleAdminSettings);
  }

  if (adminRemoveCategoryForm) {
    adminRemoveCategoryForm.addEventListener('submit', handleAdminRemoveCategory);
  }

  if (adminRemoveCategorySelect) {
    adminRemoveCategorySelect.addEventListener('change', updateAdminRemoveCategoryPreview);
    updateAdminRemoveCategoryPreview();
  }

  if (adminAddItemForm) {
    adminAddItemForm.addEventListener('submit', handleAdminAddItem);
    const fileInput = adminAddItemForm.querySelector('#admin-item-image');
    if (adminItemUploadButton && fileInput) {
      adminItemUploadButton.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', () => {
        if (!fileInput.files || !fileInput.files[0]) {
          adminItemImagePreview.style.display = 'none';
          adminItemImagePreview.src = '';
          return;
        }
        const file = fileInput.files[0];
        const reader = new FileReader();
        reader.onload = () => {
          adminItemImagePreview.src = reader.result;
          adminItemImagePreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
      });
    }
  }

  if (adminLogoutButton) {
    adminLogoutButton.addEventListener('click', () => {
      setAdminLoggedIn(false);
      hideAdminDashboard();
      updateNavLinks();
    });
  }

  if (isAdminLoggedIn()) showAdminDashboard(); else hideAdminDashboard();
  updateNavLinks();
  setActiveNavLink();
  if (cartContents) renderCartPage();
}

function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach((link) => {
    const href = link.getAttribute('href') || '';
    let normalized = href.split('#')[0].split('?')[0];
    if (!normalized) normalized = 'index.html';
    const active = normalized === currentPage || (currentPage === 'index.html' && href === '#about');
    link.classList.toggle('active', active);
  });
}

initialize();
