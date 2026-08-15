/* scripts.js */

const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

/* Set current year in footers */
document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  ['year','year-men','year-women','year-about','year-team','year-contact','year-auth'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = year;
  });
});

/* Mobile Navigation Toggle */
(function mobileNav(){
  const toggle = document.getElementById('mobile-nav-toggle');
  const nav = document.querySelector('.main-nav');
  if(!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded);
    nav.classList.toggle('open');
  });
})();

/* Splash animation: show then hide after ~1.5s */
(function handleSplash(){
  const splash = document.getElementById('splash');
  if(!splash) return;
  splash.classList.add('show');
  setTimeout(()=> {
    splash.classList.add('hidden');
    setTimeout(()=> splash.remove(), 600);
  }, 1500);
})();

/* Sticky header: toggles class when scrolled past hero */
(function stickyHeader(){
  const header = document.getElementById('site-header');
  const hero = document.getElementById('hero');
  if(!header) return;

  const threshold = hero ? hero.offsetHeight - 80 : 80;
  function onScroll(){
    if(window.scrollY > threshold){
      header.classList.add('scrolled');
      header.classList.remove('transparent');
    } else {
      header.classList.remove('scrolled');
      header.classList.add('transparent');
    }
  }
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
})();

/* Render product grids from data.js */
(function renderGrids(){
  if(!window.FEEFLOW_DATA) return;
  const products = window.FEEFLOW_DATA.products || [];

  function createCard(p){
    const a = document.createElement('a');
    a.href = `${p.category}.html#${p.tag}`;
    a.className = 'product-card';
    a.innerHTML = `
      <img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy" />
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-price">${p.price}</div>
      </div>
    `;
    return a;
  }

  // Home grids
  const trendingGrid = document.getElementById('trending-grid');
  const newGrid = document.getElementById('new-grid');
  const editorsGrid = document.getElementById('editors-grid');

  if(trendingGrid){
    products.filter(p=>p.tag==='trending').slice(0,4).forEach(p=> trendingGrid.appendChild(createCard(p)));
  }
  if(newGrid){
    products.filter(p=>p.tag==='new').slice(0,4).forEach(p=> newGrid.appendChild(createCard(p)));
  }
  if(editorsGrid){
    products.filter(p=>p.tag==='editors').slice(0,4).forEach(p=> editorsGrid.appendChild(createCard(p)));
  }

  // Category grids
  const menTrending = document.getElementById('men-trending-grid');
  const menNew = document.getElementById('men-new-grid');
  const womenTrending = document.getElementById('women-trending-grid');
  const womenNew = document.getElementById('women-new-grid');

  if(menTrending) products.filter(p=>p.category==='men' && p.tag==='trending').forEach(p=> menTrending.appendChild(createCard(p)));
  if(menNew) products.filter(p=>p.category==='men' && p.tag==='new').forEach(p=> menNew.appendChild(createCard(p)));
  if(womenTrending) products.filter(p=>p.category==='women' && p.tag==='trending').forEach(p=> womenTrending.appendChild(createCard(p)));
  if(womenNew) products.filter(p=>p.category==='women' && p.tag==='new').forEach(p=> womenNew.appendChild(createCard(p)));
})();

/* Contact form validation */
(function contactValidation(){
  const form = document.getElementById('contact-form');
  if(!form) return;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    let valid = true;

    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');

    $$('.error', form).forEach(el=> el.textContent = '');

    if(!name.value.trim()){
      valid = false;
      form.querySelector('.error[data-for="name"]').textContent = 'Please enter your name.';
    }
    if(!emailRegex.test(email.value.trim())){
      valid = false;
      form.querySelector('.error[data-for="email"]').textContent = 'Please enter a valid email.';
    }
    if(message.value.trim().length < 20){
      valid = false;
      form.querySelector('.error[data-for="message"]').textContent = 'Message must be at least 20 characters.';
    }

    if(valid){
      const success = document.getElementById('contact-success');
      if (success) success.textContent = 'Thanks — your message has been received.';
      form.reset();
    }
  });
})();

/* Auth forms validation and toggle */
(function authForms(){
  const signupForm = document.getElementById('signup-form');
  const loginForm = document.getElementById('login-form');
  const toggleSignup = document.getElementById('toggle-signup');
  const toggleLogin = document.getElementById('toggle-login');

  if(toggleSignup && toggleLogin){
    toggleSignup.addEventListener('click', ()=> {
      toggleSignup.classList.add('active');
      toggleLogin.classList.remove('active');
      signupForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
    });
    toggleLogin.addEventListener('click', ()=> {
      toggleLogin.classList.add('active');
      toggleSignup.classList.remove('active');
      loginForm.classList.remove('hidden');
      signupForm.classList.add('hidden');
    });
  }

  if(signupForm){
    signupForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = signupForm.querySelector('#signup-email');
      const pass = signupForm.querySelector('#signup-password');
      const confirm = signupForm.querySelector('#signup-confirm');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let valid = true;
      $$('.error', signupForm).forEach(el=> el.textContent = '');

      if(!emailRegex.test(email.value.trim())){
        valid = false;
        signupForm.querySelector('.error[data-for="signup-email"]').textContent = 'Enter a valid email.';
      }
      if(pass.value.length < 8){
        valid = false;
        signupForm.querySelector('.error[data-for="signup-password"]').textContent = 'Password must be at least 8 characters.';
      }
      if(confirm.value !== pass.value){
        valid = false;
        signupForm.querySelector('.error[data-for="signup-confirm"]').textContent = 'Passwords do not match.';
      }

      if(valid){
        document.getElementById('signup-success').textContent = 'Account created (demo).';
        signupForm.reset();
      }
    });
  }

  if(loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = loginForm.querySelector('#login-email');
      const pass = loginForm.querySelector('#login-password');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let valid = true;
      $$('.error', loginForm).forEach(el=> el.textContent = '');

      if(!emailRegex.test(email.value.trim())){
        valid = false;
        loginForm.querySelector('.error[data-for="login-email"]').textContent = 'Enter a valid email.';
      }
      if(!pass.value.trim()){
        valid = false;
        loginForm.querySelector('.error[data-for="login-password"]').textContent = 'Enter your password.';
      }

      if(valid){
        document.getElementById('login-success').textContent = 'Logged in (demo).';
        loginForm.reset();
      }
    });
  }
})();