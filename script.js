// Estado simple de la aplicación
const appState = {
  studentName: '',
  deliveryPoint: 'Explanada Biblioteca Central',
  selectedProduct: null
};

// 1. NAVEGACIÓN ENTRE PANTALLAS
function navigateTo(screenId) {
  // Ocultar todas las pantallas
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });

  // Mostrar la pantalla seleccionada
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
  }

  // Actualizar estado activo en la barra de navegación
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.target === screenId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. VALIDACIÓN DE FORMULARIO CON FEEDBACK CLARO
const studentForm = document.getElementById('student-form');

studentForm.addEventListener('submit', function (event) {
  event.preventDefault();

  // Obtener referencias de campos
  const fullname = document.getElementById('fullname');
  const email = document.getElementById('email');
  const faculty = document.getElementById('faculty');
  const password = document.getElementById('password');
  const statusBanner = document.getElementById('form-status');

  let isValid = true;

  // Validar Nombre
  if (fullname.value.trim().length < 3) {
    showFieldError(fullname, 'error-fullname', 'Ingresa tu nombre completo (mínimo 3 letras).');
    isValid = false;
  } else {
    clearFieldError(fullname, 'error-fullname');
  }

  // Validar Correo universitario
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    showFieldError(email, 'error-email', 'Ingresa un correo electrónico válido (ej. nombre@universidad.edu).');
    isValid = false;
  } else {
    clearFieldError(email, 'error-email');
  }

  // Validar Punto de entrega
  if (faculty.value === '') {
    showFieldError(faculty, 'error-faculty', 'Selecciona un pabellón para entregar tu pedido.');
    isValid = false;
  } else {
    clearFieldError(faculty, 'error-faculty');
  }

  // Validar Contraseña
  if (password.value.length < 6) {
    showFieldError(password, 'error-password', 'La contraseña debe tener al menos 6 caracteres.');
    isValid = false;
  } else {
    clearFieldError(password, 'error-password');
  }

  // Si todo es válido, guardar datos y avanzar
  if (isValid) {
    appState.studentName = fullname.value.trim().split(' ')[0];
    appState.deliveryPoint = faculty.options[faculty.selectedIndex].text;

    // Personalizar saludo en la pantalla de menú
    document.getElementById('user-greeting').textContent =
      `Hola ${appState.studentName} • Entrega en: ${appState.deliveryPoint}`;

    // Mostrar mensaje de éxito antes de redirigir
    statusBanner.textContent = '✓ Datos guardados correctamente. Redirigiendo al menú...';
    statusBanner.className = 'status-banner success';

    setTimeout(() => {
      statusBanner.classList.add('hidden');
      navigateTo('menu');
    }, 1100);
  }
});

function showFieldError(inputEl, errorId, message) {
  inputEl.classList.add('input-error');
  document.getElementById(errorId).textContent = message;
}

function clearFieldError(inputEl, errorId) {
  inputEl.classList.remove('input-error');
  document.getElementById(errorId).textContent = '';
}

// 3. MODAL DE CONFIRMACIÓN Y ESTADO DEL PEDIDO
const modal = document.getElementById('confirm-modal');

function selectProduct(name, price) {
  appState.selectedProduct = { name, price };

  document.getElementById('modal-product-name').textContent = name;
  document.getElementById('modal-product-price').textContent = `$${price.toFixed(2)}`;
  document.getElementById('modal-delivery-point').textContent =
    `Punto de entrega: ${appState.deliveryPoint}`;

  modal.classList.remove('hidden');
}

function closeModal() {
  modal.classList.add('hidden');
}

// Cerrar modal al hacer clic fuera de la tarjeta o presionar ESC (Control del usuario)
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// Confirmar pedido y activar barra de seguimiento en tiempo real
function confirmOrder() {
  closeModal();

  const tracker = document.getElementById('order-tracker');
  const title = document.getElementById('tracker-title');
  const eta = document.getElementById('tracker-eta');
  const progress = document.getElementById('tracker-progress');
  const desc = document.getElementById('tracker-desc');

  tracker.classList.remove('hidden');
  title.textContent = `Preparando: ${appState.selectedProduct.name}`;
  eta.textContent = 'Llega en 12 min';
  progress.style.width = '35%';
  desc.textContent = `Tu orden está en cocina y irá hacia ${appState.deliveryPoint}.`;

  // Simulación de avance del pedido para demostrar visibilidad de estado
  setTimeout(() => {
    title.textContent = `¡Repartidor en camino con tu pedido!`;
    eta.textContent = 'Llega en 4 min';
    progress.style.width = '75%';
    desc.textContent = `Acércate a ${appState.deliveryPoint} para recibir tu comida.`;
  }, 4000);
}