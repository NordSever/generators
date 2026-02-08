module.exports = {
  'env': {
    'browser': true,
    'es2021': true,
    'node': true,
    // jest применён в 'overrides':
    // 'jest': true
  },
  'extends': 'eslint:recommended',
  'overrides': [
    {
      'env': { 'jest': true },
      'files': ['**/*/*.test.js'],
      'plugins': ['jest'],
      'extends': ['plugin:jest/recommended'],
      'rules': { 'jest/prefer-expect-assertions': 'off' }
    }
  ],
  'parserOptions': {
    'ecmaVersion': 'latest',
    'sourceType': 'module'
  },
  'rules': {},
  //  'cache': 'false',  // Отключает кэширование
  // 'cacheLocation': "",  // Очищает путь к кэшу
}
