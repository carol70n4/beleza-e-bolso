/* ============================================
   BELEZA & BOLSO — Main JavaScript
   ============================================ */

// ============================================
// SCROLL INDICATOR BAR
// ============================================
function initScrollIndicator() {
  const indicator = document.createElement('div');
  indicator.className = 'scroll-indicator';
  document.body.prepend(indicator);
  
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    indicator.style.width = scrollPercent + '%';
  });
}

// ============================================
// RIPPLE EFFECT ON BUTTONS
// ============================================
function initRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => observer.observe(el));
}

// ============================================
// MOBILE NAVIGATION
// ============================================
function initMobileNav() {
  const menuBtn = document.querySelector('.header__menu-btn');
  const mobileNav = document.getElementById('mobileNav');
  const closeBtn = document.querySelector('.mobile-nav__close');
  
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  
  if (closeBtn && mobileNav) {
    closeBtn.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
  
  // Close on link click
  document.querySelectorAll('.mobile-nav__links a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
  
  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav?.classList.contains('open')) {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ============================================
// QUANTITY SELECTOR
// ============================================
function initQuantitySelectors() {
  document.querySelectorAll('.quantity-selector').forEach(selector => {
    const minusBtn = selector.querySelector('button:first-child');
    const plusBtn = selector.querySelector('button:last-child');
    const input = selector.querySelector('input');
    
    if (!minusBtn || !plusBtn || !input) return;
    
    minusBtn.addEventListener('click', () => {
      const current = parseInt(input.value) || 1;
      if (current > 1) {
        input.value = current - 1;
        input.dispatchEvent(new Event('change'));
        animateValue(input);
      }
    });
    
    plusBtn.addEventListener('click', () => {
      const current = parseInt(input.value) || 1;
      if (current < 10) {
        input.value = current + 1;
        input.dispatchEvent(new Event('change'));
        animateValue(input);
      }
    });
    
    input.addEventListener('change', () => {
      let value = parseInt(input.value) || 1;
      if (value < 1) value = 1;
      if (value > 10) value = 10;
      input.value = value;
      updateCartTotal();
    });
    
    // Allow only numbers
    input.addEventListener('keypress', (e) => {
      if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
      }
    });
  });
}

function animateValue(element) {
  element.style.transform = 'scale(1.1)';
  setTimeout(() => {
    element.style.transform = 'scale(1)';
  }, 150);
}

// ============================================
// CART FUNCTIONALITY
// ============================================
let cartCount = 2;

function updateCartTotal() {
  // Recalculate from DOM if needed
}

function addToCart(productId = null) {
  cartCount++;
  
  // Update badge
  const cartCountEl = document.querySelector('.header__cart-count');
  if (cartCountEl) {
    cartCountEl.textContent = cartCount;
    cartCountEl.classList.add('bump');
    setTimeout(() => cartCountEl.classList.remove('bump'), 300);
  }
  
  // Show toast
  showToast('Produto adicionado ao carrinho!', 'success');
  
  // Button feedback
  const btn = event?.target;
  if (btn && btn.classList.contains('btn')) {
    const originalText = btn.innerHTML;
    btn.innerHTML = '✓ Adicionado';
    btn.classList.add('btn--loading');
    
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.classList.remove('btn--loading');
    }, 1500);
  }
}

function removeFromCart(itemElement) {
  itemElement.style.opacity = '0';
  itemElement.style.transform = 'translateX(-20px)';
  itemElement.style.maxHeight = itemElement.offsetHeight + 'px';
  
  setTimeout(() => {
    itemElement.style.maxHeight = '0';
    itemElement.style.padding = '0';
    itemElement.style.margin = '0';
  }, 200);
  
  setTimeout(() => {
    itemElement.remove();
    cartCount = Math.max(0, cartCount - 1);
    document.querySelector('.header__cart-count').textContent = cartCount;
    showToast('Item removido do carrinho', 'success');
  }, 500);
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <span class="toast__icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
    <span>${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================
// NEWSLETTER FORM
// ============================================
function initNewsletterForms() {
  document.querySelectorAll('.newsletter__form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      
      if (input && input.value) {
        const btn = form.querySelector('button');
        btn.classList.add('btn--loading');
        
        setTimeout(() => {
          btn.classList.remove('btn--loading');
          showToast('E-mail cadastrado com sucesso!', 'success');
          form.reset();
        }, 1000);
      }
    });
  });
}

// ============================================
// BLOG CATEGORIES FILTER
// ============================================
function initBlogCategories() {
  const categories = document.querySelectorAll('.blog-category');
  
  categories.forEach(category => {
    category.addEventListener('click', () => {
      categories.forEach(c => c.classList.remove('active'));
      category.classList.add('active');
      
      // Animate blog cards
      const cards = document.querySelectorAll('.blog-card');
      cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 100 + (i * 50));
      });
    });
  });
}

// ============================================
// PRODUCT THUMBNAILS
// ============================================
function initProductThumbnails() {
  const thumbnails = document.querySelectorAll('.product-thumbnail');
  const mainImage = document.querySelector('.product-main-image');
  
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbnails.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      
      // Animate main image
      if (mainImage) {
        mainImage.style.opacity = '0';
        mainImage.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          mainImage.style.opacity = '1';
          mainImage.style.transform = 'scale(1)';
        }, 150);
      }
    });
  });
}

// ============================================
// PRODUCT TABS
// ============================================
function initProductTabs() {
  const tabs = document.querySelectorAll('.product-tabs__tab');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
}

// ============================================
// CHECKOUT STEPS
// ============================================
function initCheckoutSteps() {
  const steps = document.querySelectorAll('.checkout-step');
  
  steps.forEach((step, index) => {
    step.addEventListener('click', () => {
      steps.forEach((s, i) => {
        if (i <= index) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
    });
  });
}

// ============================================
// WISHLIST TOGGLE
// ============================================
function initWishlist() {
  document.querySelectorAll('.product-card__wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.toggle('active');
      
      const isActive = btn.classList.contains('active');
      showToast(
        isActive ? 'Adicionado aos favoritos' : 'Removido dos favoritos',
        'success'
      );
    });
  });
}

// ============================================
// QUICK VIEW MODAL
// ============================================
function initQuickView() {
  // Create modal structure
  const modalHTML = `
    <div class="modal-overlay" id="quickViewModal">
      <div class="modal" style="position: relative;">
        <button class="modal__close" aria-label="Fechar">&times;</button>
        <div class="modal__content" style="padding: var(--space-8);">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-8);">
            <div class="product-main-image" style="aspect-ratio: 1; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 80px;" id="modalImage">
              💄
            </div>
            <div>
              <p style="color: var(--color-primary); font-family: var(--font-ui); font-size: var(--text-sm); margin-bottom: var(--space-2);" id="modalCategory">Maquiagem</p>
              <h2 style="font-size: var(--text-2xl); margin-bottom: var(--space-4);" id="modalTitle">Produto</h2>
              <div style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-4); color: var(--color-text-muted); font-size: var(--text-sm);">
                <span style="color: var(--color-accent);">★★★★★</span>
                <span id="modalRating">(0)</span>
              </div>
              <div style="display: flex; align-items: baseline; gap: var(--space-3); margin-bottom: var(--space-6);">
                <span style="font-family: var(--font-ui); font-size: var(--text-2xl); font-weight: var(--weight-bold); color: var(--color-primary);" id="modalPrice">R$ 0,00</span>
              </div>
              <p style="color: var(--color-text-muted); margin-bottom: var(--space-6);" id="modalDescription">
                Descrição do produto aqui.
              </p>
              <div style="display: flex; gap: var(--space-4);">
                <button class="btn btn-primary btn-lg" style="flex: 1;" onclick="addToCart(); closeModal();">
                  Adicionar ao carrinho
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
  
  const modal = document.getElementById('quickViewModal');
  const closeBtn = modal?.querySelector('.modal__close');
  
  // Open modal
  document.querySelectorAll('.product-card__quick-view').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const card = btn.closest('.product-card');
      if (card) {
        const title = card.querySelector('.product-card__title')?.textContent;
        const price = card.querySelector('.product-card__price')?.textContent;
        const rating = card.querySelector('.product-card__rating')?.textContent;
        const image = card.querySelector('.product-card__image')?.innerHTML;
        
        document.getElementById('modalTitle').textContent = title || '';
        document.getElementById('modalPrice').textContent = price || '';
        document.getElementById('modalRating').textContent = rating || '';
        document.getElementById('modalImage').innerHTML = image || '';
      }
      
      modal?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Close modal
  function closeModal() {
    modal?.classList.remove('active');
    document.body.style.overflow = '';
  }
  
  window.closeModal = closeModal;
  
  closeBtn?.addEventListener('click', closeModal);
  
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('active')) {
      closeModal();
    }
  });
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
function initScrollToTop() {
  const btn = document.querySelector('.back-to-top');
  
  if (btn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });
    
    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initHeaderScroll() {
  const header = document.querySelector('.header');
  
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        header.style.boxShadow = 'var(--shadow-md)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }
}

// ============================================
// FORM VALIDATION VISUAL FEEDBACK
// ============================================
function initFormValidation() {
  document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(input => {
    input.addEventListener('blur', function() {
      if (this.value.trim() !== '' || this.required) {
        if (this.validity.valid) {
          this.style.borderColor = 'var(--color-success)';
        } else {
          this.style.borderColor = 'var(--color-primary)';
        }
      }
    });
    
    input.addEventListener('focus', function() {
      this.style.borderColor = 'var(--color-primary)';
    });
    
    input.addEventListener('input', function() {
      if (this.value.trim() !== '') {
        if (this.validity.valid) {
          this.style.borderColor = 'var(--color-success)';
        } else {
          this.style.borderColor = 'var(--color-primary)';
        }
      } else {
        this.style.borderColor = 'var(--color-border)';
      }
    });
  });
}

// ============================================
// CATALOG FILTERS (Interactive)
// ============================================
function initCatalogFilters() {
  const filterSelects = document.querySelectorAll('.form-select');
  const productCards = document.querySelectorAll('.product-card');
  
  filterSelects.forEach(select => {
    select.addEventListener('change', () => {
      // Animate products on filter change
      productCards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50 + (i * 30));
      });
      
      showToast('Filtros atualizados', 'info');
    });
  });
}

// ============================================
// IMAGE LAZY LOADING
// ============================================
function initLazyLoading() {
  if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });
    
    images.forEach(img => imageObserver.observe(img));
  }
}

// ============================================
// SMOOTH SCROLL FOR ANCHORS
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

// ============================================
// INITIALIZE ALL
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initScrollIndicator();
  initRippleEffect();
  initScrollReveal();
  initMobileNav();
  initQuantitySelectors();
  initNewsletterForms();
  initBlogCategories();
  initProductThumbnails();
  initProductTabs();
  initCheckoutSteps();
  initWishlist();
  initQuickView();
  initScrollToTop();
  initHeaderScroll();
  initFormValidation();
  initCatalogFilters();
  initLazyLoading();
  initSmoothScroll();
  
  // Add page enter animation
  document.body.classList.add('page-enter');
});

// ============================================
// CART ITEM REMOVE (Event Delegation)
// ============================================
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('cart-item__remove')) {
    const item = e.target.closest('.cart-item');
    if (item) {
      removeFromCart(item);
    }
  }
});

// ============================================
// EXPORT FOR INLINE USE
// ============================================
window.addToCart = addToCart;
window.showToast = showToast;
