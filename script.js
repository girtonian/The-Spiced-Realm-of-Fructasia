// Check if guide is unlocked
function checkGuideUnlock() {
    // Check localStorage for game completion
    const gameCompleted = localStorage.getItem('fructasia_completed');
    const guideLink = document.getElementById('guide-link');
    
    if (gameCompleted === 'true') {
      if (guideLink) {
        guideLink.classList.remove('locked');
        guideLink.textContent = 'Guide ✓';
      }
      unlockGuide();
    } else {
      updateProgress();
    }
  }
  
  // Update progress display
  function updateProgress() {
    const progress = parseInt(localStorage.getItem('fructasia_progress') || '0');
    const progressElement = document.getElementById('progress-value');
    const guideProgress = document.getElementById('guide-progress');
    
    if (progressElement) {
      progressElement.textContent = progress + '%';
    }
    
    if (guideProgress) {
      guideProgress.textContent = progress + '%';
    }
  }
  
  // Unlock the guide
  function unlockGuide() {
    const guideLocked = document.getElementById('guide-locked');
    const guideContent = document.getElementById('guide-content');
    
    if (guideLocked && guideContent) {
      guideLocked.classList.add('hidden');
      guideContent.classList.remove('hidden');
    }
  }
  
  // Listen for messages from game iframe
  window.addEventListener('message', function(event) {
    // Verify origin if needed
    // if (event.origin !== 'YOUR_REPLIT_URL') return;
    
    if (event.data.type === 'progress') {
      localStorage.setItem('fructasia_progress', event.data.value);
      updateProgress();
    }
    
    if (event.data.type === 'completed') {
      localStorage.setItem('fructasia_completed', 'true');
      localStorage.setItem('fructasia_progress', '100');
      checkGuideUnlock();
      
      // Show completion message
      alert('Congratulations! You completed The Spiced Realms of Fructasia! The strategy guide is now unlocked.');
    }
  });
  
  // Initialize on page load
  document.addEventListener('DOMContentLoaded', function() {
    checkGuideUnlock();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });
  
  // Debug: Manual unlock (remove in production)
  // Uncomment to test guide unlock
  // localStorage.setItem('fructasia_completed', 'true');