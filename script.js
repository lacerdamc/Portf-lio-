const text = "Olá, é um prazer!";
const typedEl = document.getElementById("typed");

let i = 0;
function digitar() {
  if (i < text.length) {
    typedEl.innerHTML += text.charAt(i);
    i++;
    setTimeout(digitar, 120);
  }
}


const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');


const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeIcon.classList.remove('fa-moon');
  themeIcon.classList.add('fa-sun');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  } else {
    localStorage.setItem('theme', 'light');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }
});

function checkScroll() {
  const projectCards = document.querySelectorAll('.project-card');
  const triggerBottom = window.innerHeight * 0.8;
  
  projectCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    
    if (cardTop < triggerBottom) {
      card.classList.add('visible');
    }
  });
}

function applyMasks() {
  const phoneInput = document.getElementById('phone');
  phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    
    if (value.length > 6) {
      value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (value.length > 2) {
      value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
    } else if (value.length > 0) {
      value = value.replace(/(\d{0,2})/, '($1');
    }
    
    e.target.value = value;
  });

  const nameInput = document.getElementById('name');
  nameInput.addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
  });
}

function setupModal() {
  const modal = document.getElementById('contactModal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.querySelector('.close-modal');
  const quickContactForm = document.getElementById('quickContactForm');
  
  openModalBtn.addEventListener('click', () => {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
  

  closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; 
  });
  
 
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
      document.body.style.overflow = 'auto';
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      modal.classList.remove('show');
      document.body.style.overflow = 'auto';
    }
  });
  
  quickContactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
    quickContactForm.reset();
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
  });
  
  const modalPhone = document.getElementById('modalPhone');
  if (modalPhone) {
    modalPhone.addEventListener('input', function(e) {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);
      
      if (value.length > 6) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
      } else if (value.length > 2) {
        value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
      } else if (value.length > 0) {
        value = value.replace(/(\d{0,2})/, '($1');
      }
      
      e.target.value = value;
    });
  }
  
  const modalName = document.getElementById('modalName');
  if (modalName) {
    modalName.addEventListener('input', function(e) {
      e.target.value = e.target.value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
    });
  }
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Obrigada pela mensagem! Entrarei em contato em breve.');
  this.reset();
});

window.addEventListener('DOMContentLoaded', () => {
  digitar();
  applyMasks();
  setupModal();
  checkScroll(); 
});

window.addEventListener('scroll', checkScroll);