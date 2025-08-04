// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !email.includes('@') || !message) {
    alert('Please fill in all fields correctly.');
    e.preventDefault();
  }
});

// To-Do Logic
function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();
  if (!taskText) return;

  const li = document.createElement('li');
  li.textContent = taskText;

  li.addEventListener('click', () => {
    li.remove();
  });

  document.getElementById('taskList').appendChild(li);
  input.value = '';
}
