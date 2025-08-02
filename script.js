const burgerMenu = document.getElementById('burger-menu');
const navLinks = document.querySelector('.nav-links');

burgerMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burgerMenu.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            burgerMenu.classList.remove('active');
        }
    });
});

document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });

            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                burgerMenu.classList.remove('active');
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {

    const reviewsCarousel = document.querySelector('.reviews-carousel');
    const prevReviewBtn = document.querySelector('.prev-review');
    const nextReviewBtn = document.querySelector('.next-review');
    const progressBar = document.querySelector('.progress-bar');

    if (reviewsCarousel && prevReviewBtn && nextReviewBtn && progressBar) {
        const updateProgressBar = () => {
            const scrollWidth = reviewsCarousel.scrollWidth - reviewsCarousel.clientWidth;
            if (scrollWidth > 0) {
                const scrollPercentage = (reviewsCarousel.scrollLeft / scrollWidth) * 100;
                progressBar.style.width = `${scrollPercentage}%`;
            } else {
                progressBar.style.width = '0%';
            }
        };

        prevReviewBtn.addEventListener('click', () => {
            reviewsCarousel.scrollBy({
                left: -reviewsCarousel.clientWidth / 2,
                behavior: 'smooth'
            });
        });

        nextReviewBtn.addEventListener('click', () => {
            reviewsCarousel.scrollBy({
                left: reviewsCarousel.clientWidth / 2,
                behavior: 'smooth'
            });
        });

        reviewsCarousel.addEventListener('scroll', updateProgressBar);

        updateProgressBar();

        window.addEventListener('resize', updateProgressBar);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    const cards = document.querySelectorAll('.card');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    let currentIndex = 0;
    const totalCards = cards.length;
    const cardWidth = cards[0].offsetWidth;

    const firstClone = cards[0].cloneNode(true);
    const lastClone = cards[totalCards - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, track.firstChild);

    let offset = cardWidth;
    track.style.transform = `translateX(-${offset}px)`;

    function moveToIndex(index) {
        offset = (index + 1) * cardWidth;
        track.style.transition = 'transform 0.5s ease';
        track.style.transform = `translateX(-${offset}px)`;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex++;
        moveToIndex(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
        currentIndex--;
        moveToIndex(currentIndex);
    });

    track.addEventListener('transitionend', () => {
        if (currentIndex === totalCards) {
            track.style.transition = 'none';
            currentIndex = 0;
            offset = cardWidth;
            track.style.transform = `translateX(-${offset}px)`;
        } else if (currentIndex === -1) {
            track.style.transition = 'none';
            currentIndex = totalCards - 1;
            offset = cardWidth * totalCards;
            track.style.transform = `translateX(-${offset}px)`;
        }
    });

    window.addEventListener('resize', () => location.reload());
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    const message = `📬 Новая заявка:\n👤 Имя: ${name}\n📧 Email: ${email}\n📱 Телефон: ${phone}`;

    const token = '7572424112:AAE7A_7SO9CT_QXUgXJL97uLOJkKjru1Snw';
    const chat_id = '1939933728';

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    fetch(url, {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: chat_id,
            text: message,
            parse_mode: "HTML"
        })
    })
        .then(response => {
            if (response.ok) {
                window.alert('✅ Отправлено!');
                document.getElementById('contactForm').reset();
            } else {
                window.alert('❌ Ошибка отправки.');
            }
        })
});