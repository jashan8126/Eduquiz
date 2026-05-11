// ============================================================
//  EduQuiz Portal — Main Script
// ============================================================

const QUESTIONS = [
  // --- C PROGRAMMING ---
  { q:"Which function is used for formatted output in C?", options:["scanf()","printf()","puts()","gets()"], answer:1, subject:"c_programming", difficulty:"easy" },
  { q:"What does the '&' operator represent in pointers?", options:["Value at address","Logical AND","Address-of operator","Bitwise AND"], answer:2, subject:"c_programming", difficulty:"easy" },
  { q:"Which memory allocation function initializes the allocated memory to zero?", options:["malloc()","calloc()","realloc()","free()"], answer:1, subject:"c_programming", difficulty:"medium" },
  { q:"What is the keyword used to create an alias for existing data types?", options:["struct","union","typedef","enum"], answer:2, subject:"c_programming", difficulty:"medium" },
  { q:"Which statement is used to exit a loop immediately?", options:["continue","return","break","exit"], answer:2, subject:"c_programming", difficulty:"easy" },
  { q:"What type of casting is performed automatically by the compiler?", options:["Explicit","Dynamic","Static","Implicit"], answer:3, subject:"c_programming", difficulty:"easy" },
  { q:"Which header file is required for string manipulation functions like strcpy()?", options:["<stdlib.h>","<string.h>","<stdio.h>","<math.h>"], answer:1, subject:"c_programming", difficulty:"easy" },
  { q:"What is the default return type of the main() function if not specified?", options:["void","int","char","float"], answer:1, subject:"c_programming", difficulty:"medium" },
  { q:"Which operator is used to access structure members using a pointer?", options:[".","*","->","&"], answer:2, subject:"c_programming", difficulty:"medium" },
  { q:"What is the scope of an 'extern' storage class variable?", options:["Block","Function","File","Global"], answer:3, subject:"c_programming", difficulty:"hard" },
  { q:"Which loop is guaranteed to execute at least once?", options:["for","while","do-while","infinite loop"], answer:2, subject:"c_programming", difficulty:"easy" },
  { q:"What function is used to close a file in C?", options:["close()","fclose()","end()","stop()"], answer:1, subject:"c_programming", difficulty:"easy" },
  { q:"Which preprocessor directive is used to define macros?", options:["#include","#if","#define","#pragma"], answer:2, subject:"c_programming", difficulty:"easy" },
  { q:"What does argc represent in command line arguments?", options:["Argument character","Argument count","Argument vector","Argument constant"], answer:1, subject:"c_programming", difficulty:"medium" },
  { q:"In a union, how is memory allocated?", options:["Separate memory for each member","Shared memory for all members","Sequential memory allocation","Dynamic memory only"], answer:1, subject:"c_programming", difficulty:"hard" },

  // --- FRONTEND (FEE) ---
  { q:"Which keyword is used to declare variables with block scope?", options:["var","let","function","global"], answer:1, subject:"fee", difficulty:"easy" },
  { q:"What does JSON stand for?", options:["JavaScript Object Notation","Java Syntax Object Network","JavaScript Oriented Notation","Java Standard Object Notation"], answer:0, subject:"fee", difficulty:"easy" },
  { q:"Which method attaches an event handler to a document element?", options:["attachEvent","addEventListener","onEvent","bindEvent"], answer:1, subject:"fee", difficulty:"medium" },
  { q:"What does DOM stand for?", options:["Document Object Model","Data Object Management","Document Oriented Module","Dynamic Object Model"], answer:0, subject:"fee", difficulty:"easy" },
  { q:"Which array method creates a new array with the results of calling a function for every element?", options:["forEach()","map()","filter()","reduce()"], answer:1, subject:"fee", difficulty:"medium" },
  { q:"What is the output of typeof null in JavaScript?", options:["null","undefined","object","string"], answer:2, subject:"fee", difficulty:"hard" },
  { q:"Which concept describes functions having access to variables from an outer function's scope?", options:["Hoisting","Closure","Callback","Promise"], answer:1, subject:"fee", difficulty:"hard" },
  { q:"What is the primary purpose of a Promise in JavaScript?", options:["Styling elements","DOM Manipulation","Handling asynchronous operations","Creating classes"], answer:2, subject:"fee", difficulty:"medium" },
  { q:"Which method converts a JavaScript object into a JSON string?", options:["JSON.parse()","JSON.stringify()","JSON.convert()","JSON.toString()"], answer:1, subject:"fee", difficulty:"easy" },
  { q:"What feature allows you to extract properties from objects into distinct variables?", options:["Rest operator","Spread syntax","Destructuring","Concatenation"], answer:2, subject:"fee", difficulty:"medium" },
  { q:"Which function is used to delay the execution of a function by a specified time?", options:["setInterval","setTimeout","delay()","wait()"], answer:1, subject:"fee", difficulty:"easy" },
  { q:"What phase of event propagation occurs first?", options:["Bubbling","Target","Capturing","Delegation"], answer:2, subject:"fee", difficulty:"hard" },
  { q:"Which BOM object is used to access the browser's history?", options:["window.location","window.navigator","window.history","window.screen"], answer:2, subject:"fee", difficulty:"medium" },
  { q:"What syntax is used for arrow functions?", options:["->","=>",":>","~>"], answer:1, subject:"fee", difficulty:"easy" },
  { q:"Which API is used as a modern alternative to XMLHttpRequest?", options:["AJAX","Axios","Fetch API","Promises API"], answer:2, subject:"fee", difficulty:"medium" },

  // --- ELECTRONICS (DECA) ---
  { q:"Which component follows Ohm's law?", options:["Diode","Transistor","Resistor","Capacitor"], answer:2, subject:"deca", difficulty:"easy" },
  { q:"What type of semiconductor is doped with trivalent impurities?", options:["N-type","P-type","Intrinsic","Insulator"], answer:1, subject:"deca", difficulty:"medium" },
  { q:"Which logic gate outputs true only when all inputs are true?", options:["OR gate","XOR gate","NAND gate","AND gate"], answer:3, subject:"deca", difficulty:"easy" },
  { q:"What is a multiplexer?", options:["A logic gate","A data selector with many inputs and one output","A memory device","A type of flip-flop"], answer:1, subject:"deca", difficulty:"medium" },
  { q:"In computer organization, what does CPU stand for?", options:["Central Processing Unit","Computer Personal Unit","Central Power Unit","Control Processing Unit"], answer:0, subject:"deca", difficulty:"easy" },
  { q:"Which memory type is fastest in the memory hierarchy?", options:["Main Memory","Secondary Storage","Cache Memory","SSD"], answer:2, subject:"deca", difficulty:"medium" },
  { q:"What is the primary function of a full wave rectifier?", options:["Converts half AC cycle to DC","Converts whole AC cycle to DC","Amplifies signal","Filters noise"], answer:1, subject:"deca", difficulty:"medium" },
  { q:"Which theorem is fundamental to Boolean algebra simplification?", options:["Pythagorean Theorem","De Morgan's Theorem","Norton's Theorem","Thevenin's Theorem"], answer:1, subject:"deca", difficulty:"hard" },
  { q:"What does RISC stand for?", options:["Reduced Instruction Set Computer","Rapid Instruction Sequence Computer","Reduced Information Set Computer","Random Instruction Set Computer"], answer:0, subject:"deca", difficulty:"medium" },
  { q:"Which device is considered an active component?", options:["Resistor","Capacitor","Inductor","Transistor"], answer:3, subject:"deca", difficulty:"hard" },
  { q:"What is the purpose of a K-Map?", options:["Memory allocation","Simplifying Boolean expressions","Data routing","Voltage regulation"], answer:1, subject:"deca", difficulty:"medium" },
  { q:"Which architecture classifies computers into SISD, SIMD, MISD, and MIMD?", options:["Von Neumann","Harvard","Flynn's Classification","Turing Classification"], answer:2, subject:"deca", difficulty:"hard" },
  { q:"What is a sequence of micro-operations called?", options:["Instruction Cycle","Clock Cycle","Machine Cycle","Execution Cycle"], answer:0, subject:"deca", difficulty:"medium" },
  { q:"Which component stores temporary data during CPU execution?", options:["Hard Drive","Register","ROM","Flash Memory"], answer:1, subject:"deca", difficulty:"easy" },
  { q:"What does DMA stand for?", options:["Direct Memory Access","Dynamic Memory Allocation","Digital Memory Architecture","Dual Memory Access"], answer:0, subject:"deca", difficulty:"medium" },

  // --- MATHEMATICS (MATHS) ---
  { q:"What does a Fourier series expand a periodic function into?", options:["Polynomials","Sines and cosines","Exponentials","Logarithms"], answer:1, subject:"maths", difficulty:"easy" },
  { q:"Which equation is of the form dy/dx + P(x)y = Q(x)y^n?", options:["Linear equation","Exact equation","Bernoulli equation","Clairaut's equation"], answer:2, subject:"maths", difficulty:"medium" },
  { q:"What is the Laplace transform of 1?", options:["1","s","1/s","e^s"], answer:2, subject:"maths", difficulty:"easy" },
  { q:"Which identity relates the integral of the square of a function to its Fourier coefficients?", options:["Euler's identity","Parseval's identity","Lagrange's identity","Newton's identity"], answer:1, subject:"maths", difficulty:"hard" },
  { q:"In differential equations, what is the Complimentary Function related to?", options:["The particular integral","The homogeneous equation","The non-homogeneous part","The boundary conditions"], answer:1, subject:"maths", difficulty:"medium" },
  { q:"What equation form is y = px + f(p)?", options:["Bernoulli's","Euler's","Clairaut's equation","Riccati's equation"], answer:2, subject:"maths", difficulty:"hard" },
  { q:"What method is used to find particular integrals for non-homogeneous linear ODEs?", options:["Method of undetermined coefficients","Separation of variables","Euler's method","Laplace expansion"], answer:0, subject:"maths", difficulty:"medium" },
  { q:"The Laplace transform is generally defined using an integral from what to what?", options:["-infinity to infinity","0 to infinity","-1 to 1","0 to 2pi"], answer:1, subject:"maths", difficulty:"easy" },
  { q:"What type of differential equation is M(x,y)dx + N(x,y)dy = 0 when ∂M/∂y = ∂N/∂x?", options:["Linear","Separable","Exact","Homogeneous"], answer:2, subject:"maths", difficulty:"medium" },
  { q:"What property of Laplace transform states that L{f(t) + g(t)} = L{f(t)} + L{g(t)}?", options:["Shifting","Scaling","Linearity","Convolution"], answer:2, subject:"maths", difficulty:"easy" },
  { q:"What is a half-range series?", options:["A series with half the terms","A Fourier series with only sine or cosine terms","A Taylor series","A geometric series"], answer:1, subject:"maths", difficulty:"medium" },
  { q:"For an RLC circuit, the governing equation is typically what type of differential equation?", options:["First order linear","Second order linear","Third order non-linear","Partial differential equation"], answer:1, subject:"maths", difficulty:"hard" },
  { q:"What transform is primarily used for solving initial value problems?", options:["Fourier transform","Laplace transform","Z-transform","Wavelet transform"], answer:1, subject:"maths", difficulty:"medium" },
  { q:"In a Cauchy-Euler equation, what characterizes the coefficients?", options:["They are constant","They are proportional to powers of x","They are exponential","They are trigonometric"], answer:1, subject:"maths", difficulty:"hard" },
  { q:"What geometric concept is primarily solved using Clairaut's equation in applications?", options:["Orthogonal trajectories","Areas under curves","Volumes of revolution","Arc lengths"], answer:0, subject:"maths", difficulty:"hard" },

  // --- OPERATING SYSTEM (OSLF) ---
  { q:"Which scheduling algorithm suffers from the convoy effect?", options:["Round Robin","SJF","FCFS","Priority Scheduling"], answer:2, subject:"oslf", difficulty:"medium" },
  { q:"What represents a process in the operating system?", options:["Process Control Block (PCB)","Thread Control Block (TCB)","File Allocation Table (FAT)","Memory Management Unit (MMU)"], answer:0, subject:"oslf", difficulty:"easy" },
  { q:"Which of the following is a synchronization tool?", options:["Interrupt","Semaphore","Context Switch","System Call"], answer:1, subject:"oslf", difficulty:"easy" },
  { q:"What is the core program of an operating system called?", options:["Shell","Kernel","Compiler","Bootstrap"], answer:1, subject:"oslf", difficulty:"easy" },
  { q:"Which state does a process enter after being created?", options:["Running","Waiting","Ready","Terminated"], answer:2, subject:"oslf", difficulty:"medium" },
  { q:"What is the condition where processes wait indefinitely for resources held by each other?", options:["Starvation","Deadlock","Race Condition","Thrashing"], answer:1, subject:"oslf", difficulty:"easy" },
  { q:"Which algorithm is used for Deadlock Avoidance?", options:["Round Robin","Banker's Algorithm","Elevator Algorithm","Page Replacement"], answer:1, subject:"oslf", difficulty:"medium" },
  { q:"What translates logical addresses into physical addresses?", options:["CPU","ALU","Memory Management Unit (MMU)","DMA"], answer:2, subject:"oslf", difficulty:"medium" },
  { q:"Which problem occurs when a memory block is allocated but not fully used?", options:["External Fragmentation","Internal Fragmentation","Thrashing","Paging"], answer:1, subject:"oslf", difficulty:"hard" },
  { q:"What is Thrashing?", options:["High disk I/O due to lack of frames","High CPU utilization","Process synchronization error","Network congestion"], answer:0, subject:"oslf", difficulty:"medium" },
  { q:"Which structure allows processes to communicate with each other?", options:["Inter-Process Communication (IPC)","Thread Pool","Virtual Memory","Cache"], answer:0, subject:"oslf", difficulty:"easy" },
  { q:"In Linux architecture, what provides the interface between the user and the kernel?", options:["Hardware","Shell","System Calls","Device Drivers"], answer:1, subject:"oslf", difficulty:"easy" },
  { q:"Which CPU scheduling algorithm gives CPU to the process with the shortest burst time?", options:["FCFS","Round Robin","SJF","Multilevel Queue"], answer:2, subject:"oslf", difficulty:"medium" },
  { q:"What occurs when a CPU switches from one process to another?", options:["Deadlock","Context Switch","Page Fault","Interrupt Handling"], answer:1, subject:"oslf", difficulty:"medium" },
  { q:"Which is NOT a necessary condition for deadlock?", options:["Mutual Exclusion","Hold and Wait","No Preemption","Preemption"], answer:3, subject:"oslf", difficulty:"hard" }
];

const subjectLabels = {
  c_programming: "C Programming",
  fee: "Frontend (FEE)",
  deca: "Electronics (DECA)",
  maths: "Mathematics",
  oslf: "Operating System (OSLF)"
};

let state = {
  userName: "",
  subject: "c_programming",
  difficulty: "easy",
  totalQs: 5,
  questions: [],
  current: 0,
  answers: [],
  timerInterval: null,
  timePerQ: 30,
  timeLeft: 30,
  startTime: null,
  elapsedSeconds: 0,
};

let charts = {}; // Store chart instances

// ============================================================
// UI & NAVIGATION
// ============================================================

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.target === id);
  });
  
  document.getElementById('mobileNavLinks').classList.remove('show');

  // Trigger specific screen renders
  if(id === 'screen-dashboard') renderDashboard();
  if(id === 'screen-history') renderHistory();
  if(id === 'screen-leaderboard') renderLeaderboard();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    showScreen(e.target.dataset.target);
  });
});

document.getElementById('navBrandBtn').addEventListener('click', () => showScreen('screen-landing'));

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileNavLinks').classList.toggle('show');
});

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

// ============================================================
// LANDING LOGIC
// ============================================================

document.querySelectorAll('.diff-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.difficulty = btn.dataset.diff;
  });
});

document.querySelectorAll('.qty-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.qty-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.totalQs = parseInt(btn.dataset.qty);
  });
});

document.getElementById('startBtn').addEventListener('click', () => {
  const name = document.getElementById('userName').value.trim() || 'Anonymous Student';
  
  state.userName = name;
  state.subject = document.getElementById('subjectSelect').value;

  let pool = QUESTIONS.filter(q => q.subject === state.subject && q.difficulty === state.difficulty);
  if (pool.length < state.totalQs) pool = QUESTIONS.filter(q => q.subject === state.subject);
  if (pool.length < state.totalQs) pool = [...QUESTIONS];

  shuffle(pool);
  state.questions = pool.slice(0, state.totalQs);
  state.answers = new Array(state.totalQs).fill(-1);
  state.current = 0;
  state.startTime = Date.now();
  state.elapsedSeconds = 0;

  startQuiz();
  showScreen('screen-quiz');
});

// Landing shortcut buttons
document.getElementById('showDashboard')?.addEventListener('click', () => showScreen('screen-dashboard'));
document.getElementById('showLeaderboard')?.addEventListener('click', () => showScreen('screen-leaderboard'));
document.getElementById('showHistory')?.addEventListener('click', () => showScreen('screen-history'));

// ============================================================
// QUIZ LOGIC
// ============================================================

function startQuiz() {
  document.getElementById('subjectTag').textContent = subjectLabels[state.subject];
  document.getElementById('diffTag').textContent = state.difficulty.toUpperCase();
  renderQuestion();
  renderDots();
  startTimer();
}

function renderQuestion() {
  const q = state.questions[state.current];
  const idx = state.current;

  document.getElementById('qNumber').textContent = `Q${idx + 1} of ${state.totalQs}`;
  document.getElementById('qText').textContent = q.q;

  const pct = ((idx + 1) / state.totalQs) * 100;
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressLabel').textContent = `${idx + 1} / ${state.totalQs}`;

  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';
  const labels = ['A', 'B', 'C', 'D'];

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (state.answers[idx] === i) btn.classList.add('selected');
    btn.innerHTML = `<span class="opt-label">${labels[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(i));
    grid.appendChild(btn);
  });

  document.getElementById('prevBtn').disabled = idx === 0;
  document.getElementById('nextBtn').classList.toggle('hidden', idx === state.totalQs - 1);
  document.getElementById('submitBtn').classList.toggle('hidden', idx !== state.totalQs - 1);

  updateDots();
  resetTimer();
}

function selectAnswer(optionIndex) {
  const wasAnswered = state.answers[state.current] !== -1;
  state.answers[state.current] = optionIndex;

  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === optionIndex);
  });

  updateDots();
  if (!wasAnswered && state.current < state.totalQs - 1) {
    setTimeout(() => goToQuestion(state.current + 1), 600);
  }
}

function goToQuestion(idx) {
  if (idx < 0 || idx >= state.totalQs) return;
  state.current = idx;
  renderQuestion();
}

document.getElementById('prevBtn').addEventListener('click', () => goToQuestion(state.current - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToQuestion(state.current + 1));
document.getElementById('quitQuizBtn').addEventListener('click', () => {
    if(confirm('Are you sure you want to quit? Your progress will be lost.')){
        clearInterval(state.timerInterval);
        showScreen('screen-landing');
    }
});

function renderDots() {
  const container = document.getElementById('qDots');
  container.innerHTML = '';
  for (let i = 0; i < state.totalQs; i++) {
    const dot = document.createElement('div');
    dot.className = 'q-dot';
    dot.title = `Question ${i + 1}`;
    dot.addEventListener('click', () => goToQuestion(i));
    container.appendChild(dot);
  }
  updateDots();
}

function updateDots() {
  document.querySelectorAll('.q-dot').forEach((dot, i) => {
    dot.classList.toggle('answered', state.answers[i] !== -1);
    dot.classList.toggle('current', i === state.current);
  });
}

function startTimer() {
  const timerEl = document.getElementById('timerDisplay');
  const ringEl = document.getElementById('timerRing');
  const circumference = 113; // 2 * PI * 18

  state.timeLeft = state.timePerQ;
  timerEl.textContent = state.timeLeft;
  ringEl.style.strokeDashoffset = 0;
  ringEl.style.stroke = 'var(--accent2)';

  clearInterval(state.timerInterval);

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    timerEl.textContent = state.timeLeft;

    const offset = circumference * (1 - state.timeLeft / state.timePerQ);
    ringEl.style.strokeDashoffset = offset;

    if (state.timeLeft <= 5) ringEl.style.stroke = 'var(--hard)';

    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      if (state.current < state.totalQs - 1) goToQuestion(state.current + 1);
      else submitQuiz();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(state.timerInterval);
  startTimer();
}

// ============================================================
// SUBMIT & RESULT
// ============================================================

document.getElementById('submitBtn').addEventListener('click', submitQuiz);

function submitQuiz() {
  clearInterval(state.timerInterval);
  state.elapsedSeconds = Math.round((Date.now() - state.startTime) / 1000);

  let correct = 0, wrong = 0, skipped = 0;
  state.answers.forEach((ans, i) => {
    if (ans === -1) skipped++;
    else if (ans === state.questions[i].answer) correct++;
    else wrong++;
  });

  const total = state.totalQs;
  const pct = Math.round((correct / total) * 100);

  saveScore(state.userName, pct, correct, wrong, skipped, total, state.subject, state.difficulty, state.elapsedSeconds);

  renderResult(correct, wrong, skipped, total, pct);
  showScreen('screen-result');
}

function renderResult(correct, wrong, skipped, total, pct) {
  let emoji = '😢', title = 'Keep Practicing!';
  if (pct >= 90) { emoji = '🏆'; title = 'Outstanding!'; }
  else if (pct >= 75) { emoji = '🎉'; title = 'Excellent!'; }
  else if (pct >= 60) { emoji = '😊'; title = 'Good Job!'; }
  else if (pct >= 40) { emoji = '🙂'; title = 'Not Bad!'; }

  document.getElementById('resultEmoji').textContent = emoji;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('scorePercent').textContent = pct + '%';
  document.getElementById('scoreRaw').textContent = `${correct}/${total}`;
  document.getElementById('statCorrect').textContent = correct;
  document.getElementById('statWrong').textContent = wrong;
  document.getElementById('statSkipped').textContent = skipped;
  document.getElementById('statTime').textContent = formatTime(state.elapsedSeconds);

  const offset = 314 * (1 - pct / 100);
  setTimeout(() => {
    const ring = document.getElementById('scoreRingFg');
    ring.style.strokeDashoffset = offset;
    ring.style.stroke = pct >= 75 ? 'var(--easy)' : pct >= 50 ? 'var(--medium)' : 'var(--hard)';
  }, 200);
}

document.getElementById('reviewBtn').addEventListener('click', () => {
  renderReview();
  showScreen('screen-review');
});
document.getElementById('backFromReview').addEventListener('click', () => showScreen('screen-result'));

document.getElementById('retryBtn').addEventListener('click', () => {
  shuffle(state.questions);
  state.answers = new Array(state.totalQs).fill(-1);
  state.current = 0;
  state.startTime = Date.now();
  startQuiz();
  showScreen('screen-quiz');
});
document.getElementById('homeBtn').addEventListener('click', () => showScreen('screen-landing'));

// ============================================================
// REVIEW SCREEN
// ============================================================

function renderReview() {
  const list = document.getElementById('reviewList');
  list.innerHTML = '';

  state.questions.forEach((q, i) => {
    const userAns = state.answers[i];
    const correctAns = q.answer;
    const isRight = userAns === correctAns;
    const isSkipped = userAns === -1;

    const item = document.createElement('div');
    item.className = 'review-item ' + (isSkipped ? 'r-skipped' : isRight ? 'r-correct' : 'r-wrong');
    const badge = isSkipped ? '⏭ Skipped' : isRight ? '✓ Correct' : '✗ Wrong';
    const labels = ['A','B','C','D'];

    item.innerHTML = `
      <div class="review-q-num">Question ${i+1} &nbsp;·&nbsp; ${badge}</div>
      <div class="review-q-text">${q.q}</div>
      <div class="review-answers">
        ${q.options.map((opt, j) => {
          let cls = 'ra-neutral';
          let prefix = `${labels[j]}.`;
          if (j === correctAns) { cls = 'ra-correct'; prefix = '✓'; }
          else if (j === userAns && !isRight) { cls = 'ra-wrong'; prefix = '✗'; }
          return `<div class="review-ans ${cls}"><b>${prefix}</b> ${opt}</div>`;
        }).join('')}
      </div>
    `;
    list.appendChild(item);
  });
}

// ============================================================
// DATA STORAGE (LocalStorage)
// ============================================================

function saveScore(name, pct, correct, wrong, skipped, total, subject, difficulty, time) {
  const scores = JSON.parse(localStorage.getItem('eduquiz_scores') || '[]');
  scores.push({ 
    id: Date.now(),
    name, pct, correct, wrong, skipped, total, subject, difficulty, time, 
    date: new Date().toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'}),
    timestamp: Date.now()
  });
  localStorage.setItem('eduquiz_scores', JSON.stringify(scores));
}

function getScores() {
  return JSON.parse(localStorage.getItem('eduquiz_scores') || '[]');
}

// ============================================================
// LEADERBOARD
// ============================================================

function renderLeaderboard() {
  const filter = document.getElementById('lbSubjectFilter').value;
  const all = getScores();
  let scores = filter === 'all' ? all : all.filter(s => s.subject === filter);
  
  // Sort by score (desc), then time (asc)
  scores.sort((a, b) => b.pct - a.pct || a.time - b.time);
  scores = scores.slice(0, 50); // Top 50

  const list = document.getElementById('leaderboardList');
  list.innerHTML = '';
  
  if (scores.length === 0) {
    list.innerHTML = '<div class="empty-state">No scores yet. Be the first to take a quiz! 🚀</div>';
    return;
  }

  scores.forEach((s, i) => {
    const item = document.createElement('div');
    item.className = 'lb-item';
    const rank = i===0?'🥇':i===1?'🥈':i===2?'🥉':`#${i+1}`;
    item.innerHTML = `
      <div class="lb-rank">${rank}</div>
      <div class="lb-info">
        <div class="lb-name">${s.name}</div>
        <div class="lb-meta">
          <span>📚 ${subjectLabels[s.subject]}</span>
          <span>⚡ ${s.difficulty}</span>
          <span>⏱️ ${formatTime(s.time)}</span>
        </div>
      </div>
      <div class="lb-score">${s.pct}%</div>
    `;
    list.appendChild(item);
  });
}

document.getElementById('lbSubjectFilter').addEventListener('change', renderLeaderboard);
document.getElementById('backFromLeader').addEventListener('click', () => showScreen('screen-landing'));
document.getElementById('clearLb').addEventListener('click', () => {
  if (confirm('Clear the entire leaderboard?')) {
    localStorage.removeItem('eduquiz_scores');
    renderLeaderboard();
  }
});

// ============================================================
// HISTORY
// ============================================================

function renderHistory() {
  const filter = document.getElementById('historySubjectFilter').value;
  const all = getScores();
  let history = filter === 'all' ? all : all.filter(s => s.subject === filter);
  
  // Sort by newest first
  history.sort((a, b) => b.timestamp - a.timestamp);

  const list = document.getElementById('historyList');
  list.innerHTML = '';
  
  if (history.length === 0) {
    list.innerHTML = '<div class="empty-state">Your history is empty. Start practicing!</div>';
    return;
  }

  history.forEach((h) => {
    const item = document.createElement('div');
    const borderCls = h.pct >= 75 ? 'h-good' : h.pct >= 50 ? 'h-avg' : 'h-bad';
    item.className = `hist-item ${borderCls}`;
    item.innerHTML = `
      <div class="hist-info">
        <div class="hist-subject">${subjectLabels[h.subject]} (${h.difficulty})</div>
        <div class="hist-meta">
          <span>Correct: ${h.correct}</span> | 
          <span>Wrong: ${h.wrong}</span> | 
          <span>Time: ${formatTime(h.time)}</span>
        </div>
      </div>
      <div class="hist-score-wrap">
        <div class="hist-score">${h.pct}%</div>
        <div class="hist-date">${h.date}</div>
      </div>
    `;
    list.appendChild(item);
  });
}

document.getElementById('historySubjectFilter').addEventListener('change', renderHistory);
document.getElementById('backFromHistory').addEventListener('click', () => showScreen('screen-landing'));
document.getElementById('clearHistory').addEventListener('click', () => {
  if (confirm('Clear your entire quiz history? This will also reset the leaderboard.')) {
    localStorage.removeItem('eduquiz_scores');
    renderHistory();
  }
});

// ============================================================
// DASHBOARD & CHARTS (Chart.js)
// ============================================================

function renderDashboard() {
  const all = getScores();
  
  // Stats
  const totalAttempts = all.length;
  const avgScore = totalAttempts ? Math.round(all.reduce((acc, curr) => acc + curr.pct, 0) / totalAttempts) : 0;
  const bestScore = totalAttempts ? Math.max(...all.map(s => s.pct)) : 0;
  const totalTime = all.reduce((acc, curr) => acc + curr.time, 0);

  document.getElementById('dashTotalAttempts').textContent = totalAttempts;
  document.getElementById('dashAvgScore').textContent = avgScore + '%';
  document.getElementById('dashBestScore').textContent = bestScore + '%';
  document.getElementById('dashTotalTime').textContent = Math.round(totalTime / 60) + 'm';

  // Destroy old charts to prevent overlapping
  if (charts.perf) charts.perf.destroy();
  if (charts.subj) charts.subj.destroy();
  if (charts.acc) charts.acc.destroy();

  if (totalAttempts === 0) return; // Exit if no data

  // 1. Performance Trend (Line Chart)
  const recent = [...all].sort((a,b)=>a.timestamp - b.timestamp).slice(-10); // Last 10 chronological
  const perfCtx = document.getElementById('performanceChart').getContext('2d');
  charts.perf = new Chart(perfCtx, {
    type: 'line',
    data: {
      labels: recent.map((_, i) => `Attempt ${i+1}`),
      datasets: [{
        label: 'Score %',
        data: recent.map(s => s.pct),
        borderColor: '#7c6aff',
        backgroundColor: 'rgba(124,106,255,0.1)',
        borderWidth: 3,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#00e5c8'
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid:{ display:false } } },
      plugins: { legend: { display: false } }, color: '#888'
    }
  });

  // 2. Average Score by Subject (Bar Chart)
  const subjStats = {};
  all.forEach(s => {
    if (!subjStats[s.subject]) subjStats[s.subject] = { sum: 0, count: 0 };
    subjStats[s.subject].sum += s.pct;
    subjStats[s.subject].count++;
  });
  
  const subjLabels = Object.keys(subjStats).map(k => subjectLabels[k]);
  const subjData = Object.keys(subjStats).map(k => Math.round(subjStats[k].sum / subjStats[k].count));

  const subjCtx = document.getElementById('subjectChart').getContext('2d');
  charts.subj = new Chart(subjCtx, {
    type: 'bar',
    data: {
      labels: subjLabels,
      datasets: [{
        label: 'Average Score',
        data: subjData,
        backgroundColor: '#00e5c8',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid:{ display:false } } },
      plugins: { legend: { display: false } }, color: '#888'
    }
  });

  // 3. Overall Accuracy (Doughnut Chart)
  let totalCorrect = 0, totalWrong = 0, totalSkipped = 0;
  all.forEach(s => { totalCorrect += s.correct; totalWrong += s.wrong; totalSkipped += s.skipped; });

  const accCtx = document.getElementById('accuracyChart').getContext('2d');
  charts.acc = new Chart(accCtx, {
    type: 'doughnut',
    data: {
      labels: ['Correct', 'Wrong', 'Skipped'],
      datasets: [{
        data: [totalCorrect, totalWrong, totalSkipped],
        backgroundColor: ['#00e5c8', '#ff6b6b', '#555566'],
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '75%',
      plugins: { 
        legend: { position: 'bottom', labels:{ color:'#ccc'} }
      }
    }
  });
}

document.getElementById('backFromDashboard').addEventListener('click', () => showScreen('screen-landing'));


// ============================================================
// CERTIFICATE
// ============================================================

document.getElementById('certBtn').addEventListener('click', () => {
  const pctNum = parseInt(document.getElementById('scorePercent').textContent);
  let grade = pctNum >= 90 ? 'A+' : pctNum >= 80 ? 'A' : pctNum >= 70 ? 'B' : pctNum >= 60 ? 'C' : pctNum >= 50 ? 'D' : 'F';

  document.getElementById('certName').textContent = state.userName;
  document.getElementById('certSubject').textContent = subjectLabels[state.subject] + ' Quiz';
  document.getElementById('certDifficulty').textContent = state.difficulty.charAt(0).toUpperCase() + state.difficulty.slice(1);
  document.getElementById('certScore').textContent = pctNum + '%';
  document.getElementById('certGrade').textContent = grade;
  document.getElementById('certDate').textContent = new Date().toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'});

  document.getElementById('certModal').classList.remove('hidden');
});

document.getElementById('closeCert').addEventListener('click', () => {
  document.getElementById('certModal').classList.add('hidden');
});

document.getElementById('printCert').addEventListener('click', () => window.print());

document.getElementById('certModal').addEventListener('click', function(e) {
  if (e.target === this) this.classList.add('hidden');
});
