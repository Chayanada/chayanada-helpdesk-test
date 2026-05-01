const BASE_URL = 'http://localhost:3000';

async function request(method, path, body = null) {
    const options = {
        method,
        headers: { 'Content-Type': 'application/json' },
    };
    if (body) options.body = JSON.stringify(body);

    const res = await fetch(`${BASE_URL}${path}`, options);
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Request failed');
    return data;
}

export const getTickets = (status = '') =>
    request('GET', `/tickets${status ? `?status=${status}` : ''}`);

export const getTicketById = (id) =>
    request('GET', `/tickets/${id}`);

export const createTicket = (body) =>
    request('POST', '/tickets', body);

export const updateTicketStatus = (id, status) =>
    request('PATCH', `/tickets/${id}`, { status });