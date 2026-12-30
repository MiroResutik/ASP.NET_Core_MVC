var dataTable;

$(document).ready(function () {
    var url = window.location.search;
    if (url.includes("pending")) {
    // Handle approved message
        loadDataTable("pending");
    } else if (url.includes("approved")) {
        // Handle approved message
        loadDataTable("approved");
    } else if (url.includes("processing")) {
        // Handle processing message
        loadDataTable("processing");
    } else if (url.includes("shipped")) {
        // Handle shipped message
        loadDataTable("shipped");
    } else if (url.includes("cancelled")) {
        // Handle cancelled message
        loadDataTable("cancelled");
    } else if (url.includes("refunded")) {
        // Handle refunded message
        loadDataTable("refunded");
    } else if (url.includes("completed")) {
        // Handle completed message
        loadDataTable("completed");
    } else {
        loadDataTable("all");
    }
})

function loadDataTable(status) {
    dataTable = $('#tblData').DataTable({

        ajax: '/order/getall?status=' + status,

        autoWidth: false,

        columns: [

            // ID
            {
                data: 'id',
                width: '6%',
                className: 'text-muted fw-semibold'
            },

            // Customer Name
            {
                data: 'name',
                width: '15%',
                render: function (data) {
                    if (!data) {
                        return '<span class="text-muted">N/A</span>';
                    }

                    return `
                        <div class="d-flex align-items-center gap-2">
                            <div class="order-user-icon">
                                <i class="bi bi-person"></i>
                            </div>
                            <span class="fw-semibold">${data}</span>
                        </div>
                    `;
                }
            },

            // Phone
            {
                data: 'phoneNumber',
                width: '13%',
                render: function (data) {
                    if (!data) {
                        return '<span class="text-muted">N/A</span>';
                    }

                    return `
                        <span class="text-secondary">
                            <i class="me-1"></i>
                            ${data}
                        </span>
                    `;
                }
            },

            // Email
            {
                data: 'applicationUser.email',
                width: '20%',
                render: function (data) {
                    if (!data) {
                        return '<span class="text-muted">No email</span>';
                    }

                    return `
                        <div class="d-flex align-items-center gap-2">
                            <i class="bi bi-envelope text-primary"></i>
                            <span>${data}</span>
                        </div>
                    `;
                }
            },

            // Order Date
            {
                data: 'orderDate',
                width: '16%',
                render: function (data) {

                    if (!data) {
                        return '';
                    }

                    var date = new Date(data);

                    if (isNaN(date.getTime())) {
                        return data;
                    }

                    return `
                        <div>
                            <div class="fw-semibold text-dark">
                                ${date.toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                    })}
                            </div>

                            <small class="text-muted">
                                <i class="bi bi-clock me-1"></i>
                                ${date.toLocaleTimeString('en-GB', {
                        hour: '2-digit',
                        minute: '2-digit'
                    })}
                            </small>
                        </div>
                    `;
                }
            },

            // Status
            {
                data: 'orderStatus',
                width: '12%',
                render: function (data) {

                    var bg = '#f1f5f9';
                    var fg = '#475569';
                    var icon = 'bi-question-circle';

                    if (data === 'Pending') {
                        bg = '#fef3c7';
                        fg = '#b45309';
                        icon = 'bi-hourglass-split';
                    }
                    else if (data === 'Approved') {
                        bg = '#d1fae5';
                        fg = '#047857';
                        icon = 'bi-check-circle';
                    }
                    else if (data === 'Processing') {
                        bg = '#dbeafe';
                        fg = '#1d4ed8';
                        icon = 'bi-gear';
                    }
                    else if (data === 'Shipped') {
                        bg = '#e0e7ff';
                        fg = '#4338ca';
                        icon = 'bi-truck';
                    }
                    else if (data === 'Cancelled') {
                        bg = '#ffe4e6';
                        fg = '#be123c';
                        icon = 'bi-x-circle';
                    }
                    else if (data === 'Refunded') {
                        bg = '#ffedd5';
                        fg = '#c2410c';
                        icon = 'bi-arrow-counterclockwise';
                    }

                    return `
                        <span class="order-status-badge"
                              style="
                                  background:${bg};
                                  color:${fg};
                              ">
                            <i class="bi ${icon}"></i>
                            ${data}
                        </span>
                    `;
                }
            },

            // Total
            {
                data: 'orderTotal',
                width: '9%',
                className: 'text-end',
                render: function (data) {

                    if (data == null) {
                        return '£0.00';
                    }

                    return `
                        <span class="fw-bold text-dark">
                            £${Number(data).toFixed(2)}
                        </span>
                    `;
                }
            },

            // Actions
            {
                data: 'id',
                width: '9%',
                className: 'text-end',
                orderable: false,
                render: function (data) {

                    return `
                        <div class="d-flex justify-content-end">

                            <a href="/order/details?orderId=${data}"
                               class="btn btn-sm btn-outline-primary order-details-btn"
                               title="View order details">

                                <i class="bi bi-eye me-1"></i>
                                Details

                            </a>

                        </div>
                    `;
                }
            }

        ],

        columnDefs: [
            {
                targets: '_all',
                className: 'align-middle'
            }
        ]
    });
}
