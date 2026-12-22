export function formatReadableDate(dateInput){
    if(!dateInput) return '';

    const date = typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput) ? new Date(`${dateInput}T00:00:00`) : new Date(dateInput);

    if(Number.isNaN(date.getTime())) return '';

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    }).format(date);
}

export function isOverDue(dateStr){
    if(!dateStr) return false;

    const due = new Date(`${dateStr}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return due < today;
}