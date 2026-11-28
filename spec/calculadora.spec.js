const { calcularInteres } = require('../script.js');

describe('calcularInteres', () => {
  it('calcula el interés compuesto con valores de texto convertidos a número', () => {
    const r = calcularInteres('1000', '10', '2', 'compuesto');
    expect(r.interes).toBe(210);
    expect(r.monto).toBe(1210);
  });

  it('calcula el interés simple y rechaza valores no numéricos', () => {
    const r = calcularInteres('1000', '10', '2', 'simple');
    expect(r.interes).toBe(200);
    expect(r.monto).toBe(1200);
    expect(() => calcularInteres('abc', '10', '2', 'simple')).toThrowError(TypeError);
  });
});
