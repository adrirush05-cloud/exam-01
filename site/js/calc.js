document.addEventListener('DOMContentLoaded', () => {
  const totalEl = document.getElementById('total');
  if (!totalEl) return;

  // Базовые цены за 60 мин: Выгодный, Комфортный, Усиленный
  const prices = {
    1: Array.of(500, 550, 650), // Английский
    2: Array.of(700, 760, 820), // Китайский
    3: Array.of(650, 720, 800), // Итальянский
    4: Array.of(600, 700, 780)  // Испанский
  };

  let tarIdx = 1; // 0 = Выгодный, 1 = Комфортный, 2 = Усиленный
  let mult = 1;   // 0.85 = 45 мин, 1 = 60 мин, 1.3 = 90 мин
  let qty = 10;   // от 8 до 15
  let tarName = 'Комфортный';
  let durName = '60 мин';

  const lang = document.getElementById('c-lang');
  const tarCards = document.querySelectorAll('#c-tar .tar');

  function update() {
    const langPrices = prices[lang.value] || prices[2];

    // Обновляем цены на карточках тарифов
    tarCards.forEach((card, idx) => {
      const p = Math.round(langPrices[idx] * mult);
      card.querySelector('span').textContent = `${p} руб. / занятие`;
    });

    const unitPrice = Math.round(langPrices[tarIdx] * mult);
    const total = unitPrice * qty;
    const langText = lang.options[lang.selectedIndex].text;

    totalEl.textContent = `${total.toLocaleString('ru-RU')} руб.`;
    document.getElementById('meta').textContent = `${unitPrice} руб. × ${qty} занятий`;
    document.getElementById('desc').textContent = `${langText} · ${tarName} · ${durName}`;
    document.getElementById('go-sign').href = `signup.html?c=${lang.value}`;
  }

  // Выбор языка
  lang.addEventListener('change', update);

  // Выбор длительности (45 / 60 / 90 мин)
  document.querySelectorAll('#c-dur button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#c-dur button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mult = parseFloat(btn.dataset.m);
      durName = btn.textContent;
      update();
    });
  });

  // Выбор тарифа
  tarCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      tarCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      tarIdx = idx;
      tarName = card.querySelector('b').textContent;
      update();
    });
  });

  // Кнопки - и + (от 8 до 15)
  document.getElementById('minus').addEventListener('click', () => {
    if (qty > 8) {
      qty--;
      document.getElementById('qty').textContent = qty;
      update();
    }
  });

  document.getElementById('plus').addEventListener('click', () => {
    if (qty < 15) {
      qty++;
      document.getElementById('qty').textContent = qty;
      update();
    }
  });

  update();
});
