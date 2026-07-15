// contact.js — Contact form validation + submission
// Demonstrates: event handling, form validation, DOM manipulation, fetch API
//
// SETUP REQUIRED: this form sends messages using Formspree (a free service
// that emails form submissions to you — no backend server needed).
// 1. Go to https://formspree.io and sign up with d.oyebola1963@miva.edu.ng
// 2. Create a new form, confirm the verification email Formspree sends you
// 3. Copy your form's endpoint (looks like https://formspree.io/f/xxxxxxxx)
// 4. Paste it below, replacing FORM_ENDPOINT's value
// Until you do this, the form will fall back to opening the visitor's own
// email app addressed to you, which still works but requires a manual send.

(function () {
  'use strict';

  var FORM_ENDPOINT = 'https://formspree.io/f/xwvgpqzr';
  var RECIPIENT_EMAIL = 'd.oyebola1963@miva.edu.ng';

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_RE = /^\d+$/;

  function setError(fieldId, message) {
    var el = document.getElementById(fieldId);
    if (el) el.textContent = message;
  }

  function clearErrors() {
    ['err-name', 'err-email', 'err-phone', 'err-message'].forEach(function (id) {
      setError(id, '');
    });
  }

  function validate(values) {
    var valid = true;

    if (!values.name) {
      setError('err-name', 'Name is required.');
      valid = false;
    }

    if (!values.email) {
      setError('err-email', 'Email address is required.');
      valid = false;
    } else if (!EMAIL_RE.test(values.email)) {
      setError('err-email', 'Enter a valid email address (e.g. name@example.com).');
      valid = false;
    }

    if (!values.phone) {
      setError('err-phone', 'Phone number is required.');
      valid = false;
    } else if (!PHONE_RE.test(values.phone)) {
      setError('err-phone', 'Phone number must contain digits only, no spaces or symbols.');
      valid = false;
    }

    if (!values.message) {
      setError('err-message', 'Please enter a message.');
      valid = false;
    }

    return valid;
  }

  function mailtoFallback(values) {
    var subject = encodeURIComponent('New portfolio contact from ' + values.name);
    var body = encodeURIComponent(
      'Name: ' + values.name + '\n' +
      'Email: ' + values.email + '\n' +
      'Phone: ' + values.phone + '\n\n' +
      values.message
    );
    window.location.href = 'mailto:' + RECIPIENT_EMAIL + '?subject=' + subject + '&body=' + body;
  }

  function submitViaFormspree(values, statusEl, form) {
    statusEl.className = 'form-status sending';
    statusEl.textContent = 'Sending your message…';

    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(values)
    })
      .then(function (response) {
        if (response.ok) {
          statusEl.className = 'form-status success';
          statusEl.textContent = 'Thanks, ' + values.name + ' — your message has been sent. I\'ll reply to ' + values.email + ' soon.';
          form.reset();
        } else {
          throw new Error('Formspree responded with an error');
        }
      })
      .catch(function () {
        // Endpoint not configured yet, or the request failed — fall back to mailto
        statusEl.className = 'form-status fail';
        statusEl.textContent = 'Could not send automatically, so I\'ve opened your email app to send this directly to me instead.';
        mailtoFallback(values);
      });
  }

  function handleSubmit(event) {
    event.preventDefault();

    var statusEl = document.getElementById('form-status');
    statusEl.className = 'form-status';
    statusEl.textContent = '';
    clearErrors();

    var values = {
      name: document.getElementById('c-name').value.trim(),
      email: document.getElementById('c-email').value.trim(),
      phone: document.getElementById('c-phone').value.trim(),
      message: document.getElementById('c-message').value.trim()
    };

    if (!validate(values)) {
      statusEl.className = 'form-status fail';
      statusEl.textContent = 'Please fix the highlighted fields and try again.';
      return;
    }

    if (FORM_ENDPOINT.indexOf('REPLACE_WITH_YOUR_FORM_ID') !== -1) {
      // Endpoint hasn't been set up yet — use mailto directly
      statusEl.className = 'form-status success';
      statusEl.textContent = 'Opening your email app to send this to ' + RECIPIENT_EMAIL + '…';
      mailtoFallback(values);
      event.target.reset();
      return;
    }

    submitViaFormspree(values, statusEl, event.target);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var form = document.getElementById('contact-form');
    if (form) form.addEventListener('submit', handleSubmit);
  });
})();
