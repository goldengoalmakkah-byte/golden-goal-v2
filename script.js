// تحديث سنة حقوق النشر تلقائياً
document.getElementById('year').textContent = new Date().getFullYear();

// فتح وإغلاق قائمة الجوال
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // إغلاق القائمة عند الضغط على أي رابط
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// تفاعل أزرار لوحة المنزل الذكي
function toggleSmart(button, name) {
  button.classList.toggle('active');
  const statusSpan = button.querySelector('span');
  if (button.classList.contains('active')) {
    if (name.includes('إضاءة')) statusSpan.textContent = 'مفعلة';
    else if (name.includes('التكييف')) statusSpan.textContent = 'يعمل';
    else if (name.includes('الباب')) statusSpan.textContent = 'مؤمّن';
    else statusSpan.textContent = 'متصلة';
  } else {
    statusSpan.textContent = 'متوقف';
  }
}

// حركة ظهور البطاقات عند التمرير
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 60) {
      el.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
