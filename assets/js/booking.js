(() => {
  function validate(form) {
    form.querySelectorAll('input, textarea, select').forEach(field => field.setCustomValidity(''));
    form.querySelectorAll('input[required]:not([type="number"]):not([type="date"]):not([type="time"]), textarea[required]').forEach(field => {
      if (!field.value.trim()) field.setCustomValidity('Please complete this field.');
    });
    const phone = form.elements.phone;
    if (phone && phone.value.trim() && !/^[+\d\s().-]+$/.test(phone.value.trim())) phone.setCustomValidity('Enter a valid telephone number.');
    else if (phone && phone.value.trim() && (phone.value.replace(/\D/g, '').length < 9 || phone.value.replace(/\D/g, '').length > 15)) phone.setCustomValidity('Enter a telephone number with 9 to 15 digits.');
    const date = form.elements.date;
    if (date && date.value) {
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      if (date.value < today) date.setCustomValidity('Please choose today or a future date.');
    }
    return form.reportValidity();
  }
  function value(data, name) { return String(data.get(name) || '').trim(); }
  function openWhatsApp(message) { window.location.href = 'https://wa.me/27763111936?text=' + encodeURIComponent(message); }
  const booking = document.querySelector('#booking-form');
  if (booking) {
    booking.noValidate = true;
    booking.addEventListener('submit', event => {
      event.preventDefault();
      if (!validate(booking)) return;
      const data = new FormData(booking);
      const message = [
        '*Diagnostic appointment request*', '',
        `Customer: ${value(data, 'name')}`,
        `Telephone: ${value(data, 'phone')}`,
        `Email: ${value(data, 'email')}`, '',
        `Vehicle: ${value(data, 'year')} ${value(data, 'make')} ${value(data, 'model')}`,
        `Mileage: ${value(data, 'mileage')} km`,
        `Requested service: ${value(data, 'service')}`,
        `Problem: ${value(data, 'symptoms')}`,
        `Warning lights: ${value(data, 'lights')}`,
        `Vehicle starts: ${value(data, 'starts')}`, '',
        `Preferred date: ${value(data, 'date')}`,
        `Preferred time: ${value(data, 'time')}`, '',
        'Please contact me to confirm availability. Thank you.'
      ].join('\n');
      openWhatsApp(message);
    });
  }
  const enquiry = document.querySelector('#enquiry-form');
  if (enquiry) {
    enquiry.noValidate = true;
    enquiry.addEventListener('submit', event => {
      event.preventDefault();
      if (!validate(enquiry)) return;
      const data = new FormData(enquiry);
      openWhatsApp(['*General enquiry*', '', `Name: ${value(data, 'name')}`, `Telephone: ${value(data, 'phone')}`, '', `Enquiry: ${value(data, 'message')}`].join('\n'));
    });
  }
})();
