export default defineAppConfig({
  ui: {
    colors: {
      primary: 'chalk',
      neutral: 'prussian'
    },
    toast: {
      slots: {
        root: 'rounded-none ring-(--ui-border-accented) bg-(--ui-bg-accented)'
      }
    }
  }
})
