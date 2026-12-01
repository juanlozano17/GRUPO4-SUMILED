describe('Configuración de Jest en Backend - SUMILED', () => {
  test('Jest está funcionando correctamente', () => {
    expect(1 + 1).toBe(2);
  });

  test('El entorno es Node.js', () => {
    expect(typeof process.version).toBe('string');
  });

  test('La variable de entorno NODE_ENV se carga en modo test', () => {
    console.log('NODE_ENV:', process.env.NODE_ENV);
    expect(process.env.NODE_ENV).toBe('test');
  });
});