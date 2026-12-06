// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Hairline figures are written in the Hairline engine's own style, and the kernel is vendored unchanged
  { ignores: ['hairline/**', 'public/hairline/**'] },
  {
    // bp-* are the Blueprint component classes in app/assets/css/blueprint.css
    rules: {
      'better-tailwindcss/no-unknown-classes': ['error', { ignore: ['^bp-', '^as-'] }]
    }
  }
)
