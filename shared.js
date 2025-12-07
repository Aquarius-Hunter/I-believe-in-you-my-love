// Shared Navigation and Progress Tracking System
// Used across all pages

// ==========================================
// PROGRESS TRACKING
// ==========================================

class ProgressTracker {
    constructor() {
        this.data = this.load();
    }

    load() {
        const saved = localStorage.getItem('loveJourneyProgress');
        if (saved) {
            return JSON.parse(saved);
        }

        // Default data structure
        return {
            studyProgress: 0,
            completedTasks: [],
            unlockedLetters: [],
            achievements: [],
            visitedPages: [],
            lastVisit: new Date().toISOString()
        };
    }

    save() {
        localStorage.setItem('loveJourneyProgress', JSON.stringify(this.data));
    }

    // Study progress
    updateStudyProgress(percentage) {
        this.data.studyProgress = percentage;
        this.checkUnlocks(percentage);
        this.save();
    }

    completeTask(taskId) {
        if (!this.data.completedTasks.includes(taskId)) {
            this.data.completedTasks.push(taskId);
            this.save();
        }
    }

    // Auto-unlock based on progress
    checkUnlocks(progress) {
        // Study Achievements
        if (progress >= 10 && !this.data.achievements.includes('first_steps')) {
            this.unlockAchievement('first_steps', 'First Steps', '10 tasks completed!');
        }
        if (progress >= 25 && !this.data.achievements.includes('quarter_master')) {
            this.unlockAchievement('quarter_master', 'Quarter Master', '25% Complete!');
        }
        if (progress >= 50 && !this.data.achievements.includes('halfway_hero')) {
            this.unlockAchievement('halfway_hero', 'Halfway Hero', '50% Complete!');
        }
        if (progress >= 75 && !this.data.achievements.includes('almost_there')) {
            this.unlockAchievement('almost_there', 'Almost There', '75% Complete!');
        }
        if (progress >= 100 && !this.data.achievements.includes('champion')) {
            this.unlockAchievement('champion', 'Champion', '100% Complete! 🎉');
        }
    }

    unlockLetter(dayNumber) {
        if (!this.data.unlockedLetters.includes(dayNumber)) {
            this.data.unlockedLetters.push(dayNumber);
            this.save();
        }
    }

    unlockAchievement(id, title, description) {
        if (!this.data.achievements.includes(id)) {
            this.data.achievements.push(id);
            this.save();
            this.showAchievementNotification(title, description);
        }
    }

    visitPage(pageName) {
        if (!this.data.visitedPages.includes(pageName)) {
            this.data.visitedPages.push(pageName);
            this.save();
        }
    }

    // Notifications
    showAchievementNotification(title, description) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <div class="achievement-badge">🏆</div>
                <h3>Achievement Unlocked!</h3>
                <h4>${title}</h4>
                <p>${description}</p>
            </div>
        `;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Getters
    getProgress() {
        return this.data.studyProgress;
    }

    isLetterUnlocked(dayNumber) {
        return this.data.unlockedLetters.includes(dayNumber);
    }

    getAchievements() {
        return this.data.achievements;
    }
}

// Global instance
const progress = new ProgressTracker();

// ==========================================
// NAVIGATION SYSTEM  
// ==========================================

function createUniversalNav(currentPage) {
    const nav = document.createElement('nav');
    nav.className = 'universal-nav';


    const pages = [
        { href: 'index.html', icon: '📚', name: 'Study', page: 'home' },
        { href: 'treasure.html', icon: '🏆', name: 'Goals', page: 'treasure' },
        { href: 'letters.html', icon: '💌', name: 'Letters', page: 'letters' },
        { href: 'secrets.html', icon: '🔒', name: 'Secrets', page: 'secrets' }
    ];

    nav.innerHTML = `
        <div class="nav-container">
            <a href="index.html" class="nav-logo">
                <span class="logo-icon">💕💃</span>
                <span class="logo-text"></span>
            </a>
            <ul class="nav-links">
                ${pages.map(p => `
                    <li class="${currentPage === p.page ? 'active' : ''}">
                        <a href="${p.href}">
                            <span class="nav-icon">${p.icon}</span>
                            <span class="nav-text">${p.name}</span>
                        </a>
                    </li>
                `).join('')}
            </ul>
            <div class="nav-stats">
                <div class="stat-item">
                    <span class="stat-icon">📊</span>
                    <span class="stat-value">${progress.getProgress()}%</span>
                </div>
            </div>
        </div>
    `;

    return nav;
}

// Initialize navigation on every page
function initUniversalNav(currentPage) {
    const nav = createUniversalNav(currentPage);
    document.body.insertBefore(nav, document.body.firstChild);
    progress.visitPage(currentPage);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        progress,
        initUniversalNav
    };
}
