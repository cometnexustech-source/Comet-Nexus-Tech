(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('primary-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); }
    });
  }
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  var form = document.getElementById('contact-form');
  if (form) {
    var topic = new URLSearchParams(location.search).get('topic');
    if (topic && form.topic.querySelector('option[value="' + topic + '"]')) form.topic.value = topic;
    // Replace this handler with your form service (Formspree, Netlify Forms, Power Automate HTTP trigger) when ready.
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = document.getElementById('form-note'), ok = true;
      ['name', 'email', 'message'].forEach(function (id) {
        var el = form.elements[id];
        var bad = !el.value.trim() || (id === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
        el.classList.toggle('invalid', bad); el.setAttribute('aria-invalid', bad); if (bad) ok = false;
      });
      if (!ok) { note.textContent = 'Please complete your name, a valid email and a message.'; return; }
      var body = 'Name: ' + form.name.value + '\nEmail: ' + form.email.value + '\nCompany: ' + form.company.value +
                 '\nInterest: ' + form.topic.options[form.topic.selectedIndex].text + '\n\n' + form.message.value;
      location.href = 'mailto:hello@cometnexustech.com?subject=' + encodeURIComponent('Website enquiry from ' + form.name.value) + '&body=' + encodeURIComponent(body);
      note.textContent = 'Your email app should open with the message ready to send.';
    });
  }
})();
