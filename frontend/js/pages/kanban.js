import { getTickets, updateTicketStatus } from '../services/api.js';
import { updateSidebarCounts } from '../components/sidebar.js';
import { openTicketDetail } from '../components/ticketDetail.js';
import { formatDate, truncate } from '../utils/helpers.js';

const STATUSES = ['pending', 'accepted', 'resolved', 'rejected'];

const COLUMN_CONFIG = {
    pending:  { label: 'Pending',  icon: 'fa-clock' },
    accepted: { label: 'Accepted', icon: 'fa-check-circle' },
    resolved: { label: 'Resolved', icon: 'fa-check-double' },
    rejected: { label: 'Rejected', icon: 'fa-times-circle' },
};

export async function renderKanban(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Kanban Board</h1>
            <p class="page-subtitle">Click a card to view details • Change status via dropdown</p>
        </div>
        <div class="kanban-board" id="kanban-board">
            <div class="loading"><i class="fas fa-spinner fa-spin"></i> Loading tickets...</div>
        </div>
    `;

    await loadBoard(container);
}

async function loadBoard(container) {
    try {
        const tickets = await getTickets();

        // group tickets into status categories
        const grouped = { pending: [], accepted: [], resolved: [], rejected: [] };
        tickets.forEach(t => { if (grouped[t.status]) grouped[t.status].push(t); });

        // update total counts displayed in the sidebar
        const counts = {};
        STATUSES.forEach(s => counts[s] = grouped[s].length);
        updateSidebarCounts(counts);

        // render board columns
        const board = document.getElementById('kanban-board');
        board.innerHTML = STATUSES.map(status => `
            <div class="kanban-column">
                <div class="kanban-column-header">
                    <div class="kanban-column-title">
                        <div class="kanban-dot ${status}"></div>
                        ${COLUMN_CONFIG[status].label}
                    </div>
                    <span class="kanban-count">${grouped[status].length}</span>
                </div>
                <div class="kanban-cards" id="col-${status}">
                    ${grouped[status].length === 0
                        ? `<div class="empty-state"><i class="fas fa-inbox"></i><p>No tickets</p></div>`
                        : grouped[status].map(t => renderCard(t)).join('')
                    }
                </div>
            </div>
        `).join('');

        // Event1 - Click card to open detail modal
        board.querySelectorAll('.ticket-card').forEach(card => {
            const id = card.dataset.id;
            const ticket = tickets.find(t => t._id === id);
            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('status-select')) return;
                openTicketDetail(ticket, () => loadBoard(container));
            });
        });

        // Event2 - Handle quick status change via dropdown
        board.querySelectorAll('.status-select').forEach(sel => {
            sel.addEventListener('change', async (e) => {
                e.stopPropagation();
                try {
                    await updateTicketStatus(e.target.dataset.id, e.target.value);
                    await loadBoard(container);
                } catch (err) {
                    alert('Failed: ' + err.message);
                }
            });
        });

    } catch (err) {
        document.getElementById('kanban-board').innerHTML =
            `<p style="color:#ef4444">Failed to load: ${err.message}</p>`;
    }
}

function renderCard(ticket) {
    const id = ticket._id.slice(-6).toUpperCase();
    return `
        <div class="ticket-card" data-id="${ticket._id}">
            <div class="ticket-card-id">#${id}</div>
            <div class="ticket-card-title">${truncate(ticket.title, 60)}</div>
            <div class="ticket-card-contact">
                <i class="fas fa-user" style="font-size:0.65rem"></i>
                ${ticket.contact}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:10px;">
                <div class="ticket-card-time">${formatDate(ticket.updatedAt)}</div>
                <select class="status-select" data-id="${ticket._id}" style="
                    background: var(--bg);
                    border: 1px solid var(--border);
                    color: var(--text-muted);
                    padding: 3px 6px;
                    border-radius: 4px;
                    font-size: 0.7rem;
                    font-family: var(--font-mono);
                    cursor: pointer;
                ">
                    <option value="pending"  ${ticket.status === 'pending'  ? 'selected' : ''}>Pending</option>
                    <option value="accepted" ${ticket.status === 'accepted' ? 'selected' : ''}>Accepted</option>
                    <option value="resolved" ${ticket.status === 'resolved' ? 'selected' : ''}>Resolved</option>
                    <option value="rejected" ${ticket.status === 'rejected' ? 'selected' : ''}>Rejected</option>
                </select>
            </div>
        </div>
    `;
}