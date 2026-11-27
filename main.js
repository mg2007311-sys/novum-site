// FAQ accordion
document.querySelectorAll('.faq-item').forEach(function (item) {
  var btn = item.querySelector('.faq-q');
  btn.addEventListener('click', function () {
    var open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});

// Waitlist form.
// The Framer site posted to Framer's own form backend, which cannot be copied.
// Signups are emailed through FormSubmit (free). Replace the address in the URL with the random alias FormSubmit gives after activation to keep the email out of the public source.
var WAITLIST_ENDPOINT = 'https://formsubmit.co/ajax/f2a465d4f19416f22e8612b1512eb151';
var form = document.getElementById('waitlist-form');
var msg = document.getElementById('wl-msg');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  var email = form.elements['Email'];
  var value = email.value.trim();
  if (!value || value.length > 254 || !email.checkValidity()) { email.reportValidity(); return; }
  if (form.elements['website'].value) { return; }
  function show(t) { msg.textContent = t; msg.hidden = false; }
  if (!WAITLIST_ENDPOINT) { show('Waitlist sign-up is not connected yet.'); return; }
  var btn = form.querySelector('button');
  btn.disabled = true;
  fetch(WAITLIST_ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' }, credentials: 'omit', referrerPolicy: 'no-referrer', body: JSON.stringify({ email: value, _subject: 'New Novum Eye waitlist signup', _template: 'table' }) })
    .then(function (r) { if (!r.ok) throw new Error(); show('Thanks, you are on the list.'); form.reset(); })
    .catch(function () { show('Something went wrong. Please try again.'); })
    .then(function () { btn.disabled = false; });
});
