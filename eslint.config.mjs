import uni from '@uni-helper/eslint-config'

export default uni(
  {
    unocss: true,
    vue: true,
    typescript: true,
    gitignore: true,
    jsonc: false,
    yaml: false,
    ignores: [
      './src/manifest.json',
      './node_modules',
      './dist',
    ],
  },
  {
    files: ['**/**'],
    rules: {
      'style/semi': ['error', 'never'],
      'vue/multi-word-component-names': 'off',
      'unused-imports/no-unused-imports': 'off',
      'no-debugger': 'warn',
      'no-restricted-syntax': 'off',
      'no-undefined': 'off',
      'no-console': 'off',
      // 允许数组换行检查
      'antfu/consistent-list-newline': 'off',
      // 一级函数声明检
      'antfu/top-level-function': 'off',
      // 闭合标签前留空格检查
      'vue/html-closing-bracket-spacing': 'off',
      'vue/no-unused-vars': 'off',
      // 结尾是否逗号
      'style/comma-dangle': 'warn',
    },
  },
)
