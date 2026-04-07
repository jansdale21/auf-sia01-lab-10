<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Northwind Dashboard</title>
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="assets/css/styles.css">
    </head>
    <body>
        <div class="dashboard-container">
            <header class="dashboard-header">
                <h1>Northwind Analytics Dashboard</h1>
                <p class="subtitle">Explore summary charts and switch to the orders calendar for detailed event tracking.</p>
                <p><a class="action-link" href="calendar.php">View Orders Calendar</a></p>
            </header>

            <div class="charts-grid">
                <div class="chart-card">
                    <div class="chart-header">
                        <h2>Revenue Trends</h2>
                        <div class="loading" id="revenueLoading">Loading...</div>
                    </div>
                    <div class="chart-container">
                        <canvas id="revenueChart"></canvas>
                    </div>
                </div>

                <div class="chart-card">
                    <div class="chart-header">
                        <h2>Revenue by Month</h2>
                        <div class="loading" id="revenueByMonthLoading">Loading...</div>
                    </div>
                    <div class="chart-container">
                        <canvas id="revenueByMonthChart"></canvas>
                    </div>
                </div>

                <div class="chart-card">
                    <div class="chart-header">
                        <h2>Product Revenue</h2>
                        <div class="loading" id="productRevenueLoading">Loading...</div>
                    </div>
                    <div class="chart-container">
                        <canvas id="productRevenueChart"></canvas>
                    </div>
                </div>

                <div class="chart-card">
                    <div class="chart-header">
                        <h2>Top Customers</h2>
                        <div class="loading" id="topCustomersLoading">Loading...</div>
                    </div>
                    <div class="chart-container">
                        <canvas id="topCustomersChart"></canvas>
                    </div>
                </div>
            </div>
        </div>

        <script src="assets/js/script.js"></script>
    </body>
</html>