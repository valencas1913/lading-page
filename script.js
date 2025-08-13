
    
    const carouselImages = document.querySelector('.carousel-images');
    const images = document.querySelectorAll('.carousel-images img');
    let index = 0;
    document.querySelector('.next').addEventListener('click', () => {
      index = (index + 1) % images.length;
      carouselImages.style.transform = `translateX(${-index * 100}%)`;
    });
    document.querySelector('.prev').addEventListener('click', () => {
      index = (index - 1 + images.length) % images.length;
      carouselImages.style.transform = `translateX(${-index * 100}%)`;
    });

    
    const countdownElement = document.getElementById('countdown');
    const targetDate = new Date("Aug 30, 2025 23:59:59").getTime();
    setInterval(function() {
      const now = new Date().getTime();
      const distance = targetDate - now;
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
      if (distance < 0) {
        countdownElement.innerHTML = "¡Oferta finalizada!";
      }
    }, 1000);

   
document.querySelectorAll('.faq-item h3').forEach(item => {
  item.addEventListener('click', () => {
    const currentFaq = item.parentElement;
    

    document.querySelectorAll('.faq-item').forEach(faq => {
      if (faq !== currentFaq) {
        faq.classList.remove('active');
        const span = faq.querySelector('h3 span');
        if(span) span.textContent = '+';
      }
    });


    currentFaq.classList.toggle('active');

    const symbol = item.querySelector('span');
    if (currentFaq.classList.contains('active')) {
      symbol.textContent = '-';
    } else {
      symbol.textContent = '+';
    }
  });
});

