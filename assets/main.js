
(function(){
  'use strict';
  /* sticky header shadow */
  var hdr = document.querySelector('.site-header');
  if (hdr) {
    var onScroll = function(){ hdr.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  }
  /* mobile drawer */
  var burger = document.querySelector('.nav-burger');
  var nav = document.getElementById('mainNav');
  if (burger && nav) {
    burger.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.textContent = open ? '\u00D7' : '\u2630';
    });
    nav.addEventListener('click', function(e){
      if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.textContent = '\u2630'; }
    });
  }
  /* reveal on scroll */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, {threshold:.12}) : null;
  function observeReveals(){
    document.querySelectorAll('.reveal:not(.in)').forEach(function(e){
      if (io) io.observe(e); else e.classList.add('in');
    });
  }
  observeReveals();
  window.v3Reveal = observeReveals;
  /* animated counters */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function runCounter(el){
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduced || !target) { el.textContent = target.toLocaleString('en-US') + suffix; return; }
    var t0 = null, dur = 1400;
    function step(ts){
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(en){ if (en.isIntersecting){ runCounter(en.target); cio.unobserve(en.target); } });
  }, {threshold:.4}) : null;
  document.querySelectorAll('.num[data-count]').forEach(function(el){
    var final = el.textContent; // keep final value as fallback text
    if (cio) cio.observe(el); else runCounter(el);
  });
  /* copy buttons */
  document.querySelectorAll('.copy-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var txt = btn.getAttribute('data-copy') || '';
      function done(){ var t = btn.textContent; btn.textContent = 'Copied'; setTimeout(function(){ btn.textContent = t; }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, done);
      } else {
        var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta);
        ta.select(); try { document.execCommand('copy'); } catch(e){} document.body.removeChild(ta); done();
      }
    });
  });
  /* contact form -> mailto */
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var d = new FormData(form);
      var subject = d.get('subject') || 'Website enquiry';
      var body = 'Name: ' + (d.get('name')||'') + '\nEmail: ' + (d.get('email')||'') + '\n\n' + (d.get('message')||'');
      window.location.href = 'mailto:info@sjumt.org?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
  /* year */
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
  /* back to top */
  var totop = document.querySelector('.totop');
  if (totop) {
    window.addEventListener('scroll', function(){
      totop.classList.toggle('show', window.scrollY > 700);
    }, {passive:true});
    totop.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
  }
  /* mobile donate bar */
  var mbar = document.getElementById('mbar');
  if (mbar) {
    if (sessionStorage.getItem('mbarClosed') === '1') {
      mbar.parentNode.removeChild(mbar);
    } else {
      document.body.classList.add('has-mbar');
      var mc = mbar.querySelector('.mclose');
      if (mc) mc.addEventListener('click', function(){
        mbar.parentNode.removeChild(mbar);
        document.body.classList.remove('has-mbar');
        try { sessionStorage.setItem('mbarClosed', '1'); } catch(e){}
      });
    }
  }
})();
