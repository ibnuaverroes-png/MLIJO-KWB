<!doctype html>
// js/app.js — helper behaviors: normalize buttons, accessible modal, toast
(function(){
  function onReady(fn){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fn); else fn(); }
  onReady(function(){
    // ensure all buttons that aren't submit have type="button"
    document.querySelectorAll('button').forEach(btn=>{ if(!btn.hasAttribute('type')) btn.setAttribute('type','button'); });

    // Toast helper
    window.showToast = function(msg, timeout=2500){ const t=document.getElementById('toast'); if(!t) return; t.textContent=msg; t.classList.add('show'); t.setAttribute('aria-hidden','false'); setTimeout(()=>{ t.classList.remove('show'); t.setAttribute('aria-hidden','true'); }, timeout); };

    // Modal accessibility: open/close + focus trap
    const modal = document.getElementById('modalMenu');
    const modalBox = modal?.querySelector('.modal-box');
    let lastFocused = null;
    function trapFocus(e){ if(e.key!=='Tab') return; const focusable = modal.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'); if(!focusable.length) return; const first = focusable[0], last = focusable[focusable.length-1]; if(e.shiftKey){ if(document.activeElement===first){ e.preventDefault(); last.focus(); } } else { if(document.activeElement===last){ e.preventDefault(); first.focus(); } } }
    function onKey(e){ if(e.key==='Escape') closeModal(); if(e.key==='Tab') trapFocus(e); }
    function openModal(){ if(!modal) return; lastFocused = document.activeElement; modal.classList.add('show'); modalBox?.focus(); document.body.style.overflow='hidden'; document.addEventListener('keydown', onKey); }
    function closeModal(){ if(!modal) return; modal.classList.remove('show'); document.body.style.overflow=''; document.removeEventListener('keydown', onKey); if(lastFocused) lastFocused.focus(); }

    // expose simple API used by markup
    window.bukaModalMenu = function(idx){ openModal(); // populate fields if needed (idx may be null)
      const title = document.getElementById('modal-menu-title'); if(idx==null) title.textContent = 'Tambah Menu'; else title.textContent = 'Edit Menu'; };
    window.tutupModal = closeModal;

    // hook clicking outside modal to close
    modal?.addEventListener('click', function(e){ if(e.target===modal) closeModal(); });

    // small utility used by UI
    window.copyNomor = function(){ const n='081229301733'; if(navigator.clipboard){ navigator.clipboard.writeText(n).then(()=>{ document.getElementById('notifCopy') && (document.getElementById('notifCopy').style.display='block'); showToast('Nomor berhasil disalin'); setTimeout(()=>{ document.getElementById('notifCopy') && (document.getElementById('notifCopy').style.display='none'); },2000); }).catch(()=> showToast('Gagal menyalin')) } else { showToast('Clipboard API tidak tersedia'); } };

    // basic switchTab fallback (non-destructive) — if page defines its own switchTab, don't override
    if(!window.switchTab){ window.switchTab = function(name, btn, navId){ document.querySelectorAll('.section').forEach(s=>s.classList.remove('active')); const el=document.getElementById('tab-'+name); if(el) el.classList.add('active'); document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active')); if(btn) btn.classList.add('active'); if(navId){ document.querySelectorAll('.nav-btn').forEach(n=>n.classList.remove('active')); const nb=document.getElementById(navId); if(nb) nb.classList.add('active'); } }; }

    // safe wrapper for functions that may be called inline
    window.kirimWA = window.kirimWA || function(){ showToast('Fungsi kirimWA belum tersedia di refactor — original script not included'); };
    window.toggleQRIS = window.toggleQRIS || function(){ const p=document.getElementById('qrisPanel'); p && p.classList.toggle('show'); };
    window.toggleScanner = window.toggleScanner || function(){ const s=document.getElementById('scannerWrap'); s && s.classList.toggle('show'); };
    window.doReset = window.doReset || function(){ if(confirm('Reset pesanan?')) location.reload(); };

  });
})();
