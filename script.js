/* ============================================
   Sin Fronteras - Interacciones JavaScript
   ============================================ */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function () {

  // ============================================
  // 1. MENÚ RESPONSIVE (hamburguesa)
  // ============================================
  const menuToggle = document.getElementById('menuToggle');
  const navLista = document.getElementById('navLista');

  // Abrir/cerrar menú al hacer clic en el botón hamburguesa
  menuToggle.addEventListener('click', function () {
    navLista.classList.toggle('activa');
    // Animar las barras del menú hamburguesa
    this.classList.toggle('activo');
  });

  // Cerrar menú al hacer clic en un enlace de navegación
  const enlacesNav = navLista.querySelectorAll('a');
  enlacesNav.forEach(function (enlace) {
    enlace.addEventListener('click', function () {
      navLista.classList.remove('activa');
      menuToggle.classList.remove('activo');
    });
  });

  // ============================================
  // 2. ANIMACIÓN DEL CONTADOR DE ESTADÍSTICAS
  // ============================================
  const contadores = document.querySelectorAll('.stat-numero');
  let contadoresAnimados = false;

  /**
   * Anima un número desde 0 hasta el valor objetivo
   * @param {HTMLElement} elemento - El elemento que muestra el número
   * @param {number} objetivo - El número final al que se debe llegar
   */
  function animarContador(elemento, objetivo) {
    let actual = 0;
    // Calcular el incremento para que la animación dure ~2 segundos
    const incremento = Math.ceil(objetivo / 80);
    const intervalo = setInterval(function () {
      actual += incremento;
      if (actual >= objetivo) {
        actual = objetivo;
        clearInterval(intervalo);
      }
      // Agregar el símbolo + para números grandes
      elemento.textContent = actual >= 1000
        ? actual.toLocaleString() + '+'
        : actual;
    }, 25);
  }

  // Usar Intersection Observer para iniciar la animación cuando sea visible
  function iniciarContadores() {
    if (contadoresAnimados) return;
    contadores.forEach(function (contador) {
      const objetivo = parseInt(contador.getAttribute('data-target'));
      animarContador(contador, objetivo);
    });
    contadoresAnimados = true;
  }

  // ============================================
  // 3. ANIMACIONES AL HACER SCROLL
  // ============================================
  const elementosAnimar = document.querySelectorAll('.animar');

  // Observador para detectar elementos visibles en pantalla
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, {
    threshold: 0.15 // Se activa cuando el 15% del elemento es visible
  });

  // Observar cada elemento con la clase "animar"
  elementosAnimar.forEach(function (elemento) {
    observador.observe(elemento);
  });

  // Observar la sección del hero para los contadores
  const heroSection = document.getElementById('inicio');
  const observadorHero = new IntersectionObserver(function (entradas) {
    if (entradas[0].isIntersecting) {
      iniciarContadores();
    }
  }, { threshold: 0.3 });
  observadorHero.observe(heroSection);

  // ============================================
  // 4. MODAL DE DETALLES DEL CURSO
  // ============================================
  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitulo = document.getElementById('modalTitulo');
  const modalDescripcion = document.getElementById('modalDescripcion');
  const modalDuracion = document.getElementById('modalDuracion');
  const modalHorario = document.getElementById('modalHorario');
  const modalCerrar = document.getElementById('modalCerrar');
  const modalInscribirse = document.getElementById('modalInscribirse');

  // Obtener todos los botones "Ver más"
  const botonesVerMas = document.querySelectorAll('.btn-ver-mas');

  // Abrir modal con información del curso seleccionado
  botonesVerMas.forEach(function (boton) {
    boton.addEventListener('click', function () {
      // Leer los datos del botón (atributos data-*)
      modalTitulo.textContent = this.getAttribute('data-nombre');
      modalDescripcion.textContent = this.getAttribute('data-descripcion');
      modalDuracion.innerHTML = '<strong>Duración:</strong> ' + this.getAttribute('data-duracion');
      modalHorario.innerHTML = '<strong>Horario:</strong> ' + this.getAttribute('data-horario');
      // Mostrar el modal
      modalOverlay.classList.add('activo');
      // Bloquear scroll del body
      document.body.style.overflow = 'hidden';
    });
  });

  // Cerrar modal con el botón X
  modalCerrar.addEventListener('click', cerrarModal);

  // Cerrar modal al hacer clic fuera del contenido
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) {
      cerrarModal();
    }
  });

  // Cerrar modal al hacer clic en "Quiero inscribirme"
  modalInscribirse.addEventListener('click', cerrarModal);

  // Cerrar modal con la tecla Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('activo')) {
      cerrarModal();
    }
  });

  /**
   * Cierra el modal y restaura el scroll
   */
  function cerrarModal() {
    modalOverlay.classList.remove('activo');
    document.body.style.overflow = '';
  }

  // ============================================
  // 5. FORMULARIO DE CONTACTO
  // ============================================
  const formulario = document.getElementById('formContacto');
  const mensajeExito = document.getElementById('mensajeExito');

  formulario.addEventListener('submit', function (e) {
    // Evitar que la página se recargue
    e.preventDefault();

    // Obtener los valores del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const cursoInteres = document.getElementById('curso-interes').value;
    const mensaje = document.getElementById('mensaje').value.trim();

    // Validar que todos los campos estén completos
    if (!nombre || !email || !cursoInteres || !mensaje) {
      alert('Por favor, completa todos los campos del formulario.');
      return;
    }

    // Validar formato de correo electrónico
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      alert('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    // Simular envío del formulario (mostrar mensaje de éxito)
    formulario.style.display = 'none';
    mensajeExito.classList.add('visible');

    // Limpiar el formulario
    formulario.reset();

    // Restaurar formulario después de 5 segundos
    setTimeout(function () {
      formulario.style.display = '';
      mensajeExito.classList.remove('visible');
    }, 5000);
  });

  // ============================================
  // 6. EFECTO DE SCROLL EN EL HEADER
  // ============================================
  const header = document.getElementById('header');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.06)';
    }
  });

  // ============================================
  // 7. SCROLL SUAVE PARA ENLACES INTERNOS
  // ============================================
  const enlacesInternos = document.querySelectorAll('a[href^="#"]');

  enlacesInternos.forEach(function (enlace) {
    enlace.addEventListener('click', function (e) {
      e.preventDefault();
      const destino = document.querySelector(this.getAttribute('href'));
      if (destino) {
        const offsetTop = destino.offsetTop - 70; // Compensar altura del header fijo
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

}); // Fin de DOMContentLoaded
