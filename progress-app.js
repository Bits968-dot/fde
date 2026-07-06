// ===== PROGRESS PAGE DATA =====

// Re-use phase/course data
const phases = [
  {
    id: 1,
    title: 'Programming Foundations & CS Basics',
    duration: 'Months 1–3 (Jul – Sep 2026)',
    color: '#2563eb',
    courses: [
      { title: "CS50's Introduction to Programming with Python (CS50P)", platform: 'edX / YouTube', price: 'Free' },
      { title: '100 Days of Code: The Complete Python Pro Bootcamp', platform: 'Udemy', price: '~₹450' },
      { title: 'The Complete SQL Bootcamp: Go from Zero to Hero', platform: 'Udemy', price: '~₹450' },
      { title: 'Git & GitHub Crash Course', platform: 'YouTube', price: 'Free' },
      { title: 'GitHub Skills — Interactive Git', platform: 'GitHub', price: 'Free' },
      { title: 'SQLBolt — Interactive SQL Lessons', platform: 'Web', price: 'Free' },
      { title: 'Linux Journey — Command Line Basics', platform: 'Web', price: 'Free' },
      { title: 'Gitflow Workflow Tutorial', platform: 'Web', price: 'Free' }
    ]
  },
  {
    id: 2,
    title: 'DSA & Core Engineering',
    duration: 'Months 4–7 (Oct 2026 – Jan 2027)',
    color: '#facc15',
    courses: [
      { title: "Striver's A2Z DSA Course & Sheet", platform: 'YouTube + Website', price: 'Free' },
      { title: 'NeetCode 150', platform: 'YouTube + Website', price: 'Free' },
      { title: 'Java Programming MOOC (Parts I & II)', platform: 'Helsinki MOOC', price: 'Free' },
      { title: 'Grokking the Coding Interview', platform: 'Educative', price: '~₹2,500' },
      { title: 'LeetCode Premium', platform: 'Web', price: '~₹1,300/mo' },
      { title: 'FastAPI — Official Tutorial', platform: 'Web', price: 'Free' },
      { title: 'PostgreSQL Official Tutorial + MongoDB', platform: 'Web', price: 'Free' },
      { title: 'Production Debugging & Stack Trace Analysis', platform: 'Web', price: 'Free' },
      { title: 'Learning Interview Prep Framework', platform: 'Self-Study', price: 'Free' }
    ]
  },
  {
    id: 3,
    title: 'Data Engineering & Cloud',
    duration: 'Months 8–11 (Feb – May 2027)',
    color: '#2563eb',
    courses: [
      { title: 'Data Engineering Zoomcamp', platform: 'YouTube + GitHub', price: 'Free' },
      { title: 'Apache Spark with Python — PySpark', platform: 'Udemy / YouTube', price: 'Free–₹450' },
      { title: 'AWS Cloud Practitioner Certification', platform: 'AWS', price: 'Free training' },
      { title: 'SQL for Data Science (Advanced SQL)', platform: 'Coursera', price: 'Free audit' },
      { title: 'Docker for Beginners — Full Course', platform: 'YouTube', price: 'Free' },
      { title: 'System Design Primer (GitHub)', platform: 'GitHub', price: 'Free' },
      { title: 'M2 Apple Silicon Docker & PySpark Setup Guide', platform: 'Web', price: 'Free' },
      { title: 'Data Quality & Validation (Pydantic)', platform: 'Web', price: 'Free' },
      { title: 'SQLAlchemy & ORM Database modeling', platform: 'Web', price: 'Free' }
    ]
  },
  {
    id: 4,
    title: 'FDSE-Specific Skills & Projects',
    duration: 'Months 12–14 (Jun – Aug 2027)',
    color: '#facc15',
    courses: [
      { title: 'LangChain for LLM App Development & RAG', platform: 'DeepLearning.AI', price: 'Free' },
      { title: 'LLM Engineering: Master AI & Agents', platform: 'Udemy', price: '~₹450' },
      { title: 'ByteByteGo — System Design Interview', platform: 'YouTube + Newsletter', price: 'Free / $79' },
      { title: 'Gaurav Sen — System Design Playlist', platform: 'YouTube', price: 'Free' },
      { title: 'TypeScript Full Course for Beginners', platform: 'YouTube', price: 'Free' },
      { title: 'Palantir Decomposition Case Library', platform: 'Self-Study', price: 'Free' },
      { title: 'Effective Communication for Engineers', platform: 'Book', price: '~₹500' },
      { title: 'Grokking the System Design Interview', platform: 'Educative', price: '~₹3,000' },
      { title: 'Ontology Graph Modeling & Digital Twins', platform: 'Web', price: 'Free' }
    ]
  },
  {
    id: 5,
    title: 'Interview Prep & Applications',
    duration: 'Months 15–18 (Sep – Dec 2027)',
    color: '#2563eb',
    courses: [
      { title: "Striver's SDE Sheet (Revision)", platform: 'YouTube + Website', price: 'Free' },
      { title: 'Behavioral Interview Prep — STAR Method', platform: 'YouTube + Practice', price: 'Free' },
      { title: 'Palantir-Specific Company Research', platform: 'Web', price: 'Free' },
      { title: 'Mock Technical Interviews (Pramp/io)', platform: 'Web', price: 'Free' },
      { title: 'Tech Interview Handbook — Full Guide', platform: 'Web', price: 'Free' },
      { title: 'Karat Technical Interview Prep Blueprint', platform: 'Web', price: 'Free' },
      { title: 'FDE Behavioral Core Values Alignment', platform: 'Web', price: 'Free' }
    ]
  }
];

const checklistData = [
  {
    phase: 'Phase 1: Foundations',
    color: '#2563eb',
    items: [
      'Complete CS50P (all problem sets)',
      "Finish 50+ days of Angela Yu's 100 Days of Code",
      'Complete SQL Bootcamp on Udemy',
      'Set up GitHub profile with 3+ repositories',
      'Complete GitHub Skills interactive practice',
      'Learn Linux command line navigation & permissions (Linux Journey)',
      'Configure custom shell profiles and SSH workflows',
      'Implement Gitflow branching rules on a local repo',
      'Build a CLI project in Python',
      'Build a web scraper project',
      'Practice SQLBolt — all exercises',
      'Start a dev blog or learning journal'
    ]
  },
  {
    phase: 'Phase 2: DSA & Core',
    color: '#facc15',
    items: [
      'Complete Striver A2Z: Arrays & Strings',
      'Complete Striver A2Z: Linked Lists',
      'Complete Striver A2Z: Stacks & Queues',
      'Complete Striver A2Z: Binary Trees & BST',
      'Complete Striver A2Z: Graphs (BFS/DFS)',
      'Complete Striver A2Z: Dynamic Programming basics',
      'Solve NeetCode 150 — at least 100 problems',
      'Complete Helsinki Java MOOC Part I',
      'Complete Helsinki Java MOOC Part II',
      'Build a real REST API with FastAPI',
      'Understand PostgreSQL schema design & intro to MongoDB',
      'Practice production debugging & trace troubleshooting drills',
      'Perform 5 mock Learning Interview discovery drills (45-min timer)',
      'Hit 250+ LeetCode problems total',
      'Participate in 4+ LeetCode weekly contests'
    ]
  },
  {
    phase: 'Phase 3: Data Engineering & Cloud',
    color: '#2563eb',
    items: [
      'Complete Data Engineering Zoomcamp',
      'Build a data pipeline with PySpark',
      'Learn Docker fundamentals',
      'Pass AWS Cloud Practitioner exam',
      'Complete Advanced SQL course',
      'Build a data dashboard project',
      'Configure Docker & PySpark for M2 Apple Silicon',
      'Implement data quality schema validations using Pydantic',
      'Build backend pipeline using SQLAlchemy ORM models',
      'Learn dbt basics',
      'Understand ETL vs ELT patterns'
    ]
  },
  {
    phase: 'Phase 4: FDSE Skills',
    color: '#facc15',
    items: [
      'Complete DeepLearning.AI LangChain & RAG courses',
      'Complete Ed Donner LLM Engineering course (Udemy)',
      'Build a functional RAG pipeline using LangChain',
      'Complete ByteByteGo system design (15+ topics)',
      'Watch Gaurav Sen playlist (20+ videos)',
      'Learn TypeScript basics',
      'Practice Decomposition interviews 10+ times using a 5-step framework',
      'Solve the 5 core Decomposition case studies (Crisis, Hospital, Port, Airport, Supply)',
      'Read "The Pyramid Principle" (structured communication)',
      'Design a custom client data Ontology graph (nodes, links, actions)',
      'Complete Grokking the System Design Interview',
      'Build an end-to-end portfolio project',
      'Build flagship data-intensive ontology project (FDSE prep)',
      'Research Palantir products (Foundry, Gotham, AIP)'
    ]
  },
  {
    phase: 'Phase 5: Interview & Apply',
    color: '#2563eb',
    items: [
      'Revise Striver SDE Sheet (191 problems)',
      'Prepare 10 STAR behavioral stories mapped to Palantir core values',
      'Complete 15+ mock interviews (Pramp/interviewing.io)',
      'Complete 5 mock Karat speed coding loops under pressure',
      'Read Tech Interview Handbook cover-to-cover',
      'Optimize resume (r/EngineeringResumes format)',
      'Update LinkedIn & activate network/referrals',
      'Apply to 50+ roles (Palantir, Databricks, Anduril, etc.)',
      'Research each company before interviews',
      'Practice company-specific tagged problems',
      'Explore TCS internal AI/GenAI practice as backup',
      'Quarterly review: cut what is not working',
      'Negotiate offers confidently',
      'Land an FDSE / stepping-stone role 🎉'
    ]
  }
];

const weeklySchedule = [
  {
    day: 'Monday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems (Striver/NeetCode)' },
      { time: '9 PM', task: 'Course lecture (1 hr)' },
      { time: '10 PM', task: 'Code along / exercises (30 min)' }
    ]
  },
  {
    day: 'Tuesday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems' },
      { time: '9 PM', task: 'Project work (1.5 hrs)' },
      { time: '10:30 PM', task: 'SQL practice on SQLBolt (30 min)' }
    ]
  },
  {
    day: 'Wednesday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems' },
      { time: '9 PM', task: 'Course lecture (1 hr)' },
      { time: '10 PM', task: 'System design reading (30 min)' }
    ]
  },
  {
    day: 'Thursday',
    items: [
      { time: '6:30 AM', task: 'DSA: 2 LeetCode problems' },
      { time: '9 PM', task: 'Project work (1.5 hrs)' },
      { time: '10:30 PM', task: 'Write a blog post / notes (30 min)' }
    ]
  },
  {
    day: 'Friday',
    items: [
      { time: '6:30 AM', task: 'DSA: 1 LeetCode problem (hard)' },
      { time: '9 PM', task: 'Course + review notes (1 hr)' },
      { time: '10 PM', task: 'Open source exploration (30 min)' }
    ]
  },
  {
    day: 'Saturday',
    items: [
      { time: '9 AM', task: 'DSA contest (LeetCode weekly)' },
      { time: '11 AM', task: 'Course deep dive (2 hrs)' },
      { time: '2 PM', task: 'Project work (2 hrs)' },
      { time: '7 PM', task: 'Mock interview or Decomposition practice' }
    ]
  },
  {
    day: 'Sunday',
    items: [
      { time: '10 AM', task: 'Week review & planning (1 hr)' },
      { time: '11 AM', task: 'Project work / portfolio (3 hrs)' },
      { time: '3 PM', task: 'System design study (1 hr)' },
      { time: '5 PM', task: 'Rest, exercise, recharge' }
    ]
  }
];

const dailyHabits = [
  { icon: '⏱️', text: 'Run 45-min rapid-learning drill', note: 'Pick a random lib, read docs, build a script.' },
  { icon: '💻', text: 'Solve at least 1 DSA problem', note: 'Even on bad days — 1 easy problem counts.' },
  { icon: '📖', text: 'Study for 1+ hour (course/reading)', note: 'Lectures, docs, or system design reading.' },
  { icon: '✍️', text: 'Write code every single day', note: "Doesn't matter what — scripts, projects, practice." },
  { icon: '📝', text: 'Document what you learned', note: 'Quick notes, blog post, or a tweet thread.' },
  { icon: '🔄', text: 'Push to GitHub', note: 'Keep your contribution graph green.' },
  { icon: '🧠', text: 'Revise 1 concept from yesterday', note: 'Spaced repetition beats cramming every time.' }
];

const monthlyTargets = [
  { month: 'Month 1', label: 'Jul 2026', phase: 'Phase 1', items: ['Start CS50P — complete first 4 weeks', 'Set up GitHub & interactive Git Skills', 'Learn Linux command line basics', 'Configure custom shell & SSH keys'] },
  { month: 'Month 2', label: 'Aug 2026', phase: 'Phase 1', items: ['Finish CS50P, start Gitflow rules', 'Complete SQL Bootcamp Sections 1–6', 'Build first CLI project in Python', 'Complete SQLBolt all exercises'] },
  { month: 'Month 3', label: 'Sep 2026', phase: 'Phase 1', items: ['Finish SQL Bootcamp & web scraper', 'Push 3+ repos using Gitflow rules', 'Reach 50+ days in Angela Yu course', 'Start dev blog — write 3 posts'] },
  { month: 'Month 4', label: 'Oct 2026', phase: 'Phase 2', items: ['Start Striver A2Z: Arrays & Strings', 'Begin Helsinki Java MOOC Part I', 'Solve first 30 LeetCode problems', 'Start NeetCode 150 alongside'] },
  { month: 'Month 5', label: 'Nov 2026', phase: 'Phase 2', items: ['Striver A2Z: Linked Lists + Stacks/Queues', 'Continue Java MOOC Part I', 'Hit 80+ LeetCode problems', 'First LeetCode weekly contest'] },
  { month: 'Month 6', label: 'Dec 2026', phase: 'Phase 2', items: ['Striver A2Z: Binary Trees & BST', 'Complete Java MOOC Part I, start Part II', 'Start FastAPI & log debugging drills', 'Complete NeetCode 150 — 60+ done'] },
  { month: 'Month 7', label: 'Jan 2027', phase: 'Phase 2', items: ['Striver A2Z: Graphs + DP basics', 'Learn PostgreSQL design & MongoDB', 'Run 45-min rapid tech learning drills', 'Hit 250+ LeetCode problems total'] },
  { month: 'Month 8', label: 'Feb 2027', phase: 'Phase 3', items: ['Start Data Engineering Zoomcamp', 'Learn Docker fundamentals (Nana)', 'Begin PySpark course/videos', 'Start AWS Cloud Practitioner study'] },
  { month: 'Month 9', label: 'Mar 2027', phase: 'Phase 3', items: ['Continue Zoomcamp — pipelines week', 'Build first data pipeline with PySpark', 'AWS study — core services done', 'Start Advanced SQL on Coursera'] },
  { month: 'Month 10', label: 'Apr 2027', phase: 'Phase 3', items: ['Complete Data Engineering Zoomcamp', 'Build data validation using Pydantic', 'Build ingestion pipeline with SQLAlchemy', 'Configure Docker/PySpark for M2 Mac'] },
  { month: 'Month 11', label: 'May 2027', phase: 'Phase 3', items: ['Complete Advanced SQL course', 'Understand ETL vs ELT patterns', 'Read System Design Primer (GitHub)', 'Apply to first stepping-stone roles'] },
  { month: 'Month 12', label: 'Jun 2027', phase: 'Phase 4', items: ['Start ByteByteGo system design', 'Begin LangChain & RAG courses', 'Start TypeScript course', 'First Decomposition practice'] },
  { month: 'Month 13', label: 'Jul 2027', phase: 'Phase 4', items: ['Complete LLM Engineering course', 'Read "The Pyramid Principle"', 'Design custom client data Ontology graph', 'Practice Decomposition 2x/week'] },
  { month: 'Month 14', label: 'Aug 2027', phase: 'Phase 4', items: ['Build functional RAG pipeline', 'Build flagship data ontology project', 'Solve the 5 core Decomposition cases', 'Learn Palantir Foundry architecture'] },
  { month: 'Month 15', label: 'Sep 2027', phase: 'Phase 5', items: ['Begin Striver SDE Sheet revision', 'Read Tech Interview Handbook', 'Map 10 STAR stories to Palantir values', 'Overhaul resume & start referrals'] },
  { month: 'Month 16', label: 'Oct 2027', phase: 'Phase 5', items: ['Continue SDE Sheet — 100+ revised', 'Complete 5 mock Karat coding loops', 'Start mock interviews on Pramp', 'Apply batch 2 (Anduril, Salesforce)'] },
  { month: 'Month 17', label: 'Nov 2027', phase: 'Phase 5', items: ['Complete SDE Sheet revision', '10+ mock interviews total', 'Company-specific tagged problems', 'Network & track all applications'] },
  { month: 'Month 18', label: 'Dec 2027', phase: 'Phase 5', items: ['Final interview push & quarterly review', '15+ mock interviews total', 'Negotiate any offers received', 'Land an FDSE / stepping-stone role 🎉'] }
];


// ===== LOCAL STORAGE =====

function getCheckedItems(phaseIndex) {
  try {
    const data = JSON.parse(localStorage.getItem('fdse-checklist') || '{}');
    return data[phaseIndex] || [];
  } catch {
    return [];
  }
}

function saveCheckedItem(phaseIndex, itemIndex) {
  try {
    const data = JSON.parse(localStorage.getItem('fdse-checklist') || '{}');
    if (!data[phaseIndex]) data[phaseIndex] = [];
    const idx = data[phaseIndex].indexOf(itemIndex);
    if (idx > -1) {
      data[phaseIndex].splice(idx, 1);
    } else {
      data[phaseIndex].push(itemIndex);
    }
    localStorage.setItem('fdse-checklist', JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
}

function getCourseChecked(phaseIndex) {
  try {
    const data = JSON.parse(localStorage.getItem('fdse-courses') || '{}');
    return data[phaseIndex] || [];
  } catch {
    return [];
  }
}

function saveCourseChecked(phaseIndex, itemIndex) {
  try {
    const data = JSON.parse(localStorage.getItem('fdse-courses') || '{}');
    if (!data[phaseIndex]) data[phaseIndex] = [];
    const idx = data[phaseIndex].indexOf(itemIndex);
    if (idx > -1) {
      data[phaseIndex].splice(idx, 1);
    } else {
      data[phaseIndex].push(itemIndex);
    }
    localStorage.setItem('fdse-courses', JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save course progress:', e);
  }
}

function getDailyHabits() {
  try {
    const today = new Date().toDateString();
    const data = JSON.parse(localStorage.getItem('fdse-daily') || '{}');
    if (data.date !== today) {
      return { date: today, checked: [] };
    }
    return data;
  } catch {
    return { date: new Date().toDateString(), checked: [] };
  }
}

function saveDailyHabit(index) {
  try {
    const data = getDailyHabits();
    const idx = data.checked.indexOf(index);
    if (idx > -1) {
      data.checked.splice(idx, 1);
    } else {
      data.checked.push(index);
    }
    localStorage.setItem('fdse-daily', JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save daily habit:', e);
  }
}


// ===== RENDER FUNCTIONS =====

function renderOverallStats() {
  const container = document.getElementById('overallStats');
  
  // Count totals
  let totalMilestones = 0;
  let completedMilestones = 0;
  checklistData.forEach((phase, i) => {
    totalMilestones += phase.items.length;
    completedMilestones += getCheckedItems(i).length;
  });

  let totalCourses = 0;
  let completedCourses = 0;
  phases.forEach((phase, i) => {
    totalCourses += phase.courses.length;
    completedCourses += getCourseChecked(i).length;
  });

  const dailyData = getDailyHabits();
  const dailyDone = dailyData.checked.length;
  const dailyTotal = dailyHabits.length;

  const overallPct = totalMilestones + totalCourses > 0
    ? Math.round(((completedMilestones + completedCourses) / (totalMilestones + totalCourses)) * 100)
    : 0;

  container.innerHTML = `
    <div class="overall-stat">
      <div class="overall-stat-value">${completedMilestones}/${totalMilestones}</div>
      <div class="overall-stat-label">Milestones</div>
    </div>
    <div class="overall-stat">
      <div class="overall-stat-value">${completedCourses}/${totalCourses}</div>
      <div class="overall-stat-label">Courses</div>
    </div>
    <div class="overall-stat">
      <div class="overall-stat-value">${dailyDone}/${dailyTotal}</div>
      <div class="overall-stat-label">Today's Habits</div>
    </div>
    <div class="overall-stat">
      <div class="overall-stat-value">${overallPct}%</div>
      <div class="overall-stat-label">Overall</div>
    </div>
    <div class="overall-progress-bar-container" style="width: 100%; max-width: 900px;">
      <div class="overall-progress-label">
        <span>Journey Progress</span>
        <span>${overallPct}%</span>
      </div>
      <div class="overall-progress-bar-track">
        <div class="overall-progress-bar-fill" style="width: ${overallPct}%"></div>
      </div>
    </div>
  `;
}

function renderProgressOverview() {
  const container = document.getElementById('progressOverview');
  const circumference = 2 * Math.PI * 34;

  container.innerHTML = checklistData.map((phase, i) => {
    const checked = getCheckedItems(i);
    const total = phase.items.length;
    const pct = Math.round((checked.length / total) * 100);
    const offset = circumference - (pct / 100) * circumference;

    return `
      <div class="progress-card animate-on-scroll">
        <div class="progress-ring">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle class="bg" cx="40" cy="40" r="34"></circle>
            <circle class="fill" cx="40" cy="40" r="34" 
              stroke="${phase.color}"
              stroke-dasharray="${circumference}" 
              stroke-dashoffset="${offset}">
            </circle>
          </svg>
          <span class="percentage">${pct}%</span>
        </div>
        <h4>Phase ${i + 1}</h4>
        <p>${checked.length}/${total} complete</p>
      </div>
    `;
  }).join('');
}

function renderDailyHabits() {
  const container = document.getElementById('dailyHabitsGrid');
  const data = getDailyHabits();

  container.innerHTML = dailyHabits.map((habit, i) => {
    const isChecked = data.checked.includes(i);
    return `
      <div class="habit-card ${isChecked ? 'completed' : ''}" onclick="toggleDailyHabit(${i})">
        <div class="habit-checkbox">${isChecked ? '✓' : ''}</div>
        <div class="habit-content">
          <div class="habit-text">${habit.icon} ${habit.text}</div>
          <div class="habit-note">${habit.note}</div>
        </div>
      </div>
    `;
  }).join('') + `
    <div class="habits-reset-row" style="grid-column: 1 / -1;">
      <button class="btn-reset" onclick="resetDailyHabits()">🔄 Reset Today's Habits</button>
    </div>
  `;
}

function renderSchedule() {
  const container = document.getElementById('scheduleGrid');
  container.innerHTML = weeklySchedule.map(day => `
    <div class="schedule-day animate-on-scroll">
      <h4>${day.day}</h4>
      ${day.items.map(item => `
        <div class="schedule-item">
          <span class="time">${item.time}</span>
          <span>${item.task}</span>
        </div>
      `).join('')}
    </div>
  `).join('');
}

function renderChecklist() {
  const container = document.getElementById('checklistContainer');
  container.innerHTML = checklistData.map((phase, pi) => {
    const checked = getCheckedItems(pi);
    return `
      <div class="checklist-phase ${pi === 0 ? 'open' : ''}" data-phase-index="${pi}">
        <div class="checklist-phase-header" onclick="toggleChecklistPhase(${pi})">
          <div class="checklist-phase-dot" style="background: ${phase.color}"></div>
          <h4>${phase.phase}</h4>
          <span class="checklist-phase-count">${checked.length}/${phase.items.length}</span>
          <span class="checklist-phase-chevron">▼</span>
        </div>
        <div class="checklist-items">
          ${phase.items.map((item, ii) => `
            <div class="checklist-item ${checked.includes(ii) ? 'checked' : ''}" 
                 onclick="toggleCheckItem(${pi}, ${ii})">
              <div class="checklist-checkbox">${checked.includes(ii) ? '✓' : ''}</div>
              <span class="checklist-text">${item}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function renderCourseChecklist() {
  const container = document.getElementById('courseChecklistContainer');
  container.innerHTML = phases.map((phase, pi) => {
    const checked = getCourseChecked(pi);
    return `
      <div class="checklist-phase ${pi === 0 ? 'open' : ''}" data-course-phase="${pi}">
        <div class="checklist-phase-header" onclick="toggleCoursePhase(${pi})">
          <div class="checklist-phase-dot" style="background: ${phase.color}"></div>
          <h4>Phase ${phase.id}: ${phase.title}</h4>
          <span class="checklist-phase-count">${checked.length}/${phase.courses.length}</span>
          <span class="checklist-phase-chevron">▼</span>
        </div>
        <div class="checklist-items">
          ${phase.courses.map((course, ci) => `
            <div class="checklist-item ${checked.includes(ci) ? 'checked' : ''}" 
                 onclick="toggleCourseItem(${pi}, ${ci})">
              <div class="checklist-checkbox">${checked.includes(ci) ? '✓' : ''}</div>
              <span class="checklist-text">
                ${course.title}
                <span style="color: var(--text-muted); font-size: 0.85rem; font-weight: 600;"> — ${course.platform} (${course.price})</span>
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function renderMonthlyTargets() {
  const container = document.getElementById('monthlyTimeline');
  container.innerHTML = monthlyTargets.map((m, i) => `
    <div class="monthly-block ${i === 0 ? 'open' : ''}" data-month-index="${i}">
      <div class="monthly-block-header" onclick="toggleMonthBlock(${i})">
        <div class="monthly-badge">${m.label}</div>
        <h4>${m.month}: Focus Areas</h4>
        <span class="monthly-block-phase">${m.phase}</span>
        <span class="monthly-block-chevron">▼</span>
      </div>
      <div class="monthly-block-items">
        ${m.items.map(item => `
          <div class="monthly-item">
            <div class="monthly-item-bullet"></div>
            <span>${item}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}


// ===== INTERACTIVITY =====

function toggleCheckItem(phaseIndex, itemIndex) {
  saveCheckedItem(phaseIndex, itemIndex);
  renderChecklist();
  renderProgressOverview();
  renderOverallStats();
}

function toggleChecklistPhase(phaseIndex) {
  const phaseEl = document.querySelector(`.checklist-phase[data-phase-index="${phaseIndex}"]`);
  phaseEl.classList.toggle('open');
}

function toggleCourseItem(phaseIndex, courseIndex) {
  saveCourseChecked(phaseIndex, courseIndex);
  renderCourseChecklist();
  renderOverallStats();
}

function toggleCoursePhase(phaseIndex) {
  const phaseEl = document.querySelector(`.checklist-phase[data-course-phase="${phaseIndex}"]`);
  phaseEl.classList.toggle('open');
}

function toggleDailyHabit(index) {
  saveDailyHabit(index);
  renderDailyHabits();
  renderOverallStats();
}

function resetDailyHabits() {
  localStorage.setItem('fdse-daily', JSON.stringify({ date: new Date().toDateString(), checked: [] }));
  renderDailyHabits();
  renderOverallStats();
}

function toggleMonthBlock(index) {
  const block = document.querySelector(`.monthly-block[data-month-index="${index}"]`);
  block.classList.toggle('open');
}

// Scroll animations
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

function observeScrollAnimations() {
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    scrollObserver.observe(el);
  });
}

// Navbar scroll + progress
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById('navProgressBar').style.width = scrolled + '%';
});

// Mobile menu
document.getElementById('mobileMenuToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});


// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
  renderOverallStats();
  renderProgressOverview();
  renderDailyHabits();
  renderSchedule();
  renderChecklist();
  renderCourseChecklist();
  renderMonthlyTargets();
  observeScrollAnimations();
});
