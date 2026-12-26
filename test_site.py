from playwright.sync_api import sync_playwright
import os

def test_site():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={'width': 1280, 'height': 720})
        
        # Get the project directory
        project_dir = os.path.dirname(os.path.abspath(__file__))
        base_url = f'file:///{project_dir.replace(chr(92), "/")}'
        
        print("=== Stage 7: Testando o Site ===\n")
        
        # Test 1: Home page loads
        print("1. Testando Home page...")
        page.goto(f'{base_url}/index.html')
        page.wait_for_load_state('networkidle')
        
        title = page.title()
        assert "Beleza & Bolso" in title, f"Title should contain 'Beleza & Bolso', got: {title}"
        print(f"   ✓ Title: {title}")
        
        # Check hero section
        hero_title = page.locator('.hero__title').inner_text()
        assert "Beleza que cabe no seu bolso" in hero_title
        print(f"   ✓ Hero title found: {hero_title[:50]}...")
        
        # Take screenshot
        page.screenshot(path=f'{project_dir}/screenshots/home.png', full_page=True)
        print("   ✓ Screenshot saved: home.png")
        
        # Test 2: Navigation links
        print("\n2. Testando navegação...")
        nav_links = page.locator('.header__nav a').all()
        print(f"   ✓ Found {len(nav_links)} navigation links")
        
        # Test 3: Product cards
        print("\n3. Testando cards de produtos...")
        product_cards = page.locator('.product-card').all()
        print(f"   ✓ Found {len(product_cards)} product cards on home page")
        
        # Test 4: Catalog page
        print("\n4. Testando Catálogo...")
        page.goto(f'{base_url}/catalog.html')
        page.wait_for_load_state('networkidle')
        
        catalog_products = page.locator('.product-card').all()
        print(f"   ✓ Found {len(catalog_products)} products in catalog")
        
        # Check filters
        filters = page.locator('.form-select').all()
        print(f"   ✓ Found {len(filters)} filter options")
        
        page.screenshot(path=f'{project_dir}/screenshots/catalog.png', full_page=True)
        print("   ✓ Screenshot saved: catalog.png")
        
        # Test 5: Product detail page
        print("\n5. Testando página de produto...")
        page.goto(f'{base_url}/product.html')
        page.wait_for_load_state('networkidle')
        
        product_title = page.locator('.product-info__title').inner_text()
        print(f"   ✓ Product: {product_title}")
        
        price = page.locator('.product-info__price-current').inner_text()
        print(f"   ✓ Price: {price}")
        
        page.screenshot(path=f'{project_dir}/screenshots/product.png', full_page=True)
        print("   ✓ Screenshot saved: product.png")
        
        # Test 6: Cart page
        print("\n6. Testando Carrinho...")
        page.goto(f'{base_url}/cart.html')
        page.wait_for_load_state('networkidle')
        
        cart_items = page.locator('.cart-item').all()
        print(f"   ✓ Found {len(cart_items)} items in cart")
        
        page.screenshot(path=f'{project_dir}/screenshots/cart.png', full_page=True)
        print("   ✓ Screenshot saved: cart.png")
        
        # Test 7: Checkout page
        print("\n7. Testando Checkout...")
        page.goto(f'{base_url}/checkout.html')
        page.wait_for_load_state('networkidle')
        
        checkout_steps = page.locator('.checkout-step').all()
        print(f"   ✓ Found {len(checkout_steps)} checkout steps")
        
        page.screenshot(path=f'{project_dir}/screenshots/checkout.png', full_page=True)
        print("   ✓ Screenshot saved: checkout.png")
        
        # Test 8: About page
        print("\n8. Testando página Sobre...")
        page.goto(f'{base_url}/about.html')
        page.wait_for_load_state('networkidle')
        
        page.screenshot(path=f'{project_dir}/screenshots/about.png', full_page=True)
        print("   ✓ Screenshot saved: about.png")
        
        # Test 9: Blog page
        print("\n9. Testando Blog...")
        page.goto(f'{base_url}/blog.html')
        page.wait_for_load_state('networkidle')
        
        blog_cards = page.locator('.blog-card').all()
        print(f"   ✓ Found {len(blog_cards)} blog posts")
        
        page.screenshot(path=f'{project_dir}/screenshots/blog.png', full_page=True)
        print("   ✓ Screenshot saved: blog.png")
        
        # Test 10: Contact page
        print("\n10. Testando Contato...")
        page.goto(f'{base_url}/contact.html')
        page.wait_for_load_state('networkidle')
        
        faq_items = page.locator('.faq-item').all()
        print(f"   ✓ Found {len(faq_items)} FAQ items")
        
        page.screenshot(path=f'{project_dir}/screenshots/contact.png', full_page=True)
        print("   ✓ Screenshot saved: contact.png")
        
        # Test 11: Responsive design (mobile)
        print("\n11. Testando responsividade (mobile)...")
        page.set_viewport_size({'width': 375, 'height': 812})
        page.goto(f'{base_url}/index.html')
        page.wait_for_load_state('networkidle')
        
        # Check mobile menu button is visible
        menu_btn = page.locator('.header__menu-btn')
        assert menu_btn.is_visible(), "Mobile menu button should be visible on mobile"
        print("   ✓ Mobile menu button visible")
        
        page.screenshot(path=f'{project_dir}/screenshots/home-mobile.png', full_page=True)
        print("   ✓ Screenshot saved: home-mobile.png")
        
        # Test 12: Footer
        print("\n12. Testando Footer...")
        page.set_viewport_size({'width': 1280, 'height': 720})
        page.goto(f'{base_url}/index.html')
        page.wait_for_load_state('networkidle')
        
        footer = page.locator('.footer')
        assert footer.is_visible(), "Footer should be visible"
        print("   ✓ Footer visible")
        
        # Check social links
        social_links = page.locator('.footer__social a').all()
        print(f"   ✓ Found {len(social_links)} social links")
        
        print("\n=== Todos os testes passaram! ===")
        
        browser.close()

if __name__ == '__main__':
    test_site()
