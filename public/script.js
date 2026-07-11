const form = document.getElementById('joinForm');
const submitBtn = document.getElementById('submitBtn');
const statusEl = document.getElementById('formStatus');

const fields = {
  fullName: document.getElementById('fullName'),
  speciality: document.getElementById('speciality'),
  currentLevel: document.getElementById('currentLevel'),
  phoneNumber: document.getElementById('phoneNumber'),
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

  const currentLevel = fields.currentLevel.value.trim();
  if (!currentLevel) {
    setError('currentLevel', 'الرجاء إدخال المستوى الدراسي الحالي');
    valid = false;
  } else {
    setError('currentLevel', '');
  }

  const phoneNumber = fields.phoneNumber.value.trim();
  const phonePattern = /^[0-9+\s-]{8,15}$/;
  if (!phoneNumber || !phonePattern.test(phoneNumber)) {
    setError('phoneNumber', 'الرجاء إدخال رقم هاتف صحيح');
    valid = false;
  } else {
    setError('phoneNumber', '');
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
    currentLevel: fields.currentLevel.value.trim(),
    phoneNumber: fields.phoneNumber.value.trim(),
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