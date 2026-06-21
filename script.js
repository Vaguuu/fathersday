document.addEventListener('DOMContentLoaded', () => {

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const openBtn = document.getElementById('openGift');
  if (openBtn) {
    openBtn.addEventListener('click', () => {
      document.getElementById('things').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ── Letter modal ──────────────────────────────────────────────
  const letterModal    = document.getElementById('letterModal');
  const openLetterBtn  = document.getElementById('openLetter');
  const closeLetterBtn = document.getElementById('closeLetter');

  function openModal() {
    if (!letterModal) return;
    letterModal.style.display = 'flex';
    requestAnimationFrame(() => requestAnimationFrame(() => letterModal.classList.add('active')));
    document.body.style.overflow = 'hidden';
    letterModal.querySelectorAll('.letter-p, .letter-sign').forEach((p, i) => {
      p.style.opacity    = '0';
      p.style.transform  = 'translateY(16px)';
      p.style.transition = `opacity 0.5s ease ${0.25 + i * 0.15}s, transform 0.5s ease ${0.25 + i * 0.15}s`;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        p.style.opacity = '1'; p.style.transform = 'translateY(0)';
      }));
    });
  }
  function closeModal() {
    if (!letterModal) return;
    letterModal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { letterModal.style.display = 'none'; }, 300);
  }

  if (letterModal) letterModal.style.display = 'none';
  if (openLetterBtn)  openLetterBtn.addEventListener('click', openModal);
  if (closeLetterBtn) closeLetterBtn.addEventListener('click', closeModal);
  if (letterModal)    letterModal.addEventListener('click', e => { if (e.target === letterModal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ── Carousel ──────────────────────────────────────────────────
  const slides  = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.querySelector('.carousel-nav.prev');
  const nextBtn = document.querySelector('.carousel-nav.next');
  const capYear  = document.getElementById('capYear');
  const capTitle = document.getElementById('capTitle');
  const capText  = document.getElementById('capText');
  const track    = document.querySelector('.carousel-track');

  // Just control where the square crop focuses for each photo
  const slidePositions = [
    'center 20%',   // image1 — family photo, focus top
    'center 20%',   // image2 — graduation, focus top
    'center 40%',   // image3 — selfie, center
    'center 30%',   // image4 — portrait, no rotation needed in square
  ];

  if (slides.length) {
    const total = slides.length;
    let index = 0;

    // Track becomes a square via padding-bottom:100% in CSS
    // Slides fill it absolutely
    slides.forEach((slide, i) => {
      slide.style.position           = 'absolute';
      slide.style.inset              = '0';
      slide.style.width              = '100%';
      slide.style.height             = '100%';
      slide.style.backgroundSize     = 'cover';
      slide.style.backgroundPosition = slidePositions[i] || 'center center';
      slide.style.opacity            = '0';
      slide.style.transition         = 'opacity 0.6s ease';
      slide.style.borderRadius       = '14px';
      slide.style.transform          = 'none'; // no rotation needed for squares
    });

    function updateCaption(i) {
      const s = slides[i];
      if (capYear)  capYear.textContent  = s.dataset.year  || '';
      if (capTitle) capTitle.textContent = s.dataset.title || '';
      if (capText)  capText.textContent  = s.dataset.text  || '';
    }

    function showSlide(i) {
      slides[index].style.opacity = '0';
      index = ((i % total) + total) % total;
      slides[index].style.opacity = '1';
      slides[index].style.zIndex  = '1';
      slides.forEach((s, j) => { if (j !== index) s.style.zIndex = '0'; });
      updateCaption(index);
    }

    slides[0].style.opacity = '1';
    slides[0].style.zIndex  = '1';
    updateCaption(0);

    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(index + 1));

    let startX = 0;
    if (track) {
      track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
      track.addEventListener('touchend',   e => {
        const dx = e.changedTouches[0].clientX - startX;
        if (dx >  40) showSlide(index - 1);
        if (dx < -40) showSlide(index + 1);
      });
    }

    let autoplay = setInterval(() => showSlide(index + 1), 5000);
    [prevBtn, nextBtn].filter(Boolean).forEach(b => {
      b.addEventListener('click', () => {
        clearInterval(autoplay);
        autoplay = setInterval(() => showSlide(index + 1), 8000);
      });
    });
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(b => {
      b.style.transition = 'none';
    });
  }

});