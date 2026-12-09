(() => {
  const byId = id => document.getElementById(id);
  const fieldValue = (form, name) => String(form.elements[name]?.value || '').trim();
  function normalisePhone(input) {
    const raw = input.trim();
    if (!/^(?:\+|\d)[\d\s().-]*$/.test(raw)) return '';
    let digits = raw.replace(/\D/g, '');
    if (digits.startsWith('0027')) digits = '0' + digits.slice(4);
    else if (digits.startsWith('27')) digits = '0' + digits.slice(2);
    if (!/^0[1-8]\d{8}$/.test(digits)) return '';
    return '+27' + digits.slice(1);
  }
  function localToday() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
  function errorFor(field) {
    const value = field.value.trim();
    if (field.required && !value) return 'Please complete this field.';
    if (!value && !field.validity.badInput) return '';
    if (field.name === 'phone' && !normalisePhone(value)) return 'Enter a 10-digit South African number, for example 076 311 1936 or +27 76 311 1936.';
    if (field.name === 'email' && field.validity.typeMismatch) return 'Enter a valid email address.';
    if (field.name === 'year') {
      const year = Number(value), maxYear = new Date().getFullYear() + 1;
      if (!/^\d{4}$/.test(value) || !Number.isInteger(year) || year < 1886 || year > maxYear) return `Enter a vehicle year from 1886 to ${maxYear}.`;
    }
    if (field.name === 'mileage' && (field.validity.badInput || !/^\d+$/.test(value) || Number(value) > 9999999)) return 'Enter a whole-number mileage between 0 and 9,999,999 km.';
    if (field.name === 'date' && (field.validity.badInput || value < localToday())) return 'Choose today or a future date.';
    if (!field.validity.valid) return 'Please check this field.';
    return '';
  }
  function validateField(form, field) {
    const error = errorFor(field);
    const output = byId(`${form.id}-${field.name}-error`);
    if (output) output.textContent = error;
    if (error) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
    return !error;
  }
  function validate(form) {
    const fields = [...form.querySelectorAll('input, textarea, select')];
    let first = null;
    fields.forEach(field => { if (!validateField(form, field) && !first) first = field; });
    if (first) first.focus();
    return !first;
  }
  function prepare(form) {
    const get = name => fieldValue(form, name);
    return [
      '*Diagnostic appointment request*', '',
      `Customer: ${get('name')}`, `Telephone: ${normalisePhone(get('phone'))}`,
      `Email: ${get('email') || 'Not provided'}`, '',
      `Vehicle: ${get('year')} ${get('make')} ${get('model')}`,
      `Mileage: ${get('mileage') ? get('mileage') + ' km' : 'Not provided'}`,
      `Requested service: ${get('service')}`, `Problem: ${get('symptoms')}`,
      `Warning lights: ${get('lights') || 'Not provided'}`, `Vehicle starts: ${get('starts')}`, '',
      `Preferred date: ${get('date') || 'Flexible / to be discussed'}`,
      `Preferred time: ${get('time') || 'Flexible / to be discussed'}`,
      `Other preferences: ${get('preference') || 'Not provided'}`, '',
      'Please contact me to confirm availability. Thank you.'
    ].join('\n');
  }
  function bindErrors(form) {
    form.noValidate = true;
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('blur', () => validateField(form, field));
      field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') validateField(form, field); });
      field.addEventListener('change', () => { if (field.getAttribute('aria-invalid') === 'true') validateField(form, field); });
    });
  }
  function openWhatsApp(message) { window.location.href = 'https://wa.me/27763111936?text=' + encodeURIComponent(message); }
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return; }
    const area = document.createElement('textarea');
    area.value = text; area.setAttribute('readonly', ''); area.style.position = 'fixed'; area.style.left = '-9999px';
    document.body.appendChild(area); area.select();
    try { if (!document.execCommand('copy')) throw new Error('Copy unavailable'); } finally { area.remove(); }
  }
  const booking = byId('booking-form');
  if (booking) {
    const requested = new URLSearchParams(window.location.search).get('service');
    if (requested && [...booking.elements.service.options].some(option => option.value === requested)) booking.elements.service.value = requested;
    booking.elements.year.max = String(new Date().getFullYear() + 1);
    booking.elements.date.min = localToday();
    bindErrors(booking);
    const feedback = byId('request-feedback');
    const withValidRequest = action => { feedback.textContent = ''; if (validate(booking)) action(prepare(booking)); };
    booking.addEventListener('submit', event => { event.preventDefault(); withValidRequest(openWhatsApp); });
    byId('email-request').addEventListener('click', () => withValidRequest(message => { window.location.href = 'mailto:papakarea@gmail.com?subject=' + encodeURIComponent('Diagnostic appointment enquiry') + '&body=' + encodeURIComponent(message); }));
    byId('copy-request').addEventListener('click', () => withValidRequest(async message => {
      try { await copyText(message); feedback.textContent = 'Appointment request copied. You can paste and send it yourself.'; }
      catch (_) { feedback.textContent = 'Copy is unavailable in this browser. Please use WhatsApp or email instead.'; }
    }));
  }
  const enquiry = byId('enquiry-form');
  if (enquiry) {
    bindErrors(enquiry);
    enquiry.addEventListener('submit', event => {
      event.preventDefault(); if (!validate(enquiry)) return;
      openWhatsApp(['*General enquiry*', '', `Name: ${fieldValue(enquiry, 'name')}`, `Telephone: ${normalisePhone(fieldValue(enquiry, 'phone'))}`, '', `Enquiry: ${fieldValue(enquiry, 'message')}`].join('\n'));
    });
  }
})();
