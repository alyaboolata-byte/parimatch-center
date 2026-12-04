document.querySelector('.mobile-toggle')?.addEventListener('click',()=>document.querySelector('.navlinks')?.classList.toggle('open'));
document.querySelectorAll('.langmenu a').forEach(a=>a.addEventListener('click',()=>a.closest('details')?.removeAttribute('open')));
