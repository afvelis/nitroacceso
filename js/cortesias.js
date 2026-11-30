function $(id){ return document.getElementById(id); }
function aviso(id, texto, ok){
  var el = $(id);
  el.textContent = texto;
  el.style.color = ok ? 'var(--acento)' : 'var(--aviso)';
}
function boton(texto, clase, fn){
  var b = document.createElement('button');
  b.className = 'btn ' + clase;
  b.textContent = texto;
  b.onclick = function(e){ fn(e.target); };
  return b;
}
function botonMini(texto, clase, fn){
  var b = document.createElement('button');
  b.className = 'btn ' + clase + ' btn-mini';
  b.textContent = texto;
  b.onclick = function(e){ fn(e.target); };
  return b;
}

function abrirModal(opts){
  return new Promise(function(resolve){
    var id = ++cortModalId;
    var fondo = document.createElement('div');
    fondo.className = 'modal-fondo';
    fondo.setAttribute('role', 'dialog');
    fondo.setAttribute('aria-modal', 'true');
    fondo.setAttribute('aria-labelledby', 'modal-t-cort-' + id);
    var caja = document.createElement('div');
    caja.className = 'modal-caja' + (opts.grande ? ' modal-caja-grande' : '');
    caja.setAttribute('tabindex', '-1');
    caja.innerHTML =
      '<h3 class="modal-titulo" id="modal-t-cort-' + id + '">' + escaparHtml(opts.titulo || '') + '</h3>' +
      '<div class="modal-mensaje">' + (opts.mensaje || '') + '</div>' +
      '<div class="modal-botones"></div>';
    var contB = caja.querySelector('.modal-botones');
    (opts.botones || []).forEach(function(b){
      var btn = document.createElement('button');
      btn.className = 'btn ' + (b.clase || 'btn-gris');
      btn.setAttribute('data-cort-action', 'ok');
      btn.textContent = b.texto;
      btn.onclick = function(){
        if (fondo.parentNode) fondo.parentNode.removeChild(fondo);
        resolve(b.valor);
      };
      contB.appendChild(btn);
    });
    fondo.appendChild(caja);
    document.body.appendChild(fondo);
    caja.focus();
    fondo.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ fondo.remove(); resolve(false); } });
    fondo.addEventListener('click', function(e){
      if(e.target === fondo){ fondo.remove(); resolve(false); }
    });
  });
}
var cortModalId = 0; // P2-02 contador para aria-labelledby
function modalAlert(titulo, mensaje){ return abrirModal({titulo: titulo, mensaje: mensaje, botones: [{texto:'Aceptar', clase:'btn-verde', valor:true}]}); }
function modalConfirm(titulo, mensaje, textoOk, textoCancel){
  return abrirModal({titulo: titulo, mensaje: mensaje, botones: [
    {texto: textoCancel || 'Cancelar', clase:'btn-gris', valor:false},
    {texto: textoOk || 'Aceptar', clase:'btn-verde', valor:true}
  ]});
}

async function copiarTexto(txt, btn){
  const original = btn ? btn.textContent : '';
  try {
    await navigator.clipboard.writeText(txt);
    if(btn) { btn.textContent = '¡Copiado!'; setTimeout(() => { btn.textContent = original; }, 1500); }
  } catch (e) {
    var ta = document.createElement('textarea'); ta.value = txt;
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); if(btn){ btn.textContent = '¡Copiado!'; setTimeout(() => { btn.textContent = original; }, 1500); } } catch (e2) {}
    document.body.removeChild(ta);
  }
}
function fechaBonita(iso){
  try { return new Date(iso).toLocaleDateString('es-VE', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' }); } catch (e) { return ''; }
}
function urlWA(texto){ return 'https://wa.me/?text=' + encodeURIComponent(texto); }
function urlMail(asunto, cuerpo){ return 'mailto:?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo); }
function razonLegible(r, causa){
  var map = { prensa:'Prensa', vinculo_familiar:'Vinculo familiar', premio:'Premio', autoridad:'Autoridad', otros:'Otros' };
  var t = map[r] || r;
  if (r === 'otros' && causa) t += ': ' + causa;
  return t;
}
function diasTexto(d1, d2){
  if (d1 && d2) return 'Día 1 y Día 2';
  if (d1) return 'Día 1';
  if (d2) return 'Día 2';
  return '-';
}
function msgErrorCortesia(r){
  var map = {
    ERR_DATOS: 'Faltan datos obligatorios o hay campos vacios. Revisa el formulario.',
    ERR_CEDULA_REPETIDA: 'Hay una cedula repetida dentro del mismo dia.',
    ERR_NO_EXISTE: 'Esa cortesia ya no existe. Recarga la pagina.',
    ERR_ANULADA: 'Esa cortesia esta anulada: ya no se puede modificar.',
    ERR_MODO: 'Esa accion no aplica para esta modalidad de cortesia.',
    ERR_YA_EXISTE: 'Ese dia ya esta agregado en esta cortesia.',
    ERR_USADA: 'No se puede editar: esa cortesia ya fue usada.',
    ERR_NO_LISTA: 'Esa cortesia no tiene lista para ese dia.',
    ERR_DIA: 'Ese dia no está autorizado para esta cortesía.',
    ERR_CONFIG: 'Error de configuración del sistema.'
  };
  return map[r] || ('El sistema respondio: ' + r);
}

function tituloCortesia(c){
  if (c.tipo === 'lista') return c.nombre_organizacion || 'Lista';
  var nom = (c.persona_nombre || '').trim();
  var ape = (c.persona_apellido || '').trim();
  var completo = (nom + ' ' + ape).trim();
  if (c.tipo === 'premiacion'){
    var base = completo || 'Ganador';
    return c.concurso ? (base + ' · ' + c.concurso) : base;
  }
  return completo || 'Cortesía individual';
}
function textoBuscable(c){
  var partes = [ tituloCortesia(c), c.codigo_link, razonLegible(c.razon, c.causa), diasTexto(c.dia1, c.dia2), c.tipo === 'lista' ? 'lista' : (c.tipo === 'premiacion' ? 'premiacion' : 'individual') ];
  if (c.concurso) partes.push(c.concurso);
  if (c.aliado) partes.push(c.aliado);
  return partes.join(' ').toLowerCase();
}

var ses = leerSesion();
var cortesiasCache = [];
var estadoDias = { dia_activo: 1, dia1_cerrado: false, dia2_cerrado: false };
var flashCodigo = null;

function diaCerrado(dia){
  if (dia === 1) return !!estadoDias.dia1_cerrado;
  if (dia === 2) return !!estadoDias.dia2_cerrado;
  return false;
}
function eventoCompletoCerrado(){
  return !!estadoDias.dia1_cerrado && !!estadoDias.dia2_cerrado;
}
function estaCongelada(c){
  if (c.tipo === 'premiacion') return eventoCompletoCerrado();
  var dias = [];
  if (c.dia1) dias.push(1);
  if (c.dia2) dias.push(2);
  if (!dias.length) return true;
  for (var i = 0; i < dias.length; i++){ if (!diaCerrado(dias[i])) return false; }
  return true;
}
function textoReclamadas(c){
  var partes = [];
  if (c.dia1){
    var total = (c.tipo === 'premiacion') ? (c.cupones_total || 0) : (c.personas_dia1 || 0);
    partes.push('D1: ' + (c.reclamadas_dia1 || 0) + '/' + total);
  }
  if (c.dia2){
    var total2 = (c.tipo === 'premiacion') ? (c.cupones_total || 0) : (c.personas_dia2 || 0);
    partes.push('D2: ' + (c.reclamadas_dia2 || 0) + '/' + total2);
  }
  if (!partes.length) return '-';
  return partes.join('<br>');
}

function agregarFilaPersona(contId){
  var cont = $(contId);
  var fila = document.createElement('div');
  fila.className = 'fila-persona';
  fila.innerHTML = '<input placeholder="Nombre" class="pNom">' + '<input placeholder="Apellido" class="pApe">' + '<input placeholder="Cedula" class="pCed">';
  var q = boton('Quitar', 'btn-rojo', function(){ fila.remove(); });
  fila.appendChild(q);
  cont.appendChild(fila);
}
function leerFilas(contId){
  var filas = $(contId).querySelectorAll('.fila-persona');
  var out = [];
  for (var i = 0; i < filas.length; i++) {
    var nom = filas[i].querySelector('.pNom').value.trim();
    var ape = filas[i].querySelector('.pApe').value.trim();
    var ced = filas[i].querySelector('.pCed').value.trim();
    if (!nom && !ape && !ced) continue;
    if (!nom || !ape || !ced) return { error: 'Hay una fila de persona incompleta: nombre, apellido y cedula son obligatorios.' };
    out.push({ nombre: nom, apellido: ape, cedula: ced });
  }
  return { personas: out };
}

function actualizarVisibilidadCortesia(){
  var modo = $('kModo').value;
  var razon = $('kRazon').value;
  var razonEspecial = (razon === 'prensa' || razon === 'autoridad');
  var esPremiacion = (modo === 'premiacion');
  $('zonaOrg').style.display = (modo === 'lista') ? 'block' : 'none';
  $('zonaListas').style.display = (modo === 'lista') ? 'block' : 'none';
  $('zonaInd').style.display = (modo === 'individual') ? 'block' : 'none';
  $('zonaPremiacion').style.display = esPremiacion ? 'block' : 'none';
  $('zonaRazon').style.display = esPremiacion ? 'none' : 'block';
  $('zonaCausa').style.display = (!esPremiacion && razon === 'otros') ? 'block' : 'none';
  $('bloqueDia2').style.display = (modo === 'lista' && razonEspecial) ? 'block' : 'none';
  $('notaNormal').style.display = esPremiacion ? 'none' : 'block';
  var bloqueo = eventoCompletoCerrado();
  $('avisoEventoCerrado').style.display = bloqueo ? 'block' : 'none';
  if (esPremiacion && bloqueo){
    $('btnCrearCortesia').disabled = true;
  } else {
    $('btnCrearCortesia').disabled = false;
  }
}

async function crearCortesia(){
  var modo = $('kModo').value;
  var razon = $('kRazon').value;
  var causa = $('kCausa').value.trim();
  var d1 = true;
  var d2 = false;

  if (modo === 'premiacion'){
    if (eventoCompletoCerrado()){
      await modalAlert('Evento ya pasó', 'El evento ya terminó (ambos días cerrados). El módulo de premiación es de solo lectura.');
      return;
    }
    var pnom = $('kPNom').value.trim();
    var pape = $('kPApe').value.trim();
    var pced = $('kPCed').value.trim();
    var pcon = $('kPCon').value.trim();
    var pali = $('kPAli').value.trim();
    var pcup = parseInt($('kPCup').value, 10);
    if (!pnom || !pape || !pced) { await modalAlert('Faltan datos', 'Nombre, apellido y cédula del ganador son obligatorios.'); return; }
    if (!pcon) { await modalAlert('Falta el concurso', 'Escriba el nombre del concurso en el que ganó.'); return; }
    if (!pali) { await modalAlert('Falta el aliado', 'Escriba el nombre del aliado u organización que realiza el concurso.'); return; }
    if (!pcup || pcup < 1) { await modalAlert('Falta la cantidad', 'Indique cuántos cupones (entradas) ganó. Debe ser 1 o más.'); return; }

    var soloDia1 = await modalConfirm(
      'Premiación',
      'Se creará la premiación de <strong>' + escaparHtml(pnom + ' ' + pape) + '</strong> (' + pcup + ' cupones).<br><br>¿Es <strong>solo para el Día 1</strong> (por defecto) o también para el <strong>Día 2</strong>?',
      'Solo Día 1',
      'Día 1 y Día 2'
    );
    if (!soloDia1) d2 = true;

    var codigoP;
    try {
      codigoP = await llamar('f_admin_crear_cortesia_premiacion', {
        p_token: ses.token, p_nombre: pnom, p_apellido: pape, p_cedula: pced,
        p_concurso: pcon, p_cupones_total: pcup, p_aliado: pali, p_dia1: d1, p_dia2: d2
      });
      if (!codigoP) { await modalAlert('Sesión expirada', 'Entra de nuevo con tu PIN.'); return; }
      if (String(codigoP).indexOf('ERR_') === 0) { await modalAlert('Error', escaparHtml(msgErrorCortesia(codigoP))); return; }
      aviso('msgCortesia', 'Premiación creada (' + diasTexto(d1, d2) + '). La verás en "⭐ Última cortesía creada".', true);
      $('kPNom').value = ''; $('kPApe').value = ''; $('kPCed').value = ''; $('kPCon').value = ''; $('kPAli').value = ''; $('kPCup').value = '';
      flashCodigo = codigoP;
      await cargarCortesias();
    } catch (e) {
      await modalAlert('Error al crear', escaparHtml('Fallo: ' + e.message));
    }
    return;
  }

  if (razon === 'otros' && !causa) { await modalAlert('Falta la causa', 'Debe indicar la causa de la cortesía.'); return; }

  if (razon === 'prensa' || razon === 'autoridad') {
    var etiqueta = (razon === 'prensa') ? 'Prensa' : 'Autoridad';
    var soloDia1b = await modalConfirm(
      'Cortesía de ' + etiqueta,
      'Esta cortesía es de <strong>' + etiqueta + '</strong>.<br><br>¿La quiere <strong>solo para el Día 1</strong> (por defecto) o también para el <strong>Día 2</strong> (excepción)?',
      'Solo Día 1',
      'Día 1 y Día 2'
    );
    if (!soloDia1b) d2 = true;
  }

  var codigo;
  try {
    if (modo === 'individual') {
      var nom = $('kNom').value.trim();
      var ape = $('kApe').value.trim();
      var ced = $('kCed').value.trim();
      if (!nom || !ape || !ced) { await modalAlert('Faltan datos', 'Nombre, apellido y cédula son obligatorios.'); return; }
      codigo = await llamar('f_admin_crear_cortesia_individual', {
        p_token: ses.token, p_nombre: nom, p_apellido: ape, p_cedula: ced,
        p_razon: razon, p_causa: causa || null, p_dia1: d1, p_dia2: d2
      });
    } else {
      var org = $('kOrg').value.trim();
      if (!org) { await modalAlert('Falta la organización', 'Escriba el nombre de la organización.'); return; }
      var r1 = leerFilas('rowsDia1');
      if (r1.error) { await modalAlert('Datos incompletos', escaparHtml(r1.error)); return; }
      if (r1.personas.length === 0) { await modalAlert('Lista vacía', 'Agregue al menos una persona a la lista del Día 1.'); return; }
      var personas2 = [];
      if (d2) {
        var r2 = leerFilas('rowsDia2');
        if (r2.error) { await modalAlert('Datos incompletos', escaparHtml(r2.error)); return; }
        personas2 = (r2.personas.length > 0) ? r2.personas : r1.personas.slice();
      }
      codigo = await llamar('f_admin_crear_cortesia_lista', {
        p_token: ses.token, p_nombre_organizacion: org, p_razon: razon, p_causa: causa || null,
        p_dia1: d1, p_dia2: d2, p_personas_dia1: r1.personas, p_personas_dia2: d2 ? personas2 : []
      });
    }
    if (!codigo) { await modalAlert('Sesión expirada', 'Entra de nuevo con tu PIN.'); return; }
    if (String(codigo).indexOf('ERR_') === 0) { await modalAlert('Error', escaparHtml(msgErrorCortesia(codigo))); return; }
    aviso('msgCortesia', 'Cortesía creada (' + diasTexto(d1, d2) + '). La verás abajo en "⭐ Última cortesía creada".', true);
    $('rowsDia1').innerHTML = ''; $('rowsDia2').innerHTML = '';
    $('kOrg').value = ''; $('kNom').value = ''; $('kApe').value = ''; $('kCed').value = '';
    flashCodigo = codigo;
    await cargarCortesias();
  } catch (e) {
    await modalAlert('Error al crear', escaparHtml('Fallo al crear: ' + e.message));
  }
}

function linkDe(c){ return BASE + 'cortesia.html?c=' + c.codigo_link; }

function renderUltimaCreada(){
  var cont = $('panelUltima');
  if (!cortesiasCache.length){ cont.style.display = 'none'; return; }
  cont.style.display = 'block';
  var c = cortesiasCache[0];
  var congelada = estaCongelada(c);
  cont.classList.toggle('congelada', congelada);

  var contU = $('contenidoUltima');
  contU.innerHTML = '';

  var badgeCongelada = congelada ? '<span class="badge badge-congelada">🧊 Congelada</span>' : '';
  var badgeEstado = (c.estado === 'activa') ? '<span class="badge badge-ok">Activa</span>' : '<span class="badge badge-no">Anulada</span>';
  var badgeTipo = (c.tipo === 'lista') ? '<span class="badge badge-tipo">Lista</span>' : (c.tipo === 'premiacion' ? '<span class="badge badge-premio">Premiación</span>' : '<span class="badge badge-tipo">Individual</span>');

  var extra = '';
  if (c.tipo === 'premiacion'){
    extra = '<p class="suave">🏆 Concurso: ' + escaparHtml(c.concurso || '-') + (c.aliado ? ' · 🤝 Aliado: ' + escaparHtml(c.aliado) : '') + ' · 🎟️ ' + (c.cupones_total || 0) + ' cupones · Canjeados: ' + (c.cupones_consumidos || 0) + (c.canjeado_at ? ' el ' + fechaBonita(c.canjeado_at) + ' (Día ' + (c.canjeado_dia||'-') + ')' : '') + '</p>';
  }

  var info = document.createElement('div');
  info.innerHTML =
    '<div><strong>' + escaparHtml(tituloCortesia(c)) + '</strong> ' + badgeTipo + ' ' +
    '<span class="badge badge-morado">' + escaparHtml(c.tipo === 'premiacion' ? 'Premiación' : razonLegible(c.razon, c.causa)) + '</span> ' +
    badgeEstado + ' ' + badgeCongelada + '</div>' +
    '<p class="suave">' + escaparHtml(diasTexto(c.dia1, c.dia2)) + ' · ' + c.total_personas + ' persona(s) · Creada el ' + fechaBonita(c.creada_at) + '</p>' + extra;
  contU.appendChild(info);

  var cajaLink = document.createElement('div');
  cajaLink.className = 'codigo codigo-chico';
  cajaLink.textContent = linkDe(c);
  contU.appendChild(cajaLink);

  var fila = document.createElement('div');
  fila.className = 'fila';
  fila.appendChild(boton('📋 Copiar link', 'btn-gris', function(b){ copiarTexto(linkDe(c), b); }));
  var wa = document.createElement('a'); wa.className='btn btn-gris'; wa.target='_blank'; wa.rel='noopener'; wa.textContent='📱 WhatsApp';
  wa.href = urlWA('Hola, aquí está el pase de cortesía para NitroSystem (' + razonLegible(c.razon, c.causa) + '). Abre este link: ' + linkDe(c));
  fila.appendChild(wa);
  var ml = document.createElement('a'); ml.className='btn btn-gris'; ml.textContent='✉️ Correo';
  ml.href = urlMail('Pase de cortesía NitroSystem', 'Hola, aquí está el pase de cortesía para NitroSystem (' + razonLegible(c.razon, c.causa) + '). Abre este link: ' + linkDe(c));
  fila.appendChild(ml);
  if (c.estado === 'activa' && !congelada) {
    fila.appendChild(boton('✏️ Editar', 'btn-verde', function(){ abrirModalEdicion(c); }));
    fila.appendChild(boton('🚫 Anular', 'btn-rojo', function(){ anularCortesia(c); }));
  } else if (c.estado === 'activa' && congelada) {
    fila.appendChild(boton('👁️ Ver detalle', 'btn-gris', function(){ abrirModalEdicion(c); }));
  }
  contU.appendChild(fila);

  if (congelada) {
    var nota = document.createElement('p');
    nota.className = 'suave'; nota.style.marginTop = '10px';
    nota.innerHTML = (c.tipo === 'premiacion')
      ? '🧊 Esta premiación está congelada: el evento ya terminó. No admite cambios.'
      : '🧊 Esta cortesía está congelada: todos sus días ya cerraron. No admite cambios.';
    contU.appendChild(nota);
  }
}

function renderHistorico(){
  var cont = $('contenedorHistorico');
  cont.innerHTML = '';
  if (!cortesiasCache.length){
    cont.innerHTML = '<p class="suave">Todavía no hay cortesías creadas.</p>';
    actualizarContador(0,0);
    return;
  }
  var filtro = ($('buscarInput').value || '').trim().toLowerCase();
  var visibles = cortesiasCache.filter(function(c){
    if (!filtro) return true;
    return textoBuscable(c).indexOf(filtro) !== -1;
  });
  if (!visibles.length){
    cont.innerHTML = '<p class="suave">No hay cortesías que coincidan con "' + escaparHtml(filtro) + '".</p>';
    actualizarContador(0, cortesiasCache.length);
    return;
  }
  var tabla = document.createElement('table');
  tabla.className = 'tabla-cortesias';
  tabla.innerHTML =
    '<thead><tr>' +
      '<th>Beneficiario</th>' +
      '<th>Tipo</th>' +
      '<th>Razón / Concurso</th>' +
      '<th>Aliado</th>' +
      '<th>Días</th>' +
      '<th>Reclamadas / Obsequiadas</th>' +
      '<th>Estado</th>' +
      '<th>Acciones</th>' +
    '</tr></thead><tbody></tbody>';
  var tbody = tabla.querySelector('tbody');
  visibles.forEach(function(c){
    var idxEnCache = cortesiasCache.indexOf(c);
    var esUltima = (idxEnCache === 0);
    var congelada = estaCongelada(c);
    var tr = document.createElement('tr');
    tr.setAttribute('data-codigo', c.codigo_link);
    var estado;
    if (c.estado === 'anulada'){ estado = '<span class="badge badge-no">Anulada</span>'; }
    else if (congelada){ estado = '<span class="badge badge-congelada">🧊 Congelada</span>'; }
    else { estado = '<span class="badge badge-ok">Activa</span>'; }
    var tipoTxt = (c.tipo === 'lista') ? 'Lista' : (c.tipo === 'premiacion' ? 'Premiación' : 'Individual');
    var razonOConcurso;
    if (c.tipo === 'premiacion'){ razonOConcurso = '🏆 ' + escaparHtml(c.concurso || '-'); }
    else { razonOConcurso = escaparHtml(razonLegible(c.razon, c.causa)); }
    var aliadoTxt = c.aliado ? escaparHtml(c.aliado) : '-';
    tr.innerHTML =
      '<td>' + escaparHtml(tituloCortesia(c)) + '<div class="estado-mini">' + escaparHtml(c.codigo_link) + '</div></td>' +
      '<td>' + tipoTxt + '</td>' +
      '<td>' + razonOConcurso + '</td>' +
      '<td>' + aliadoTxt + '</td>' +
      '<td>' + escaparHtml(diasTexto(c.dia1, c.dia2)) + '</td>' +
      '<td class="reclamadas">' + textoReclamadas(c) + '</td>' +
      '<td>' + estado + '</td>' +
      '<td class="acciones"></td>';
    var td = tr.querySelector('.acciones');
    if (esUltima) {
      td.appendChild(botonMini('⭐ Volver a la edición', 'btn-verde', function(){
        var panel = $('panelUltima');
        panel.scrollIntoView({behavior:'smooth', block:'start'});
        panel.classList.add('fila-flash');
        setTimeout(function(){ panel.classList.remove('fila-flash'); }, 1600);
      }));
    } else {
      td.appendChild(botonMini('📋 Link', 'btn-gris', function(b){ copiarTexto(linkDe(c), b); }));
      if (c.estado === 'activa' && !congelada) {
        td.appendChild(botonMini('✏️ Editar', 'btn-gris', function(){ abrirModalEdicion(c); }));
        td.appendChild(botonMini('🚫 Anular', 'btn-rojo', function(){ anularCortesia(c); }));
      }
    }
    tbody.appendChild(tr);
  });
  cont.appendChild(tabla);
  actualizarContador(visibles.length, cortesiasCache.length);
  if (flashCodigo){
    var fila = tbody.querySelector('[data-codigo="' + flashCodigo + '"]');
    if (fila){
      fila.classList.add('fila-flash');
      setTimeout(function(){ fila.classList.remove('fila-flash'); }, 1800);
      fila.scrollIntoView({behavior:'smooth', block:'center'});
    }
    flashCodigo = null;
  }
}
function actualizarContador(visibles, total){
  var el = $('contadorBusqueda');
  if (!el) return;
  el.textContent = (visibles === total) ? (total + ' cortesía(s)') : (visibles + ' de ' + total);
}

async function cargarCortesias(){
  try {
    var resultados = await Promise.all([
      llamar('f_admin_listar_cortesias', { p_token: ses.token }),
      llamar('f_admin_estado_dias', { p_token: ses.token })
    ]);
    var arr = resultados[0];
    var ed = resultados[1];
    if (ed){
      estadoDias = { dia_activo: ed.dia_activo || 1, dia1_cerrado: !!ed.dia1_cerrado, dia2_cerrado: !!ed.dia2_cerrado };
    }
    actualizarVisibilidadCortesia();
    if (!arr){
      $('contenedorHistorico').innerHTML = '<p class="suave">Tu sesión expiró: entra de nuevo con tu PIN.</p>';
      $('panelUltima').style.display = 'none';
      return;
    }
    arr.sort(function(a,b){ return new Date(b.creada_at) - new Date(a.creada_at); });
    cortesiasCache = arr;
    renderUltimaCreada();
    renderHistorico();
  } catch (e) {
    $('contenedorHistorico').innerHTML = '<p class="suave">No se pudo cargar la lista: ' + escaparHtml(e.message) + '</p>';
  }
}

var modalEdicionAbierto = null;

async function abrirModalEdicion(c){
  if (modalEdicionAbierto && modalEdicionAbierto.parentNode){
    modalEdicionAbierto.parentNode.removeChild(modalEdicionAbierto);
    modalEdicionAbierto = null;
  }
  var congelada = estaCongelada(c);
  var esPremiacion = (c.tipo === 'premiacion');
  var soloLecturaPremiacion = esPremiacion && eventoCompletoCerrado();
  var soloLectura = congelada || soloLecturaPremiacion;
  var yaCanjeada = esPremiacion && !!c.canjeado_at;

  var d = null;
  try { d = await llamar('f_admin_ver_cortesia', { p_token: ses.token, p_codigo_link: c.codigo_link }); } catch(e){}
  if (!d){ await modalAlert('Error', 'No se pudieron cargar los datos. Intenta de nuevo.'); return; }

  var fondo = document.createElement('div');
  fondo.className = 'modal-fondo';
  var caja = document.createElement('div');
  caja.className = 'modal-caja modal-caja-grande';
  caja.innerHTML =
    '<h3 class="modal-titulo">' + (soloLectura ? '👁️ Detalle' : '✏️ Editar') + (esPremiacion ? ' premiación' : ' cortesía') + ' — ' + escaparHtml(tituloCortesia(c)) + '</h3>' +
    '<div class="modal-seccion">' +
      '<h4>' + (esPremiacion ? 'Datos del ganador y concurso' : 'Datos generales') + '</h4>' +
      (esPremiacion ? (
        '<div class="grid-premiacion">' +
          '<label>Nombre<input id="pNom" type="text" ' + (soloLectura ? 'disabled' : '') + '></label>' +
          '<label>Apellido<input id="pApe" type="text" ' + (soloLectura ? 'disabled' : '') + '></label>' +
          '<label>Cédula<input id="pCed" type="text" ' + (soloLectura ? 'disabled' : '') + '></label>' +
          '<label>Cupones<input id="pCup" type="number" min="1" step="1" ' + (soloLectura ? 'disabled' : '') + '></label>' +
          '<label class="ancho-total">Concurso<input id="pCon" type="text" ' + (soloLectura ? 'disabled' : '') + '></label>' +
          '<label class="ancho-total">Aliado / Organización<input id="pAli" type="text" ' + (soloLectura ? 'disabled' : '') + '></label>' +
        '</div>' +
        '<p class="suave mt-10">Canjeado: ' + (c.cupones_consumidos || 0) + '/' + (c.cupones_total || 0) + ' cupones' + (c.canjeado_at ? ' el ' + fechaBonita(c.canjeado_at) + ' (Día ' + (c.canjeado_dia||'-') + ')' : '') + '</p>'
      ) : (
        '<label>Razón<select id="eRazon" ' + (soloLectura ? 'disabled' : '') + '></select></label>' +
        '<div id="eCausaWrap" class="oculto"><label>Causa específica<input id="eCausa" type="text" ' + (soloLectura ? 'disabled' : '') + '></label></div>' +
        '<div id="eOrgWrap"><label>Nombre de la organización<input id="eOrg" type="text" ' + (soloLectura ? 'disabled' : '') + '></label></div>' +
        '<div id="eIndWrap" class="oculto"><label>Nombre<input id="eNom" type="text" ' + (soloLectura ? 'disabled' : '') + '></label><label>Apellido<input id="eApe" type="text" ' + (soloLectura ? 'disabled' : '') + '></label><label>Cédula<input id="eCed" type="text" ' + (soloLectura ? 'disabled' : '') + '></label></div>'
      )) +
    '</div>' +
    '<div class="modal-seccion">' +
      '<h4>Días aprobados</h4>' +
      '<div id="eDiasActuales" class="suave">-</div>' +
      '<div id="eDiasBotones" class="fila mt-8"></div>' +
    '</div>' +
    (esPremiacion ? '' :
      '<div class="modal-seccion" id="ePersonasSeccion">' +
        '<h4>Personas por día</h4>' +
        '<div id="eDiasBloques"></div>' +
      '</div>') +
    '<div class="modal-botones"></div>';

  var selR = null, eCausa = null, eOrg = null, eNom = null, eApe = null, eCed = null;
  if (!esPremiacion){
    var razones = ['prensa','vinculo_familiar','autoridad','otros'];
    selR = caja.querySelector('#eRazon');
    razones.forEach(function(v){
      var o = document.createElement('option'); o.value = v; o.textContent = razonLegible(v, '');
      if (v === c.razon) o.selected = true;
      selR.appendChild(o);
    });
    if (c.razon === 'premio'){
      var oP = document.createElement('option'); oP.value = 'premio'; oP.textContent = 'Premio (histórico)'; oP.selected = true;
      selR.insertBefore(oP, selR.firstChild);
      selR.value = 'premio';
    }
    eCausa = caja.querySelector('#eCausa'); eCausa.value = c.causa || '';
    eOrg = caja.querySelector('#eOrg');
    eNom = caja.querySelector('#eNom'); eApe = caja.querySelector('#eApe'); eCed = caja.querySelector('#eCed');

    if (d.tipo === 'lista'){
      eOrg.value = d.nombre_organizacion || '';
      caja.querySelector('#eIndWrap').style.display = 'none';
      caja.querySelector('#eOrgWrap').style.display = 'block';
    } else {
      var p0 = (d.individuales && d.individuales[0]) || {};
      eNom.value = p0.nombre || ''; eApe.value = p0.apellido || ''; eCed.value = p0.cedula || '';
      caja.querySelector('#eOrgWrap').style.display = 'none';
      caja.querySelector('#eIndWrap').style.display = 'block';
    }
    function refrescarCausa(){ caja.querySelector('#eCausaWrap').style.display = (selR.value === 'otros') ? 'block' : 'none'; }
    selR.onchange = refrescarCausa; refrescarCausa();
  } else {
    var pg = (d.individuales && d.individuales[0]) || {};
    caja.querySelector('#pNom').value = pg.nombre || '';
    caja.querySelector('#pApe').value = pg.apellido || '';
    caja.querySelector('#pCed').value = pg.cedula || '';
    caja.querySelector('#pCon').value = d.concurso || '';
    caja.querySelector('#pAli').value = d.aliado || '';
    caja.querySelector('#pCup').value = d.cupones_total || 1;
  }

  function renderDias(){
    var d1 = !!d.dia1;
    var d2 = !!d.dia2;
    var d1Cerrado = diaCerrado(1);
    var d2Cerrado = diaCerrado(2);
    var bloquearDias = soloLectura || (esPremiacion && yaCanjeada);
    caja.querySelector('#eDiasActuales').innerHTML =
      '<span class="badge ' + (d1 ? (d1Cerrado ? 'badge-congelada">Día 1 cerrado' : 'badge-ok">Día 1 activo') : 'badge-no">Sin Día 1') + '</span> ' +
      '<span class="badge ' + (d2 ? (d2Cerrado ? 'badge-congelada">Día 2 cerrado' : 'badge-ok">Día 2 activo') : 'badge-no">Sin Día 2') + '</span>';
    var botones = caja.querySelector('#eDiasBotones');
    botones.innerHTML = '';
    if (d.estado !== 'activa' || bloquearDias) return;
    if (esPremiacion){
      if (!d1){ botones.appendChild(botonMini('+ Agregar Día 1', 'btn-gris', function(){ extenderDia(c, 1); })); }
      if (!d2){ botones.appendChild(botonMini('📅 Extender al Día 2', 'btn-verde', function(){ extenderDia(c, 2); })); }
      if (d1){ botones.appendChild(botonMini('🚫 Quitar Día 1', 'btn-rojo', function(){ quitarDia(c, 1); })); }
      if (d2){ botones.appendChild(botonMini('🚫 Quitar Día 2', 'btn-rojo', function(){ quitarDia(c, 2); })); }
      return;
    }
    if (!d1 && !d1Cerrado){ botones.appendChild(botonMini('+ Agregar Día 1', 'btn-gris', function(){ extenderDia(c, 1); })); }
    if (!d2 && !d2Cerrado){ botones.appendChild(botonMini('📅 Extender al Día 2', 'btn-verde', function(){ extenderDia(c, 2); })); }
    if (d1 && !d1Cerrado){ botones.appendChild(botonMini('🚫 Quitar Día 1', 'btn-rojo', function(){ quitarDia(c, 1); })); }
    if (d2 && !d2Cerrado){ botones.appendChild(botonMini('🚫 Quitar Día 2', 'btn-rojo', function(){ quitarDia(c, 2); })); }
  }

  function renderPersonas(){
    if (esPremiacion) return;
    var cont = caja.querySelector('#eDiasBloques');
    cont.innerHTML = '';
    if (d.tipo !== 'lista'){ cont.innerHTML = '<p class="suave">Cortesía individual.</p>'; return; }
    var listas = d.listas || [];
    if (!listas.length){ cont.innerHTML = '<p class="suave">Aún no hay días con personas.</p>'; return; }
    listas.forEach(function(l){
      var cerrado = diaCerrado(l.dia);
      var bloq = document.createElement('div');
      bloq.className = 'dia-bloque' + (cerrado ? ' cerrado' : '');
      var personas = l.personas || [];
      var headerBadge = cerrado ? ' <span class="badge badge-congelada">🔒 Cerrado</span>' : '';
      var html = '<h5>Día ' + l.dia + ' — código ' + escaparHtml(l.codigo_corto) + ' (' + personas.length + ')' + headerBadge + '</h5>';
      if (!personas.length){ html += '<p class="suave">Sin personas.</p>'; }
      else {
        personas.forEach(function(p){
          html += '<div class="persona-lista">' + escaparHtml(p.nombre) + ' ' + escaparHtml(p.apellido) + ' — CI ' + escaparHtml(cedulaMascara(p.cedula)) + ' <span class="estado-mini">(' + escaparHtml(p.estado) + ')</span></div>';
        });
      }
      if (cerrado){ html += '<p class="aviso-dia-cerrado">🔒 Día ' + l.dia + ' cerrado. No admite cambios.</p>'; }
      else if (d.estado === 'activa' && !soloLectura){
        if (personas.length === 0){
          var origen = null;
          listas.forEach(function(lx){ if (lx.dia !== l.dia && !diaCerrado(lx.dia) && (lx.personas||[]).length > 0) origen = lx; });
          if (origen){
            html += '<div class="fila mt-8"><button class="btn btn-verde btn-mini" data-copiar-desde="' + origen.dia + '" data-copiar-a="' + l.dia + '">📋 Copiar personas del Día ' + origen.dia + ' (' + origen.personas.length + ')</button></div>';
          }
        }
        html += '<div class="fila-persona" data-dia="' + l.dia + '"><input placeholder="Nombre" class="aNom"><input placeholder="Apellido" class="aApe"><input placeholder="Cedula" class="aCed"><button class="btn btn-gris btn-mini" data-agregar-p="' + l.dia + '">+ Agregar</button></div>';
      }
      bloq.innerHTML = html;
      cont.appendChild(bloq);
    });
  }
  renderDias(); renderPersonas();

  caja.querySelectorAll('[data-agregar-p]').forEach(function(b){
    b.onclick = async function(){
      var dia = parseInt(b.getAttribute('data-agregar-p'), 10);
      var fila = caja.querySelector('.fila-persona[data-dia="' + dia + '"]');
      var nom = fila.querySelector('.aNom').value.trim(); var ape = fila.querySelector('.aApe').value.trim(); var ced = fila.querySelector('.aCed').value.trim();
      if (!nom || !ape || !ced){ await modalAlert('Faltan datos', 'Nombre, apellido y cédula son obligatorios.'); return; }
      var r = await llamar('f_admin_cortesia_agregar_persona', { p_token: ses.token, p_codigo_link: c.codigo_link, p_dia: dia, p_nombre: nom, p_apellido: ape, p_cedula: ced });
      if (r !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(r))); return; }
      flashCodigo = c.codigo_link; await cargarCortesias(); abrirModalEdicion(c);
    };
  });
  caja.querySelectorAll('[data-copiar-desde]').forEach(function(b){
    b.onclick = async function(){
      var desde = parseInt(b.getAttribute('data-copiar-desde'), 10); var hacia = parseInt(b.getAttribute('data-copiar-a'), 10);
      var origen = (d.listas || []).filter(function(l){ return l.dia === desde; })[0];
      if (!origen || !origen.personas || !origen.personas.length){ await modalAlert('Sin personas', 'El Día ' + desde + ' no tiene personas para copiar.'); return; }
      var ok = await modalConfirm('Copiar personas del Día ' + desde + ' al Día ' + hacia,
        'Se copiarán <strong>' + origen.personas.length + ' persona(s)</strong>. Si alguna cédula ya existe, se omite.',
        'Sí, copiar', 'Cancelar');
      if (!ok) return;
      var okCount = 0, errCount = 0, lastErr = '';
      for (var i = 0; i < origen.personas.length; i++){
        var p = origen.personas[i];
        try {
          var r = await llamar('f_admin_cortesia_agregar_persona', { p_token: ses.token, p_codigo_link: c.codigo_link, p_dia: hacia, p_nombre: p.nombre, p_apellido: p.apellido, p_cedula: p.cedula });
          if (r === 'ok') okCount++; else { errCount++; lastErr = r; }
        } catch(e){ errCount++; lastErr = e.message; }
      }
      flashCodigo = c.codigo_link; await cargarCortesias();
      if (errCount > 0){ await modalAlert('Copia parcial', 'Se copiaron ' + okCount + '. ' + errCount + ' no. Último: ' + escaparHtml(msgErrorCortesia(lastErr))); }
      abrirModalEdicion(c);
    };
  });

  var contB = caja.querySelector('.modal-botones');
  var bCerrar = document.createElement('button');
  bCerrar.className = 'btn btn-gris';
  bCerrar.textContent = soloLectura ? 'Cerrar' : 'Cancelar';
  bCerrar.onclick = function(){ if (fondo.parentNode) fondo.parentNode.removeChild(fondo); modalEdicionAbierto = null; };
  contB.appendChild(bCerrar);

  if (!soloLectura){
    var bGuardar = document.createElement('button');
    bGuardar.className = 'btn btn-verde';
    bGuardar.textContent = 'Guardar cambios';
    bGuardar.onclick = async function(){
      try {
        if (esPremiacion){
          if (yaCanjeada){ await modalAlert('Ya canjeada', 'Esta premiación ya fue canjeada en puerta. No se puede editar.'); return; }
          var pnom = caja.querySelector('#pNom').value.trim();
          var pape = caja.querySelector('#pApe').value.trim();
          var pced = caja.querySelector('#pCed').value.trim();
          var pcon = caja.querySelector('#pCon').value.trim();
          var pali = caja.querySelector('#pAli').value.trim();
          var pcup = parseInt(caja.querySelector('#pCup').value, 10);
          if (!pnom || !pape || !pced){ await modalAlert('Faltan datos', 'Nombre, apellido y cédula son obligatorios.'); return; }
          if (!pcon){ await modalAlert('Falta el concurso', 'Escriba el nombre del concurso.'); return; }
          if (!pali){ await modalAlert('Falta el aliado', 'Escriba el nombre del aliado u organización.'); return; }
          if (!pcup || pcup < 1){ await modalAlert('Falta la cantidad', 'Cupones debe ser 1 o más.'); return; }
          var rP = await llamar('f_admin_editar_cortesia_premiacion', {
            p_token: ses.token, p_codigo_link: c.codigo_link,
            p_nombre: pnom, p_apellido: pape, p_cedula: pced, p_concurso: pcon, p_cupones_total: pcup, p_aliado: pali
          });
          if (rP !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(rP))); return; }
        } else {
          var razon = selR.value;
          var causa = eCausa.value.trim();
          if (razon === 'otros' && !causa){ await modalAlert('Falta la causa', 'Debe indicar la causa.'); return; }
          var r1 = await llamar('f_admin_editar_cortesia', { p_token: ses.token, p_codigo_link: c.codigo_link, p_razon: razon, p_causa: causa || null });
          if (r1 !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(r1))); return; }
          if (d.tipo === 'lista'){
            var r2 = await llamar('f_admin_editar_cortesia_datos', { p_token: ses.token, p_codigo_link: c.codigo_link, p_nombre_organizacion: eOrg.value.trim() });
            if (r2 !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(r2))); return; }
          } else {
            var r3 = await llamar('f_admin_editar_cortesia_datos', { p_token: ses.token, p_codigo_link: c.codigo_link, p_nombre: eNom.value.trim(), p_apellido: eApe.value.trim(), p_cedula: eCed.value.trim() });
            if (r3 !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(r3))); return; }
          }
        }
        if (fondo.parentNode) fondo.parentNode.removeChild(fondo);
        modalEdicionAbierto = null;
        flashCodigo = c.codigo_link;
        await cargarCortesias();
      } catch (e) { await modalAlert('Error al guardar', escaparHtml('Fallo: ' + e.message)); }
    };
    contB.appendChild(bGuardar);
  }

  fondo.appendChild(caja);
  document.body.appendChild(fondo);
  modalEdicionAbierto = fondo;
}

async function extenderDia(c, dia){
  var ok = await modalConfirm('Extender al Día ' + dia,
    'Se creará el Día ' + dia + ' para esta cortesía.<br><br>¿Continuar?',
    'Sí, extender', 'Cancelar');
  if (!ok) return;
  var r = await llamar('f_admin_cortesia_agregar_dia', { p_token: ses.token, p_codigo_link: c.codigo_link, p_dia: dia });
  if (r !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(r))); return; }
  flashCodigo = c.codigo_link; await cargarCortesias(); abrirModalEdicion(c);
}
async function quitarDia(c, dia){
  var ok = await modalConfirm('Quitar Día ' + dia,
    'Se borrará la lista y el QR del <strong>Día ' + dia + '</strong>.<br><br>Solo funciona si nadie entró todavía por esa lista.',
    'Sí, quitar', 'Cancelar');
  if (!ok) return;
  var r = await llamar('f_admin_cortesia_quitar_dia', { p_token: ses.token, p_codigo_link: c.codigo_link, p_dia: dia });
  if (r !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(r))); return; }
  flashCodigo = c.codigo_link; await cargarCortesias(); abrirModalEdicion(c);
}
async function anularCortesia(c){
  if (c.tipo === 'premiacion' && eventoCompletoCerrado()){
    await modalAlert('Evento ya pasó', 'El evento ya terminó. No se pueden anular premiaciones.');
    return;
  }
  if (c.tipo === 'premiacion' && c.canjeado_at){
    await modalAlert('Ya canjeada', 'Esta premiación ya fue canjeada en puerta. No se puede anular.');
    return;
  }
  var ok = await modalConfirm('Anular cortesía',
    '¿Anular esta ' + (c.tipo === 'premiacion' ? 'premiación' : 'cortesía') + '?<br><br>Todos sus QR dejarán de funcionar de inmediato en la puerta.<br><br><strong>Esta acción no se puede deshacer.</strong>',
    'Sí, anular', 'Cancelar');
  if (!ok) return;
  try {
    var r = await llamar('f_admin_anular_cortesia', { p_token: ses.token, p_codigo_link: c.codigo_link });
    if (r !== 'ok'){ await modalAlert('Error', escaparHtml(msgErrorCortesia(r))); return; }
    flashCodigo = c.codigo_link; await cargarCortesias();
  } catch (e) { await modalAlert('Error al anular', escaparHtml('Fallo: ' + e.message)); }
}

if (!ses || ses.rol !== 'admin') {
  location.replace('index.html');
} else {
  $('btnVolver').onclick = function(){ location.replace('dashboard.html'); };
  $('btnVolverArriba').onclick = function(){ location.replace('dashboard.html'); };
  $('kModo').onchange = actualizarVisibilidadCortesia;
  $('kRazon').onchange = actualizarVisibilidadCortesia;
  $('btnAddRow1').onclick = function(){ agregarFilaPersona('rowsDia1'); };
  $('btnAddRow2').onclick = function(){ agregarFilaPersona('rowsDia2'); };
  $('btnCopiar1a2').onclick = function(){
    var r1 = leerFilas('rowsDia1');
    if (r1.error) { aviso('msgCortesia', r1.error, false); return; }
    $('rowsDia2').innerHTML = '';
    r1.personas.forEach(function(p){
      agregarFilaPersona('rowsDia2');
      var filas = $('rowsDia2').querySelectorAll('.fila-persona');
      var ultima = filas[filas.length - 1];
      ultima.querySelector('.pNom').value = p.nombre; ultima.querySelector('.pApe').value = p.apellido; ultima.querySelector('.pCed').value = p.cedula;
    });
    aviso('msgCortesia', 'Lista del Día 1 copiada al Día 2.', true);
  };
  $('btnCrearCortesia').onclick = crearCortesia;
  $('buscarInput').addEventListener('input', renderHistorico);
  agregarFilaPersona('rowsDia1');
  actualizarVisibilidadCortesia();
  cargarCortesias();
}

