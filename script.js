// Navbar Background Change

window.addEventListener('scroll', () => {

  const navbar = document.querySelector('.navbar');

  if(window.scrollY > 50){
    navbar.style.background = '#1b120d';
  } else {
    navbar.style.background = 'rgba(0,0,0,0.5)';
  }

});

// Fade In Animation

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }

  });

});

const hiddenElements = document.querySelectorAll('.food-card, .review-card, .gallery-grid img');

hiddenElements.forEach((el) => observer.observe(el));

// Button Click Animation

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {

  button.addEventListener('click', () => {

    button.style.transform = 'scale(0.95)';

    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);

  });

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener('click', function (e) {

    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });

  });

});

// Reservation Form Alert

const forms = document.querySelectorAll('form');

forms.forEach(form => {

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    alert('Thank you! Your form has been submitted.');

    form.reset();

  });

});
function sendMessage(){

  let name = document.getElementById('name').value;

  let message = document.getElementById('message').value;

  let phoneNumber = '917700072171';

  let url = `https://wa.me/${phoneNumber}?text=
  Name: ${name}%0A
  Message: ${message}`;

  window.open(url, '_blank');

}