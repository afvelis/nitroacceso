// ui-modals.js — Módulos de diálogo accesibles (P2-02).
// Único punto de definición: alerta, confirmación y prompt.
// Todos: role="dialog", aria-modal="true", foco atrapado, cierre con Escape.
// Incluirlo antes que cualquier script que use modalAlert/modalConfirm/modalPrompt.

(function() {
  var counter = 0;

  function crearBase(titulo, mensaje, acciones, tieneInput) {
    var id = ++counter;
    var fondo = document.createElement('div');
    fondo.className = 'modal-fondo';
    fondo.setAttribute('role', 'dialog');
    fondo.setAttribute('aria-modal', 'true');
    fondo.setAttribute('aria-labelledby', 'modal-t-' + id);
    fondo.setAttribute('aria-describedby', 'modal-m-' + id);

    var html =
      '<div class="modal-caja" tabindex="-1">' +
        '<div class="modal-titulo" id="modal-t-' + id + '">' + escaparHtml(titulo) + '</div>' +
        '<div class="modal-mensaje" id="modal-m-' + id + '">' + escaparHtml(mensaje) + '</div>';

    if (tieneInput) {
      html += '<input type="text" id="modal-prompt-input" class="mb-14" autocomplete="off">';
    }

    html += '<div class="modal-acciones">' + acciones + '</div>';
    html += '</div>';

    fondo.innerHTML = html;
    return { fondo: fondo, input: tieneInput ? fondo.querySelector('#modal-prompt-input') : null };
  }

  function engancharEscape(fondo, resolver, modoCancel) {
    function onKey(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        fondo.remove();
        fondo.removeEventListener('keydown', onKey);
        resolver(modoCancel ? null : true);
      }
    }
    fondo.addEventListener('keydown', onKey);
  }

  // Focus trapping: Tab cicla entre el primer y ultimo focusable del modal.
  function engancharFocusTrap(fondo, caja) {
    var focusables = caja.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    function onKey(e) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    fondo.addEventListener('keydown', onKey);
    fondo.__focusTrap = onKey;
  }

  window.modalAlert = function(mensaje, titulo) {
    titulo = titulo || 'Aviso';
    return new Promise(function(resolve) {
      var b = crearBase(titulo, mensaje,
        '<button class="btn" data-modal-action="ok">Aceptar</button>', false);
      document.body.appendChild(b.fondo);
      var caja = b.fondo.querySelector('.modal-caja');
      caja.focus();
      engancharFocusTrap(b.fondo, caja);
      b.fondo.addEventListener('click', function(e) {
        if (e.target === b.fondo || e.target.dataset.modalAction === 'ok') { b.fondo.remove(); resolve(true); }
      });
      engancharEscape(b.fondo, resolve, false);
    });
  };

  window.modalConfirm = function(mensaje, titulo, opciones) {
    titulo = titulo || 'Confirmar';
    opciones = opciones || {};
    var requiereCheck = !!opciones.requiereCheck;
    var checkTexto = opciones.checkTexto || 'Confirmo que revisé la información.';
    var btnTexto = opciones.btnTexto || 'Aceptar';
    var cancelTexto = opciones.cancelTexto || 'Cancelar';
    var claseColor = (opciones.colorBoton && /^btn-[a-z0-9-]+$/.test(opciones.colorBoton))
      ? ' ' + opciones.colorBoton : '';
    return new Promise(function(resolve) {
      var b = crearBase(titulo, mensaje,
        '<button class="btn btn-gris" data-modal-action="cancel">' + escaparHtml(cancelTexto) + '</button>' +
        '<button class="btn' + claseColor + '" data-modal-action="ok"' + (requiereCheck ? ' disabled' : '') + '>' +
          escaparHtml(btnTexto) + '</button>', false);
      var chk = null;
      if (requiereCheck) {
        var extra = document.createElement('label');
        extra.className = 'check-linea';
        chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.className = 'modal-check';
        var span = document.createElement('span');
        span.textContent = checkTexto;
        extra.appendChild(chk);
        extra.appendChild(span);
        var acciones = b.fondo.querySelector('.modal-acciones');
        acciones.parentNode.insertBefore(extra, acciones);
      }
      document.body.appendChild(b.fondo);
      var caja = b.fondo.querySelector('.modal-caja');
      caja.focus();
      if (chk) {
        var btnOk = b.fondo.querySelector('[data-modal-action="ok"]');
        chk.addEventListener('change', function() { btnOk.disabled = !chk.checked; });
      }
      engancharFocusTrap(b.fondo, caja);
      b.fondo.addEventListener('click', function(e) {
        if (e.target === b.fondo || e.target.dataset.modalAction === 'cancel') {
          b.fondo.remove(); resolve(false); return;
        }
        if (e.target.dataset.modalAction === 'ok') {
          if (chk && !chk.checked) return;
          b.fondo.remove(); resolve(true);
        }
      });
      engancharEscape(b.fondo, resolve, true);
    });
  };

  window.modalPrompt = function(mensaje, valorInicial, titulo, esClave) {
    titulo = titulo || 'Ingresar';
    esClave = esClave || false;
    return new Promise(function(resolve) {
      var b = crearBase(titulo, mensaje,
        '<button class="btn btn-gris" data-modal-action="cancel">' + escaparHtml(cancelTexto) + '</button>' +
        '<button class="btn" data-modal-action="ok">Aceptar</button>', true);
      document.body.appendChild(b.fondo);
      var caja = b.fondo.querySelector('.modal-caja');
      var inp = b.input;
      if (esClave) inp.type = 'password';
      inp.value = valorInicial || '';
      setTimeout(function() { caja.focus(); inp.focus(); inp.select(); }, 50);
      engancharFocusTrap(b.fondo, caja);
      b.fondo.addEventListener('click', function(e) {
        if (e.target === b.fondo || e.target.dataset.modalAction === 'cancel') {
          b.fondo.remove(); resolve(null); return;
        }
        if (e.target.dataset.modalAction === 'ok') { b.fondo.remove(); resolve(inp.value); }
      });
      inp.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') { e.preventDefault(); b.fondo.remove(); resolve(inp.value); }
        if (e.key === 'Escape') { e.preventDefault(); b.fondo.remove(); resolve(null); }
      });
    });
  };

  // Sobrescritura: alert() nativo → modal propio.
  if (typeof window.alert !== 'function' || window.alert.name !== 'modalAlert') {
    window.alert = function(msg) { window.modalAlert(String(msg)); };
  }
})();