module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  testMatch: ['**/src/tests/**/*.test.(js|jsx)', '**/tests/**/*.test.(js|jsx)'],
  verbose: true,

  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: './reports/frontend',
        filename: 'reporte-frontend.html',
        expand: true,
        pageTitle: 'Reporte de Pruebas - Frontend SUMILED',
        hideIcon: false,
      },
    ],
  ],
};