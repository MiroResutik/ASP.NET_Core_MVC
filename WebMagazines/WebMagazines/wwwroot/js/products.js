var productDataTable;

$(document).ready(function () {
    loadDataTable();
})
function loadDataTable() {
    productDataTable = $('#tblData').DataTable({
        ajax: '/product/getallproducts',

        autoWidth: false,

        columns: [

            // Product Image
            {
                data: 'imageUrl',
                width: '8%',
                orderable: false,
                render: function (data) {

                    if (!data) {
                        return `
                            <div class="product-image-placeholder">
                                <i class="bi bi-image"></i>
                            </div>
                        `;
                    }

                    return `
                        <img src="${data}"
                             alt="Product image"
                             class="product-table-image"
                             onerror="this.onerror=null;this.src='/images/placeholder.png';" />
                    `;
                }
            },

            // Product Name
            {
                data: 'name',
                width: '17%',
                render: function (data) {

                    if (!data) {
                        return '<span class="text-muted">N/A</span>';
                    }

                    return `
                        <div class="fw-semibold text-dark">
                            ${data}
                        </div>
                    `;
                }
            },

            // ISBN
            {
                data: 'isbn',
                width: '13%',
                render: function (data) {

                    return data
                        ? `<span class="text-secondary">${data}</span>`
                        : '<span class="text-muted">N/A</span>';
                }
            },

            // Price
            {
                data: 'price',
                width: '10%',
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

            // Author
            {
                data: 'author',
                width: '15%',
                render: function (data) {

                    if (!data) {
                        return '<span class="text-muted">N/A</span>';
                    }

                    return `
                        <div class="d-flex align-items-center gap-2">
                            <i class="bi bi-person text-primary"></i>
                            <span>${data}</span>
                        </div>
                    `;
                }
            },

            // Category
            {
                data: 'category.name',
                width: '14%',
                render: function (data) {

                    if (!data) {
                        return '<span class="text-muted">Uncategorised</span>';
                    }

                    return `
                        <span class="product-category-badge">
                            <i class="bi bi-tag-fill"></i>
                            ${data}
                        </span>
                    `;
                }
            },

            // Actions
            {
                data: 'id',
                width: '23%',
                orderable: false,
                className: 'text-end',
                render: function (data) {

                    return `
                        <div class="d-flex gap-2 justify-content-end">

                            <a href="/product/upsert?id=${data}"
                               class="btn btn-sm btn-outline-primary">

                                <i class="bi bi-pencil-square me-1"></i>
                                Edit

                            </a>

                            <a onclick="Delete('/product/delete/${data}')"
                               class="btn btn-sm btn-outline-danger">

                                <i class="bi bi-trash me-1"></i>
                                Delete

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
function Delete(url) {
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {

            $.ajax({
                url: url,
                type: 'DELETE',
                success: function (data) {
                    productDataTable.ajax.reload();
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your file has been deleted!!!",
                        icon: "success"
                    });
                }
            })
        }
    });
}