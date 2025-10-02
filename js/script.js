// script.js: toggle menú, manejo modal y formulario de contacto
document.addEventListener('DOMContentLoaded', function(){
  // set year
  const yrs = new Date().getFullYear();
  ['year','year2','year3','year4'].forEach(id=>{ const el = document.getElementById(id); if(el) el.textContent = yrs; });

  // menu toggle (works for all toggles)
  document.querySelectorAll('.menu-toggle').forEach(btn=>{
    btn.addEventListener('click', function(){
      const nav = document.getElementById('main-nav');
      if(!nav) return;
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  });

  // portfolio modal
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.btn-details').forEach(btn=>{
    btn.addEventListener('click', function(){
      modalTitle.textContent = this.dataset.title || 'Proyecto';
      modalDesc.textContent = this.dataset.desc || 'Descripción del proyecto.';
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden','false');
    });
  });
  if(modalClose) modalClose.addEventListener('click', closeModal);
  if(modal) modal.addEventListener('click', function(e){ if(e.target === modal) closeModal(); });
  function closeModal(){ modal.style.display='none'; modal.setAttribute('aria-hidden','true'); }

  // contact form handling (no backend: simulated send)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();
      const msgBox = document.getElementById('formMessage');

      // simple validation
      if(!name || !email || !subject || !message){
        msgBox.textContent = 'Por favor completá todos los campos.';
        msgBox.style.color = 'crimson';
        return;
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        msgBox.textContent = 'Por favor ingresá un email válido.';
        msgBox.style.color = 'crimson';
        return;
      }

      // simulate sending
      msgBox.textContent = 'Enviando...';
      msgBox.style.color = 'inherit';
      setTimeout(function(){
        form.reset();
        msgBox.textContent = '¡Gracias! Tu mensaje fue enviado correctamente. Te respondo en menos de 48 horas.';
        msgBox.style.color = 'green';
      }, 900);
    });
  }
});
