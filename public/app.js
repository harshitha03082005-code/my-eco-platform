let isLoginMode = true;

function toggleMode(event) {
  if (event) event.preventDefault();
  
  isLoginMode = !isLoginMode;
  const formTitle = document.getElementById('formTitle');
  const toggleText = document.getElementById('toggleText');
  const toggleLink = document.getElementById('toggleLink');
  const registerFields = document.getElementById('registerFields');
  const submitBtn = document.getElementById('submitBtn');
  
  // Clear messages
  const messageEl = document.getElementById('message');
  if (messageEl) {
    messageEl.textContent = '';
    messageEl.className = 'message-box';
  }

  // Clear errors
  ['email', 'password', 'username', 'confirmPassword'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('error');
      el.value = '';
    }
    const helper = document.getElementById(id + '-helper');
    if (helper) helper.textContent = '';
  });

  if (isLoginMode) {
    formTitle.textContent = '🔐 Login';
    toggleText.textContent = "Don't have an account? ";
    toggleLink.textContent = 'Register here';
    registerFields.style.display = 'none';
    submitBtn.textContent = 'Login';
  } else {
    formTitle.textContent = '📝 Register';
    toggleText.textContent = 'Already have an account? ';
    toggleLink.textContent = 'Login here';
    registerFields.style.display = 'block';
    submitBtn.textContent = 'Register';
  }
}

async function submitForm() {
  console.log('=== SUBMIT FORM CALLED ===');
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const messageEl = document.getElementById('message');
  const submitBtn = document.getElementById('submitBtn');
  
  console.log('Email:', email);
  console.log('Password:', password ? '***' : 'empty');
  console.log('Is Login Mode:', isLoginMode);
  
  // Clear previous message
  messageEl.textContent = '';
  messageEl.className = 'message-box';
  
  if (!email || !password) {
    console.log('Validation failed: missing email or password');
    messageEl.className = 'message-box error';
    messageEl.textContent = '⚠️ Please fill in all required fields';
    return;
  }
  
  // Disable button during submission
  submitBtn.disabled = true;
  const originalText = submitBtn.textContent;
  submitBtn.innerHTML = '<span class="loading"></span>';

  if (isLoginMode) {
    // ========== LOGIN ==========
    console.log('Attempting login with email:', email);
    try {
      const endpoint = '/api/auth/login';
      console.log('Sending POST to:', endpoint);
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);
      
      const data = await response.json();
      console.log('Response data:', data);

      if (response.ok) {
        console.log('Login successful! Storing data...');
        // Store user data
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.userId);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('username', data.username);
        localStorage.setItem('userLevel', data.level || 1);
        localStorage.setItem('userXP', data.xp || 0);
        localStorage.setItem('userRole', data.role || 'student');

        messageEl.className = 'message-box success';
        messageEl.textContent = '✅ ' + data.message;

        console.log('Redirecting to dashboard...');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1500);
      } else {
        console.log('Login failed:', data.error);
        messageEl.className = 'message-box error';
        messageEl.textContent = data.error || '❌ Login failed. Please try again.';
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    } catch (err) {
      console.error('Login error:', err);
      messageEl.className = 'message-box error';
      messageEl.textContent = '❌ Server error. Is your backend running at http://localhost:3000?';
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }

  } else {
    // ========== REGISTER ==========
    console.log('=== REGISTER MODE ===');
    const usernameEl = document.getElementById('username');
    const confirmPasswordEl = document.getElementById('confirmPassword');
    
    console.log('Username element:', usernameEl);
    console.log('ConfirmPassword element:', confirmPasswordEl);
    
    const username = usernameEl ? usernameEl.value.trim() : '';
    const confirmPassword = confirmPasswordEl ? confirmPasswordEl.value : '';

    console.log('Attempting registration with username:', username, 'email:', email);
    console.log('Password length:', password.length);
    console.log('Confirm password length:', confirmPassword.length);

    // Validation
    if (!username) {
      console.log('Validation failed: no username');
      messageEl.className = 'message-box error';
      messageEl.textContent = '⚠️ Please enter a username';
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }

    if (username.length < 3) {
      console.log('Validation failed: username too short');
      messageEl.className = 'message-box error';
      messageEl.textContent = '⚠️ Username must be at least 3 characters';
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }

    if (password.length < 6) {
      console.log('Validation failed: password too short:', password.length);
      messageEl.className = 'message-box error';
      messageEl.textContent = '⚠️ Password must be at least 6 characters';
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }

    if (!confirmPassword) {
      console.log('Validation failed: confirm password empty');
      messageEl.className = 'message-box error';
      messageEl.textContent = '⚠️ Please confirm your password';
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }

    if (password !== confirmPassword) {
      console.log('Validation failed: passwords do not match', password, 'vs', confirmPassword);
      messageEl.className = 'message-box error';
      messageEl.textContent = '⚠️ Passwords do not match';
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }
    
    console.log('All validations passed! Proceeding with registration...');

    try {
      const endpoint = '/api/auth/register';
      console.log('Sending POST to:', endpoint);
      console.log('Payload:', { username, email, password: '***', confirmPassword: '***' });
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password, confirmPassword })
      });

      console.log('Response status:', response.status);
      console.log('Response statusText:', response.statusText);
      
      const data = await response.json();
      console.log('Response data:', data);

      if (response.ok) {
        console.log('Registration successful!');
        messageEl.className = 'message-box success';
        messageEl.textContent = '✅ ' + data.message;

        setTimeout(() => {
          // Clear form and switch to login
          console.log('Clearing form and switching to login mode...');
          document.getElementById('email').value = '';
          document.getElementById('password').value = '';
          document.getElementById('username').value = '';
          document.getElementById('confirmPassword').value = '';
          
          isLoginMode = true;
          toggleMode(null);
          
          messageEl.className = 'message-box success';
          messageEl.textContent = '✅ Registration successful! Now please log in.';
          
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }, 1500);
      } else {
        console.log('Registration failed with status', response.status);
        console.log('Error:', data);
        messageEl.className = 'message-box error';
        messageEl.textContent = data.error || data.message || '❌ Registration failed. Please try again.';
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    } catch (err) {
      console.error('Register error:', err);
      messageEl.className = 'message-box error';
      messageEl.textContent = '❌ Network error. Is your backend running at http://localhost:3000?';
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }
}

// Logout function
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('userId');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('username');
  localStorage.removeItem('userLevel');
  localStorage.removeItem('userXP');
  window.location.href = 'index.html';
}

// ============= QUIZ FUNCTIONS =============
let currentQuestion = 0;
let score = 0;
let answered = false;
let currentModule = null;
let currentDifficulty = 'Easy';
let filteredQuestions = [];

function initializeQuiz() {
  const moduleIndex = localStorage.getItem('selectedModule');
  const difficulty = localStorage.getItem('selectedDifficulty') || 'Easy';
  
  currentDifficulty = difficulty;
  
  if (moduleIndex !== null && QUIZ_MODULES[moduleIndex]) {
    currentModule = QUIZ_MODULES[moduleIndex];
    document.getElementById('moduleName').textContent = currentModule.icon + ' ' + currentModule.name;
    
    // Filter questions by difficulty
    filteredQuestions = currentModule.questions.filter(q => q.difficulty === difficulty);
    
    if (filteredQuestions.length === 0) {
      filteredQuestions = currentModule.questions; // Fallback to all questions
    }
  } else {
    filteredQuestions = QUIZ_QUESTIONS || [];
  }
  
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

function loadQuestion() {
  if (!filteredQuestions || filteredQuestions.length === 0) {
    console.error('No questions loaded!');
    return;
  }

  const question = filteredQuestions[currentQuestion];
  document.getElementById('question').textContent = question.text;
  
  // Update progress
  const progress = ((currentQuestion + 1) / filteredQuestions.length) * 100;
  document.getElementById('progressText').textContent = `Question ${currentQuestion + 1}/${filteredQuestions.length}`;
  document.getElementById('progressBar').style.width = progress + '%';
  
  // Show image if available with error handling
  if (question.image) {
    const img = document.getElementById('questionImage');
    
    // Set up error handler before setting src
    img.onerror = function() {
      console.warn('Failed to load image:', question.image);
      // Show a placeholder instead
      img.style.display = 'none';
      // Create a fallback emoji/text placeholder
      const placeholder = document.createElement('div');
      placeholder.style.cssText = 'background: #1b4332; border: 2px solid #52b788; border-radius: 10px; padding: 40px; text-align: center; margin: 15px 0; font-size: 60px;';
      placeholder.id = 'imagePlaceholder';
      placeholder.textContent = '🌿';
      
      const existing = document.getElementById('imagePlaceholder');
      if (existing) existing.remove();
      img.parentElement.insertBefore(placeholder, img.nextSibling);
    };
    
    img.onload = function() {
      console.log('Image loaded successfully:', question.image);
      const placeholder = document.getElementById('imagePlaceholder');
      if (placeholder) placeholder.remove();
    };
    
    img.src = question.image;
    img.style.display = 'block';
  } else {
    document.getElementById('questionImage').style.display = 'none';
  }
  
  // Show difficulty badge
  const difficultyDiv = document.getElementById('difficultyLevel');
  const badgeClass = `difficulty-${question.difficulty.toLowerCase()}`;
  difficultyDiv.innerHTML = `<span class="difficulty-badge ${badgeClass}">${question.difficulty}</span>`;
  
  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = '';
  
  question.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.onclick = () => answerQuestion(index);
    optionsDiv.appendChild(btn);
  });
  
  document.getElementById('feedback').textContent = '';
  document.getElementById('explanation').style.display = 'none';
  document.getElementById('nextBtn').style.display = 'none';
  answered = false;
}

function answerQuestion(selectedIndex) {
  if (answered) return;
  
  answered = true;
  const question = filteredQuestions[currentQuestion];
  const feedbackEl = document.getElementById('feedback');
  const explanationEl = document.getElementById('explanation');
  const optionBtns = document.querySelectorAll('.option-btn');
  
  if (selectedIndex === question.correct) {
    feedbackEl.textContent = '✅ Correct!';
    feedbackEl.style.color = '#74c69d';
    score++;
  } else {
    feedbackEl.textContent = `❌ Wrong! Correct answer: ${question.options[question.correct]}`;
    feedbackEl.style.color = '#e63946';
  }
  
  // Show explanation
  if (question.explanation) {
    explanationEl.innerHTML = `<strong>💡 Learn More:</strong> ${question.explanation}`;
    explanationEl.style.display = 'block';
  }
  
  optionBtns.forEach((btn, index) => {
    btn.disabled = true;
    if (index === question.correct) {
      btn.style.background = '#74c69d';
    } else if (index === selectedIndex) {
      btn.style.background = '#e63946';
    }
  });
  
  document.getElementById('nextBtn').style.display = 'inline-block';
}

function nextQuestion() {
  currentQuestion++;
  
  if (currentQuestion < filteredQuestions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  const percentage = Math.round((score / filteredQuestions.length) * 100);
  const xpEarned = Math.ceil(percentage / 10) + (currentDifficulty === 'Hard' ? 5 : currentDifficulty === 'Medium' ? 2 : 0);
  
  const badges = [];
  if (percentage === 100) badges.push('🔥 Perfect Score');
  if (percentage >= 80) badges.push('⭐ Great Job');
  if (score >= filteredQuestions.length / 2) badges.push('✅ Passed');
  
  document.getElementById('quizArea').style.display = 'none';
  document.getElementById('resultArea').style.display = 'block';
  document.getElementById('finalScore').textContent = `You scored ${score}/${filteredQuestions.length} (${percentage}%)`;
  
  const statsDiv = document.getElementById('resultStats');
  statsDiv.innerHTML = `
    <div style="margin-top: 20px; padding: 15px; background: #0f2027; border-radius: 8px;">
      <p>🎯 <strong>Difficulty:</strong> ${currentDifficulty}</p>
      <p>⚡ <strong>XP Earned:</strong> <span style="color: #74c69d">+${xpEarned}</span></p>
      ${badges.length > 0 ? `<p>🏆 <strong>Badges:</strong> ${badges.join(', ')}</p>` : ''}
    </div>
  `;
}

// Initialize on page load
if (document.getElementById('quizArea')) {
  initializeQuiz();
}