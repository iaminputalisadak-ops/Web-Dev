// Global state
let participants = [];
let participantIdCounter = 0;
let participantToRemove = null;

// DOM Elements
const registrationForm = document.getElementById('registration-form');
const participantsList = document.getElementById('participants-list');
const emptyState = document.getElementById('empty-state');
const workshopFilter = document.getElementById('workshop-filter');
const themeToggle = document.getElementById('theme-toggle');
const confirmationModal = document.getElementById('confirmation-modal');
const confirmRemoveBtn = document.getElementById('confirm-remove');
const cancelRemoveBtn = document.getElementById('cancel-remove');

// Form input elements
const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const workshopTypeSelect = document.getElementById('workshop-type');
const experienceLevelRadios = document.querySelectorAll('input[name="experience-level"]');
const agreementCheckbox = document.getElementById('agreement');

// Error message elements
const fullNameError = document.getElementById('full-name-error');
const emailError = document.getElementById('email-error');
const workshopTypeError = document.getElementById('workshop-type-error');
const experienceLevelError = document.getElementById('experience-level-error');
const agreementError = document.getElementById('agreement-error');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    updateEmptyState();
});

// Initialize all event listeners
function initializeEventListeners() {
    // Form submission
    registrationForm.addEventListener('submit', handleFormSubmit);

    // Real-time validation
    fullNameInput.addEventListener('input', () => validateField('fullName'));
    emailInput.addEventListener('input', () => validateField('email'));
    workshopTypeSelect.addEventListener('change', () => validateField('workshopType'));
    agreementCheckbox.addEventListener('change', () => validateField('agreement'));

    // Experience level validation (using event delegation)
    const radioGroup = document.querySelector('.radio-group');
    radioGroup.addEventListener('change', (e) => {
        if (e.target.name === 'experience-level') {
            validateField('experienceLevel');
        }
    });

    // Workshop filter
    workshopFilter.addEventListener('change', handleFilterChange);

    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Modal buttons
    confirmRemoveBtn.addEventListener('click', confirmRemoveParticipant);
    cancelRemoveBtn.addEventListener('click', cancelRemoveParticipant);

    // Close modal on background click
    confirmationModal.addEventListener('click', (e) => {
        if (e.target === confirmationModal) {
            cancelRemoveParticipant();
        }
    });

    // Event delegation for participant cards (remove and priority buttons)
    participantsList.addEventListener('click', handleParticipantAction);
}

// Form validation
function validateField(fieldName) {
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
        case 'fullName':
            const fullName = fullNameInput.value.trim();
            if (fullName.length < 3) {
                isValid = false;
                errorMessage = 'Full Name must contain at least 3 characters';
            }
            showError('fullName', isValid, errorMessage);
            break;

        case 'email':
            const email = emailInput.value.trim();
            if (!email.includes('@')) {
                isValid = false;
                errorMessage = 'Email must contain the @ symbol';
            }
            showError('email', isValid, errorMessage);
            break;

        case 'workshopType':
            const workshopType = workshopTypeSelect.value;
            if (!workshopType) {
                isValid = false;
                errorMessage = 'Please select a workshop type';
            }
            showError('workshopType', isValid, errorMessage);
            break;

        case 'experienceLevel':
            const selectedLevel = document.querySelector('input[name="experience-level"]:checked');
            if (!selectedLevel) {
                isValid = false;
                errorMessage = 'Please select an experience level';
            }
            showError('experienceLevel', isValid, errorMessage);
            break;

        case 'agreement':
            if (!agreementCheckbox.checked) {
                isValid = false;
                errorMessage = 'You must agree to the Code of Conduct';
            }
            showError('agreement', isValid, errorMessage);
            break;
    }

    return isValid;
}

// Show or hide error messages
function showError(fieldName, isValid, errorMessage) {
    const errorElementMap = {
        'fullName': fullNameError,
        'email': emailError,
        'workshopType': workshopTypeError,
        'experienceLevel': experienceLevelError,
        'agreement': agreementError
    };

    const inputElementMap = {
        'fullName': fullNameInput,
        'email': emailInput,
        'workshopType': workshopTypeSelect,
        'experienceLevel': null, // Radio buttons handled separately
        'agreement': agreementCheckbox
    };

    const errorElement = errorElementMap[fieldName];
    const inputElement = inputElementMap[fieldName];

    if (errorElement) {
        if (isValid) {
            errorElement.textContent = '';
            errorElement.classList.add('hidden');
        } else {
            errorElement.textContent = errorMessage;
            errorElement.classList.remove('hidden');
        }
    }

    // Handle input/select error classes
    if (inputElement) {
        if (isValid) {
            inputElement.classList.remove('error');
        } else {
            inputElement.classList.add('error');
        }
    }

    // Handle fieldset error class for radio buttons
    if (fieldName === 'experienceLevel') {
        const fieldset = document.querySelector('fieldset.form-group');
        if (isValid) {
            fieldset.classList.remove('error');
        } else {
            fieldset.classList.add('error');
        }
    }
}

// Validate all fields
function validateAllFields() {
    const validations = [
        validateField('fullName'),
        validateField('email'),
        validateField('workshopType'),
        validateField('experienceLevel'),
        validateField('agreement')
    ];

    return validations.every(result => result === true);
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    // Clear all previous errors
    clearAllErrors();

    // Validate all fields
    if (validateAllFields()) {
        // Get form values
        const participant = {
            id: participantIdCounter++,
            fullName: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            workshopType: workshopTypeSelect.value,
            experienceLevel: document.querySelector('input[name="experience-level"]:checked').value,
            status: 'Active',
            priority: false
        };

        // Add participant
        participants.push(participant);

        // Create and display participant card
        createParticipantCard(participant);

        // Reset form
        registrationForm.reset();
        clearAllErrors();

        // Update empty state
        updateEmptyState();

        // Reorder if there are priority participants
        reorderParticipants();
    }
}

// Clear all error messages
function clearAllErrors() {
    const errorElements = [
        fullNameError,
        emailError,
        workshopTypeError,
        experienceLevelError,
        agreementError
    ];

    const inputElements = [
        fullNameInput,
        emailInput,
        workshopTypeSelect,
        agreementCheckbox
    ];

    errorElements.forEach(error => {
        error.textContent = '';
        error.classList.add('hidden');
    });

    inputElements.forEach(input => {
        input.classList.remove('error');
    });

    const fieldset = document.querySelector('fieldset.form-group');
    if (fieldset) {
        fieldset.classList.remove('error');
    }
}

// Create participant card using DOM methods
function createParticipantCard(participant) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'participant-card';
    card.dataset.participantId = participant.id;
    card.dataset.workshopType = participant.workshopType;

    // Create card header
    const header = document.createElement('div');
    header.className = 'participant-card-header';

    const name = document.createElement('h3');
    name.className = 'participant-name';
    name.textContent = participant.fullName;

    header.appendChild(name);

    // Add priority badge if needed
    if (participant.priority) {
        const priorityBadge = document.createElement('span');
        priorityBadge.className = 'priority-badge';
        priorityBadge.textContent = 'Priority';
        header.appendChild(priorityBadge);
    }

    card.appendChild(header);

    // Create details section
    const details = document.createElement('div');
    details.className = 'participant-details';

    // Workshop Type
    const workshopItem = document.createElement('div');
    workshopItem.className = 'detail-item';
    const workshopLabel = document.createElement('span');
    workshopLabel.className = 'detail-label';
    workshopLabel.textContent = 'Workshop:';
    const workshopValue = document.createElement('span');
    workshopValue.textContent = participant.workshopType;
    workshopItem.appendChild(workshopLabel);
    workshopItem.appendChild(workshopValue);
    details.appendChild(workshopItem);

    // Experience Level
    const experienceItem = document.createElement('div');
    experienceItem.className = 'detail-item';
    const experienceLabel = document.createElement('span');
    experienceLabel.className = 'detail-label';
    experienceLabel.textContent = 'Experience:';
    const experienceValue = document.createElement('span');
    experienceValue.textContent = participant.experienceLevel;
    experienceItem.appendChild(experienceLabel);
    experienceItem.appendChild(experienceValue);
    details.appendChild(experienceItem);

    // Status
    const statusItem = document.createElement('div');
    statusItem.className = 'detail-item';
    const statusLabel = document.createElement('span');
    statusLabel.className = 'detail-label';
    statusLabel.textContent = 'Status:';
    const statusBadge = document.createElement('span');
    statusBadge.className = 'status-badge';
    statusBadge.textContent = participant.status;
    statusItem.appendChild(statusLabel);
    statusItem.appendChild(statusBadge);
    details.appendChild(statusItem);

    card.appendChild(details);

    // Create actions section
    const actions = document.createElement('div');
    actions.className = 'participant-actions';

    // Priority toggle button
    const priorityBtn = document.createElement('button');
    priorityBtn.className = 'btn btn-primary';
    priorityBtn.textContent = participant.priority ? 'Remove Priority' : 'Set Priority';
    priorityBtn.dataset.action = 'toggle-priority';
    priorityBtn.dataset.participantId = participant.id;
    actions.appendChild(priorityBtn);

    // Remove button
    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn btn-danger';
    removeBtn.textContent = 'Remove';
    removeBtn.dataset.action = 'remove';
    removeBtn.dataset.participantId = participant.id;
    actions.appendChild(removeBtn);

    card.appendChild(actions);

    // Append to list
    participantsList.appendChild(card);
}

// Handle participant actions using event delegation
function handleParticipantAction(e) {
    const button = e.target.closest('button[data-action]');
    if (!button) return;

    const action = button.dataset.action;
    const participantId = parseInt(button.dataset.participantId);

    if (action === 'remove') {
        showRemoveConfirmation(participantId);
    } else if (action === 'toggle-priority') {
        toggleParticipantPriority(participantId);
    }
}

// Show custom confirmation modal
function showRemoveConfirmation(participantId) {
    participantToRemove = participantId;
    confirmationModal.classList.remove('hidden');
}

// Confirm remove participant
function confirmRemoveParticipant() {
    if (participantToRemove !== null) {
        removeParticipant(participantToRemove);
        participantToRemove = null;
    }
    confirmationModal.classList.add('hidden');
}

// Cancel remove participant
function cancelRemoveParticipant() {
    participantToRemove = null;
    confirmationModal.classList.add('hidden');
}

// Remove participant
function removeParticipant(participantId) {
    // Remove from array
    participants = participants.filter(p => p.id !== participantId);

    // Remove card from DOM
    const card = document.querySelector(`[data-participant-id="${participantId}"]`);
    if (card) {
        card.remove();
    }

    // Update empty state
    updateEmptyState();
}

// Toggle participant priority
function toggleParticipantPriority(participantId) {
    // Find participant in array
    const participant = participants.find(p => p.id === participantId);
    if (!participant) return;

    // Toggle priority
    participant.priority = !participant.priority;

    // Update card
    const card = document.querySelector(`[data-participant-id="${participantId}"]`);
    if (card) {
        if (participant.priority) {
            card.classList.add('priority');
        } else {
            card.classList.remove('priority');
        }

        // Update priority badge
        const header = card.querySelector('.participant-card-header');
        const existingBadge = header.querySelector('.priority-badge');
        
        if (participant.priority && !existingBadge) {
            const priorityBadge = document.createElement('span');
            priorityBadge.className = 'priority-badge';
            priorityBadge.textContent = 'Priority';
            header.appendChild(priorityBadge);
        } else if (!participant.priority && existingBadge) {
            existingBadge.remove();
        }

        // Update button text
        const priorityBtn = card.querySelector('[data-action="toggle-priority"]');
        if (priorityBtn) {
            priorityBtn.textContent = participant.priority ? 'Remove Priority' : 'Set Priority';
        }
    }

    // Reorder participants
    reorderParticipants();
}

// Reorder participants (priority first)
function reorderParticipants() {
    // Get all cards
    const cards = Array.from(participantsList.children);
    
    // Separate priority and non-priority
    const priorityCards = [];
    const normalCards = [];

    cards.forEach(card => {
        const participantId = parseInt(card.dataset.participantId);
        const participant = participants.find(p => p.id === participantId);
        
        if (participant && participant.priority) {
            priorityCards.push(card);
        } else {
            normalCards.push(card);
        }
    });

    // Clear list
    participantsList.innerHTML = '';

    // Append priority cards first, then normal cards
    priorityCards.forEach(card => participantsList.appendChild(card));
    normalCards.forEach(card => participantsList.appendChild(card));
}

// Handle workshop filter
function handleFilterChange() {
    const selectedWorkshop = workshopFilter.value;
    const cards = participantsList.querySelectorAll('.participant-card');

    cards.forEach(card => {
        const workshopType = card.dataset.workshopType;
        
        if (selectedWorkshop === 'all' || workshopType === selectedWorkshop) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Update empty state
function updateEmptyState() {
    if (participants.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }
}

// Toggle theme (dark/light mode)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    
    // Update button text
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    
    // Save preference (optional, using a simple approach)
    // In a real scenario, you might use localStorage, but it's not allowed here
}

