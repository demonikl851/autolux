document.addEventListener('DOMContentLoaded', () => {
  // 1. Мобильное меню (бургер)
  const burgerBtn = document.getElementById('burgerBtn');
  const navMenu = document.getElementById('navMenu');

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  // 2. Интерактивный калькулятор стоимости
  let multiplier = 1;
  const carBtns = document.querySelectorAll('.car-btn');
  const checkboxes = document.querySelectorAll('.calc-services input[type="checkbox"]');
  const totalEl = document.getElementById('totalPrice');
  const calcOrderBtn = document.getElementById('calcOrderBtn');

  function updateTotal() {
    let baseSum = 0;
    const selectedNames = [];

    checkboxes.forEach(cb => {
      if (cb.checked) {
        baseSum += Number(cb.value) || 0;
        if (cb.dataset.name) selectedNames.push(cb.dataset.name);
      }
    });

    const finalSum = Math.round(baseSum * multiplier);
    const formatted = finalSum.toLocaleString('ru-RU') + ' ₽';

    if (totalEl) {
      totalEl.textContent = formatted;
    }

    if (calcOrderBtn) {
      const carActive = document.querySelector('.car-btn.active');
      const carLabel = carActive ? carActive.textContent.split(' (')[0] : 'Авто';
      const servicesText = selectedNames.length ? selectedNames.join(', ') : 'Консультация';
      calcOrderBtn.dataset.service = `${carLabel}: ${servicesText} (${formatted})`;
    }
  }

  carBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      carBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      multiplier = Number(btn.dataset.mult) || 1;
      updateTotal();
    });
  });

  checkboxes.forEach(cb => {
    cb.addEventListener('change', updateTotal);
  });

  updateTotal();

  // 3. Модальное окно записи
  const modal = document.getElementById('orderModal');
  const closeModalBtn = document.getElementById('closeModal');
  const serviceInput = document.getElementById('serviceInput');
  const orderForm = document.getElementById('orderForm');
  const successMsg = document.getElementById('formSuccess');

  document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!modal) return;
      if (serviceInput) {
        serviceInput.value = btn.dataset.service || 'Запись на сервис';
      }
      if (orderForm) orderForm.style.display = 'block';
      if (successMsg) successMsg.style.display = 'none';
      modal.classList.add('open');
    });
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      orderForm.style.display = 'none';
      if (successMsg) successMsg.style.display = 'block';
      setTimeout(() => {
        if (modal) modal.classList.remove('open');
        orderForm.reset();
      }, 2200);
    });
  }
});