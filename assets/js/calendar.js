document.addEventListener('DOMContentLoaded', () => {
    const calendarEl = document.getElementById('calendar');
    const fromInput = document.getElementById('calendarFrom');
    const toInput = document.getElementById('calendarTo');
    const filterButton = document.getElementById('calendarFilter');

    const calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        initialDate: '1996-01-01',
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        height: 'auto',
        themeSystem: 'standard',
        navLinks: true,
        businessHours: false,
        weekNumbers: true,
        weekends: true,
        nowIndicator: true,
        eventDisplay: 'block',
        events: fetchCalendarEvents,
        eventDidMount: info => {
            info.el.style.backgroundColor = '#4f46e5';
            info.el.style.borderColor = '#4338ca';
            info.el.style.color = '#ffffff';
        },
        eventClick: info => {
            const event = info.event;
            const modal = document.getElementById('eventModal');
            document.getElementById('modalTitle').textContent = `Order #${event.id}`;
            document.getElementById('modalCustomer').textContent = event.extendedProps.customer;
            document.getElementById('modalDate').textContent = event.startStr;
            document.getElementById('modalTotal').textContent = `$${event.extendedProps.total_value.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            modal.classList.add('active');
        },
        eventSourceFailure: () => {
            alert('Unable to load calendar events. Please check the API connection.');
        }
    });

    calendar.render();

    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('eventModal');
    modalClose.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });
    modalOverlay.addEventListener('click', event => {
        if (event.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });

    filterButton.addEventListener('click', () => {
        const fromDate = fromInput.value;
        const toDate = toInput.value;

        if (!fromDate || !toDate) {
            alert('Please select both a from and to date.');
            return;
        }

        if (fromDate > toDate) {
            alert('The from date cannot be later than the to date.');
            return;
        }

        calendar.gotoDate(fromDate);
        calendar.refetchEvents();
    });

    function fetchCalendarEvents(info, successCallback, failureCallback) {
        const fromDate = fromInput.value || '1996-01-01';
        const toDate = toInput.value || '1998-12-31';

        fetch('api/calendar_orders.php')
            .then(res => {
                const cacheStatus = res.headers.get('X-Cache');
                const statusEl = document.getElementById('cacheStatus');
                if (statusEl) {
                    if (cacheStatus === 'HIT') {
                        statusEl.textContent = 'Cached Data';
                        statusEl.className = 'cache-status hit';
                    } else {
                        statusEl.textContent = 'Fresh Data';
                        statusEl.className = 'cache-status miss';
                    }
                }

                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(events => {
                const filtered = events.filter(event => {
                    return event.start >= fromDate && event.start <= toDate;
                });
                successCallback(filtered);
            })
            .catch(error => {
                console.error('Calendar event load failed:', error);
                failureCallback(error);
            });
    }
});
