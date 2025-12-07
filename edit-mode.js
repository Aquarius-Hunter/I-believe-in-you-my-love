// Edit Mode Functionality - Secret 10-click activation
// Allows editing of planner, exam schedule, and roadmap with localStorage persistence

document.addEventListener('DOMContentLoaded', () => {
    let clickCount = 0;
    let editModeActive = false;
    let originalData = {};

    // Elements
    const editButton = document.getElementById('editButton');
    const editControls = document.getElementById('editControls');
    const saveButton = document.getElementById('saveEdits');
    const cancelButton = document.getElementById('cancelEdits');

    // Check if elements exist
    if (!editButton || !editControls || !saveButton || !cancelButton) {
        console.error('Edit mode elements not found!');
        return;
    }

    console.log('✅ Edit mode initialized. Click the button 10 times to activate.');

    // 10-Click Activation
    editButton.addEventListener('click', () => {
        clickCount++;
        editButton.classList.add('activating');

        setTimeout(() => editButton.classList.remove('activating'), 500);

        if (clickCount >= 10 && !editModeActive) {
            activateEditMode();
            clickCount = 0;
        }

        // Reset counter after 3 seconds of no clicks
        setTimeout(() => {
            if (clickCount < 10) clickCount = 0;
        }, 3000);
    });

    // Activate Edit Mode
    function activateEditMode() {
        editModeActive = true;
        document.body.classList.add('edit-mode');
        editControls.classList.remove('hidden');
        
        // Show save and cancel buttons
        saveButton.classList.remove('hidden');
        cancelButton.classList.remove('hidden');

        // Store original data before editing
        storeOriginalData();

        // Make elements editable
        makeEditable();

        console.log('🔓 Edit Mode Activated! You can now edit content.');
        alert('🔓 EDIT MODE ACTIVATED!\n\n✏️ Click text to edit\n➕ Add new tasks\n🗑️ Delete tasks');
    }

    // Deactivate Edit Mode
    function deactivateEditMode() {
        editModeActive = false;
        document.body.classList.remove('edit-mode');
        editControls.classList.add('hidden');
        
        // Hide save and cancel buttons
        saveButton.classList.add('hidden');
        cancelButton.classList.add('hidden');

        // Remove editable attributes
        document.querySelectorAll('.editable').forEach(el => {
            el.contentEditable = false;
            el.classList.remove('editable');
        });

        // Remove add/delete buttons
        document.querySelectorAll('.btn-delete-task, .btn-add-new-task').forEach(btn => btn.remove());

        console.log('🔒 Edit Mode Deactivated');
    }

    // Make elements editable
    function makeEditable() {
        // Make task text editable and add delete buttons
        document.querySelectorAll('.task-item').forEach(el => {
            const taskText = el.querySelector('.task-text');
            if (taskText) {
                taskText.contentEditable = true;
                taskText.classList.add('editable');
            }

            // Add delete button to each task
            if (!el.querySelector('.btn-delete-task')) {
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'btn-delete-task';
                deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i> Delete';
                deleteBtn.onclick = (e) => {
                    e.preventDefault();
                    if (confirm('Delete this task?')) {
                        el.remove();
                    }
                };
                el.appendChild(deleteBtn);
            }
        });

        // Add "Add Task" button after tasks list
        const tasksList = document.querySelector('.tasks-list');
        if (tasksList && !document.querySelector('.btn-add-new-task')) {
            const addBtn = document.createElement('button');
            addBtn.className = 'btn-add-new-task';
            addBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add New Task';
            addBtn.onclick = (e) => {
                e.preventDefault();
                addNewTask(tasksList);
            };
            tasksList.appendChild(addBtn);
        }

        // Make exam schedule editable
        document.querySelectorAll('.timeline-item h3, .timeline-item p, .schedule-phase h3, .schedule-phase p').forEach(el => {
            el.contentEditable = true;
            el.classList.add('editable');
        });

        // Make day overview titles editable
        document.querySelectorAll('.day-overview-card h4, .day-focus').forEach(el => {
            el.contentEditable = true;
            el.classList.add('editable');
        });

        // Make today's plan title editable
        const todayTitle = document.querySelector('.today-header h3');
        const focusTag = document.querySelector('.focus-tag');
        if (todayTitle) {
            todayTitle.contentEditable = true;
            todayTitle.classList.add('editable');
        }
        if (focusTag) {
            focusTag.contentEditable = true;
            focusTag.classList.add('editable');
        }
    }

    // Add new task function
    function addNewTask(tasksList) {
        const taskId = 'new-task-' + Date.now();
        const newTask = document.createElement('div');
        newTask.className = 'task-item medium';
        newTask.innerHTML = `
            <input type="checkbox" id="${taskId}">
            <label for="${taskId}">
                <div>
                    <span class="subject-tag" contenteditable="true">Subject</span>
                    <span class="difficulty-badge">Medium</span>
                </div>
                <div class="task-text editable" contenteditable="true">Click to edit this new task description...</div>
            </label>
        `;

        // Add delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete-task';
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i> Delete';
        deleteBtn.onclick = (e) => {
            e.preventDefault();
            if (confirm('Delete this task?')) {
                newTask.remove();
            }
        };
        newTask.appendChild(deleteBtn);

        // Insert before the add button
        const addButton = tasksList.querySelector('.btn-add-new-task');
        tasksList.insertBefore(newTask, addButton);

        // Focus on the new task text for immediate editing
        const newTaskText = newTask.querySelector('.task-text');
        if (newTaskText) {
            newTaskText.focus();
        }
    }

    // Store original data before editing
    function storeOriginalData() {
        originalData = {
            tasks: [],
            schedule: [],
            overview: []
        };

        // Store tasks
        document.querySelectorAll('.task-item').forEach((task, index) => {
            const taskText = task.querySelector('.task-text');
            if (taskText) {
                originalData.tasks.push({
                    index,
                    text: taskText.textContent
                });
            }
        });

        // Store schedule
        document.querySelectorAll('.timeline-item, .schedule-phase').forEach((item, index) => {
            originalData.schedule.push({
                index,
                html: item.innerHTML
            });
        });

        // Store overview
        document.querySelectorAll('.day-overview-card').forEach((card, index) => {
            const title = card.querySelector('h4');
            const focus = card.querySelector('.day-focus');
            originalData.overview.push({
                index,
                title: title ? title.textContent : '',
                focus: focus ? focus.textContent : ''
            });
        });
    }

    // Save Changes
    saveButton.addEventListener('click', () => {
        if (!confirm('Save all changes? This will overwrite the existing data.')) {
            return;
        }

        const customData = {
            tasks: [],
            schedule: [],
            overview: {},
            todayPlan: {}
        };

        // Save edited tasks (including new and remaining after deletions)
        document.querySelectorAll('.task-item').forEach((task, index) => {
            const textEl = task.querySelector('.task-text');
            const subjectEl = task.querySelector('.subject-tag');

            if (textEl) {
                customData.tasks.push({
                    subject: subjectEl ? subjectEl.textContent : 'General',
                    task: textEl.textContent.trim(),
                    difficulty: task.classList.contains('easy') ? 'easy' :
                        task.classList.contains('medium') ? 'medium' : 'hard'
                });
            }
        });

        // Save edited schedule
        document.querySelectorAll('.timeline-item, .schedule-phase').forEach((item, index) => {
            customData.schedule.push({
                html: item.innerHTML
            });
        });

        // Save edited overview
        document.querySelectorAll('.day-overview-card').forEach((card) => {
            const dayNum = card.querySelector('.day-number');
            const title = card.querySelector('h4');
            const focus = card.querySelector('.day-focus');

            if (dayNum) {
                const dayKey = dayNum.textContent.replace('Day ', '');
                customData.overview[dayKey] = {
                    title: title ? title.textContent : '',
                    focus: focus ? focus.textContent : ''
                };
            }
        });

        // Save today's plan edits
        const todayTitle = document.querySelector('.today-header h3');
        const focusTag = document.querySelector('.focus-tag');
        if (todayTitle) {
            customData.todayPlan.title = todayTitle.textContent;
        }
        if (focusTag) {
            customData.todayPlan.focus = focusTag.textContent;
        }

        // Save to localStorage
        localStorage.setItem('aktu_custom_edits', JSON.stringify(customData));
        localStorage.setItem('aktu_edits_timestamp', new Date().toISOString());

        alert('✅ Changes saved successfully!');
        deactivateEditMode();
    });

    // Cancel Changes
    cancelButton.addEventListener('click', () => {
        if (!confirm('Discard all changes and restore original content?')) {
            return;
        }

        // Reload the page to restore original state
        location.reload();
    });

    // Load custom edits on page load
    function loadCustomEdits() {
        const customData = localStorage.getItem('aktu_custom_edits');
        if (!customData) return;

        try {
            const data = JSON.parse(customData);

            // Apply saved tasks (if any)
            if (data.tasks && data.tasks.length > 0) {
                const taskElements = document.querySelectorAll('.task-text');
                data.tasks.forEach((task, index) => {
                    if (taskElements[index]) {
                        taskElements[index].textContent = task.task;
                    }
                });
            }

            // Apply saved schedule (if any)
            if (data.schedule && data.schedule.length > 0) {
                const scheduleElements = document.querySelectorAll('.timeline-item, .schedule-phase');
                data.schedule.forEach((item, index) => {
                    if (scheduleElements[index]) {
                        scheduleElements[index].innerHTML = item.html;
                    }
                });
            }

            // Apply saved overview
            if (data.overview) {
                document.querySelectorAll('.day-overview-card').forEach((card) => {
                    const dayNum = card.querySelector('.day-number');
                    if (dayNum) {
                        const dayKey = dayNum.textContent.replace('Day ', '');
                        if (data.overview[dayKey]) {
                            const titleEl = card.querySelector('h4');
                            const focusEl = card.querySelector('.day-focus');
                            if (titleEl) titleEl.textContent = data.overview[dayKey].title;
                            if (focusEl) focusEl.textContent = data.overview[dayKey].focus;
                        }
                    }
                });
            }

            // Apply today's plan edits
            if (data.todayPlan) {
                const todayTitle = document.querySelector('.today-header h3');
                const focusTag = document.querySelector('.focus-tag');
                if (todayTitle && data.todayPlan.title) {
                    todayTitle.textContent = data.todayPlan.title;
                }
                if (focusTag && data.todayPlan.focus) {
                    focusTag.textContent = data.todayPlan.focus;
                }
            }

            console.log('✅ Custom edits loaded from localStorage');
        } catch (error) {
            console.error('Error loading custom edits:', error);
        }
    }

    // Initialize - Load custom edits when page loads
    setTimeout(loadCustomEdits, 500); // Wait for content to load first
});