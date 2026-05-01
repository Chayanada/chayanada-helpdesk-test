import { updateTicketStatus } from '../services/api.js';
import { formatDate } from '../utils/helpers.js';

const STATUS_CONFIG = {
    pending:  { color: 'var(--pending)',  label: 'Pending' },
    accepted: { color: 'var(--accepted)', label: 'Accepted' },
    resolved: { color: 'var(--resolved)', label: 'Resolved' },
    rejected: { color: 'var(--rejected)', label: 'Rejected' },
};

export function openTicketDetail(ticket, onStatusChange) {
    const overlay = document.getElementById('modal-overlay');
    const container = document.getElementById('modal-container');

    // generate a short ID for display (last 6 characters)
    const id = ticket._id.slice(-6).toUpperCase();
    const cfg = STATUS_CONFIG[ticket.status];

    // render the detail modal content
    container.innerHTML = `
        <div class="modal" style="width: 540px;">
            <div class="modal-header">
                <div style="display:flex; align-items:center; gap:10px;">
                    <span class="font-mono text-muted" style="font-size:0.8rem">#${id}</span>
                    <span class="status-badge ${ticket.status}">${cfg.label}</span>
                </div>
                <button class="modal-close" id="detail-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <!-- Title -->
            <h2 style="font-size:1.1rem; font-weight:600; margin-bottom:16px; line-height:1.4;">
                ${ticket.title}
            </h2>

            <!-- Description -->
            <div style="margin-bottom:20px;">
                <div class="form-label" style="margin-bottom:6px;">
                    <i class="fas fa-align-left" style="margin-right:5px; opacity:0.5;"></i>
                    Description
                </div>
                <div style="
                    background: var(--bg-3);
                    border: 1px solid var(--border);
                    border-radius: var(--radius-sm);
                    padding: 12px 14px;
                    font-size: 0.875rem;
                    line-height: 1.6;
                    color: var(--text);
                    white-space: pre-wrap;
                ">${ticket.description}</div>
            </div>

            <!-- Contact -->
            <div style="margin-bottom:20px;">
                <div class="form-label" style="margin-bottom:6px;">
                    <i class="fas fa-user" style="margin-right:5px; opacity:0.5;"></i>
                    Contact
                </div>
                <div style="font-size:0.875rem;">${ticket.contact}</div>
            </div>

            <!-- Timestamps -->
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;">
                <div>
                    <div class="form-label" style="margin-bottom:4px;">
                        <i class="fas fa-calendar-plus" style="margin-right:5px; opacity:0.5;"></i>
                        Created
                    </div>
                    <div class="font-mono" style="font-size:0.78rem; color:var(--text-muted);">
                        ${formatDate(ticket.createdAt)}
                    </div>
                </div>
                <div>
                    <div class="form-label" style="margin-bottom:4px;">
                        <i class="fas fa-clock" style="margin-right:5px; opacity:0.5;"></i>
                        Last Updated
                    </div>
                    <div class="font-mono" style="font-size:0.78rem; color:var(--text-muted);">
                        ${formatDate(ticket.updatedAt)}
                    </div>
                </div>
            </div>

            <!-- Change Status -->
            <div style="
                border-top: 1px solid var(--border);
                padding-top: 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;
            ">
                <span style="font-size:0.85rem; color:var(--text-muted);">Change Status</span>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    ${['pending','accepted','resolved','rejected'].map(s => `
                        <button class="btn ${s === ticket.status ? 'btn-primary' : 'btn-ghost'} status-btn"
                            data-status="${s}"
                            style="padding: 6px 12px; font-size:0.78rem; ${s === ticket.status ? `background:${STATUS_CONFIG[s].color}; border-color:${STATUS_CONFIG[s].color};` : ''}"
                        >${STATUS_CONFIG[s].label}</button>
                    `).join('')}
                </div>
            </div>

            <div id="detail-error" style="color:#ef4444; font-size:0.8rem; margin-top:8px; display:none;"></div>
        </div>
    `;

    overlay.classList.remove('hidden');

    // close
    document.getElementById('detail-close').addEventListener('click', closeDetailModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeDetailModal(); });

    // status buttons
    container.querySelectorAll('.status-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const newStatus = btn.dataset.status;
            if (newStatus === ticket.status) return;

            try {
                await updateTicketStatus(ticket._id, newStatus);
                closeDetailModal();
                if (onStatusChange) onStatusChange();
            } catch (err) {
                document.getElementById('detail-error').textContent = err.message;
                document.getElementById('detail-error').style.display = 'block';
            }
        });
    });
}

// close the detail modal and reset state
export function closeDetailModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('modal-container').innerHTML = '';
}