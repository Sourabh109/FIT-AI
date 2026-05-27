/* ============================================================
   FitAI — Authentication & User Management (auth.js)
   Handles: Google Sign-In, Auth State, Email Notifications via EmailJS
   ============================================================ */

// ---- EmailJS config ----
// Sign up free at https://www.emailjs.com/
// Replace with your Service ID, Template IDs, and Public Key
const EMAILJS_PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY';
const EMAILJS_SERVICE_ID  = 'fitai_service';
const EMAILJS_TEMPLATE_WEEKLY  = 'fitai_weekly_report';
const EMAILJS_TEMPLATE_WORKOUT = 'fitai_workout_plan';
const EMAILJS_TEMPLATE_DIET    = 'fitai_diet_plan';
const EMAILJS_TEMPLATE_STREAK  = 'fitai_streak_alert';
const EMAILJS_TEMPLATE_WELCOME = 'fitai_welcome';

// Initialize EmailJS
if (typeof emailjs !== 'undefined') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

// ---- Global user state ----
let currentUser = null;

// ---- Auth state observer ----
firebase.auth().onAuthStateChanged(user => {
  if (!user) {
    // Not signed in → redirect to login
    if (!window.location.pathname.includes('login.html')) {
      window.location.href = 'login.html';
    }
    return;
  }

  currentUser = user;

  // Hydrate UI with real user data
  populateUserUI(user);

  // Show notification email
  const emailEl = document.getElementById('notifUserEmail');
  if (emailEl) emailEl.textContent = '📧 ' + user.email;

  // Update hero greeting
  updateHeroGreeting(user.displayName);
});

// ---- Populate sidebar & topbar with Google user ----
function populateUserUI(user) {
  const firstName   = (user.displayName || 'Athlete').split(' ')[0];
  const initials    = getInitials(user.displayName || '?');
  const photo       = user.photoURL;

  // Sidebar name
  const nameEl = document.getElementById('sidebarUserName');
  if (nameEl) nameEl.textContent = user.displayName || 'Athlete';

  // Sidebar photo / initials
  const photoEl    = document.getElementById('sidebarUserPhoto');
  const initialsEl = document.getElementById('sidebarUserInitials');
  if (photo && photoEl && initialsEl) {
    photoEl.src = photo;
    photoEl.style.display = 'block';
    initialsEl.style.display = 'none';
  } else if (initialsEl) {
    initialsEl.textContent = initials;
  }

  // Topbar mini avatar
  const topPhoto    = document.getElementById('topbarUserPhoto');
  const topInitials = document.getElementById('topbarUserInitials');
  if (photo && topPhoto && topInitials) {
    topPhoto.src = photo;
    topPhoto.style.display = 'block';
    topInitials.style.display = 'none';
  } else if (topInitials) {
    topInitials.textContent = initials;
  }
}

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '??';
}

function updateHeroGreeting(displayName) {
  const greetingEl = document.getElementById('heroGreeting');
  if (!greetingEl) return;
  const firstName = (displayName || 'Athlete').split(' ')[0];
  const hour = new Date().getHours();
  let timeWord = hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening';
  greetingEl.textContent = `Good ${timeWord}, ${firstName} 👋`;
}

// ---- Logout ----
document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm('Sign out of FitAI?')) {
        firebase.auth().signOut().then(() => {
          localStorage.removeItem('fitai_user');
          window.location.href = 'login.html';
        });
      }
    });
  }

  // Notification bell toggle
  const notifBtn = document.getElementById('notifBtn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => {
      document.getElementById('notifPanel').classList.toggle('open');
    });
  }
});

// ---- Email Notifications via EmailJS ----
function sendNotifEmail(type) {
  if (!currentUser) {
    showToast('⚠️ Please sign in first');
    return;
  }

  const statusEl = document.getElementById('notifStatus');
  statusEl.innerHTML = '<div class="notif-sending">⏳ Sending email...</div>';

  const baseParams = {
    to_name:  currentUser.displayName || 'Athlete',
    to_email: currentUser.email,
    app_name: 'FitAI',
    date:     new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' }),
  };

  const templates = {
    weekly:  { id: EMAILJS_TEMPLATE_WEEKLY,  label: 'Weekly Report',    params: { ...baseParams, calories_burned: '2,847', workouts_done: '4', streak: '12', performance_score: '82' } },
    workout: { id: EMAILJS_TEMPLATE_WORKOUT, label: 'Workout Plan',     params: { ...baseParams, workout_name: 'Power Chest & Triceps', duration: '55 min', calories: '420 kcal', exercises: 'Bench Press 4×8, Incline DB Press 3×10, Cable Flyes 3×12, Tricep Dips 3×F, Skull Crushers 3×10' } },
    diet:    { id: EMAILJS_TEMPLATE_DIET,    label: 'Meal Plan',        params: { ...baseParams, protein: '185g', carbs: '280g', fats: '65g', calories: '2,560 kcal', meals: 'Breakfast, Pre-Workout, Lunch, Post-Workout, Dinner, Night Snack' } },
    streak:  { id: EMAILJS_TEMPLATE_STREAK,  label: 'Streak Alert',     params: { ...baseParams, streak_days: '12', personal_best: '15', message: "You're on a 12-day streak! Keep it up!" } },
  };

  const tmpl = templates[type];
  if (!tmpl) return;

  if (typeof emailjs === 'undefined') {
    // Demo mode — EmailJS not configured yet
    setTimeout(() => {
      statusEl.innerHTML = `<div class="notif-success">✅ Demo: ${tmpl.label} would be sent to ${currentUser.email} (Configure EmailJS keys to enable real emails)</div>`;
      showToast(`📧 Demo: ${tmpl.label} email simulated!`);
    }, 1200);
    return;
  }

  emailjs.send(EMAILJS_SERVICE_ID, tmpl.id, tmpl.params)
    .then(() => {
      statusEl.innerHTML = `<div class="notif-success">✅ ${tmpl.label} sent to ${currentUser.email}!</div>`;
      showToast(`📧 ${tmpl.label} sent to your email!`);
    })
    .catch(err => {
      console.error(err);
      statusEl.innerHTML = `<div class="notif-error">❌ Failed to send. Check EmailJS config.</div>`;
      showToast('❌ Email failed. Check your EmailJS keys.');
    });
}
