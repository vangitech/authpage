const tabs = document.querySelectorAll('.tab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    if (tab.dataset.tab === 'login') {
      loginForm.classList.remove('hidden');
      signupForm.classList.add('hidden');
    } else {
      signupForm.classList.remove('hidden');
      loginForm.classList.add('hidden');
    }
    document.getElementById('loginError').textContent = '';
    document.getElementById('signupError').textContent = '';
  });
});

loginForm.addEventListener('submit', e => {
  e.preventDefault();
  const email = loginForm.querySelector('input[type="email"]').value.trim();
  const password = loginForm.querySelector('input[type="password"]').value.trim();
  const err = document.getElementById('loginError');
  if (!email || !password) {
    err.textContent = 'Please fill in all fields';
    return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    err.textContent = 'Please enter a valid email';
    return;
  }
  if (password.length < 6) {
    err.textContent = 'Password must be at least 6 characters';
    return;
  }
  err.textContent = '';
  alert('Sign in successful (demo)');
});

signupForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = signupForm.querySelector('input[type="text"]').value.trim();
  const email = signupForm.querySelector('input[type="email"]').value.trim();
  const password = signupForm.querySelectorAll('input[type="password"]')[0].value.trim();
  const confirm = signupForm.querySelectorAll('input[type="password"]')[1].value.trim();
  const err = document.getElementById('signupError');
  if (!name || !email || !password || !confirm) {
    err.textContent = 'Please fill in all fields';
    return;
  }
  if (!email.includes('@') || !email.includes('.')) {
    err.textContent = 'Please enter a valid email';
    return;
  }
  if (password.length < 6) {
    err.textContent = 'Password must be at least 6 characters';
    return;
  }
  if (password !== confirm) {
    err.textContent = 'Passwords do not match';
    return;
  }
  err.textContent = '';
  alert('Account created (demo)');
});

document.querySelectorAll('.btn-social').forEach(btn => {
  btn.addEventListener('click', () => {
    const provider = btn.dataset.provider;
    alert(`Continue with ${provider} (demo)`);
  });
});
