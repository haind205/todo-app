// ===== APP.JS - Quản lý công việc =====

const taskInput = document.getElementById('taskInput');
const addBtn    = document.getElementById('addBtn');
const taskList  = document.getElementById('taskList');

// Thêm công việc khi nhấn nút "Thêm"
addBtn.addEventListener('click', addTask);

// Thêm công việc khi nhấn Enter
taskInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskName = taskInput.value.trim();

  // Không thêm nếu input rỗng
  if (!taskName) {
    taskInput.focus();
    return;
  }

  // Tạo phần tử <li> mới
  const li = document.createElement('li');
  li.classList.add('task-item');

  // Tên công việc
  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = taskName;

  // Nút xóa
  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = 'X';
  deleteBtn.addEventListener('click', function () {
    li.remove();
    updateEmptyState();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Xóa nội dung input sau khi thêm
  taskInput.value = '';
  taskInput.focus();

  updateEmptyState();
}

function updateEmptyState() {
  // Xóa thông báo rỗng nếu có
  const existing = taskList.querySelector('.empty-state');
  if (existing) existing.remove();

  // Hiển thị thông báo nếu danh sách trống
  if (taskList.querySelectorAll('.task-item').length === 0) {
    const p = document.createElement('p');
    p.classList.add('empty-state');
    p.textContent = 'Chưa có công việc nào. Hãy thêm mới!';
    taskList.appendChild(p);
  }
}

// Khởi động: hiển thị trạng thái rỗng ban đầu
updateEmptyState();
