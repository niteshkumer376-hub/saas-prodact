import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

// Replace with your Firebase project's web app configuration
const firebaseConfig = {
  apiKey: 'AIzaSyAvlTf_UmvePK4n_wpL8zFQeyGQJpR9Vic',
  authDomain: 'saas-prodact.firebaseapp.com',
  projectId: 'saas-prodact',
  storageBucket: 'saas-prodact.firebasestorage.app',
  messagingSenderId: '258073757033',
  appId: '1:258073757033:web:7e9549fc66be7a138e69f8',
  measurementId: 'G-PNYCHNV4L3'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const authModal = document.getElementById('auth-modal');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const userLabel = document.getElementById('auth-user-label');
const closeAuthBtn = document.getElementById('close-auth-btn');
const googleBtn = document.getElementById('google-signin-btn');
const emailForm = document.getElementById('email-auth-form');
const authError = document.getElementById('auth-error');
const toggleModeBtn = document.getElementById('toggle-auth-mode');
const emailSubmitBtn = document.getElementById('email-auth-submit');
const authTitle = document.getElementById('auth-modal-title');

let isSignUp = false;

const showError = (msg) => {
  authError.textContent = msg;
  authError.hidden = false;
};

const clearError = () => {
  authError.textContent = '';
  authError.hidden = true;
};

loginBtn?.addEventListener('click', () => {
  clearError();
  authModal.hidden = false;
});

closeAuthBtn?.addEventListener('click', () => {
  authModal.hidden = true;
});

authModal?.addEventListener('click', (e) => {
  if (e.target === authModal) authModal.hidden = true;
});

toggleModeBtn?.addEventListener('click', () => {
  isSignUp = !isSignUp;
  authTitle.textContent = isSignUp ? 'Create saas prodact account' : 'Log in to saas prodact';
  emailSubmitBtn.textContent = isSignUp ? 'Sign up' : 'Sign in';
  toggleModeBtn.textContent = isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up';
  clearError();
});

googleBtn?.addEventListener('click', async () => {
  clearError();
  try {
    await signInWithPopup(auth, googleProvider);
    authModal.hidden = true;
  } catch (err) {
    showError(err.message);
  }
});

emailForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearError();
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;

  try {
    if (isSignUp) {
      await createUserWithEmailAndPassword(auth, email, password);
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
    authModal.hidden = true;
    emailForm.reset();
  } catch (err) {
    showError(err.message);
  }
});

logoutBtn?.addEventListener('click', async () => {
  await signOut(auth);
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    userLabel.textContent = user.displayName || user.email || 'Signed in';
    userLabel.hidden = false;
    loginBtn.hidden = true;
    logoutBtn.hidden = false;
  } else {
    userLabel.textContent = '';
    userLabel.hidden = true;
    loginBtn.hidden = false;
    logoutBtn.hidden = true;
  }
});
