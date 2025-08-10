const API = 'http://localhost:5000/api';

function registerUser() {
  const username = document.getElementById('regUsername').value;
  const bio = document.getElementById('regBio').value;

  fetch(`${API}/users/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, bio })
  })
    .then(res => res.json())
    .then(data => {
      alert('Registered successfully!');
      window.location.href = 'login.html';
    })
    .catch(err => console.error(err));
}

function loginUser() {
  const username = document.getElementById('loginUsername').value;

  fetch(`${API}/users`)
    .then(res => res.json())
    .then(users => {
      const user = users.find(u => u.username === username);
      if (user) {
        localStorage.setItem('userId', user._id);
        localStorage.setItem('username', user.username);
        window.location.href = 'dashboard.html';
      } else {
        alert('User not found. Please register.');
      }
    });
}

function createPost() {
  const userId = localStorage.getItem('userId');
  const content = document.getElementById('postContent').value;

  fetch(`${API}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, content })
  })
    .then(res => res.json())
    .then(data => {
      alert('Post created!');
      document.getElementById('postContent').value = '';
    })
    .catch(err => console.error(err));
}

window.onload = () => {
  const user = localStorage.getItem('username');
  if (document.getElementById('loggedInUser') && user) {
    document.getElementById('loggedInUser').innerText = user;
  }
};
