
// Chart colors - Chart.js default palette in hex format
const chartColors = ['#FF6384', '#FF9F40', '#FFCD56', '#4BC0C0', '#36A2EB', '#9966FF', '#C9CBCF'];

// Status-specific colors for order status chart
const statusColorMap = {
    'Pending': '#FFCD56',      // Yellow
    'Approved': '#4BC0C0',     // Teal
    'Processing': '#36A2EB',   // Blue
    'Shipped': '#9966FF',      // Purple
    'Cancelled': '#FF6384',    // Pink/Red
    'Refunded': '#FF9F40',     // Orange
    'Unknown': '#C9CBCF'       // Gray
};

$.getJSON('/Dashboard/GetChartData', function (data) {

    // Get revenue chart data and render the chart
    new Chart(document.getElementById('revenueChart'), {
        type: 'line',
        data: {
            labels: data.monthlyRevenue.map(r => r.label),

            datasets: [{
                label: 'Revenue',

                data: data.monthlyRevenue.map(r => r.revenue),

                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.10)',

                borderWidth: 3,

                fill: true,

                tension: 0.35,

                pointRadius: 4,
                pointHoverRadius: 7,

                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#2563eb',
                pointBorderWidth: 2
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: 'index'
            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: '#0f172a',

                    titleColor: '#ffffff',
                    bodyColor: '#bfdbfe',

                    borderColor: '#3b82f6',
                    borderWidth: 1,

                    padding: 12,

                    displayColors: false,

                    callbacks: {
                        label: function (context) {

                            return 'Revenue: £' +
                                context.parsed.y.toLocaleString(
                                    'en-GB',
                                    {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    }
                                );
                        }
                    }
                }
            },

            scales: {

                x: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: '#64748b'
                    }
                },

                y: {

                    beginAtZero: true,

                    ticks: {
                        color: '#64748b',

                        callback: function (value) {
                            return '£' + value.toLocaleString('en-GB');
                        }
                    },

                    grid: {
                        color: 'rgba(148, 163, 184, 0.15)'
                    }
                }
            }
        }
    });


    // Get orders chart data and render the chart
    new Chart(document.getElementById('ordersChart'), {
        type: 'bar',
        data: {
            labels: data.monthlyOrders.map(r => r.label),
            datasets: [{
                label: 'Orders',
                data: data.monthlyOrders.map(r => r.count),

                backgroundColor: 'rgba(37, 99, 235, 0.75)',
                borderColor: '#2563eb',
                borderWidth: 1,

                borderRadius: 6,
                borderSkipped: false,

                hoverBackgroundColor: '#1e40af',

                maxBarThickness: 38
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: 'index'
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: '#0f172a',
                    titleColor: '#ffffff',
                    bodyColor: '#dbeafe',
                    borderColor: '#2563eb',
                    borderWidth: 1,

                    padding: 12,
                    displayColors: false,

                    callbacks: {
                        label: function (context) {
                            return 'Orders: ' + context.parsed.y;
                        }
                    }
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: '#64748b',
                        font: {
                            size: 11
                        }
                    },

                    border: {
                        display: false
                    }
                },

                y: {
                    beginAtZero: true,

                    grid: {
                        color: 'rgba(148, 163, 184, 0.15)',
                        drawBorder: false
                    },

                    ticks: {
                        color: '#64748b',
                        font: {
                            size: 11
                        },

                        precision: 0
                    },

                    border: {
                        display: false
                    }
                }
            }
        }
    });

    // Get categories chart data and render the chart
    new Chart(document.getElementById('categoryChart'), {
        type: 'bar',

        data: {
            labels: data.productsPerCategory.map(r => r.category),

            datasets: [{
                label: 'Products',
                data: data.productsPerCategory.map(r => r.count),

                backgroundColor: 'rgba(37, 99, 235, 0.75)',
                borderColor: '#2563eb',
                borderWidth: 1,

                borderRadius: 6,
                borderSkipped: false,

                hoverBackgroundColor: '#1e40af',

                maxBarThickness: 32
            }]
        },

        options: {
            indexAxis: 'y',

            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: 'index'
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    backgroundColor: '#0f172a',
                    titleColor: '#ffffff',
                    bodyColor: '#dbeafe',
                    borderColor: '#2563eb',
                    borderWidth: 1,

                    padding: 12,
                    displayColors: false,

                    callbacks: {
                        label: function (context) {
                            return 'Products: ' + context.parsed.x;
                        }
                    }
                }
            },

            scales: {
                x: {
                    beginAtZero: true,

                    grid: {
                        color: 'rgba(148, 163, 184, 0.15)',
                        drawBorder: false
                    },

                    ticks: {
                        color: '#64748b',
                        font: {
                            size: 11
                        },

                        precision: 0
                    },

                    border: {
                        display: false
                    }
                },

                y: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: '#334155',
                        font: {
                            size: 11,
                            weight: '500'
                        }
                    },

                    border: {
                        display: false
                    }
                }
            }
        }
    });
    // Get status chart data and render the chart
    new Chart(document.getElementById('statusChart'), {
        type: 'doughnut',

        data: {
            labels: data.statusBreakdown.map(r => r.status),

            datasets: [{
                label: 'Order Status',

                data: data.statusBreakdown.map(r => r.count),

                backgroundColor: data.statusBreakdown.map(r =>
                    statusColorMap[r.status] || statusColorMap['Unknown']
                ),

                borderColor: '#ffffff',
                borderWidth: 3,

                hoverOffset: 8
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            cutout: '68%',

            plugins: {
                legend: {
                    position: 'bottom',

                    labels: {
                        color: '#475569',
                        padding: 18,

                        usePointStyle: true,
                        pointStyle: 'circle',

                        font: {
                            size: 11,
                            weight: '500'
                        }
                    }
                },

                tooltip: {
                    backgroundColor: '#0f172a',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',

                    borderColor: '#2563eb',
                    borderWidth: 1,

                    padding: 12,

                    callbacks: {
                        label: function (context) {

                            const total = context.dataset.data.reduce(
                                (sum, value) => sum + value,
                                0
                            );

                            const value = context.parsed;

                            const percentage = total > 0
                                ? ((value / total) * 100).toFixed(1)
                                : 0;

                            return ` ${value} orders (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
})


