import { getTickets, updateTicketStatus } from '../services/api.js';
import { openTicketDetail } from '../components/ticketDetail.js';
import { formatDate } from '../utils/helpers.js';

const STATUS_CONFIG = {
    pending:  { label: 'Pending',  color: 'var(--pending)' },
    accepted: { label: 'Accepted', color: 'var(--accepted)' },
    resolved: { label: 'Resolved', color: 'var(--resolved)' },
    rejected: { label: 'Rejected', color: 'var(--rejected)' },
};

export async function renderTicketList(container, filterStatus = '') {
    const config = filterStatus ? STATUS_CONFIG[filterStatus] : null;

    // Render page header and sorting controls
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">
                ${config
                    ? `<span style="color:${config.color}">${config.label}</span> Tickets`
                    : 'All Tickets'
                }
            </h1>
            <p class="page-subtitle">Sorted by latest update</p>
        </div>

        <div class="ticket-list-filters">
            <select class="filter-select" id="sort-select">
                <option value="updatedAt">Sort: Latest Update</option>
                <option value="createdAt">Sort: Created</option>
            </select>
        </div>

        <div id="ticket-list-body">
            <div class="loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>
        </div>
    `;

    const loadTickets = async (sort = 'updatedAt') => {
        const body = document.getElementById('ticket-list-body');
        try {
            let tickets = await getTickets(filterStatus);

            // client-side sorting from date
            tickets.sort((a, b) => new Date(b[sort]) - new Date(a[sort]));

            // empty state
            if (tickets.length === 0) {
                body.innerHTML = `
                    <div class="empty-state" style="padding: 60px">
                        <i class="fas fa-ticket-alt"></i>
                        <p>No ${filterStatus || ''} tickets found</p>
                    </div>`;
                return;
            }

            // render table structure
            body.innerHTML = `
                <table class="ticket-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Contact</th>
                            <th>Status</th>
                            <th>Created</th>
                            <th>Updated</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tickets.map(t => renderRow(t)).join('')}
                    </tbody>
                </table>
            `;

            // Event - Open detail modal on row click (excluding the status dropdown)
            body.querySelectorAll('tr[data-id]').forEach(row => {
                const ticket = tickets.find(t => t._id === row.dataset.id);
                row.addEventListener('click', (e) => {
                    if (e.target.classList.contains('status-select')) return;
                    openTicketDetail(ticket, () => loadTickets(document.getElementById('sort-select').value));
                });
            });

            // Event - Direct status update from the table action column
            body.querySelectorAll('.status-select').forEach(sel => {
                sel.addEventListener('change', async (e) => {
                    const id = e.target.dataset.id;
                    try {
                        await updateTicketStatus(id, e.target.value);
                        await loadTickets(document.getElementById('sort-select').value);
                    } catch (err) {
                        alert('Failed: ' + err.message);
                    }
                });
            });

        } catch (err) {
            body.innerHTML = `<p style="color:#ef4444">Error: ${err.message}</p>`;
        }
    };
    // initial load
    await loadTickets();

    // reload and resort when the sort dropdown value changes
    document.getElementById('sort-select').addEventListener('change', (e) => {
        loadTickets(e.target.value);
    });
}

function renderRow(ticket) {
    const id = ticket._id.slice(-6).toUpperCase();
    return `
        <tr data-id="${ticket._id}" style="cursor:pointer;">
            <td class="font-mono text-muted" style="font-size:0.75rem">#${id}</td>
            <td style="font-weight:500; max-width:220px">${ticket.title}</td>
            <td class="text-muted" style="font-size:0.82rem">${ticket.contact}</td>
            <td><span class="status-badge ${ticket.status}">${ticket.status}</span></td>
            <td class="font-mono text-muted" style="font-size:0.75rem">${formatDate(ticket.createdAt)}</td>
            <td class="font-mono text-muted" style="font-size:0.75rem">${formatDate(ticket.updatedAt)}</td>
            <td>
                <select class="status-select filter-select" data-id="${ticket._id}" style="font-size:0.78rem; padding:4px 8px">
                    <option value="pending"  ${ticket.status==='pending'  ? 'selected':''}>Pending</option>
                    <option value="accepted" ${ticket.status==='accepted' ? 'selected':''}>Accepted</option>
                    <option value="resolved" ${ticket.status==='resolved' ? 'selected':''}>Resolved</option>
                    <option value="rejected" ${ticket.status==='rejected' ? 'selected':''}>Rejected</option>
                </select>
            </td>
        </tr>
    `;
}