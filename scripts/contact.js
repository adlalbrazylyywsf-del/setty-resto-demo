// نموذج تجريبي: مفيش إرسال فعلي، فبنمنع الإرسال ونقول للمستخدم إن ده عرض فقط.
const form = document.getElementById('project-form');
const status = document.getElementById('form-status');

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = 'ده نموذج تجريبي: مفيش إرسال فعلي ومفيش بيانات بتتسجل.';
  });
}
