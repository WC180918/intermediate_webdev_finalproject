function calcularInteres(principal, rate, time, tipo) {
  const p = Number(principal);
  const r = Number(rate);
  const t = Number(time);

  if ([p, r, t].some((n) => Number.isNaN(n) || !Number.isFinite(n))) {
    throw new TypeError('El capital, la tasa y el plazo deben ser números válidos.');
  }
  if (p < 0 || r < 0 || t < 0) {
    throw new RangeError('Los valores no pueden ser negativos.');
  }

  const tasaDecimal = r / 100;
  let monto;
  if (tipo === 'simple') {
    monto = p * (1 + tasaDecimal * t);
  } else {
    monto = p * Math.pow(1 + tasaDecimal, t);
  }

  return {
    interes: Math.round((monto - p) * 100) / 100,
    monto: Math.round(monto * 100) / 100,
  };
}

function formatoMoneda(valor) {
  return '$' + valor.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function iniciarCalculadora() {
  const formulario = document.getElementById('formulario');
  const mensaje = document.getElementById('mensaje');
  const resultado = document.getElementById('resultado');
  const interes = document.getElementById('interes');
  const monto = document.getElementById('monto');
  const principalInput = document.getElementById('principal');
  const rateInput = document.getElementById('rate');
  const timeInput = document.getElementById('time');
  const tipoInput = document.getElementById('tipo');

  // Evita TypeError si falta algún elemento en la página
  if (!formulario || !mensaje || !resultado || !interes || !monto ||
      !principalInput || !rateInput || !timeInput || !tipoInput) {
    return;
  }

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    mensaje.textContent = '';

    const principal = principalInput.value;
    const rate = rateInput.value;
    const time = timeInput.value;
    const tipo = tipoInput.value;

    if (principal === '' || rate === '' || time === '') {
      resultado.hidden = true;
      mensaje.textContent = 'Completa el capital, la tasa y el plazo.';
      return;
    }

    try {
      const datos = calcularInteres(principal, rate, time, tipo);
      interes.textContent = formatoMoneda(datos.interes);
      monto.textContent = formatoMoneda(datos.monto);
      resultado.hidden = false;
    } catch (error) {
      resultado.hidden = true;
      mensaje.textContent = error.message;
    }
  });
}

if (typeof document !== 'undefined') {
  iniciarCalculadora();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calcularInteres, formatoMoneda };
}