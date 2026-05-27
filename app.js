/* ============================================================
   FitAI — JavaScript Application Logic
   ============================================================ */

'use strict';

// ======================== STATE ========================
const state = {
  currentSection: 'dashboard',
  chatHistory: [],
  habits: [],
  workoutFilter: 'all',
  gymFilter: 'all',
  metrics: { weight: 78, height: 178, bmi: 24.6, bodyfat: 16, muscle: 42 },
  checkedExercises: new Set(),
  todayHabits: new Set(),
};

// ======================== DATA ========================

const workouts = [
  { id: 1, name: 'Power Chest & Triceps', icon: '🏋️', duration: '55 min', calories: 420, level: 'Intermediate', category: 'strength', gradient: 'linear-gradient(135deg,#6c63ff,#9b8fff)', muscles: ['Chest','Triceps','Shoulders'], exercises: ['Bench Press 4×8','Incline DB Press 3×10','Cable Flyes 3×12','Tricep Dips 3×F','Skull Crushers 3×10'] },
  { id: 2, name: 'HIIT Fat Burner', icon: '🔥', duration: '35 min', calories: 510, level: 'Advanced', category: 'cardio', gradient: 'linear-gradient(135deg,#ff6b6b,#ff9f43)', muscles: ['Full Body'], exercises: ['Burpees 4×20','Jump Squats 4×15','Mountain Climbers 3×30s','Box Jumps 4×10','Sprint Intervals 6×30s'] },
  { id: 3, name: 'Leg Day Destroyer', icon: '🦵', duration: '65 min', calories: 490, level: 'Advanced', category: 'strength', gradient: 'linear-gradient(135deg,#00d2ff,#3a7bd5)', muscles: ['Quads','Hamstrings','Glutes','Calves'], exercises: ['Back Squats 5×5','Romanian Deadlift 4×8','Leg Press 3×12','Bulgarian Split Squat 3×10','Calf Raises 4×20'] },
  { id: 4, name: 'Core & Abs Shredder', icon: '⚡', duration: '30 min', calories: 280, level: 'Beginner', category: 'core', gradient: 'linear-gradient(135deg,#ffd700,#ff9f43)', muscles: ['Core','Abs','Lower Back'], exercises: ['Plank Holds 3×60s','Hanging Leg Raises 4×12','Cable Crunches 4×15','Russian Twists 3×20','Ab Rollouts 3×10'] },
  { id: 5, name: 'Pull Day (Back & Biceps)', icon: '💪', duration: '60 min', calories: 400, level: 'Intermediate', category: 'strength', gradient: 'linear-gradient(135deg,#00e676,#00d2ff)', muscles: ['Back','Biceps','Rear Delts'], exercises: ['Deadlift 4×5','Pull-ups 4×F','Barbell Rows 4×8','Lat Pulldown 3×10','Hammer Curls 3×12'] },
  { id: 6, name: 'Yoga & Mobility Flow', icon: '🧘', duration: '45 min', calories: 180, level: 'Beginner', category: 'flexibility', gradient: 'linear-gradient(135deg,#ff6b9d,#9b8fff)', muscles: ['Full Body','Joints'], exercises: ['Sun Salutation 3×','Warrior Sequence','Pigeon Pose 3×60s','Hip Flexor Stretch','Spinal Twists'] },
  { id: 7, name: 'Sprint & Endurance', icon: '🏃', duration: '40 min', calories: 450, level: 'Intermediate', category: 'cardio', gradient: 'linear-gradient(135deg,#ff9f43,#ff6b6b)', muscles: ['Legs','Lungs','Heart'], exercises: ['5min Warmup Jog','8×200m Sprints','400m Recovery Jogs','2min Rest Intervals','5min Cooldown Walk'] },
  { id: 8, name: 'Shoulder & Trap Blast', icon: '🏔️', duration: '50 min', calories: 360, level: 'Intermediate', category: 'strength', gradient: 'linear-gradient(135deg,#667eea,#764ba2)', muscles: ['Deltoids','Traps','Rotator Cuff'], exercises: ['OHP 4×8','Lateral Raises 4×15','Front Raises 3×12','Upright Rows 3×10','Face Pulls 4×15'] },
];

const meals = [
  { time: 'Breakfast — 7:00 AM', name: 'High Protein Morning Bowl', items: ['6 Egg Whites + 2 Whole Eggs\n(Scrambled)', 'Oats with Banana & Almond Butter', 'Black Coffee or Green Tea'], calories: 540, macros: {p:42, c:58, f:14} },
  { time: 'Pre-Workout — 11:00 AM', name: 'Energy Power Snack', items: ['Greek Yogurt (200g)', 'Mixed Berries', 'Handful of Mixed Nuts', 'Whey Protein Shake'], calories: 380, macros: {p:34, c:36, f:12} },
  { time: 'Lunch — 1:30 PM', name: 'Lean Muscle Builder', items: ['Grilled Chicken Breast (200g)', 'Brown Rice (150g)', 'Steamed Broccoli & Spinach', 'Olive Oil Dressing'], calories: 680, macros: {p:52, c:72, f:16} },
  { time: 'Post-Workout — 4:30 PM', name: 'Recovery Shake & Snack', items: ['Whey + Creatine Shake', 'Rice Cakes (3x)', 'Peanut Butter (1 tbsp)', 'Banana'], calories: 440, macros: {p:36, c:58, f:10} },
  { time: 'Dinner — 7:30 PM', name: 'Night Recovery Meal', items: ['Grilled Salmon (180g)', 'Sweet Potato (200g)', 'Asparagus & Green Beans', 'Cottage Cheese (100g)'], calories: 620, macros: {p:48, c:62, f:18} },
  { time: 'Night Snack — 9:30 PM', name: 'Casein Protein Hit', items: ['Casein Protein Shake', 'Almond Milk (200ml)', 'Mixed Nuts (30g)'], calories: 280, macros: {p:28, c:16, f:12} },
];

const habitsData = [
  { id: 1, icon: '💧', name: 'Hydration Goal', desc: 'Drink 3.5L of water daily', streak: 12, progress: 85, accent: '#00d2ff' },
  { id: 2, icon: '😴', name: 'Sleep Tracker', desc: 'Get 7–9 hours of quality sleep', streak: 8, progress: 70, accent: '#9b8fff' },
  { id: 3, icon: '💊', name: 'Supplements', desc: 'Take vitamins & protein daily', streak: 21, progress: 100, accent: '#00e676' },
  { id: 4, icon: '🧘', name: 'Meditation', desc: '10 minutes mindfulness daily', streak: 5, progress: 60, accent: '#ff6b9d' },
  { id: 5, icon: '🏃', name: '10K Steps', desc: 'Walk at least 10,000 steps', streak: 15, progress: 78, accent: '#ff9f43' },
  { id: 6, icon: '📖', name: 'Fitness Journal', desc: 'Log workout & nutrition data', streak: 30, progress: 100, accent: '#ffd700' },
];

const gyms = [
  { id: 1, name: 'PowerHouse Elite Gym', loc: '2.1 km • Sector 18, Noida', rating: 4.9, tags: ['24/7 Open','Olympic Lifting','Sauna'], price: '₹1,299/mo', emoji: '🏋️', ai: true },
  { id: 2, name: 'Cult Fit Pro Centre', loc: '3.4 km • DLF Cyber City', rating: 4.7, tags: ['Group Classes','Cardio Zone','Pool'], price: '₹1,999/mo', emoji: '⚡', ai: true },
  { id: 3, name: 'Anytime Fitness Hub', loc: '1.8 km • Connaught Place', rating: 4.6, tags: ['24/7 Open','Personal Trainer','Parking'], price: '₹999/mo', emoji: '🌟', ai: false },
  { id: 4, name: 'Gold\'s Gym Premium', loc: '5.2 km • Vasant Kunj', rating: 4.8, tags: ['Olympic Pool','Boxing Ring','Spa'], price: '₹2,499/mo', emoji: '🥇', ai: true },
  { id: 5, name: 'FitLife Wellness Studio', loc: '0.9 km • Lajpat Nagar', rating: 4.5, tags: ['Yoga','Zumba','Pilates'], price: '₹799/mo', emoji: '🧘', ai: false },
  { id: 6, name: 'BodyFuel Performance', loc: '4.1 km • Dwarka Sector 12', rating: 4.7, tags: ['Powerlifting','CrossFit','Cafe'], price: '₹1,599/mo', emoji: '💪', ai: true },
];

const aiResponses = {
  'workout': ['Here\'s what I recommend for today! Based on your training history, you\'re ready for a **Chest & Triceps** session. Your rest days have been optimal — you\'ll hit PRs today! 💪\n\n**Today\'s Focus:** Push day — Bench Press, Incline DB, Cable Flyes\n**Volume:** 4 exercises × 4 sets = 16 working sets\n**Est. duration:** 55 minutes'],
  'diet': ['Based on your body metrics and goal (muscle gain), here\'s your optimal macro split:\n\n🥩 **Protein:** 185g (2.3g/kg bodyweight)\n🍚 **Carbs:** 280g (performance fuel)\n🥑 **Fats:** 65g (hormonal health)\n🔥 **Total Calories:** 2,560 kcal\n\nI\'ve updated your meal plan accordingly!'],
  'progress': ['🎯 **Your Progress Analysis:**\n\nYou\'ve been training consistently for **3 weeks**. Here\'s what the data says:\n\n📈 Bench Press: +7.5kg since start\n🏃 Cardio capacity: +23% improvement\n⚖️ Body composition: -1.2% body fat\n💪 Muscle gain estimate: +0.8kg\n\n**AI Verdict:** You\'re in the top 15% of users at your experience level. Keep going! 🚀'],
  'motivation': ['🔥 **ARIA Speaking:**\n\n"Every rep, every set, every drop of sweat is building the best version of YOU. Champions aren\'t born — they\'re built in the gym at 6 AM when everyone else is sleeping.\n\nYou showed up today. That already puts you ahead. Now let\'s make it count!" 💪\n\nYour consistency score: **94/100** 🏆'],
  'default': ['Great question! Based on your fitness profile, I\'ve analyzed your data and here\'s my AI recommendation:\n\n✅ Recovery looks optimal\n✅ Nutrition on track\n⚠️ Consider adding mobility work\n💡 Try progressive overload this week\n\nWant me to generate a detailed plan? Just say the word! 🤖'],
};

const insights = [
  { icon: '🧠', text: '<strong>Recovery optimal!</strong> Sleep score 87/100 last night. Perfect for a heavy training session today.' },
  { icon: '⚡', text: '<strong>Peak performance window:</strong> Based on your circadian data, 5–7 PM is your best training time today.' },
  { icon: '🍎', text: '<strong>Nutrition gap detected:</strong> You\'re 34g short on protein. Consider adding a shake after lunch.' },
  { icon: '📈', text: '<strong>Strength trending up!</strong> Your bench press has increased 12% in the last 3 weeks. 🔥' },
];

const todayPlan = [
  { icon: '🏋️', name: 'Bench Press', sets: '4 × 8 reps @ 80kg' },
  { icon: '📐', name: 'Incline DB Press', sets: '3 × 10 reps @ 30kg' },
  { icon: '🔗', name: 'Cable Flyes', sets: '3 × 12 reps @ 20kg' },
  { icon: '💪', name: 'Tricep Dips', sets: '3 × Failure' },
  { icon: '🦴', name: 'Skull Crushers', sets: '3 × 10 reps @ 25kg' },
];

// ======================== INIT ========================
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initDashboard();
  initTrainer();
  initWorkout();
  initDiet();
  initHabits();
  initPerformance();
  initGym();
  animateCounters();
});

// ======================== NAVIGATION ========================
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const section = item.getAttribute('data-section');
      navigateTo(section);
    });
  });

  document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });

  document.getElementById('startWorkoutBtn').addEventListener('click', () => navigateTo('workout'));
  document.getElementById('askAiBtn').addEventListener('click', () => navigateTo('trainer'));
}

function navigateTo(sectionId) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Show target section
  const target = document.getElementById('section-' + sectionId);
  if (target) { target.classList.add('active'); state.currentSection = sectionId; }

  const navItem = document.getElementById('nav-' + sectionId);
  if (navItem) navItem.classList.add('active');

  const titles = { dashboard:'Dashboard', trainer:'AI Trainer', workout:'Workout Planner', diet:'Diet Coach', habits:'Habit Tracker', performance:'Performance', gym:'Gym Finder' };
  document.getElementById('topbarTitle').textContent = titles[sectionId] || 'FitAI';

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo(0, 0);
}

// ======================== COUNTER ANIMATION ========================
function animateCounters() {
  const counters = [
    { el: 'calsCount', target: 2847, suffix: '' },
    { el: 'workoutCount', target: 24, suffix: '' },
    { el: 'heartRate', target: 68, suffix: '' },
    { el: 'strengthScore', target: 82, suffix: '' },
  ];
  counters.forEach(({ el, target }) => {
    const element = document.getElementById(el);
    if (!element) return;
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      element.textContent = Math.floor(current).toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

// ======================== DASHBOARD ========================
function initDashboard() {
  renderTodayPlan();
  renderInsights();
  renderMetricsRings();
  drawProgressChart();
}

function renderTodayPlan() {
  const container = document.getElementById('todayExercises');
  if (!container) return;
  container.innerHTML = todayPlan.map((ex, i) => `
    <div class="exercise-item" id="exItem${i}">
      <div class="ex-icon">${ex.icon}</div>
      <div class="ex-info">
        <div class="ex-name">${ex.name}</div>
        <div class="ex-sets">${ex.sets}</div>
      </div>
      <div class="ex-check ${state.checkedExercises.has(i) ? 'checked' : ''}" onclick="toggleExercise(${i})" role="checkbox" aria-label="Mark complete">
        ${state.checkedExercises.has(i) ? '✓' : ''}
      </div>
    </div>
  `).join('');
}

function toggleExercise(i) {
  if (state.checkedExercises.has(i)) state.checkedExercises.delete(i);
  else state.checkedExercises.add(i);
  renderTodayPlan();
}

function renderInsights() {
  const container = document.getElementById('insightsList');
  if (!container) return;
  container.innerHTML = insights.map(ins => `
    <div class="insight-item">
      <div class="insight-icon">${ins.icon}</div>
      <div class="insight-text">${ins.text}</div>
    </div>
  `).join('');
}

function renderMetricsRings() {
  const container = document.getElementById('metricsRings');
  if (!container) return;
  const m = state.metrics;
  container.innerHTML = `
    <div class="metric-ring-item">
      <div class="metric-ring-value" style="color:#6c63ff">${m.weight}kg</div>
      <div class="metric-ring-label">Body Weight</div>
    </div>
    <div class="metric-ring-item">
      <div class="metric-ring-value" style="color:#00d2ff">${m.bmi}</div>
      <div class="metric-ring-label">BMI</div>
    </div>
    <div class="metric-ring-item">
      <div class="metric-ring-value" style="color:#ff6b6b">${m.bodyfat}%</div>
      <div class="metric-ring-label">Body Fat</div>
    </div>
    <div class="metric-ring-item">
      <div class="metric-ring-value" style="color:#00e676">${m.muscle}%</div>
      <div class="metric-ring-label">Muscle Mass</div>
    </div>
  `;
}

function drawProgressChart() {
  const canvas = document.getElementById('progressChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = [70, 85, 60, 90, 75, 95, 80];
  const days = data.length;
  const W = canvas.offsetWidth || 300;
  const H = 200;
  canvas.width = W;
  canvas.height = H;

  const pad = 20;
  const barW = (W - pad * 2) / days - 6;
  const maxVal = 100;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((H - 2*pad) / 4) * i;
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(W - pad, y); ctx.stroke();
  }

  data.forEach((val, i) => {
    const x = pad + i * ((W - pad * 2) / days);
    const barH = ((val / maxVal) * (H - 2 * pad));
    const y = H - pad - barH;
    const grad = ctx.createLinearGradient(x, y, x, H - pad);
    grad.addColorStop(0, 'rgba(108,99,255,0.9)');
    grad.addColorStop(1, 'rgba(0,210,255,0.2)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, 4);
    ctx.fill();

    // Value label
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = '11px Outfit';
    ctx.textAlign = 'center';
    ctx.fillText(val + '%', x + barW/2, y - 5);
  });
}

// ======================== AI TRAINER ========================
function initTrainer() {
  renderCapabilities();
  addBotMessage('Hello! I\'m **ARIA** 🤖 — your AI personal trainer. I\'ve analysed your fitness data and I\'m ready to help you crush your goals. What would you like to work on today?', true);
  renderSuggestions();

  document.getElementById('sendBtn').addEventListener('click', sendChat);
  document.getElementById('chatInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') sendChat();
  });
  document.getElementById('clearChatBtn').addEventListener('click', () => {
    document.getElementById('chatMessages').innerHTML = '';
    state.chatHistory = [];
    addBotMessage('Chat cleared! I\'m here to help whenever you\'re ready. 💪', true);
    renderSuggestions();
  });
}

function renderCapabilities() {
  const caps = [
    { icon: '🏋️', title: 'Custom Workout Plans', desc: 'AI-generated plans tailored to your goals, fitness level & equipment' },
    { icon: '🥗', title: 'Nutrition Coaching', desc: 'Personalised macros, meal plans & supplement recommendations' },
    { icon: '📊', title: 'Performance Analysis', desc: 'Real-time tracking of strength, endurance & body composition' },
    { icon: '🧠', title: 'Behavioral Coaching', desc: 'AI habit nudges and motivational support based on your patterns' },
    { icon: '💊', title: 'Recovery Optimization', desc: 'Sleep, rest days & mobility recommendations for peak recovery' },
    { icon: '🎯', title: 'Goal Setting', desc: 'Smart milestones with weekly check-ins and progress reviews' },
  ];
  const container = document.getElementById('capabilityList');
  if (!container) return;
  container.innerHTML = caps.map(c => `
    <div class="capability-item">
      <div class="cap-icon">${c.icon}</div>
      <div>
        <div class="cap-title">${c.title}</div>
        <div class="cap-desc">${c.desc}</div>
      </div>
    </div>
  `).join('');
}

function renderSuggestions() {
  const suggestions = ['💪 Suggest today\'s workout', '🥗 Plan my meals', '📈 Show my progress', '🔥 Motivate me!', '😴 Recovery tips'];
  const container = document.getElementById('chatSuggestions');
  if (!container) return;
  container.innerHTML = suggestions.map(s => `
    <button class="suggestion-chip" onclick="useSuggestion('${s}')">${s}</button>
  `).join('');
}

function useSuggestion(text) {
  document.getElementById('chatInput').value = text;
  sendChat();
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';

  addUserMessage(msg);
  showTyping();

  setTimeout(() => {
    removeTyping();
    const response = getAIResponse(msg);
    addBotMessage(response, false);
  }, 1200 + Math.random() * 800);
}

function getAIResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('workout') || lower.includes('exercise') || lower.includes('train')) return aiResponses.workout[0];
  if (lower.includes('diet') || lower.includes('food') || lower.includes('eat') || lower.includes('meal') || lower.includes('nutrition')) return aiResponses.diet[0];
  if (lower.includes('progress') || lower.includes('result') || lower.includes('improve')) return aiResponses.progress[0];
  if (lower.includes('motivat') || lower.includes('inspire') || lower.includes('give up')) return aiResponses.motivation[0];
  return aiResponses.default[0];
}

function addUserMessage(text) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'message user';
  // Use dynamic initials from Google account if available
  const initials = (typeof currentUser !== 'undefined' && currentUser)
    ? currentUser.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2)
    : '??';
  div.innerHTML = `
    <div class="msg-avatar">${initials}</div>
    <div class="msg-bubble">${escapeHtml(text)}</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function addBotMessage(text, isFirst = false) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'message bot';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-bubble">${formatMarkdown(text)}</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function showTyping() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'message bot'; div.id = 'typingMsg';
  div.innerHTML = `<div class="msg-avatar">🤖</div><div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typingMsg');
  if (el) el.remove();
}

function formatMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function escapeHtml(text) {
  return text.replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ======================== WORKOUT PLANNER ========================
function initWorkout() {
  const filters = ['all', 'strength', 'cardio', 'core', 'flexibility'];
  const filterContainer = document.getElementById('workoutFilters');
  if (filterContainer) {
    filterContainer.innerHTML = filters.map(f => `
      <button class="filter-btn ${f === 'all' ? 'active' : ''}" onclick="setWorkoutFilter('${f}')" id="wf-${f}">
        ${f.charAt(0).toUpperCase() + f.slice(1)}
      </button>
    `).join('');
  }

  renderWorkoutGrid();

  document.getElementById('generatePlanBtn').addEventListener('click', () => {
    showLoading('Generating your AI-personalised workout plan...');
    setTimeout(() => {
      hideLoading();
      showToast('✅ New workout plan generated by AI!');
    }, 1800);
  });
}

function setWorkoutFilter(f) {
  state.workoutFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('wf-' + f)?.classList.add('active');
  renderWorkoutGrid();
}

function renderWorkoutGrid() {
  const container = document.getElementById('workoutGrid');
  if (!container) return;
  const filtered = state.workoutFilter === 'all' ? workouts : workouts.filter(w => w.category === state.workoutFilter);
  container.innerHTML = filtered.map(w => `
    <div class="workout-card" id="wcard-${w.id}">
      <div class="workout-card-header" style="--gradient:${w.gradient}">
        <div class="workout-card-bg"></div>
        <div class="workout-card-icon">${w.icon}</div>
      </div>
      <div class="workout-card-body">
        <div class="workout-card-name">${w.name}</div>
        <div class="workout-card-meta">
          <span class="wc-meta">⏱ ${w.duration}</span>
          <span class="wc-meta">🔥 ${w.calories} kcal</span>
          <span class="wc-meta">📊 ${w.level}</span>
        </div>
        <div class="workout-card-tags">
          ${w.muscles.map(m => `<span class="workout-tag">${m}</span>`).join('')}
        </div>
        <button class="workout-start-btn" onclick="startWorkout(${w.id})">▶ Start Workout</button>
      </div>
    </div>
  `).join('');
}

function startWorkout(id) {
  const w = workouts.find(x => x.id === id);
  if (!w) return;
  const modal = document.getElementById('workoutStartModal');
  const body = document.getElementById('workoutModalBody');
  body.innerHTML = `
    <div style="text-align:center;margin-bottom:24px">
      <div style="font-size:64px;margin-bottom:12px">${w.icon}</div>
      <h2 style="font-size:22px;font-weight:800;margin-bottom:8px">${w.name}</h2>
      <div style="display:flex;justify-content:center;gap:16px;color:var(--text-secondary);font-size:14px">
        <span>⏱ ${w.duration}</span><span>🔥 ${w.calories} kcal</span><span>📊 ${w.level}</span>
      </div>
    </div>
    <div style="margin-bottom:24px">
      <h3 style="font-size:15px;font-weight:700;margin-bottom:12px">Exercises</h3>
      ${w.exercises.map((ex, i) => `
        <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;background:var(--bg-glass);border:1px solid var(--border);margin-bottom:8px">
          <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--purple),var(--blue));display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${i+1}</div>
          <div style="font-size:14px;font-weight:500">${ex}</div>
        </div>
      `).join('')}
    </div>
    <div style="display:flex;gap:12px">
      <button class="btn-primary" style="flex:1" onclick="closeModal('workoutStartModal');showToast('🏋️ Workout started! Go crush it!')">🚀 Start Now</button>
      <button class="btn-ghost" style="flex:1" onclick="closeModal('workoutStartModal')">Save for Later</button>
    </div>
  `;
  openModal('workoutStartModal');
}

// ======================== DIET COACH ========================
function initDiet() {
  renderDietOverview();
  renderMeals();

  document.getElementById('generateDietBtn').addEventListener('click', () => {
    showLoading('ARIA is creating your personalised meal plan...');
    setTimeout(() => {
      hideLoading();
      showToast('🥗 New meal plan generated! Macros optimised for your goals.');
    }, 2000);
  });
}

function renderDietOverview() {
  const macros = [
    { icon: '🥩', label: 'Protein', value: '185g', pct: 82, accent: '#ff6b6b' },
    { icon: '🍚', label: 'Carbs', value: '280g', pct: 74, accent: '#ffd700' },
    { icon: '🥑', label: 'Healthy Fats', value: '65g', pct: 60, accent: '#00e676' },
    { icon: '🔥', label: 'Calories', value: '2,560', pct: 91, accent: '#6c63ff' },
  ];
  const container = document.getElementById('dietOverview');
  if (!container) return;
  container.innerHTML = macros.map(m => `
    <div class="macro-card">
      <div class="macro-icon">${m.icon}</div>
      <div class="macro-value" style="color:${m.accent}">${m.value}</div>
      <div class="macro-label">${m.label}</div>
      <div class="macro-bar">
        <div class="macro-fill" style="--accent:${m.accent};width:${m.pct}%"></div>
      </div>
    </div>
  `).join('');
}

function renderMeals() {
  const container = document.getElementById('mealsGrid');
  if (!container) return;
  container.innerHTML = meals.map(m => `
    <div class="meal-card">
      <div class="meal-time">${m.time}</div>
      <div class="meal-name">${m.name}</div>
      <div class="meal-items">${m.items.join('<br>')}</div>
      <div class="meal-cals">🔥 ${m.calories} kcal &nbsp;|&nbsp; P: ${m.macros.p}g C: ${m.macros.c}g F: ${m.macros.f}g</div>
    </div>
  `).join('');
}

// ======================== HABIT TRACKER ========================
function initHabits() {
  state.habits = JSON.parse(localStorage.getItem('fitai_habits') || JSON.stringify(habitsData));
  renderStreakBanner();
  renderHabits();
  renderHeatmap();

  document.getElementById('addHabitBtn').addEventListener('click', openAddHabitModal);
}

function renderStreakBanner() {
  const container = document.getElementById('habitStreakBanner');
  if (!container) return;
  container.innerHTML = `
    <div class="streak-number">🔥 12</div>
    <div>
      <div class="streak-label">Day Streak — Keep Going!</div>
      <div class="streak-sub">You've worked out 12 days in a row. Only 3 more to beat your personal record!</div>
      <div style="margin-top:12px;display:flex;gap:8px">
        <span class="badge badge-orange">Personal Best: 15 Days</span>
        <span class="badge badge-green">Top 8% of Users</span>
      </div>
    </div>
  `;
}

function renderHabits() {
  const container = document.getElementById('habitsGrid');
  if (!container) return;
  container.innerHTML = state.habits.map(h => `
    <div class="habit-card">
      <div class="habit-card-top">
        <div class="habit-icon">${h.icon}</div>
        <div class="habit-streak-badge">🔥 ${h.streak} day streak</div>
      </div>
      <div class="habit-name">${h.name}</div>
      <div class="habit-desc">${h.desc}</div>
      <div class="habit-progress-row">
        <div class="habit-bar">
          <div class="habit-fill" style="--accent:${h.accent};width:${h.progress}%"></div>
        </div>
        <div class="habit-pct">${h.progress}%</div>
      </div>
      <button class="habit-check-btn ${state.todayHabits.has(h.id) ? 'done' : ''}" onclick="checkHabit(${h.id})">
        ${state.todayHabits.has(h.id) ? '✅ Done Today!' : '☐ Mark as Done'}
      </button>
    </div>
  `).join('');
}

function checkHabit(id) {
  if (state.todayHabits.has(id)) state.todayHabits.delete(id);
  else { state.todayHabits.add(id); showToast('🎉 Habit marked complete! Keep the streak going!'); }
  renderHabits();
}

function renderHeatmap() {
  const container = document.getElementById('heatmapContainer');
  if (!container) return;
  const weeks = 13;
  let html = '';
  for (let w = 0; w < weeks; w++) {
    html += '<div class="heatmap-col">';
    for (let d = 0; d < 7; d++) {
      const level = Math.random() < 0.25 ? 0 : Math.ceil(Math.random() * 5);
      html += `<div class="heatmap-cell level-${level}" title="Week ${w+1}, Day ${d+1}"></div>`;
    }
    html += '</div>';
  }
  container.innerHTML = html;
}

function openAddHabitModal() {
  const body = document.getElementById('habitModalBody');
  body.innerHTML = `
    <div class="form-group">
      <label class="form-label">Habit Icon (Emoji)</label>
      <input type="text" class="form-input" id="habitIcon" placeholder="💪" maxlength="2" />
    </div>
    <div class="form-group">
      <label class="form-label">Habit Name</label>
      <input type="text" class="form-input" id="habitName" placeholder="Daily Workout" />
    </div>
    <div class="form-group">
      <label class="form-label">Description</label>
      <input type="text" class="form-input" id="habitDesc" placeholder="Exercise for at least 30 minutes daily" />
    </div>
    <div class="form-group">
      <label class="form-label">Category</label>
      <select class="form-select" id="habitCategory">
        <option>Fitness</option><option>Nutrition</option><option>Sleep</option><option>Mindfulness</option><option>Recovery</option>
      </select>
    </div>
    <div style="display:flex;gap:12px;margin-top:20px">
      <button class="btn-primary" style="flex:1" onclick="saveHabit()">➕ Add Habit</button>
      <button class="btn-ghost" style="flex:1" onclick="closeModal('habitModal')">Cancel</button>
    </div>
  `;
  openModal('habitModal');
}

function saveHabit() {
  const icon = document.getElementById('habitIcon').value || '⭐';
  const name = document.getElementById('habitName').value;
  const desc = document.getElementById('habitDesc').value;
  if (!name) { showToast('⚠️ Please enter a habit name'); return; }
  const newHabit = { id: Date.now(), icon, name, desc, streak: 0, progress: 0, accent: '#6c63ff' };
  state.habits.push(newHabit);
  localStorage.setItem('fitai_habits', JSON.stringify(state.habits));
  renderHabits();
  closeModal('habitModal');
  showToast('✅ New habit added! Start building your streak today!');
}

// ======================== PERFORMANCE ========================
function initPerformance() {
  renderPerfScore();
  renderPerfMetrics();
}

function renderPerfScore() {
  const container = document.getElementById('perfScoreBanner');
  if (!container) return;
  container.innerHTML = `
    <div class="perf-score-circle" style="--pct:82%">
      <div class="perf-score-inner">
        <div class="perf-score-val gradient-text">82</div>
        <div class="perf-score-label">/ 100</div>
      </div>
    </div>
    <div>
      <div class="perf-title">🏆 Performance Score: <span class="gradient-text">Elite</span></div>
      <div class="perf-sub">You're performing in the top 15% of athletes in your category. Your strength, cardio, and consistency metrics are all trending up!</div>
      <div class="perf-badges">
        <span class="badge badge-purple">💪 Strength: A-</span>
        <span class="badge badge-blue">🏃 Cardio: B+</span>
        <span class="badge badge-green">🔥 Consistency: A+</span>
        <span class="badge badge-orange">😴 Recovery: B</span>
      </div>
    </div>
  `;
}

function renderPerfMetrics() {
  const metrics = [
    { icon: '🏋️', label: 'Max Bench Press', value: '102.5 kg', change: '+7.5 kg', up: true },
    { icon: '🦵', label: 'Max Squat', value: '135 kg', change: '+10 kg', up: true },
    { icon: '🏃', label: '5K Run Time', value: '24:30 min', change: '-1:20 min', up: true },
    { icon: '🫀', label: 'Resting Heart Rate', value: '58 BPM', change: '-4 BPM', up: true },
    { icon: '💪', label: 'Muscle Mass', value: '42.3%', change: '+0.8%', up: true },
    { icon: '⚡', label: 'Workout Intensity', value: '87%', change: '+5%', up: true },
  ];
  const container = document.getElementById('performanceGrid');
  if (!container) return;
  container.innerHTML = metrics.map(m => `
    <div class="perf-metric-card">
      <div class="pm-icon">${m.icon}</div>
      <div class="pm-value">${m.value}</div>
      <div class="pm-label">${m.label}</div>
      <div class="pm-change ${m.up ? 'up' : 'down'}">${m.up ? '↑' : '↓'} ${m.change} this month</div>
    </div>
  `).join('');
}

// ======================== GYM FINDER ========================
function initGym() {
  const gFilters = ['All Types', 'Near Me', 'AI-Recommended', 'Budget', 'Premium'];
  const container = document.getElementById('gymFilters');
  if (container) {
    container.innerHTML = gFilters.map((f, i) => `
      <button class="filter-btn ${i===0?'active':''}" onclick="setGymFilter(this,'${f}')">${f}</button>
    `).join('');
  }
  renderGyms(gyms);
}

function setGymFilter(btn, f) {
  document.querySelectorAll('.gym-filters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filtered = f === 'AI-Recommended' ? gyms.filter(g => g.ai) :
                   f === 'Near Me' ? gyms.filter(g => parseFloat(g.loc) < 3) : gyms;
  renderGyms(filtered);
}

function searchGyms() {
  const query = document.getElementById('gymSearch').value.toLowerCase();
  const filtered = gyms.filter(g => g.name.toLowerCase().includes(query) || g.loc.toLowerCase().includes(query));
  renderGyms(filtered);
}

function renderGyms(list) {
  const container = document.getElementById('gymGrid');
  if (!container) return;
  if (!list.length) { container.innerHTML = '<div style="color:var(--text-secondary);padding:40px;text-align:center">No gyms found. Try a different search.</div>'; return; }
  container.innerHTML = list.map(g => `
    <div class="gym-card">
      <div class="gym-card-img" style="background:linear-gradient(135deg,rgba(108,99,255,0.3),rgba(0,210,255,0.2));font-size:56px;display:flex;align-items:center;justify-content:center">${g.emoji}</div>
      <div class="gym-card-body">
        <div class="gym-name">${g.name}${g.ai ? ' <span class="badge badge-purple" style="font-size:10px">🤖 AI Pick</span>' : ''}</div>
        <div class="gym-loc">📍 ${g.loc}</div>
        <div class="gym-rating">
          <div class="gym-stars">${'⭐'.repeat(Math.round(g.rating))}</div>
          <div class="gym-rating-val">${g.rating} / 5.0</div>
        </div>
        <div class="gym-tags">${g.tags.map(t => `<span class="gym-tag">${t}</span>`).join('')}</div>
        <div class="gym-price">${g.price}</div>
        <button class="gym-btn" onclick="showToast('📋 Booking tour at ${g.name}...')">🏋️ Book a Tour</button>
      </div>
    </div>
  `).join('');
}

// ======================== METRICS MODAL ========================
function openMetricsModal() {
  const body = document.getElementById('metricsModalBody');
  const m = state.metrics;
  body.innerHTML = `
    <div class="form-group">
      <label class="form-label">Weight (kg)</label>
      <input type="number" class="form-input" id="mWeight" value="${m.weight}" />
    </div>
    <div class="form-group">
      <label class="form-label">Height (cm)</label>
      <input type="number" class="form-input" id="mHeight" value="${m.height}" />
    </div>
    <div class="form-group">
      <label class="form-label">Body Fat %</label>
      <input type="number" class="form-input" id="mBodyfat" value="${m.bodyfat}" />
    </div>
    <div class="form-group">
      <label class="form-label">Muscle Mass %</label>
      <input type="number" class="form-input" id="mMuscle" value="${m.muscle}" />
    </div>
    <div style="display:flex;gap:12px;margin-top:20px">
      <button class="btn-primary" style="flex:1" onclick="saveMetrics()">💾 Save Metrics</button>
      <button class="btn-ghost" style="flex:1" onclick="closeModal('metricsModal')">Cancel</button>
    </div>
  `;
  openModal('metricsModal');
}

function saveMetrics() {
  state.metrics.weight = parseFloat(document.getElementById('mWeight').value) || state.metrics.weight;
  state.metrics.height = parseFloat(document.getElementById('mHeight').value) || state.metrics.height;
  state.metrics.bodyfat = parseFloat(document.getElementById('mBodyfat').value) || state.metrics.bodyfat;
  state.metrics.muscle = parseFloat(document.getElementById('mMuscle').value) || state.metrics.muscle;
  const h = state.metrics.height / 100;
  state.metrics.bmi = (state.metrics.weight / (h * h)).toFixed(1);
  closeModal('metricsModal');
  renderMetricsRings();
  showToast('✅ Body metrics updated successfully!');
}

// ======================== MODAL UTILS ========================
function openModal(id) {
  document.getElementById(id).style.display = 'block';
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).style.display = 'none';
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('modalOverlay').addEventListener('click', () => {
  ['workoutStartModal','metricsModal','habitModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
});

// ======================== LOADING / TOAST ========================
function showLoading(text = 'AI is thinking...') {
  const overlay = document.getElementById('loadingOverlay');
  overlay.querySelector('.loading-text').textContent = text;
  overlay.style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loadingOverlay').style.display = 'none';
}

let toastTimer = null;
function showToast(msg) {
  let toast = document.getElementById('fitToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'fitToast';
    toast.style.cssText = `position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(80px);background:var(--bg-card);border:1px solid rgba(108,99,255,0.4);color:var(--text-primary);padding:14px 24px;border-radius:12px;font-size:14px;font-weight:600;z-index:400;transition:all 0.35s cubic-bezier(0.4,0,0.2,1);box-shadow:0 8px 32px rgba(0,0,0,0.5);white-space:nowrap;backdrop-filter:blur(12px)`;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(0)'; toast.style.opacity = '1'; }, 10);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.transform = 'translateX(-50%) translateY(80px)'; toast.style.opacity = '0';
  }, 3000);
}
