export default defineAppConfig({
  ui: {
    colors: {
      primary: 'sun',
      neutral: 'night'
    },
    button: {
      slots: {
        base: 'rounded-[12px] font-semibold transition-colors duration-200'
      },
      compoundVariants: [
        { color: 'primary', variant: 'solid', class: 'text-ink bg-coral hover:bg-coral-hi active:bg-coral-hi' },
        { color: 'neutral', variant: 'outline', class: 'text-cream bg-transparent ring-line hover:bg-hairline hover:ring-(--ui-border-accented)' }
      ]
    }
  }
})
