import { navigate } from '../app.js';
import { openCreateModal } from './createModal.js';

// ticket counts per status (updated from outside)
let counts = { pending: 0, accepted: 0, resolved: 0, rejected: 0 };

export function updateSidebarCounts(newCounts) {
    counts = { ...counts, ...newCounts };
    // re-render badges only
    Object.keys(counts).forEach(status => {
        const badge = document.getElementById(`badge-${status}`);
        if (badge) badge.textContent = counts[status];
    });
}

export function renderSidebar(container) {
    container.innerHTML = `
        <div class="sidebar">
            <div class="sidebar-logo">
                <div class="logo-icon"><i class="fas fa-headset"></i></div>
                <span class="logo-text">Helpdesk</span>
            </div>

            <span class="sidebar-section-label">Overview</span>

            <div class="nav-item active" data-page="kanban">
                <span class="nav-icon"><i class="fas fa-columns"></i></span>
                Kanban Board
            </div>

            <div class="sidebar-divider"></div>
            <span class="sidebar-section-label">By Status</span>

            <div class="nav-item" data-page="pending">
                <span class="nav-icon"><i class="fas fa-clock"></i></span>
                Pending
                <span class="badge" id="badge-pending">0</span>
            </div>

            <div class="nav-item" data-page="accepted">
                <span class="nav-icon"><i class="fas fa-check-circle"></i></span>
                Accepted
                <span class="badge" id="badge-accepted">0</span>
            </div>

            <div class="nav-item" data-page="resolved">
                <span class="nav-icon"><i class="fas fa-check-double"></i></span>
                Resolved
                <span class="badge" id="badge-resolved">0</span>
            </div>

            <div class="nav-item" data-page="rejected">
                <span class="nav-icon"><i class="fas fa-times-circle"></i></span>
                Rejected
                <span class="badge" id="badge-rejected">0</span>
            </div>

            <div class="sidebar-bottom">
                <button class="btn-create" id="btn-create">
                    <i class="fas fa-plus"></i> New Ticket
                </button>
            </div>
        </div>
    `;

    // navigation
    container.querySelectorAll('.nav-item').forEach(el => {
        el.addEventListener('click', () => navigate(el.dataset.page));
    });

    // create button
    document.getElementById('btn-create').addEventListener('click', openCreateModal);
}

export function setActiveNav(page) {
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.toggle('active', el.dataset.page === page);
    });
}