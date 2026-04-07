<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Northwind Orders Calendar</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/styles.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/fullcalendar@6.1.8/main.min.css">
</head>
<body>
    <div class="calendar-page">
        <header>
            <div>
                <h1>Orders Calendar</h1>
                <p style="opacity:0.85; margin-top:8px; max-width:680px;">View every order as a calendar event using the customer name and total order value.</p>
            </div>
            <div class="page-actions">
                <a href="index.php">Back to Dashboard</a>
            </div>
        </header>

        <div class="calendar-controls">
            <label>
                From
                <input id="calendarFrom" type="date" value="1996-01-01" min="1996-01-01" max="1998-12-31">
            </label>
            <label>
                To
                <input id="calendarTo" type="date" value="1998-12-31" min="1996-01-01" max="1998-12-31">
            </label>
            <button id="calendarFilter">Show Orders</button>
            <div id="cacheStatus" class="cache-status">Loading...</div>
        </div>
        <div id="calendar-wrapper">
            <div id="calendar"></div>
        </div>

        <div class="modal-overlay" id="eventModal">
            <div class="modal">
                <h3 id="modalTitle">Order Details</h3>
                <p><strong>Customer:</strong> <span id="modalCustomer"></span></p>
                <p><strong>Order Date:</strong> <span id="modalDate"></span></p>
                <p><strong>Total Value:</strong> <span id="modalTotal"></span></p>
                <button class="modal-close" id="modalClose">Close</button>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/fullcalendar@6.1.8/index.global.min.js"></script>
    <script src="assets/js/calendar.js"></script>
</body>
</html>
