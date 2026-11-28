const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
document.getElementById("year").textContent = new Date().getFullYear();

const phone=
document.querySelector('.wa-float');

if(phone){
  let dragging = false;
  let moved = false;
  let startX, startY, initialX, initialY;

  phone.addEventListener('pointerdown', (e) => {

    dragging = true;
    moved = false;

    const rect = 
    phone.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    initialX = rect.left;
    initialY = rect.top;

    phone.setPointerCapture(e.pointerId);
    phone.classList.add('dragging');
  });

  phone.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
  if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      moved = true;
    }
    if (moved) {
      const X = Math.max(0, Math.min(window.innerWidth - phone.offsetWidth, initialX + dx));
      const Y = Math.max(0, Math.min(window.innerHeight - phone.offsetHeight, initialY + dy));

      phone.style.left = X + 'px';
      phone.style.top = Y + 'px';
      phone.style.right = 'auto';
      phone.style.bottom = 'auto';
    }
  });

  phone.addEventListener('pointerup', (e) => {
    dragging = false;
    phone.classList.remove('dragging');
  });

  phone.addEventListener('pointercancel', () => {
    dragging = false;
    phone.classList.remove('dragging');
  });
}