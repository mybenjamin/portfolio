// Server-side no-op so SSR knows the v-reveal directive.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {})
})
