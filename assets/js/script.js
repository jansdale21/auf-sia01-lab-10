
const chartColors = {
    revenue: {
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2
    },
    bestSelling: {
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 2
    },
    productRevenue: {
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 2
    },
    topCustomers: {
        backgroundColor: 'rgba(255, 205, 86, 0.6)',
        borderColor: 'rgba(255, 205, 86, 1)',
        borderWidth: 2
    }
};

const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        },
        tooltip: {
            backgroundColor: 'rgba(0,0,0,0.8)',
            titleColor: 'white',
            bodyColor: 'white',
            cornerRadius: 8,
            displayColors: false
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            grid: {
                color: 'rgba(0,0,0,0.1)'
            },
            ticks: {
                callback: function(value) {
                    if (value >= 1000000) {
                        return '$' + (value / 1000000).toFixed(1) + 'M';
                    } else if (value >= 1000) {
                        return '$' + (value / 1000).toFixed(1) + 'K';
                    }
                    return '$' + value;
                }
            }
        },
        x: {
            grid: {
                display: false
            }
        }
    }
};

function setLoading(chartId, isLoading) {
    const loadingEl = document.getElementById(chartId + 'Loading');
    if (loadingEl) {
        if (isLoading) {
            loadingEl.classList.remove('hidden');
        } else {
            loadingEl.classList.add('hidden');
        }
    }
}

function createChart(elementId, config) {
    const canvas = document.getElementById(elementId);
    if (!canvas) {
        console.error(`Canvas element ${elementId} not found`);
        return null;
    }

    try {
        return new Chart(canvas, config);
    } catch (error) {
        console.error(`Error creating chart ${elementId}:`, error);
        return null;
    }
}

setLoading('revenue', true);
fetch("api/total_revenue.php")
  .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
  })
  .then(data => {
        createChart("revenueChart", {
            type: 'bar',
            data: {
                labels: data.map(d => d.year),
                datasets: [{
                    label: 'Total Revenue',
                    data: data.map(d => parseFloat(d.total_revenue)),
                    ...chartColors.revenue
                }]
            },
            options: commonOptions
        });
        setLoading('revenue', false);
    })
  .catch(err => {
      console.error('Error loading revenue chart:', err);
      setLoading('revenue', false);
      const loadingEl = document.getElementById('revenueLoading');
      if (loadingEl) {
          loadingEl.textContent = 'Error loading data';
          loadingEl.style.color = '#e53e3e';
      }
  });

setLoading('revenueByMonth', true);
fetch("api/revenue_by_month.php")
    .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    })
    .then(data => {
        createChart("revenueByMonthChart", {
            type: 'bar',
            data: {
                labels: data.map(d => d.month),
                datasets: [{
                    label: "Revenue",
                    data: data.map(d => parseFloat(d.revenue)),
                    ...chartColors.bestSelling
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    ...commonOptions.scales,
                    y: {
                        ...commonOptions.scales.y,
                        ticks: {
                            callback: function(value) {
                                if (value >= 1000000) {
                                    return '$' + (value / 1000000).toFixed(1) + 'M';
                                } else if (value >= 1000) {
                                    return '$' + (value / 1000).toFixed(1) + 'K';
                                }
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
        setLoading('revenueByMonth', false);
    })
    .catch(err => {
        console.error('Error loading revenue by month chart:', err);
        setLoading('revenueByMonth', false);
        const loadingEl = document.getElementById('revenueByMonthLoading');
        if (loadingEl) {
            loadingEl.textContent = 'Error loading data';
            loadingEl.style.color = '#e53e3e';
        }
    });

setLoading('productRevenue', true);
fetch("api/revenue_by_product.php")
    .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    })
    .then(data => {
        createChart("productRevenueChart", {
            type: 'bar',
            data: {
                labels: data.map(d => d.ProductName.length > 20 ? d.ProductName.substring(0, 20) + '...' : d.ProductName),
                datasets: [{
                    label: "Revenue",
                    data: data.map(d => parseFloat(d.revenue)),
                    ...chartColors.productRevenue
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        cornerRadius: 8,
                        displayColors: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                if (value >= 1000000) {
                                    return '$' + (value / 1000000).toFixed(1) + 'M';
                                } else if (value >= 1000) {
                                    return '$' + (value / 1000).toFixed(1) + 'K';
                                }
                                return '$' + value.toLocaleString();
                            }
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            font: {
                                size: 9 
                            },
                            maxTicksLimit: 50 
                        }
                    }
                }
            }
        });
        setLoading('productRevenue', false);
    })
    .catch(err => {
        console.error('Error loading product revenue chart:', err);
        setLoading('productRevenue', false);
        const loadingEl = document.getElementById('productRevenueLoading');
        if (loadingEl) {
            loadingEl.textContent = 'Error loading data';
            loadingEl.style.color = '#e53e3e';
        }
    });

setLoading('topCustomers', true);
fetch("api/top_customers.php")
    .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    })
    .then(data => {
        createChart("topCustomersChart", {
            type: 'bar',
            data: {
                labels: data.map(d => d.CompanyName.length > 20 ? d.CompanyName.substring(0, 20) + '...' : d.CompanyName),
                datasets: [{
                    label: "Total Spent",
                    data: data.map(d => parseFloat(d.total_spent)),
                    ...chartColors.topCustomers
                }]
            },
            options: commonOptions
        });
        setLoading('topCustomers', false);
    })
    .catch(err => {
        console.error('Error loading top customers chart:', err);
        setLoading('topCustomers', false);
        const loadingEl = document.getElementById('topCustomersLoading');
        if (loadingEl) {
            loadingEl.textContent = 'Error loading data';
            loadingEl.style.color = '#e53e3e';
        }
    });
