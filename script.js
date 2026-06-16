/* ==========================================================================
   Yash Rathod Portfolio - Custom Interactivity Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Vibe Accent Color Theme Customizer
  // ==========================================
  const vibeButtons = document.querySelectorAll('.vibe-btn');
  const activeVibeKey = 'yash_portfolio_vibe';

  // Apply saved theme or default
  function applyTheme(vibeName) {
    // Remove all vibe theme classes
    document.body.classList.remove('vibe-emerald', 'vibe-sapphire', 'vibe-amethyst', 'vibe-ruby');
    
    // Add current theme class
    if (vibeName !== 'emerald') {
      document.body.classList.add(`vibe-${vibeName}`);
    }

    // Update active button state
    vibeButtons.forEach(btn => {
      if (btn.getAttribute('data-vibe') === vibeName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Save choice
    localStorage.setItem(activeVibeKey, vibeName);
  }

  // Bind click listeners
  vibeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const vibe = btn.getAttribute('data-vibe');
      applyTheme(vibe);
    });
  });

  // Load saved vibe
  const savedVibe = localStorage.getItem(activeVibeKey) || 'emerald';
  applyTheme(savedVibe);


  // ==========================================
  // 2. Interactive Academic Journey Timeline
  // ==========================================
  const timelineNodes = document.querySelectorAll('.timeline-node-btn');
  const detailBadge = document.getElementById('detailBadge');
  const detailTitle = document.getElementById('detailTitle');
  const detailBody = document.getElementById('detailBody');
  const detailCard = document.getElementById('timelineDetailCard');

  const timelineData = {
    highschool: {
      badge: "High School Foundation",
      title: "Science Stream",
      paragraphs: [
        "My early education was rooted in the <strong>Science Stream</strong>. Studying sciences trained my brain in structured analytical thinking, logical reasoning, and systemic problem-solving. It gave me a deep appreciation for research, experimental methodology, and technical layouts.",
        "Although my path transitioned into management, the math and analytical framework developed during high school continues to help me break down complex operational systems."
      ]
    },
    undergrad: {
      badge: "Undergraduate Degree",
      title: "Bachelor of Business Administration (BBA)",
      paragraphs: [
        "For my undergraduate studies, I chose to specialize in business management by pursuing a <strong>BBA Degree</strong>. This program laid a strong foundation in market dynamics, consumer behavior, strategic decision-making, and financial planning.",
        "Through university presentations and projects, I honed my collaboration skills and developed an active interest in how companies coordinate human and financial resources to achieve high efficiency."
      ]
    },
    postgrad: {
      badge: "Postgraduate Studies (Current)",
      title: "Master of Business Administration (MBA)",
      paragraphs: [
        "I have recently begun my <strong>MBA Journey</strong>! This marks a major step forward in my career, focusing on advanced management theory, system architectures, and organizational leadership.",
        "I am eager to explore how businesses operate as ecosystems. As a fresher with a management UG, I am excited about the strategic toolsets, networking, and industry cases that this MBA will offer as I prepare to take on leadership challenges."
      ]
    }
  };

  timelineNodes.forEach(node => {
    node.addEventListener('click', () => {
      const selectedNode = node.getAttribute('data-node');
      
      // Update Active Node state
      timelineNodes.forEach(btn => btn.classList.remove('active'));
      node.classList.add('active');

      // Animate Card Change
      if (detailCard) {
        // Fade out
        detailCard.style.animation = 'none';
        // Force reflow
        detailCard.offsetHeight;
        // Fade in
        detailCard.style.animation = 'fadeCard 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
      }

      // Populate content
      const data = timelineData[selectedNode];
      if (data) {
        detailBadge.textContent = data.badge;
        detailTitle.textContent = data.title;
        
        // Build paragraphs HTML
        let paragraphsHtml = '';
        data.paragraphs.forEach(para => {
          paragraphsHtml += `<p>${para}</p>`;
        });
        detailBody.innerHTML = paragraphsHtml;
      }
    });
  });


  // ==========================================
  // 3. Contact Form Submission Validation & Success
  // ==========================================
  const contactForm = document.getElementById('portfolioContactForm');
  const contactSuccessCard = document.getElementById('contactSuccessCard');
  const successVisitorName = document.getElementById('successVisitorName');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (contactForm && contactSuccessCard) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Capture visitor name
      const nameInput = document.getElementById('contact-name');
      const visitorName = nameInput ? nameInput.value.trim() : 'visitor';
      
      // Show success screen
      if (successVisitorName) {
        successVisitorName.textContent = visitorName;
      }
      
      // Animate transition
      contactForm.style.display = 'none';
      contactSuccessCard.style.display = 'flex';
    });

    // Reset Form Listener
    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        contactSuccessCard.style.display = 'none';
        contactForm.style.display = 'block';
      });
    }
  }


  // ==========================================
  // 4. Mobile Navigation Drawer Toggle
  // ==========================================
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const sidebar = document.getElementById('sidebar');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuToggle && sidebar) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenuToggle.classList.toggle('active');
      sidebar.classList.toggle('open');
    });

    // Close sidebar overlay when clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        sidebar.classList.remove('open');
      });
    });
  }


  // ==========================================
  // 5. Scroll Active Menu Section Observer
  // ==========================================
  const sections = document.querySelectorAll('section');
  const menuItems = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Sweet spot in middle of viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Remove active class from all links
        menuItems.forEach(item => item.classList.remove('active'));
        
        // Highlight active section link
        const activeLink = document.getElementById(`nav-${id}`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

  // Smooth scroll adjust for sidebar link triggers
  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        // Temporarily stop observer monitoring during smooth scroll to prevent jitter
        sections.forEach(sec => observer.unobserve(sec));

        menuItems.forEach(mi => mi.classList.remove('active'));
        item.classList.add('active');

        targetSection.scrollIntoView({
          behavior: 'smooth'
        });

        // Re-enable observer after transition completes
        setTimeout(() => {
          sections.forEach(sec => observer.observe(sec));
        }, 850);
      }
    });
  });

});
