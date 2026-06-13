module.exports = {
  useTabs: false,
  tabWidth: 2,
  printWidth: 80,
  singleQuote: true,
  trailingComma: 'es5',
  bracketSpacing: true,
  jsxBracketSameLine: false,
  arrowParens: 'avoid',
  endOfLine: 'lf',
  semi: true,
  overrides: [
    {
      files: ['*.scss', '*.css'],
      options: {
        singleQuote: false,
        printWidth: 100,
      },
    },
    {
      files: ['*.php'],
      options: {
        parser: 'php',
      },
    },
    {
      files: ['*.html'],
      options: {
        printWidth: 100,
        bracketSpacing: false,
      },
    },
    {
      files: ['*.json'],
      options: {
        printWidth: 120,
      },
    },
  ],
};
