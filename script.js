
    (function() {
      // ============================================================
      // MOCK API — simulates a real backend endpoint
      // In production, replace with: fetch('https://api.example.com/products')
      // ============================================================
      const fetchProductsFromAPI = () => {
        return new Promise((resolve) => {
          setTimeout(() => {
            const products = [
              // ---------- CHARGERS ----------
              {
                id: 1,
                name: "65W GaN Fast Charger",
                category: "Charger",
                description: "Dual USB-C GaN charger, compact & foldable. Charges phone + laptop simultaneously.",
                price: 38000,
                stock: 24,
                rating: 4.8,
                reviews: 142,
                icon: "fa-bolt",
                image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 2,
                name: "20W USB-C Power Adapter",
                category: "Charger",
                description: "Original-grade 20W fast charger for iPhone & Android. Compact travel size.",
                price: 14500,
                stock: 3,
                rating: 4.6,
                reviews: 89,
                icon: "fa-plug",
                image: "https://images.unsplash.com/photo-1609592806596-b43bada2f4be?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 3,
                name: "Wireless Charging Pad 15W",
                category: "Charger",
                description: "Qi-certified 15W wireless pad with anti-slip surface and LED indicator.",
                price: 27500,
                stock: 18,
                rating: 4.5,
                reviews: 67,
                icon: "fa-bolt",
                image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=600&q=80"
              },

              // ---------- POUCHES ----------
              {
                id: 4,
                name: "Premium Leather Phone Pouch",
                category: "Pouch",
                description: "Genuine leather belt pouch for phones up to 6.7\". Magnetic closure.",
                price: 18500,
                stock: 40,
                rating: 4.4,
                reviews: 56,
                icon: "fa-bag-shopping",
                image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 5,
                name: "Waterproof Gadget Pouch",
                category: "Pouch",
                description: "IPX8 waterproof floating pouch — perfect for beach, pool & travel.",
                price: 9500,
                stock: 60,
                rating: 4.3,
                reviews: 33,
                icon: "fa-bag-shopping",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 6,
                name: "Cable Organizer Pouch",
                category: "Pouch",
                description: "Compact travel pouch to organize chargers, cords, adapters and earbuds.",
                price: 7800,
                stock: 0,
                rating: 4.7,
                reviews: 210,
                icon: "fa-bag-shopping",
                image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=600&q=80"
              },

              // ---------- CORDS ----------
              {
                id: 7,
                name: "USB-C to Lightning Cable 2m",
                category: "Cord",
                description: "MFi-certified braided cable — fast charge & sync. 2 metres.",
                price: 12000,
                stock: 55,
                rating: 4.8,
                reviews: 176,
                icon: "fa-link",
                image: "https://images.unsplash.com/photo-1588347818036-558601350947?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 8,
                name: "Braided USB-C to USB-C 100W",
                category: "Cord",
                description: "100W PD fast-charging cable, nylon braided, 2m. For laptops & phones.",
                price: 15000,
                stock: 32,
                rating: 4.9,
                reviews: 301,
                icon: "fa-link",
                image: "https://images.unsplash.com/photo-1591290619762-c588f6b4d5b0?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 9,
                name: "3-in-1 Charging Cable",
                category: "Cord",
                description: "Universal cable with Lightning, USB-C & Micro-USB tips. Great for travel.",
                price: 8500,
                stock: 12,
                rating: 4.2,
                reviews: 44,
                icon: "fa-link",
                image: "https://images.unsplash.com/photo-1618123069754-cd64c230a527?auto=format&fit=crop&w=600&q=80"
              },

              // ---------- ADAPTERS ----------
              {
                id: 10,
                name: "USB-C to HDMI Adapter 4K",
                category: "Adapter",
                description: "Mirror phone or laptop to TV in 4K. Plug & play, no drivers needed.",
                price: 22000,
                stock: 20,
                rating: 4.6,
                reviews: 71,
                icon: "fa-plug",
                image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 11,
                name: "OTG USB-C Adapter (3-Pack)",
                category: "Adapter",
                description: "Connect flash drives, mice & keyboards to your phone. Pack of 3.",
                price: 6500,
                stock: 85,
                rating: 4.4,
                reviews: 128,
                icon: "fa-plug",
                image: "https://images.unsplash.com/photo-1625895942351-4c6b0e4e8a3b?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 12,
                name: "Universal Travel Adapter",
                category: "Adapter",
                description: "All-in-one worldwide travel adapter with dual USB ports & surge protection.",
                price: 18500,
                stock: 15,
                rating: 4.7,
                reviews: 95,
                icon: "fa-plug",
                image: "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=600&q=80"
              },

              // ---------- LAPTOPS ----------
              {
                id: 13,
                name: "UltraBook Pro 14\" (M3)",
                category: "Laptop",
                description: "14-inch laptop, 16GB RAM, 512GB SSD, all-day battery. Perfect for work & school.",
                price: 1250000,
                stock: 8,
                rating: 4.9,
                reviews: 63,
                icon: "fa-laptop",
                image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 14,
                name: "Gaming Laptop 15\" RTX 4060",
                category: "Laptop",
                description: "Ryzen 7, 16GB RAM, 1TB SSD, RTX 4060. 144Hz display — built for gaming.",
                price: 1850000,
                stock: 4,
                rating: 4.8,
                reviews: 37,
                icon: "fa-laptop",
                image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 15,
                name: "Student Laptop 13\" (Budget)",
                category: "Laptop",
                description: "Lightweight 13-inch laptop, 8GB RAM, 256GB SSD. Great value for students.",
                price: 480000,
                stock: 0,
                rating: 4.3,
                reviews: 112,
                icon: "fa-laptop",
                image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
              },

              // ---------- ACCESSORIES ----------
              {
                id: 16,
                name: "AirBuds Pro (ANC)",
                category: "Accessory",
                description: "Active noise cancelling earbuds, 30h battery, Bluetooth 5.3, wireless charging.",
                price: 95000,
                stock: 25,
                rating: 4.8,
                reviews: 204,
                icon: "fa-headphones",
                image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 17,
                name: "MagSafe Power Bank 10,000mAh",
                category: "Accessory",
                description: "Magnetic snap-on power bank, 20W PD fast charging, slim design.",
                price: 65000,
                stock: 16,
                rating: 4.6,
                reviews: 88,
                icon: "fa-battery-full",
                image: "https://images.unsplash.com/photo-1609592806596-b43bada2f4be?auto=format&fit=crop&w=600&q=80"
              },
              {
                id: 18,
                name: "Adjustable Phone Stand",
                category: "Accessory",
                description: "Aluminum desk stand, 360° adjustable, compatible with all phones & tablets.",
                price: 22000,
                stock: 45,
                rating: 4.5,
                reviews: 61,
                icon: "fa-mobile-screen",
                image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=600&q=80"
              }
            ];
            resolve(products);
          }, 700); // simulate API delay
        });
      };

      // ============================================================
      // STATE
      // ============================================================
      let allProducts = [];
      let currentFilter = 'all';
      let cartCount = 0;

      // ============================================================
      // HELPERS
      // ============================================================
      const formatNaira = (amount) => amount.toLocaleString('en-NG');

      const getStockTag = (stock) => {
        if (stock === 0) return '<span class="stock-tag out">Out of stock</span>';
        if (stock <= 5) return `<span class="stock-tag low">Only ${stock} left</span>`;
        return '<span class="stock-tag">In stock</span>';
      };

      const showToast = (message) => {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toastMessage');
        toastMsg.textContent = message;
        toast.classList.add('show');
        clearTimeout(window.toastTimer);
        window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
      };

      // ============================================================
      // RENDER PRODUCTS
      // ============================================================
      const renderProducts = (products) => {
        const grid = document.getElementById('productGrid');
        if (!grid) return;

        if (products.length === 0) {
          grid.innerHTML = `<div class="loading-spinner" style="color:#94a3b8;">
            <i class="fas fa-box-open"></i> No products found in this category.
          </div>`;
          return;
        }

        grid.innerHTML = products.map(product => {
          const isOut = product.stock === 0;
          return `
            <div class="product-card">
              ${getStockTag(product.stock)}
              <div class="product-image">
                <img 
                  src="${product.image}" 
                  alt="${product.name}" 
                  loading="lazy"
                  onerror="this.style.display='none'; this.parentElement.innerHTML='<i class=\\'fas ${product.icon} img-fallback\\'></i>';"
                />
              </div>
              <h3>${product.name}</h3>
              <div class="product-category">${product.category}</div>
              <p class="product-desc">${product.description}</p>
              <div class="product-rating">
                ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
                ${product.rating % 1 >= 0.5 ? '<i class="fas fa-star-half-alt"></i>' : ''}
                <span>${product.rating} (${product.reviews})</span>
              </div>
              <div class="product-price">
                <span class="currency">₦</span>${formatNaira(product.price)}
                <small>NGN</small>
              </div>
              <button 
                class="add-to-cart" 
                data-id="${product.id}" 
                data-name="${product.name}"
                ${isOut ? 'disabled' : ''}
              >
                <i class="fas ${isOut ? 'fa-ban' : 'fa-cart-plus'}"></i>
                ${isOut ? 'Out of stock' : 'Add to cart'}
              </button>
            </div>
          `;
        }).join('');

        // Attach add-to-cart listeners
        document.querySelectorAll('.add-to-cart:not(:disabled)').forEach(button => {
          button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            cartCount++;
            document.getElementById('cartCount').textContent = cartCount;
            showToast(`"${name}" added to cart!`);

            // visual feedback
            const originalHTML = button.innerHTML;
            button.innerHTML = `<i class="fas fa-check"></i> Added!`;
            button.style.background = 'var(--accent-green)';
            button.style.color = '#052e16';
            button.style.borderColor = 'var(--accent-green)';
            button.disabled = true;
            setTimeout(() => {
              button.innerHTML = originalHTML;
              button.style.background = '';
              button.style.color = '';
              button.style.borderColor = '';
              button.disabled = false;
            }, 1200);
          });
        });
      };

      // ============================================================
      // FILTER LOGIC
      // ============================================================
      const applyFilter = (filter) => {
        currentFilter = filter;
        const filtered = filter === 'all'
          ? allProducts
          : allProducts.filter(p => p.category === filter);
        renderProducts(filtered);

        // update active button
        document.querySelectorAll('.filter-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.filter === filter);
        });
      };

      // ============================================================
      // INITIALIZE
      // ============================================================
      document.addEventListener('DOMContentLoaded', async () => {
        // Load products from mock API
        try {
          allProducts = await fetchProductsFromAPI();
          renderProducts(allProducts);
        } catch (error) {
          console.error('Failed to load products:', error);
          document.getElementById('productGrid').innerHTML = `
            <div class="loading-spinner" style="color:#f87171;">
              <i class="fas fa-exclamation-circle"></i> Could not load products. Please try again later.
            </div>`;
          return;
        }

        // Filter button listeners
        document.querySelectorAll('.filter-btn').forEach(btn => {
          btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
        });

        // Smooth scrolling for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.getElementById(href.substring(1));
            if (target) {
              e.preventDefault();
              target.scrollIntoView({ behavior: 'smooth' });
            }
          });
        });

        // Cart badge (demo)
        document.getElementById('cartBadge').addEventListener('click', () => {
          showToast(`You have ${cartCount} item${cartCount !== 1 ? 's' : ''} in your cart.`);
        });
      });
    })();
 