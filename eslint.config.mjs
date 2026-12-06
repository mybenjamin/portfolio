// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    // bp-* are the shared component hooks and as-* the Assembly classes, both in app/assets/css/assembly.css
    rules: {
      'better-tailwindcss/no-unknown-classes': ['error', { ignore: ['^bp-', '^as-'] }]
    }
  }
)
