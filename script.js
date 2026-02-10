// ===== НАВІГАЦІЯ =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

function toggleMenu() {
    navLinks.classList.toggle('open');
    burger.classList.toggle('open');
}

// Закрити меню при кліку на посилання
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.classList.remove('open');
    });
});

// ===== СКРОЛ ЕФЕКТИ =====
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    const scrollTop = document.getElementById('scrollTop');

    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    if (scrollTop) {
        if (window.scrollY > 300) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    }

    revealElements();
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== АНІМАЦІЯ ПОЯВИ ЕЛЕМЕНТІВ =====
function revealElements() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 80) {
            el.classList.add('visible');
        }
    });
}

// ===== ЛІЧИЛЬНИКИ =====
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;
    const counters = document.querySelectorAll('.counter');
    if (counters.length === 0) return;

    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000;
        const start = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(ease * target);

            if (target > 1000) {
                counter.textContent = current.toLocaleString('uk-UA');
            } else {
                counter.textContent = current;
            }

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                if (target > 1000) {
                    counter.textContent = target.toLocaleString('uk-UA');
                } else {
                    counter.textContent = target;
                }
            }
        }

        requestAnimationFrame(updateCounter);
    });
    countersAnimated = true;
}

// ===== ЦИТАТИ =====
const quotes = [
    {
        text: '«Борітеся — поборете! Вам Бог помагає! За вас правда, за вас слава і воля святая!»',
        author: '— Тарас Шевченко'
    },
    {
        text: '«Хто забув своїх предків — не вартий нащадків.»',
        author: '— Українське прислів\'я'
    },
    {
        text: '«Той не може бути ворогом свого народу, хто сам не ворог собі.»',
        author: '— Леся Українка'
    },
    {
        text: '«Нація — це не те, що нам дане, а те, що ми творимо щодня.»',
        author: '— Ліна Костенко'
    },
    {
        text: '«Все на світі можна одібрати, крім одного: волі, вільної думки, вільного серця.»',
        author: '— Іван Франко'
    },
    {
        text: '«Ми є, були і будемо ми! Слава Україні!»',
        author: '— Олександр Олесь'
    }
];

let currentQuote = 0;

function initQuotes() {
    const dotsContainer = document.getElementById('quoteDots');
    const quoteText = document.getElementById('quoteText');
    
    if (!dotsContainer || !quoteText) return;

    dotsContainer.innerHTML = '';
    quotes.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'quote-dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => showQuote(i);
        dotsContainer.appendChild(dot);
    });

    quoteText.style.transition = 'opacity 0.3s ease';
    document.getElementById('quoteAuthor').style.transition = 'opacity 0.3s ease';
}

function showQuote(index) {
    currentQuote = index;
    const textEl = document.getElementById('quoteText');
    const authorEl = document.getElementById('quoteAuthor');

    if (!textEl || !authorEl) return;

    textEl.style.opacity = 0;
    authorEl.style.opacity = 0;

    setTimeout(() => {
        textEl.textContent = quotes[index].text;
        authorEl.textContent = quotes[index].author;
        textEl.style.opacity = 1;
        authorEl.style.opacity = 1;
    }, 300);

    document.querySelectorAll('.quote-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function autoRotateQuotes() {
    setInterval(() => {
        currentQuote = (currentQuote + 1) % quotes.length;
        showQuote(currentQuote);
    }, 5000);
}

// ===== АКОРДЕОН ТРАДИЦІЙ =====
function toggleTradition(item) {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.tradition-item').forEach(el => el.classList.remove('open'));
    if (!isOpen) {
        item.classList.add('open');
    }
}

// ===== ЧАСТИНКИ =====
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 6 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// ===== АКТИВНА СТОРІНКА В МЕНЮ =====
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ===== ФІЛЬТР ОБЛАСТЕЙ =====
function filterRegions(status) {
    const cards = document.querySelectorAll('.region-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    cards.forEach(card => {
        if (status === 'all') {
            card.style.display = 'block';
        } else if (status === 'free' && !card.classList.contains('occupied') && !card.classList.contains('partially-occupied')) {
            card.style.display = 'block';
        } else if (status === 'partial' && card.classList.contains('partially-occupied')) {
            card.style.display = 'block';
        } else if (status === 'occupied' && card.classList.contains('occupied')) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ===== ІНІЦІАЛІЗАЦІЯ =====
document.addEventListener('DOMContentLoaded', () => {
    setActiveNav();
    createParticles();
    initQuotes();
    autoRotateQuotes();
    revealElements();
    
    // Анімація лічильників на головній
    setTimeout(() => {
        animateCounters();
    }, 500);
});

// Показати reveal елементи при завантаженні
window.addEventListener('load', () => {
    setTimeout(revealElements, 100);
});
