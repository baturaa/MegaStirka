// Плавный скролл по стрелке
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

document.querySelectorAll('.faq-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.parentElement.nextElementSibling;
    answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
    button.textContent = button.textContent === '+' ? '−' : '+';
  });
});
