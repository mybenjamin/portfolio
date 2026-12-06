// Server-side no-ops so SSR knows the v-depth and v-tilt directives.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('depth', {})
  nuxtApp.vueApp.directive('tilt', {})
})
