<picture>
  <source media="(prefers-color-scheme: dark)" srcset="Logos/EurArc/eurarc-logo-white.svg">
  <source media="(prefers-color-scheme: light)" srcset="Logos/EurArc/eurarc-logo-petrol.svg">
  <img src="Logos/EurArc/eurarc-logo-petrol.svg" alt="EurArc" width="360">
</picture>
 
# EurArc guidelines and general information
 
EurArc makes open source, sovereign software from Europe for individuals, teams and organisations. This repository holds what all EurArc products share: the design guidelines, the interface theme and the logos. The code of each product is in its own repository.
 
## Contents
 
| Path | What it is |
| --- | --- |
| [Design/DESIGN.md](Design/DESIGN.md) | Design guidelines for all web interfaces |
| [Design/eurarc-design-reference.html](Design/eurarc-design-reference.html) | Examples of the colours, components and layouts |
| [Design/nuxt-ui](Design/nuxt-ui) | Theme for Nuxt 4 and Nuxt UI 4 |
| [Logos/EurArc](Logos/EurArc) | EurArc logo |
| [Logos/Hecate](Logos/Hecate) | Logo of Hecate, the EurArc password manager |
 
## Design guidelines
 
Read [DESIGN.md](Design/DESIGN.md) before you change the interface of a EurArc product. It applies to every product, and to AI-generated contributions as well.
 
GitHub shows the design reference as source code only. Download the file and open it in a browser to see the examples.
 
### Using the theme
 
1. Install the packages in your Nuxt project:
 
   ```sh
   npm install @nuxt/ui tailwindcss @fontsource-variable/inter @fontsource/ibm-plex-mono @iconify-json/lucide
   ```
 
   Inter is the interface font. IBM Plex Mono is only used for passwords, keys and code.
 
2. Copy the `app` folder from [Design/nuxt-ui](Design/nuxt-ui) into the project.
3. Add the settings from [nuxt.config.ts](Design/nuxt-ui/nuxt.config.ts) to your own configuration.
 
Leave the theme files unchanged in the product. If something in them needs to change, change it here so that every product gets it.
 
## Logos
 
Each logo comes as SVG and PNG. Use the SVG where you can. File names start with the product, for example `eurarc-logo-petrol.svg`.
 
| File name ends with | Use |
| --- | --- |
| `logo-petrol` | Symbol and name, for light backgrounds |
| `logo-white` | Symbol and name, for dark backgrounds |
| `logo-black` | Symbol and name, for printing in one colour |
| `logo-white-on-petrol` | Symbol and name with its own background |
| `icon` | App icon with rounded corners |
| `icon-petrol-no-background`, `icon-white-no-background`, `icon-black-no-background` | Symbol only, where space is limited |
| `profilepic` | Profile pictures, also when they are cropped to a circle |
 
When you use a logo:
 
- Do not redraw, stretch, rotate or recolour it, and do not add effects.
- Leave clear space around it and make sure it stands out from the background.
- Petrol is `#0B3B40`, or `oklch(32.41% 0.0495 205.3)`.
- You can use it to refer to EurArc or link to it. Do not use it as the logo of your own product, or in a way that suggests EurArc is behind your project or supports it.
 
## Suggesting changes
 
Open an issue if something is missing, unclear or wrong. A change to the guidelines or the theme affects every product, so please discuss it there before you open a pull request.
