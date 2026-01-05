<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <h3>KOKAKU</h3>
          <p>{{ $t('home.about.description') }}</p>
        </div>

        <div class="footer-section">
          <h4>{{ $t('nav.products') }}</h4>
          <ul>
            <li><router-link to="/products?category=bread">{{ $t('products.categories.bread') }}</router-link></li>
            <li><router-link to="/products?category=dessert">{{ $t('products.categories.dessert') }}</router-link></li>
            <li><router-link to="/products?category=cake">{{ $t('products.categories.cake') }}</router-link></li>
            <li><router-link to="/products?category=pastry">{{ $t('products.categories.pastry') }}</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4>{{ $t('common.info', '資訊') }}</h4>
          <ul>
            <li><router-link to="/about">{{ $t('home.about.title') }}</router-link></li>
            <li><router-link to="/contact">{{ $t('common.contact', '聯絡我們') }}</router-link></li>
            <li><router-link to="/terms">{{ $t('common.terms', '購物須知') }}</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4>{{ $t('common.contact', '聯絡我們') }}</h4>
          <p>Email: info@kokaku.com</p>
          <p>Tel: +886-2-1234-5678</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 KOKAKU. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-secondary);
  padding: var(--spacing-xl) 0 var(--spacing-md);
  margin-top: var(--spacing-xl);
  border-top: 1px solid var(--border-color);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
}

.footer-section h3 {
  color: var(--primary-color);
  margin-bottom: var(--spacing-sm);
  font-size: 1.5rem;
}

.footer-section h4 {
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
  font-size: 1rem;
}

.footer-section p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
}

.footer-section ul {
  list-style: none;
}

.footer-section ul li {
  margin-bottom: var(--spacing-xs);
}

.footer-section a {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.footer-section a:hover {
  color: var(--primary-color);
}

.footer-bottom {
  text-align: center;
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--border-color);
  color: var(--text-light);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
}
</style>
