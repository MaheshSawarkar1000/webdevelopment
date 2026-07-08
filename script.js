/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  menuToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    const icon = menuToggle.querySelector('i');
    if (mobileNav.classList.contains('open')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.querySelector('i').className = 'fa-solid fa-bars';
    });
  });

  /* ==========================================================================
     NAVBAR SCROLL EFFECT & ACTIVE STATE
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy active nav links
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================================================
     HERO TYPING ANIMATION
     ========================================================================== */
  const roles = [
    "AWS Cloud Architectures",
    "Secure DevOps Pipelines",
    "Scalable Infrastructure",
    "Kubernetes Orchestrations",
    "Automation Configurations"
  ];
  
  const typingElement = document.getElementById('roles-typing');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Initial call to start typing animation
  if (typingElement) {
    setTimeout(type, 1000);
  }

  /* ==========================================================================
     INTERACTIVE TERMINAL CONSOLE
     ========================================================================== */
  const terminalScreen = document.getElementById('terminal-screen');
  const cmdButtons = document.querySelectorAll('.cmd-btn');
  let isTypingCommand = false;

  const commandResponses = {
    'cat summary.md': `
      <div class="terminal-output">
        <span class="text-accent"># Profile Summary</span><br>
        Cloud Engineer with over 5 years of experience in cloud computing, DevOps practices, and infrastructure automation.<br>
        Proven expertise in deploying and managing AWS cloud services (EC2, S3, VPC, IAM), containerization with Docker & Kubernetes, and automating operations with Terraform, Ansible, and CI/CD pipelines.
      </div>
    `,
    'ls skills/': `
      <div class="terminal-output">
        <span class="text-accent">Total Categories: 6</span><br>
        drwxr-xr-x  cloud_platforms/<br>
        drwxr-xr-x  devops_automation/<br>
        drwxr-xr-x  scripting_languages/<br>
        drwxr-xr-x  networking_web/<br>
        drwxr-xr-x  monitoring_logging/<br>
        drwxr-xr-x  ai_productivity/
      </div>
    `,
    'git status': `
      <div class="terminal-output">
        On branch production-stable<br>
        Your branch is up to date with 'origin/production-stable'.<br><br>
        Changes not staged for commit:<br>
        &nbsp;&nbsp;(use "git add &lt;file&gt;..." to update what will be committed)<br>
        &nbsp;&nbsp;(use "git restore &lt;file&gt;..." to discard changes in working directory)<br>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-warning">modified: &nbsp;&nbsp;cost_optimized_assets.json</span><br><br>
        no changes added to commit (use "git add" and/or "git commit -a")
      </div>
    `
  };

  cmdButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const command = btn.getAttribute('data-command');
      if (isTypingCommand) return;
      runTerminalCommand(command);
    });
  });

  function runTerminalCommand(cmdText) {
    isTypingCommand = true;
    
    // Select the current active prompt line
    const activeLine = document.querySelector('.terminal-line-active');
    const cursor = document.getElementById('terminal-cursor');
    
    if (!activeLine || !cursor) return;

    // Create container for typing command
    const commandTextContainer = document.createElement('span');
    commandTextContainer.className = 'typed-command';
    activeLine.insertBefore(commandTextContainer, cursor);

    let charIdx = 0;
    
    // Simulate keyboard typing
    const typingInterval = setInterval(() => {
      if (charIdx < cmdText.length) {
        commandTextContainer.textContent += cmdText.charAt(charIdx);
        charIdx++;
        // Scroll terminal to bottom
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
      } else {
        clearInterval(typingInterval);
        
        setTimeout(() => {
          executeCommandAction(cmdText, activeLine);
        }, 300);
      }
    }, 60);
  }

  function executeCommandAction(command, activeLine) {
    // Remove the cursor and active class from the current line
    const cursor = document.getElementById('terminal-cursor');
    if (cursor) cursor.remove();
    activeLine.className = 'terminal-line';

    if (command === 'clear') {
      terminalScreen.innerHTML = '';
      createNewPromptLine();
      isTypingCommand = false;
      return;
    }

    // Append response output
    const responseHtml = commandResponses[command] || `<div class="terminal-output text-error">Command '${command}' not found. Type 'help' or click available buttons.</div>`;
    terminalScreen.innerHTML += responseHtml;

    // Create a new active prompt line
    createNewPromptLine();
    isTypingCommand = false;
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
  }

  function createNewPromptLine() {
    const newLine = document.createElement('div');
    newLine.className = 'terminal-line-active';
    newLine.innerHTML = `<span class="prompt">mahesh@devops:~$</span> <span id="terminal-cursor"></span>`;
    terminalScreen.appendChild(newLine);
  }

  /* ==========================================================================
     EXPERIENCE TIMELINE ACCORDIONS
     ========================================================================== */
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const allItems = document.querySelectorAll('.accordion-item');

      allItems.forEach(item => {
        if (item !== currentItem) {
          item.classList.remove('active');
          item.querySelector('.accordion-content').style.maxHeight = null;
        }
      });

      currentItem.classList.toggle('active');
      const content = currentItem.querySelector('.accordion-content');
      
      if (currentItem.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = null;
      }
    });
  });

  /* ==========================================================================
     SKILLS FILTER LOGIC
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active classes on buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          card.classList.remove('fade-out');
          card.classList.add('fade-in');
          card.style.display = 'flex';
        } else {
          card.classList.remove('fade-in');
          card.classList.add('fade-out');
          // Delay display change until fade animation is done
          setTimeout(() => {
            if (card.classList.contains('fade-out')) {
              card.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });

  /* ==========================================================================
     TOAST ALERTS & CLIPBOARD UTILS
     ========================================================================== */
  const toastContainer = document.getElementById('toast-container');
  const copyButtons = document.querySelectorAll('.copy-btn');

  function triggerToast(message, type = 'default') {
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
    
    const iconClass = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-info-circle';
    toast.innerHTML = `
      <i class="${iconClass} toast-icon"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Auto fade out after 3 seconds
    setTimeout(() => {
      toast.classList.add('toast-fade-out');
      // Remove element after transition completes
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 3000);
  }

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      
      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          triggerToast(`Data copied to clipboard: ${textToCopy}`, 'success');
        })
        .catch(err => {
          triggerToast('Failed to copy to clipboard', 'error');
        });
    });
  });

  /* ==========================================================================
     CONTACT FORM SUBMISSION SIMULATOR
     ========================================================================== */
  const contactForm = document.getElementById('payload-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const subjectInput = document.getElementById('form-subject');
      const messageInput = document.getElementById('form-message');

      const submitBtn = contactForm.querySelector('.btn-submit');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnSpinner = submitBtn.querySelector('.btn-spinner');
      const submitIcon = submitBtn.querySelector('.submit-icon');

      // Change button state to loading
      btnText.textContent = "Transmitting Payload...";
      btnSpinner.classList.remove('hidden');
      submitIcon.classList.add('hidden');
      submitBtn.disabled = true;

      // Simulate network request latency
      setTimeout(() => {
        // Reset button
        btnText.textContent = "Deploy Message";
        btnSpinner.classList.add('hidden');
        submitIcon.classList.remove('hidden');
        submitBtn.disabled = false;

        // Display success status
        triggerToast("Payload delivered! Mahesh will contact you soon.", "success");

        // Save mock inquiry to localStorage for testing
        const inquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
        inquiries.push({
          name: nameInput.value,
          email: emailInput.value,
          subject: subjectInput.value,
          message: messageInput.value,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('inquiries', JSON.stringify(inquiries));

        // Reset form inputs
        contactForm.reset();
      }, 1800);
    });
  }

  /* ==========================================================================
     INTERSECTION OBSERVER SCROLL EFFECT
     ========================================================================== */
  const animatedElements = document.querySelectorAll('.card, .skill-card, .timeline-item, .project-visualization, .credential-card');

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) scale(1)';
        animationObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Prepare initial states for elements before observing
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    animationObserver.observe(el);
  });
});
