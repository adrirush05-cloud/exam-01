document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signup');
  if (!form) return;

  const fio = document.getElementById('fio'),
        phone = document.getElementById('phone'),
        email = document.getElementById('email'),
        course = document.getElementById('course'),
        agree = document.getElementById('agree');

  const cParam = new URLSearchParams(location.search).get('c');
  if (cParam) course.value = cParam;

  phone.oninput = () => {
    let d = phone.value.replace(/\D/g, '');
    if (!d) return phone.value = '';
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);
    phone.value = '+7' + (d.length > 1 ? '(' + d.slice(1, 4) : '') + (d.length >= 4 ? ')' : '') +
      (d.length > 4 ? '-' + d.slice(4, 7) : '') + (d.length > 7 ? '-' + d.slice(7, 9) : '') + (d.length > 9 ? '-' + d.slice(9, 11) : '');
  };

  form.onsubmit = async e => {
    e.preventDefault();
    const checks = [
      [fio, /^[А-Яа-яЁё\s]{5,}$/.test(fio.value.trim())],
      [phone, /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/.test(phone.value)],
      [email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())],
      [course, Boolean(course.value)],
      [agree, agree.checked]
    ];

    let ok = true;
    checks.forEach(([el, valid]) => {
      el.closest('.field').classList.toggle('err', !valid);
      if (!valid) ok = false;
    });
    if (!ok) return;

    try {
      await fetch('../server/save.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fio: fio.value.trim(),
          phone: phone.value,
          email: email.value.trim(),
          course_id: +course.value
        })
      });
    } catch (_) {}

    document.getElementById('box-form').hidden = true;
    document.getElementById('box-ok').hidden = false;
  };
});
