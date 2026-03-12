// Burger menyu toggling - mobil uchun
const burgerMenu = document.getElementById('burger-menu');
const menu = document.querySelector('.menu');

burgerMenu.addEventListener('click', () => {
  menu.classList.toggle('show');
});

// "Ko‘proq ma’lumot" tugmasi bosilganda "Biz haqimizda" bo‘limiga scroll qilish
const learnMoreBtn = document.getElementById('learn-more-btn');
const aboutSection = document.getElementById('about');

learnMoreBtn.addEventListener('click', () => {
  aboutSection.scrollIntoView({ behavior: 'smooth' });
});

// Kontakt formasi uchun validatsiya va yuborish
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Form ma’lumotlarini olish
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  // Oddiy validatsiya
  if (name === '' || email === '' || message === '') {
    formMessage.style.color = 'red';
    formMessage.textContent = 'Iltimos, barcha maydonlarni to‘ldiring.';
    return;
  }

  if (!validateEmail(email)) {
    formMessage.style.color = 'red';
    formMessage.textContent = 'Iltimos, to‘g‘ri email kiriting.';
    return;
  }

  // Agar hammasi yaxshi bo‘lsa, xabarni yuborish (demo uchun alert)
  formMessage.style.color = 'green';
  formMessage.textContent = 'Xabaringiz muvaffaqiyatli yuborildi!';

  // Formani tozalash
  contactForm.reset();
});

// Emailni oddiy tekshirish funksiyasi
function validateEmail(email) {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}
