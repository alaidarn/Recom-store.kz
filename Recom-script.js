// Mobile menu toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Product Data
const products = [
    { name: "Sony A7 IV", price: 890000, installment: "74 167 ₸/ай", image: "📷", category: "cameras" },
    { name: "Canon EOS R6", price: 780000, installment: "65 000 ₸/ай", image: "📸", category: "cameras" },
    { name: "DJI RS 3 Pro", price: 320000, installment: "26 667 ₸/ай", image: "🎥", category: "video" },
    { name: "Sony 24-70mm f/2.8", price: 450000, installment: "37 500 ₸/ай", image: "🔍", category: "lenses" }
];

// Render Products
const productGrid = document.getElementById('productGrid');
if (productGrid) {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${product.price.toLocaleString()} ₸</div>
                <div class="installment">Kaspi бойынша: ${product.installment}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart('${product.name}')">Сатып алу</button>
                    <button class="btn btn-outline" onclick="whatsappOrder('${product.name}')"><i class="fab fa-whatsapp"></i></button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Reviews Data
const reviews = [
    { name: "Айгерім С.", text: "Sony A7 IV сатып алдым, өте қуаныштымын! Жеткізу тез болды, кепілдік картасы берілді. Кәсіби түсірілім үшін тамаша камера.", stars: 5, avatar: "А" },
    { name: "Ержан М.", text: "DJI гимбалды жалға алдым, сапасы жағынан керемет. Қызметкерлер көмектесті, барлығын түсіндірді. Ұсынамын!", stars: 5, avatar: "Е" },
    { name: "Дана К.", text: "Камераға аксессуарлар сатып алдым. Түпнұсқа өнімдер, бағасы нарықтағы ең төмен. Келесіде камераны да осы жерден аламын.", stars: 5, avatar: "Д" }
];

const reviewGrid = document.getElementById('reviewGrid');
if (reviewGrid) {
    reviews.forEach(review => {
        const card = document.createElement('div');
        card.className = 'review-card';
        let stars = '';
        for (let i = 0; i < review.stars; i++) stars += '★';
        for (let i = review.stars; i < 5; i++) stars += '☆';
        card.innerHTML = `
            <div class="review-stars">${stars}</div>
            <p class="review-text">"${review.text}"</p>
            <div class="review-author">
                <div class="review-avatar">${review.avatar}</div>
                <div><strong>${review.name}</strong><br>клиент</div>
            </div>
        `;
        reviewGrid.appendChild(card);
    });
}

// Blog Data
const blogs = [
    { title: "Vlog үшін қандай камера таңдау керек?", desc: "Sony ZV-E10, Canon G7 X Mark III салыстыру", icon: "🎥" },
    { title: "Объективтер туралы 10 факт", desc: "Кәсіби фотографтардың кеңестері", icon: "🔍" },
    { title: "Бейне түсірілімде жарықты қалай орнатуға болады?", desc: "Жарық схемалары мен құралдар", icon: "💡" }
];

const blogGrid = document.getElementById('blogGrid');
if (blogGrid) {
    blogs.forEach(blog => {
        const card = document.createElement('div');
        card.className = 'blog-card';
        card.innerHTML = `
            <div class="blog-image">${blog.icon}</div>
            <div class="blog-content">
                <h3>${blog.title}</h3>
                <p style="color: var(--text-secondary);">${blog.desc}</p>
                <a href="#" style="color: var(--primary); text-decoration: none; margin-top: 16px; display: inline-block;">Толығырақ →</a>
            </div>
        `;
        blogGrid.appendChild(card);
    });
}

// Utility functions
function addToCart(productName) {
    alert(`${productName} себетке қосылды!`);
}

function whatsappOrder(productName) {
    window.open(`https://wa.me/77071234567?text=Сәлем! ${productName} туралы сұрағым бар`, '_blank');
}

function playVideo(element) {
    alert("Видео демо: Біздің YouTube каналымызда толық нұсқасын көре аласыз. Скоро!");
}

// Scroll animation
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section, .benefit-card, .product-card, .review-card, .blog-card').forEach(el => {
    observer.observe(el);
});