import { renderSidebar, setActiveNav } from './components/sidebar.js';
import { renderKanban } from './pages/kanban.js';
import { renderTicketList } from './pages/ticketList.js';
import { openCreateModal } from './components/createModal.js';

const routes = {
    kanban:   (c) => renderKanban(c),
    pending:  (c) => renderTicketList(c, 'pending'),
    accepted: (c) => renderTicketList(c, 'accepted'),
    resolved: (c) => renderTicketList(c, 'resolved'),
    rejected: (c) => renderTicketList(c, 'rejected'),
};

export function navigate(page) {
    const main = document.getElementById('main-content');
    const render = routes[page] || routes.kanban;
    render(main);
    setActiveNav(page);
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderSidebar(document.getElementById('sidebar'));
    navigate('kanban');
});