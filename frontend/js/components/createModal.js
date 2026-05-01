import { createTicket } from '../services/api.js';
import { navigate } from '../app.js';

// initializes and displays the modal for creating a new ticket
export function openCreateModal() {
    const overlay = document.getElementById('modal-overlay');
    const container = document.getElementById('modal-container');

    // inject the modal HTML structure into the container
    container.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <span class="modal-title">Create New Ticket</span>
                <button class="modal-close" id="modal-close-btn">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <div class="form-group">
                <label class="form-label">Title *</label>
                <input class="form-input" id="f-title" placeholder="Brief summary of the issue" />
            </div>

            <div class="form-group">
                <label class="form-label">Description *</label>
                <textarea class="form-textarea" id="f-desc" placeholder="Describe the issue in detail..."></textarea>
            </div>

            <div class="form-group">
                <label class="form-label">Contact *</label>
                <input class="form-input" id="f-contact" placeholder="Email or phone number" />
            </div>

            <div id="form-error" style="color:#ef4444; font-size:0.8rem; margin-top:4px; display:none;"></div>

            <div class="form-actions">
                <button class="btn btn-ghost" id="cancel-btn">Cancel</button>
                <button class="btn btn-primary" id="submit-btn">
                    <span id="submit-text">Create Ticket</span>
                </button>
            </div>
        </div>
    `;

    overlay.classList.remove('hidden');

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

    // --- Submission Logic ---
    document.getElementById('submit-btn').addEventListener('click', async () => {
        const title   = document.getElementById('f-title').value.trim();
        const desc    = document.getElementById('f-desc').value.trim();
        const contact = document.getElementById('f-contact').value.trim();
        const errEl   = document.getElementById('form-error');

        // 1. Validation - Ensure all required fields are filled
        if (!title || !desc || !contact) {
            errEl.textContent = 'All fields are required.';
            errEl.style.display = 'block';
            return;
        }

        // 2. Loading State - Disable button and show progress text
        errEl.style.display = 'none';
        document.getElementById('submit-text').textContent = 'Creating...';
        document.getElementById('submit-btn').disabled = true;

        try {
            await createTicket({ title, description: desc, contact });
            closeModal();
            navigate('kanban'); // refresh kanban
        } catch (err) {
            errEl.textContent = err.message || 'Failed to create ticket.';
            errEl.style.display = 'block';
            document.getElementById('submit-text').textContent = 'Create Ticket';
            document.getElementById('submit-btn').disabled = false;
        }
    });
}

// hides the modal and cleans up the container content.
export function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('modal-container').innerHTML = '';
}