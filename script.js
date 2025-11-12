console.log("Welcome to Music");

// User Management System - NEW
let users = []; // In-memory user storage
let currentUser = null;

// Your original music code
let songIndex = 0;
let audioElement = new Audio('songs/Salaar Bgm.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let currentSongName = document.getElementById('currentSongName');
let songs = [
  { songName: "Salaar bgm 1", filePath: "songs/Salaar Bgm1.mp3", coverPath: "covers/salaar1.jpg" },
  { songName: "Salaar bgm 2", filePath: "songs/Salaar Bgm2.mp3", coverPath: "covers/salaar1.jpg" },
  { songName: "Salaar bgm 3", filePath: "songs/Salaar Bgm3.mp3", coverPath: "covers/salaar1.jpg" },
  { songName: "Salaar bgm 4", filePath: "songs/Salaar Bgm4.mp3", coverPath: "covers/salaar1.jpg" },
  { songName: "KGF bgm 1", filePath: "songs/KGF Bgm1.mp3", coverPath: "covers/KGF.jpg" },
  { songName: "KGF bgm 2", filePath: "songs/KGF Bgm2.mp3", coverPath: "covers/KGF.jpg" },
  { songName: "KGF bgm 3", filePath: "songs/KGF Bgm3.mp3", coverPath: "covers/KGF.jpg" },
  { songName: "KGF bgm 4", filePath: "songs/KGF Bgm4.mp3", coverPath: "covers/KGF.jpg" },
  { songName: "KGF bgm 5", filePath: "songs/KGF Bgm5.mp3", coverPath: "covers/KGF.jpg" },
  { songName: "KGF bgm 6", filePath: "songs/KGF Bgm6.mp3", coverPath: "covers/KGF.jpg" }
];

// Authentication Functions - NEW
function showModal(type) {
  if (type === 'login') {
    document.getElementById('loginModal').style.display = 'block';
  } else if (type === 'signup') {
    document.getElementById('signupModal').style.display = 'block';
  }
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
  clearMessages();
}

function switchToSignup() {
  closeModal('loginModal');
  showModal('signup');
}

function switchToLogin() {
  closeModal('signupModal');
  showModal('login');
}

function clearMessages() {
  document.getElementById('loginError').textContent = '';
  document.getElementById('signupError').textContent = '';
  document.getElementById('signupSuccess').textContent = '';
}

function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

function showSuccess(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function findUser(email) {
  return users.find(user => user.email === email);
}

function registerUser(name, email, password) {
  if (findUser(email)) {
    return { success: false, message: 'User already exists with this email' };
  }
  
  const newUser = {
    id: users.length + 1,
    name: name,
    email: email,
    password: password, // In real app, this should be hashed
    createdAt: new Date()
  };
  
  users.push(newUser);
  return { success: true, message: 'Account created successfully!' };
}

function loginUser(email, password) {
  const user = findUser(email);
  if (!user) {
    return { success: false, message: 'No account found with this email' };
  }
  
  if (user.password !== password) {
    return { success: false, message: 'Incorrect password' };
  }
  
  return { success: true, user: user };
}

function handleLogin(user) {
  currentUser = user;
  
  // Update UI
  document.getElementById('authButtons').style.display = 'none';
  document.getElementById('userInfo').style.display = 'flex';
  document.getElementById('welcomeUser').textContent = `Welcome, ${currentUser.name}!`;
  
  // Show music content
  document.getElementById('authRequired').style.display = 'none';
  document.getElementById('musicContent').style.display = 'block';
  document.getElementById('musicPlayer').style.display = 'flex';
  
  // Initialize your original song loading
  initializeSongs();
  
  // Close modals
  closeModal('loginModal');
  closeModal('signupModal');
}

function handleLogout() {
  currentUser = null;
  
  // Update UI
  document.getElementById('authButtons').style.display = 'block';
  document.getElementById('userInfo').style.display = 'none';
  
  // Hide music content
  document.getElementById('authRequired').style.display = 'block';
  document.getElementById('musicContent').style.display = 'none';
  document.getElementById('musicPlayer').style.display = 'none';
  
  // Stop any playing music
  audioElement.pause();
  audioElement.currentTime = 0;
  updatePlayButton(false);
  makeAllPlays();
}

// Initialize songs function 
function initializeSongs() {
  // dynamically creating songItem blocks
  let songContainer = document.getElementById('songContainer');
  songContainer.innerHTML = ''; // Clear existing content
  
  songs.forEach((song, i) => {
    songContainer.innerHTML += `
      <div class="songItem">
        <img src="${song.coverPath}" alt="cover">
        <span class="songName">${song.songName}</span>
        <span class="songlistplay">
          <span class="timestamp">05:34 
            <i class="far fa-circle-play songItemPlay" id="${i}"></i>
          </span>
        </span>
      </div>`;
  });

  // timeout for adding event listeners
  setTimeout(() => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
      element.addEventListener('click', (e) => {
        let index = parseInt(e.target.id);
        playSong(index);
      });
    });
  }, 0);
}

//  music functions 
const updatePlayButton = (isPlaying) => {
  if (isPlaying) {
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-circle-pause');
  } else {
    masterPlay.classList.remove('fa-circle-pause');
    masterPlay.classList.add('fa-circle-play');
  }
};

const makeAllPlays = () => {
  Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.classList.remove('fa-circle-pause');
    element.classList.add('fa-circle-play');
  });
};

function playSong(index) {
  makeAllPlays();
  songIndex = index;
  audioElement.src = songs[songIndex].filePath;
  currentSongName.innerText = songs[songIndex].songName;
  audioElement.currentTime = 0;
  audioElement.play();
  updatePlayButton(true);
  let currentPlayBtn = document.getElementById(songIndex);
  if (currentPlayBtn) {
    currentPlayBtn.classList.remove('fa-circle-play');
    currentPlayBtn.classList.add('fa-circle-pause');
  }
}

// Event Listeners - NEW for auth
document.getElementById('loginBtn').addEventListener('click', () => showModal('login'));
document.getElementById('signupBtn').addEventListener('click', () => showModal('signup'));
document.getElementById('logoutBtn').addEventListener('click', handleLogout);

// Login Form
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  clearMessages();
  
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  
  if (!validateEmail(email)) {
    showError('loginError', 'Please enter a valid email address');
    return;
  }
  
  const result = loginUser(email, password);
  if (result.success) {
    handleLogin(result.user);
  } else {
    showError('loginError', result.message);
  }
});

// Signup Form
document.getElementById('signupForm').addEventListener('submit', (e) => {
  e.preventDefault();
  clearMessages();
  
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  
  if (!name) {
    showError('signupError', 'Please enter your full name');
    return;
  }
  
  if (!validateEmail(email)) {
    showError('signupError', 'Please enter a valid email address');
    return;
  }
  
  if (password.length < 6) {
    showError('signupError', 'Password must be at least 6 characters long');
    return;
  }
  
  const result = registerUser(name, email, password);
  if (result.success) {
    showSuccess('signupSuccess', result.message);
    setTimeout(() => {
      // Auto login after successful signup
      const loginResult = loginUser(email, password);
      if (loginResult.success) {
        handleLogin(loginResult.user);
      }
    }, 1500);
  } else {
    showError('signupError', result.message);
  }
});

// Master Play/Pause code 
masterPlay.addEventListener('click', () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    playSong(songIndex);
  } else {
    audioElement.pause();
    updatePlayButton(false);
    makeAllPlays();
  }
});

//  Progress bar code 
audioElement.addEventListener('timeupdate', () => {
  let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  myProgressBar.value = progress;
});

myProgressBar.addEventListener('change', () => {
  audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

//  Next and Previous code 
document.getElementById('next').addEventListener('click', () => {
  if (songIndex >= songs.length - 1) songIndex = 0;
  else songIndex++;
  playSong(songIndex);
});

document.getElementById('previous').addEventListener('click', () => {
  if (songIndex <= 0) songIndex = songs.length - 1;
  else songIndex--;
  playSong(songIndex);
});

// Close modals when clicking outside - NEW
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
    clearMessages();
  }
});

// Demo: Add a test user for easy testing - NEW
registerUser('Test User', 'test@example.com', 'password123');
console.log('Demo user created: test@example.com / password123');

