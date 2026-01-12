
function show(id) {
  document.querySelectorAll('.box').forEach(box => {
    box.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}




const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.box').forEach(box => {
  box.style.opacity = 0;
  box.style.transform = "translateY(30px)";
  observer.observe(box);
});
