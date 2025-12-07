// Load planner data
const plannerData = studyPlan; // from planner-data.js

// Dual countdown system
const countdowns = {
    practicals: { name: "Practicals Start", date: "2025-12-16T09:00:00", endDate: "2025-12-20T17:00:00" },
    exams: [
        { name: "Physics Exam", date: "2025-12-24T14:00:00" },
        { name: "Electrical Exam", date: "2025-12-27T14:00:00" },
        { name: "Maths-1 Exam", date: "2025-12-30T14:00:00" },
        { name: "PPS Exam", date: "2026-01-01T14:00:00" },
        { name: "EVS Exam", date: "2026-01-03T14:00:00" }
    ]
};

// LocalStorage keys
const STORAGE_KEY = 'aktu_prep_tasks';
const PROGRESS_KEY = 'aktu_prep_progress';
const EDIT_MODE_KEY = 'aktu_edit_mode';
const CUSTOM_PLANNER_KEY = 'aktu_custom_planner';
const CUSTOM_SCHEDULE_KEY = 'aktu_custom_schedule';

// Initialize task storage
function initializeStorage() {
    if (!localStorage.getItem(STORAGE_KEY)) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({}));
    }
    if (!localStorage.getItem(PROGRESS_KEY)) {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify({}));
    }
}

// Get task completion status
function getTaskStatus(date, taskId) {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return tasks[date] && tasks[date][taskId] || false;
}

// Save task completion
function saveTaskStatus(date, taskId, completed) {
    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (!tasks[date]) {
        tasks[date] = {};
    }
    tasks[date][taskId] = completed;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    updateDailyProgress(date);
}

// Calculate daily progress
function updateDailyProgress(date) {
    const dayPlan = plannerData[date];
    if (!dayPlan) return 0;

    const tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const dayTasks = tasks[date] || {};

    const completed = Object.values(dayTasks).filter(val => val === true).length;
    const total = dayPlan.tasks.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    const progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    progress[date] = percentage;
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));

    return percentage;
}

// Get current date in YYYY-MM-DD format (Local Time)
function getCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Update visual state of schedule timeline
function updateScheduleVisuals() {
    const now = new Date();
    const timelineItems = document.querySelectorAll('.timeline-item');

    // Exam dates mapping (matching the order in HTML)
    const examDates = [
        new Date("2025-12-24T17:00:00"), // Physics (End time)
        new Date("2025-12-27T17:00:00"), // Electrical
        new Date("2025-12-30T17:00:00"), // Maths
        new Date("2026-01-01T17:00:00"), // PPS
        new Date("2026-01-03T17:00:00")  // EVS
    ];

    let nextExamFound = false;

    timelineItems.forEach((item, index) => {
        const examDate = examDates[index];

        // Remove existing classes first
        item.classList.remove('completed', 'upcoming');

        if (now > examDate) {
            // Exam is in the past
            item.classList.add('completed');
            // Add checkmark if not present
            if (!item.querySelector('.completion-mark')) {
                const mark = document.createElement('div');
                mark.className = 'completion-mark';
                mark.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
                item.appendChild(mark);
            }
        } else if (!nextExamFound) {
            // This is the first future exam -> The Upcoming One
            item.classList.add('upcoming');
            nextExamFound = true;
        }
    });
}

// Update dual countdowns
function updateCountdowns() {
    const now = new Date().getTime();

    // Update schedule visuals regularly
    updateScheduleVisuals();

    // Practicals countdown (remove after Dec 20, 2025 5 PM)
    const practicalsEnd = new Date(countdowns.practicals.endDate).getTime();
    const practicalsContainer = document.getElementById('practicals-countdown');

    if (now > practicalsEnd && practicalsContainer) {
        // Remove practicals countdown
        practicalsContainer.style.display = 'none';
    } else {
        const practicalsStart = new Date(countdowns.practicals.date).getTime();
        const distance = practicalsStart - now;

        if (distance > 0 && practicalsContainer) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('prac-days').innerText = String(days).padStart(2, '0');
            document.getElementById('prac-hours').innerText = String(hours).padStart(2, '0');
            document.getElementById('prac-minutes').innerText = String(minutes).padStart(2, '0');
            document.getElementById('prac-seconds').innerText = String(seconds).padStart(2, '0');
        }
    }

    // Theory exams countdown (next upcoming exam)
    const nextExam = countdowns.exams.find(exam => new Date(exam.date).getTime() > now);

    if (nextExam) {
        const eventDate = new Date(nextExam.date).getTime();
        const distance = eventDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('exam-days').innerText = String(days).padStart(2, '0');
        document.getElementById('exam-hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('exam-minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('exam-seconds').innerText = String(seconds).padStart(2, '0');

        document.getElementById('next-exam-name').innerText = nextExam.name;
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        document.getElementById('next-exam-date').innerText = new Date(nextExam.date).toLocaleDateString('en-US', options);
    } else {
        document.getElementById('next-exam-name').innerText = "All Exams Complete! 🎉";
    }
}

// Navigation handler
function changeDay(offset) {
    const sortedDates = Object.keys(plannerData).sort();
    const currentIndex = sortedDates.indexOf(currentViewDate);

    let newIndex = currentIndex + offset;

    // Boundary checks
    if (newIndex < 0) newIndex = 0;
    if (newIndex >= sortedDates.length) newIndex = sortedDates.length - 1;

    currentViewDate = sortedDates[newIndex];
    displayPlan(currentViewDate);
}

// Display plan for a specific date
function displayPlan(date) {
    const dayPlan = plannerData[date];
    const container = document.getElementById('todays-plan');
    const dateDisplay = document.getElementById('planner-date-display');
    const prevBtn = document.getElementById('prev-day');
    const nextBtn = document.getElementById('next-day');

    if (!dayPlan || !container) return;

    // Update Header Text
    const dateObj = new Date(date);
    const dateStr = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const isToday = date === getCurrentDate();

    if (dateDisplay) {
        dateDisplay.innerHTML = `${isToday ? '<span class="highlight">Today</span> ' : ''}${dateStr} (Day ${dayPlan.day})`;
    }

    // Update Button States
    const sortedDates = Object.keys(plannerData).sort();
    if (prevBtn) prevBtn.disabled = (date === sortedDates[0]);
    if (nextBtn) nextBtn.disabled = (date === sortedDates[sortedDates.length - 1]);

    let html = `
        <div class="today-header">
            <h3>${dayPlan.title}</h3>
            <span class="focus-tag">${dayPlan.focus}</span>
        </div>
        <div class="progress-section">
            <div class="progress-bar">
                <div class="progress-fill" id="today-progress" style="width: 0%"></div>
            </div>
            <span class="progress-text" id="progress-text">0% Complete</span>
        </div>
        <div class="tasks-list">
    `;

    dayPlan.tasks.forEach(task => {
        const isChecked = getTaskStatus(date, task.id);
        const difficultyClass = task.difficulty || 'medium';

        html += `
            <div class="task-item ${difficultyClass}">
                <input type="checkbox" 
                       id="${task.id}" 
                       ${isChecked ? 'checked' : ''}
                       onchange="handleTaskChange('${date}', '${task.id}', this.checked)">
                <label for="${task.id}">
                    <span class="subject-tag">${task.subject}</span>
                    <span class="task-text">${task.task}</span>
                    <span class="difficulty-badge">${task.difficulty}</span>
                </label>
            </div>
        `;
    });

    html += `</div>`;
    container.innerHTML = html;

    // Update progress
    const progress = updateDailyProgress(date);
    document.getElementById('today-progress').style.width = progress + '%';
    document.getElementById('progress-text').innerText = progress + '% Complete';
}

// Handle task checkbox change
function handleTaskChange(date, taskId, checked) {
    saveTaskStatus(date, taskId, checked);
    const progress = updateDailyProgress(date);
    document.getElementById('today-progress').style.width = progress + '%';
    document.getElementById('progress-text').innerText = progress + '% Complete';

    // Show encouragement if checked
    if (checked) {
        const encouragements = [
            "Great job! 🌟",
            "Keep going! 💪",
            "One step closer! 🚀",
            "You're doing amazing! ✨",
            "Focus is power! 🧠",
            "Excellent work! 📚",
            "Small wins matter! 🏆",
            "You've got this! 💫",
            "Brilliant! 💡"
        ];
        const randomMsg = encouragements[Math.floor(Math.random() * encouragements.length)];
        showNotification(randomMsg);
    }
}

// Display all days overview
function displayAllDaysOverview() {
    const container = document.getElementById('all-days-overview');
    if (!container) return;

    let html = '';

    for (const [date, plan] of Object.entries(plannerData)) {
        const progress = updateDailyProgress(date);
        const dateObj = new Date(date);
        const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        html += `
            <div class="day-overview-card glass-card" data-date="${date}">
                <div class="day-overview-header">
                    <span class="day-number">Day ${plan.day}</span>
                    <span class="day-date">${formattedDate}</span>
                </div>
                <h4>${plan.title}</h4>
                <p class="day-focus">${plan.focus}</p>
                <div class="mini-progress">
                    <div class="mini-progress-fill" style="width: ${progress}%"></div>
                </div>
                <span class="mini-progress-text">${progress}%</span>
            </div>
        `;
    }

    container.innerHTML = html;
}

// ========== SECRET EDITING FUNCTIONALITY ==========
// Now handled by edit-mode.js


//Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 150px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #3b82f6, #06b6d4);
        color: white;
        padding: 1rem 2rem;
        border-radius: 2rem;
        z-index: 10001;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Current state
let currentViewDate = getCurrentDate();

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeStorage();

    // Set initial date to today
    currentViewDate = getCurrentDate();

    // Check if today is valid in plan, if not default to first day or today
    if (!plannerData[currentViewDate]) {
        const sortedDates = Object.keys(plannerData).sort();
        // If today is before start, show first day. If after, show last.
        if (currentViewDate < sortedDates[0]) currentViewDate = sortedDates[0];
        else if (currentViewDate > sortedDates[sortedDates.length - 1]) currentViewDate = sortedDates[sortedDates.length - 1];
    }

    displayPlan(currentViewDate);
    displayAllDaysOverview();
    updateCountdowns();

    // Update countdowns every second
    setInterval(updateCountdowns, 1000);

    // Initialize edit icon
    // initializeEditIcon(); // Handled by edit-mode.js
    // window.addEventListener('scroll', handleEditIconVisibility);

    // Observe cards for animations
    const cards = document.querySelectorAll('.glass-card, .timeline-item, .day-card');
    cards.forEach(card => {
        if (!card.classList.contains('animate-up')) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s, transform 0.6s';
            observer.observe(card);
        }
    });
});
