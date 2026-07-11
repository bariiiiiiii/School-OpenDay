const form = document.getElementById('joinForm');
const submitBtn = document.getElementById('submitBtn');
const statusEl = document.getElementById('formStatus');

const fields = {
  fullName: document.getElementById('fullName'),
  speciality: document.getElementById('speciality'),
  bacYear: document.getElementById('bacYear'),
};

function setError(fieldName, message) {
  const input = fields[fieldName];
  const errorEl = document.getElementById('err-' + fieldName);
  input.closest('.field').classList.toggle('invalid', Boolean(message));
  errorEl.textContent = message || '';
}

function validate() {
  let valid = true;

  const fullName = fields.fullName.value.trim();
  if (!fullName) {
    setError('fullName', 'الرجاء إدخال الاسم واللقب');
    valid = false;
  } else {
    setError('fullName', '');
  }

  const speciality = fields.speciality.value.trim();
  if (!speciality) {
    setError('speciality', 'الرجاء إدخال التخصص');
    valid = false;
  } else {
    setError('speciality', '');
  }

  const bacYear = fields.bacYear.value.trim();
  const yearNum = Number(bacYear);
  const currentYear = new Date().getFullYear();
  if (!bacYear || !Number.isInteger(yearNum) || yearNum < 1990 || yearNum > currentYear + 1) {
    setError('bacYear', 'الرجاء إدخال سنة صحيحة');
    valid = false;
  } else {
    setError('bacYear', '');
  }

  return valid;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  if (!validate()) return;

  const payload = {
    fullName: fields.fullName.value.trim(),
    speciality: fields.speciality.value.trim(),
    bacYear: Number(fields.bacYear.value.trim()),
  };

  submitBtn.disabled = true;
  submitBtn.classList.add('loading');

  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw new Error(data.message || 'حدث خطأ أثناء الإرسال');
    }

    statusEl.textContent = 'تم الإرسال بنجاح، شكراً لانضمامك!';
    statusEl.className = 'form-status success';
    form.reset();
  } catch (err) {
    statusEl.textContent = err.message || 'تعذر الإرسال، حاول مرة أخرى';
    statusEl.className = 'form-status error';
  } finally {
    submitBtn.disabled = false;
    submitBtn.classList.remove('loading');
  }
});
