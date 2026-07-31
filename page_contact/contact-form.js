// Contact form validation + submit (page_contact.html only).
//
// The site has no backend (static HTML/CSS/JS, no build tool -- see
// CLAUDE.md), so there is nowhere for a real POST to go. The contact
// form that used to be on the live site was already built this way:
// commented-out code references a "contact.php" action that doesn't
// exist in this project. Same approach here, done properly: validate
// client-side (required fields, email format), then hand off to the
// user's own mail client via a mailto: link pre-filled with the form's
// contents -- this actually sends, unlike a form pointed at a server
// script this project doesn't have.
(function () {
  var form = document.getElementById('flow-contact-form');
  if (!form) return;

  var errorEl = document.getElementById('cf-error');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(message) {
    errorEl.textContent = message;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    showError('');

    var name = document.getElementById('cf-name').value.trim();
    var email = document.getElementById('cf-email').value.trim();
    var role = document.getElementById('cf-role').value;
    var message = document.getElementById('cf-message').value.trim();

    if (!name) {
      showError('Please enter your name.');
      return;
    }
    if (!email) {
      showError('Please enter your email.');
      return;
    }
    if (!EMAIL_RE.test(email)) {
      showError('Please enter a valid email address.');
      return;
    }
    if (!message) {
      showError('Please enter a message.');
      return;
    }

    var subject = encodeURIComponent('Website contact — ' + name);
    var body = encodeURIComponent(
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'They are: ' + role + '\n\n' +
      message
    );
    window.location.href = 'mailto:contact@flowartsales.com?subject=' + subject + '&body=' + body;
  });
})();
