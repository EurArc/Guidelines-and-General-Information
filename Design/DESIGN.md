# EurArc design guidelines

These guidelines apply to the web interface of every EurArc product. They cover colours, icons, spacing, page layout and components. Please take them into account in your contributions. When using AI to contribute, make sure that the generated output abides by these design guidelines.

## Contents

- [Principles](#principles)
- [Colours](#colours)
- [Icons](#icons)
- [Spacing and shape](#spacing-and-shape)
- [Page layout](#page-layout)
- [Components](#components)
- [Accessibility](#accessibility)

## Principles

1. The content is the most prominent thing on the page. Navigation and frame stay neutral.
2. Colour, icons and lines carry information. Leave them out where they don't.
3. Admin pages show many rows at once. Use alignment and spacing to keep them readable.
4. Empty, loading, failed and forbidden states are part of every view.
5. The same task works the same way in every product.

## Colours

Use the semantic names in components, for example `color="primary"`, `text-muted` or `bg-elevated`. Hex values belong in the theme only.

### Brand colour

Petrol `#0B3B40`, `oklch(32.41% 0.0495 205.3)`, marks the main action, the current selection, links and keyboard focus. Links and focus use a slightly lighter step. Dark mode uses `#A4CFD4` for all of these.

All products share this colour.

### Surfaces

| Surface | Token | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| Ground | `--ea-ground` | `#F8F9FA` | `#0B1112` | Sidebar, area around the content |
| Page | `--ui-bg` | `#FFFFFF` | `#141B1C` | Content, tables, forms, dialogs |
| Muted | `--ui-bg-muted` | `#F8F9FA` | `#192122` | Table row on hover, menus and dialogs in dark mode |
| Elevated | `--ui-bg-elevated` | `#F0F3F3` | `#212929` | Menu entry on hover, neutral badge, read-only field |
| Accented | `--ui-bg-accented` | `#E0E5E5` | `#394344` | Current sidebar entry, avatar |

### Text and status

The contrast is measured against the page surface.

| Role | Token | Light | Contrast | Dark | Contrast |
| --- | --- | --- | --- | --- | --- |
| Main action | `--ui-primary` | `#0B3B40` | 12.3 | `#A4CFD4` | 10.4 |
| Links, focus | `--ea-link` | `#20636A` | 6.9 | `#A4CFD4` | 10.4 |
| Interface text | `--ui-text` | `#212929` | 14.9 | `#E0E5E5` | 13.7 |
| Secondary text | `--ui-text-muted` | `#4D5859` | 7.4 | `#A3ACAC` | 7.5 |
| Success | `--ui-success` | `#216740` | 6.8 | `#95DAAC` | 10.7 |
| Warning | `--ui-warning` | `#83560D` | 6.4 | `#FAC481` | 11.0 |
| Error | `--ui-error` | `#A52E2E` | 6.9 | `#EA857E` | 6.8 |
| Info | `--ui-info` | `#1D5E8D` | 6.9 | `#9ECAEF` | 10.1 |
| Control borders | `--ea-border-control` | `#7F898A` | 3.6 | `#6B7677` | 3.7 |

Status colours always come with an icon or a word.

### Light and dark mode

The interface follows the system setting. Users can always choose between light or dark.

## Icons

Icons come from [Lucide](https://lucide.dev). They are outlined and use the colour of the text next to them.

An icon has the same meaning in every product:

| Meaning | Icon | Meaning | Icon |
| --- | --- | --- | --- |
| Add | `plus` | Password, key | `key-round` |
| Edit | `pencil` | Passkey | `fingerprint` |
| Delete | `trash-2` | Protection | `shield-check` |
| Copy | `copy` | Locked | `lock` |
| Share | `share-2` | Backup | `archive` |
| Search | `search` | Refresh, update | `refresh-cw` |
| More actions | `ellipsis` | Log | `scroll-text` |
| Settings | `settings` | Organisation | `building-2` |

## Spacing and shape

- Spacing steps are 4, 8, 12, 16, 24, 32 and 48px.
- Corners are 2px on badges and checkboxes, 3px on controls and menus, and 4px on panels and dialogs. Avatars, radio buttons and switches are round.
- Controls are 36px high, small controls 32px.
- Rows and sections are separated by lines. Shadows are reserved for menus, dialogs and toasts.
- Transitions take 100 to 200ms and are turned off when the system asks for reduced motion.

## Page layout

The sidebar is 232px wide and groups its entries under short headings. The header contains the breadcrumb, search, notifications and account menu. The page title follows below, with the page actions on the right, and then the content.

On phones, the sidebar opens from the menu button.

### Sidebar entries with sub-entries

An entry such as "Log" can have sub-entries, for example "Sign-ins", "Changes" and "System".

- The whole row opens and closes the sub-entries. A chevron on the right shows the state.
- Sub-entries are indented and have no icons. A vertical line on their left, below the icon of the parent, connects them.
- The parent of the current page is open when the page loads. The sub-entry is marked as current. If the parent is closed, the parent is marked instead.
- There is only one level of sub-entries. Use tabs on the page for anything deeper.
- In the collapsed sidebar, the sub-entries open in a menu next to the icon.

## Components

### Buttons

- Labels name the action and the object, for example "Add user".
- Red filled buttons appear only when choosing a critical action.

### Forms

- Labels stay visible above the field.
- Mark optional fields. Required fields need no mark.
- Show errors below the field and explain how to fix them.
- Use checkboxes for values that are saved with the form and switches for settings that apply immediately.
- Forms have one column and are at most 480px wide.

### Dropdowns

- Menus open next to their button, support the arrow keys and close with Escape.
- "Delete" is the last entry, in red and below a line.
- Add a search field from about eight options. For two or three options, use radio buttons.

### Lists and tables

- Use a table for comparing values across rows. Use a list if the entries differ in structure.
- The first column identifies the row. Numbers are right-aligned and the status is the last column before the row menu.
- Search and filters are above the table. Active filters are visible and can be cleared together.
- Selecting rows replaces the filters with the actions for the selection.
- Actions for a single row are in a menu at its end.
- On phones, the table scrolls horizontally within its own area.

### Messages

- Show a message close to its cause and offer the next step.
- Toasts confirm success and disappear after five seconds. Errors stay until they are resolved.

### Dialogs and side panels

- Ask for confirmation only if the action cannot be undone.
- The title asks the question and the button repeats its verb, for example "Delete 2 users?" and "Delete users".
- Put longer forms in a side panel, so that the table stays visible.

## Accessibility

The interfaces follow WCAG 2.2 AA.

- Text has a contrast of at least 4.5, control borders at least 3.
- Everything can be used with the keyboard, and the focus is always visible.
- Pages work at a width of 390px.
- Layouts leave room for translations.
