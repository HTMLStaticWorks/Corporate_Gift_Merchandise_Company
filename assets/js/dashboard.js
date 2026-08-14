/**
 * GiftHub - Dashboard Specific JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Sidebar Toggle
  const dashboardToggle = document.getElementById('dashboard-sidebar-toggle');
  const dashboardSidebar = document.querySelector('.dashboard-sidebar');

  if (dashboardToggle && dashboardSidebar) {
    dashboardToggle.addEventListener('click', () => {
      dashboardSidebar.classList.toggle('open');
    });
  }

  // ==========================================================================
  // Dashboard Views
  // Each section behaves like its own page, but stays inside dashboard.html:
  // only the selected view is rendered, the rest are hidden.
  // ==========================================================================
  const views = Array.from(document.querySelectorAll('.dash-view'));
  const navLinks = Array.from(document.querySelectorAll('.dashboard-nav-link[href^="#"]'));

  if (views.length) {
    const defaultView = views[0].id;

    function showView(id, updateHash) {
      const target = views.find(v => v.id === id) || views[0];

      views.forEach(view => {
        const isActive = view === target;
        view.classList.toggle('active', isActive);
        view.setAttribute('aria-hidden', String(!isActive));
      });

      navLinks.forEach(link => {
        const isActive = link.getAttribute('href') === '#' + target.id;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'page');
        } else {
          link.removeAttribute('aria-current');
        }
      });

      if (updateHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + target.id);
      }

      // Each view starts at the top, the way a fresh page would
      window.scrollTo({ top: 0, behavior: 'auto' });

      // Close the drawer after navigating on mobile
      if (dashboardSidebar && window.innerWidth <= 1024) {
        dashboardSidebar.classList.remove('open');
      }
    }

    // Any in-page link pointing at a view switches to it (sidebar + shortcuts)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      const id = link.getAttribute('href').slice(1);
      if (!id || !views.some(v => v.id === id)) return;

      link.addEventListener('click', (e) => {
        e.preventDefault();
        showView(id, true);
      });
    });

    // Support back/forward and pasted deep links like dashboard.html#messages
    window.addEventListener('hashchange', () => {
      showView(window.location.hash.slice(1) || defaultView, false);
    });

    showView(window.location.hash.slice(1) || defaultView, false);
  }

  // Artwork Upload Validation Simulation
  const artworkForm = document.getElementById('artwork-upload-form');
  const fileInput = document.getElementById('artwork-file');
  const fileStatus = document.getElementById('file-upload-status');

  if (artworkForm && fileInput) {
    artworkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      fileStatus.textContent = '';
      fileStatus.style.color = '';

      if (fileInput.files.length === 0) {
        fileStatus.textContent = 'Please select a file to upload.';
        fileStatus.style.color = 'var(--color-error)';
        return;
      }

      const file = fileInput.files[0];
      const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'application/postscript'];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (!validTypes.includes(file.type)) {
        fileStatus.textContent = 'Invalid file type. Please upload PDF, AI, PNG, or JPG.';
        fileStatus.style.color = 'var(--color-error)';
        return;
      }

      if (file.size > maxSize) {
        fileStatus.textContent = 'File is too large. Maximum size is 10MB.';
        fileStatus.style.color = 'var(--color-error)';
        return;
      }

      // Simulate successful upload
      fileStatus.textContent = `File "${file.name}" uploaded successfully!`;
      fileStatus.style.color = 'var(--color-success)';
      artworkForm.reset();
    });
  }

  // ==========================================================================
  // Message + Settings Forms (simulated save)
  // ==========================================================================
  function handleSimulatedForm(formId, statusId, successText, resetOnSuccess) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const invalid = Array.from(form.querySelectorAll('[required]'))
        .filter(field => !field.value.trim() || (field.type === 'email' && !field.checkValidity()));

      if (invalid.length) {
        invalid.forEach(field => field.classList.add('form-error'));
        invalid[0].focus();
        status.textContent = 'Please correct the highlighted fields.';
        status.style.color = 'var(--color-error)';
        return;
      }

      status.textContent = successText;
      status.style.color = 'var(--color-success)';
      if (resetOnSuccess) form.reset();
    });
  }

  handleSimulatedForm('message-form', 'message-status', 'Message sent — your account manager typically replies within 2 hours.', true);
  handleSimulatedForm('settings-form', 'settings-status', 'Settings saved.', false);

  // The bulk order form is a demo too — keep it on the page instead of navigating
  const bulkForm = document.getElementById('bulk-order-form');
  if (bulkForm) {
    bulkForm.addEventListener('submit', (e) => e.preventDefault());
  }
});
