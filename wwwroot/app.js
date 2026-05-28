const API_URL = "/api/Books";

$(document).ready(function () {
    loadBooks();

    $("#btnAdd").click(addBook);
    $("#btnUpdate").click(updateBook);
    $("#btnReset").click(resetForm);
});

// Load danh sách
function loadBooks() {
    $.ajax({
        url: API_URL,
        type: "GET",
        success: function (data) {
            const tbody = $("#bookTable");
            tbody.empty();
            data.forEach(b => {
                tbody.append(`
                    <tr>
                        <td>${b.id}</td>
                        <td>${b.title}</td>
                        <td>${b.author}</td>
                        <td>${b.price.toLocaleString('vi-VN')}</td>
                        <td class="text-center table-actions">
                            <button class="btn btn-warning btn-sm" onclick="editBook(${b.id})">
                                <i class="bi bi-pencil"></i> Sửa
                            </button>
                            <button class="btn btn-danger btn-sm" onclick="deleteBook(${b.id})">
                                <i class="bi bi-trash"></i> Xóa
                            </button>
                        </td>
                    </tr>
                `);
            });
            $("#totalBooks").text(data.length);
        },
        error: function () {
            Swal.fire('Lỗi', 'Không lấy được danh sách sách', 'error');
        }
    });
}

// Thêm
function addBook() {
    const book = getFormData();
    if (!validate(book)) return;

    $.ajax({
        url: API_URL,
        type: "POST",
        contentType: "application/json",
        data: JSON.stringify(book),
        success: function () {
            Swal.fire({ icon: 'success', title: 'Thêm sách thành công', toast: true, position: 'top-end', showConfirmButton: false, timer: 1800 });
            resetForm();
            loadBooks();
        },
        error: function (xhr) {
            showError(xhr, 'Thêm sách thất bại');
        }
    });
}

// Lấy thông tin sách lên form
function editBook(id) {
    $.ajax({
        url: `${API_URL}/${id}`,
        type: "GET",
        success: function (b) {
            $("#bookId").val(b.id);
            $("#bookTitle").val(b.title);
            $("#bookAuthor").val(b.author);
            $("#bookPrice").val(b.price);
        },
        error: function () {
            Swal.fire('Lỗi', 'Không tìm thấy sách', 'error');
        }
    });
}

// Cập nhật
function updateBook() {
    const id = parseInt($("#bookId").val());
    if (id <= 0) {
        Swal.fire('Chưa chọn sách', 'Vui lòng bấm nút Sửa ở dòng cần cập nhật', 'warning');
        return;
    }

    const book = getFormData();
    book.id = id;
    if (!validate(book)) return;

    $.ajax({
        url: `${API_URL}/${id}`,
        type: "PUT",
        contentType: "application/json",
        data: JSON.stringify(book),
        success: function () {
            Swal.fire({ icon: 'success', title: 'Cập nhật thành công', toast: true, position: 'top-end', showConfirmButton: false, timer: 1800 });
            resetForm();
            loadBooks();
        },
        error: function (xhr) {
            showError(xhr, 'Cập nhật thất bại');
        }
    });
}

// Xóa
function deleteBook(id) {
    Swal.fire({
        title: 'Xóa sách?',
        text: 'Sách sẽ bị xóa vĩnh viễn.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Xóa',
        cancelButtonText: 'Hủy',
        confirmButtonColor: '#dc3545'
    }).then(result => {
        if (!result.isConfirmed) return;
        $.ajax({
            url: `${API_URL}/${id}`,
            type: "DELETE",
            success: function () {
                Swal.fire({ icon: 'success', title: 'Đã xóa', toast: true, position: 'top-end', showConfirmButton: false, timer: 1500 });
                loadBooks();
            },
            error: function () {
                Swal.fire('Lỗi', 'Xóa thất bại', 'error');
            }
        });
    });
}

// Reset form
function resetForm() {
    $("#bookId").val(0);
    $("#bookTitle").val("");
    $("#bookAuthor").val("");
    $("#bookPrice").val("");
}

// Lấy dữ liệu từ form
function getFormData() {
    return {
        id: parseInt($("#bookId").val()) || 0,
        title: $("#bookTitle").val().trim(),
        author: $("#bookAuthor").val().trim(),
        price: parseFloat($("#bookPrice").val()) || 0
    };
}

// Validate
function validate(book) {
    if (!book.title) { Swal.fire('Thiếu dữ liệu', 'Vui lòng nhập tên sách', 'warning'); return false; }
    if (!book.author) { Swal.fire('Thiếu dữ liệu', 'Vui lòng nhập tác giả', 'warning'); return false; }
    if (book.price <= 0) { Swal.fire('Sai dữ liệu', 'Giá sách phải lớn hơn 0', 'warning'); return false; }
    return true;
}

// Hiển thị lỗi validation từ API
function showError(xhr, defaultMsg) {
    let msg = defaultMsg;
    if (xhr.responseJSON && xhr.responseJSON.errors) {
        const errs = xhr.responseJSON.errors;
        msg = Object.values(errs).flat().join('<br>');
    } else if (xhr.responseJSON && xhr.responseJSON.message) {
        msg = xhr.responseJSON.message;
    }
    Swal.fire({ icon: 'error', title: 'Lỗi', html: msg });
}
