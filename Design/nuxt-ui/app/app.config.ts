// EurArc defaults for Nuxt UI 4. Colours and radius live in assets/css/main.css.
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'petrol',
      neutral: 'basalt',
      success: 'moss',
      warning: 'ochre',
      error: 'brick',
      info: 'azure'
    },
    button: {
      slots: { base: 'font-semibold' },
      compoundVariants: [
        { color: 'primary', variant: 'solid', class: 'hover:bg-(--ea-primary-hover) active:bg-(--ea-primary-hover)' },
        { color: 'neutral', variant: 'outline', class: 'ring-control' }
      ],
      defaultVariants: { size: 'lg' }
    },
    input: { variants: { variant: { outline: 'ring-control' }, size: { lg: { base: 'text-base/5 sm:text-sm/5' } } }, defaultVariants: { size: 'lg' } },
    textarea: { variants: { variant: { outline: 'ring-control' }, size: { lg: { base: 'text-base/5 sm:text-sm/5' } } }, defaultVariants: { size: 'lg' } },
    select: { slots: { content: 'ring-accented dark:bg-muted', item: 'data-highlighted:not-data-disabled:before:bg-elevated dark:data-highlighted:not-data-disabled:before:bg-accented' }, variants: { variant: { outline: 'ring-control' }, size: { lg: { base: 'text-base/5 sm:text-sm/5' } } }, defaultVariants: { size: 'lg' } },
    selectMenu: { slots: { content: 'ring-accented dark:bg-muted', item: 'data-highlighted:not-data-disabled:before:bg-elevated dark:data-highlighted:not-data-disabled:before:bg-accented' }, variants: { variant: { outline: 'ring-control' }, size: { lg: { base: 'text-base/5 sm:text-sm/5' } } }, defaultVariants: { size: 'lg' } },
    checkbox: { slots: { base: 'ring-control' } },
    radioGroup: { slots: { base: 'ring-control' } },
    switch: { slots: { base: 'data-[state=unchecked]:bg-(--ea-border-control)' } },
    dropdownMenu: {
      slots: { content: 'ring-accented dark:bg-muted' },
      variants: { active: { false: { item: 'data-highlighted:before:bg-elevated dark:data-highlighted:before:bg-accented' } } },
      defaultVariants: { size: 'lg' }
    },
    badge: {
      slots: { base: 'font-medium rounded-sm px-1.5 py-0.5' },
      defaultVariants: { color: 'neutral', variant: 'soft', size: 'md' }
    },
    tabs: { defaultVariants: { variant: 'link', color: 'primary' } },
    table: {
      slots: {
        th: 'px-3 py-2.5 text-xs font-medium text-muted',
        td: 'px-3 py-2.5 text-sm text-default'
      }
    },
    card: { slots: { root: 'rounded-lg' } }
  }
})
