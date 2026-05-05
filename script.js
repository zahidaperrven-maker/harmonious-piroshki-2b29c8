// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.dataset.theme = body.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', body.dataset.theme);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  body.dataset.theme = savedTheme;
}

// Product data - Placeholder for real products
const products = [
  {
    id: 1,
    title: 'Python Snake in Jungle Digital Art Print',
    description: 'Wildlife predator forest wall decor 4K digital art print.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Python+Snake+in+Jungle',
    category: 'Art',
    fullDescription: 'This stunning 4K digital art print captures a majestic python snake coiled in a lush jungle environment. Perfect for wildlife enthusiasts and nature lovers, this piece brings the beauty and mystery of the forest to your walls.',
    features: ['4K Resolution', 'Print Ready', 'Commercial License', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/2e3fxw'
  },
  {
    id: 2,
    title: 'Beautiful Art Digital Waterfall',
    description: 'Picture image photo wallpaper background digital waterfall art.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Digital+Waterfall',
    category: 'Art',
    fullDescription: 'This beautiful digital waterfall artwork features cascading water over rocks in a serene natural setting. Perfect as wallpaper, background, or wall art print, bringing tranquility and natural beauty to any space.',
    features: ['High Resolution', 'Print Ready', 'Personal Use License', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/zU7pNT'
  },
  {
    id: 3,
    title: 'Digital Sky Kingdom Dragon',
    description: 'Picture image photo wallpaper background beautiful art digital sky kingdom dragon.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Sky+Kingdom+Dragon',
    category: 'Art',
    fullDescription: 'This majestic digital artwork depicts a powerful dragon soaring through a mystical sky kingdom. Perfect for fantasy enthusiasts, this piece combines epic scale with intricate details, ideal for wallpaper or large format prints.',
    features: ['High Resolution', 'Print Ready', 'Fantasy Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/cmlpab'
  },
  {
    id: 4,
    title: 'Digital Shadow Reaper',
    description: 'Picture image photo wallpaper background beautiful art digital shadow reaper.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Shadow+Reaper',
    category: 'Art',
    fullDescription: 'This striking digital artwork portrays a mysterious shadow reaper figure in an atmospheric composition. Perfect for gothic and fantasy art lovers, this piece creates an intriguing focal point for any wall or digital display.',
    features: ['High Resolution', 'Print Ready', 'Gothic Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/3Kkdld'
  },
  {
    id: 5,
    title: 'Digital Misty Forest',
    description: 'Picture image photo wallpaper background beautiful art digital misty forest.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Misty+Forest',
    category: 'Art',
    fullDescription: 'This enchanting digital forest artwork captures the mystical beauty of a misty woodland scene. Perfect for nature lovers, this atmospheric piece brings a sense of peace and wonder to any space with its ethereal lighting and detailed foliage.',
    features: ['High Resolution', 'Print Ready', 'Nature Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/hvX1DR'
  },
  {
    id: 6,
    title: 'Digital Magical Fox',
    description: 'Picture image photo wallpaper background beautiful art digital magical fox.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Magical+Fox',
    category: 'Art',
    fullDescription: 'This captivating digital artwork features a magical fox with mystical auras and enchanting details. Perfect for fantasy and animal art lovers, this piece brings a touch of magic and wonder to any wall or digital display.',
    features: ['High Resolution', 'Print Ready', 'Fantasy Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/zNEHTe'
  },
  {
    id: 7,
    title: 'Digital Golden Wheat',
    description: 'Picture image photo wallpaper background beautiful art digital golden wheat.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Golden+Wheat',
    category: 'Art',
    fullDescription: 'This beautiful digital artwork captures the golden glow of wheat fields under sunlight. Perfect for nature and landscape art lovers, this piece brings warmth and abundance to any space with its rich colors and detailed textures.',
    features: ['High Resolution', 'Print Ready', 'Nature Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/RGVVFP'
  },
  {
    id: 8,
    title: 'Digital Golden Mountain',
    description: 'Picture image photo wallpaper background beautiful art digital golden mountain.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Golden+Mountain',
    category: 'Art',
    fullDescription: 'This majestic digital artwork portrays golden mountains bathed in warm sunlight. Perfect for landscape art lovers, this piece brings a sense of grandeur and serenity to any space with its stunning vistas and rich golden hues.',
    features: ['High Resolution', 'Print Ready', 'Landscape Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/wSsLqo'
  },
  {
    id: 9,
    title: 'Digital Fire Mage Battle',
    description: 'Picture image photo wallpaper background beautiful art digital fire mage battle.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Fire+Mage+Battle',
    category: 'Art',
    fullDescription: 'This dynamic digital artwork captures an intense fire mage battle with flames and magical energy. Perfect for fantasy and gaming art lovers, this piece brings excitement and power to any wall or digital display.',
    features: ['High Resolution', 'Print Ready', 'Fantasy Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/GGR9q4'
  },
  {
    id: 10,
    title: 'Digital Elven Magical',
    description: 'Picture image photo wallpaper background beautiful art digital elven magical.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Elven+Magical',
    category: 'Art',
    fullDescription: 'This enchanting digital artwork brings elven magic to life with shimmering details and a serene forest atmosphere. Ideal for fantasy enthusiasts and digital wall art collectors.',
    features: ['High Resolution', 'Print Ready', 'Fantasy Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/K7uUK4'
  },
  {
    id: 11,
    title: 'Digital Crystal Unicorn',
    description: 'Picture image photo wallpaper background beautiful art digital crystal unicorn.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Crystal+Unicorn',
    category: 'Art',
    fullDescription: 'A shimmering digital unicorn artwork with crystal light and fantasy charm, perfect for elegant wall art and magical digital collections.',
    features: ['High Resolution', 'Print Ready', 'Fantasy Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/N8fbwJ'
  },
  {
    id: 12,
    title: 'Digital Cosmic Whale',
    description: 'Picture image photo wallpaper background beautiful art digital cosmic whale.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Cosmic+Whale',
    category: 'Art',
    fullDescription: 'A mesmerizing digital art piece depicting a cosmic whale drifting through starry space, blending oceanic grace with celestial wonder.',
    features: ['High Resolution', 'Print Ready', 'Fantasy Theme', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/7GwF31'
  },
  {
    id: 13,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/pWhC8T'
  },
  {
    id: 14,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/RZvtf5'
  },
  {
    id: 15,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/1gAIIC'
  },
  {
    id: 16,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/c1wQ6Q'
  },
  {
    id: 17,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/pfMWhw'
  },
  {
    id: 18,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/hRkahF'
  },
  {
    id: 19,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/vwHG7w'
  },
  {
    id: 20,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/u5EgKV'
  },
  {
    id: 21,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/EVPiG2'
  },
  {
    id: 22,
    title: 'Picture Image Photo Wallpaper Background Beautiful Art Digital',
    description: 'Picture image photo wallpaper background beautiful art digital.',
    image: 'https://via.placeholder.com/400x300/2563eb/ffffff?text=Beautiful+Digital+Art',
    category: 'Art',
    fullDescription: 'A polished digital art piece designed for wallpapers and backgrounds, featuring vivid colors and a modern aesthetic for creative projects.',
    features: ['High Resolution', 'Print Ready', 'Digital Wall Art', 'Instant Download'],
    ebayLink: 'https://ebay.us/m/MiC5Li'
  }
];

function filterProducts(category) {
  const productGrid = document.getElementById('product-grid');
  if (!productGrid) return;

  const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);

  productGrid.innerHTML = filteredProducts.map(product => `
    <div class="card">
      <div class="card-content">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <a href="${product.ebayLink}" target="_blank" class="btn">Buy on eBay</a>
      </div>
    </div>
  `).join('');
}

if (window.location.pathname.includes('products.html')) {
  document.addEventListener('DOMContentLoaded', () => {
    filterProducts('all');

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterProducts(btn.dataset.category);
      });
    });
  });
}

// Load product detail
if (window.location.pathname.includes('product-detail.html')) {
  document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (product) {
      document.getElementById('product-detail').innerHTML = `
        <div class="product-detail">
          <div class="product-info">
            <h2>${product.title}</h2>
            <p>${product.fullDescription}</p>
            <ul class="features">
              ${product.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <a href="${product.ebayLink}" target="_blank" class="btn">Buy Now on eBay</a>
          </div>
        </div>
        <div class="related-products">
          <h2>Related Products</h2>
          <div class="grid">
            ${products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3).map(p => `
              <div class="card">
                <div class="card-content">
                  <h3>${p.title}</h3>
                  <p>${p.description}</p>
                  <a href="${p.ebayLink}" target="_blank" class="btn">Buy on eBay</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      document.getElementById('product-detail').innerHTML = '<p>Product not found.</p>';
    }
  });
}
