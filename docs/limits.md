# Limits

- **No switch between light and dark on the page.** The theme has no script. `COLOR_SCHEME` sets one look for all
  visitors.
- **E-mails** are those of allauth.
- **The pages of allauth's headless mode** are your own, so the theme has nothing to do there.
- **Logos of providers** come from [Simple Icons](https://simpleicons.org). Brands that do not allow it, such as
  Microsoft and LinkedIn, have their name only.
- **Forms with widgets of other packages**: text fields, selects, checkboxes and files have the look of Beer CSS. A
  widget with markup of its own needs its own stylesheet, for example in `STYLESHEETS`.
- **The marks of checkboxes and radio buttons** are pictures. Beer CSS has them in an icon font, which is larger than
  everything else in this package together.
- **The font Roboto** is not included. Pages have it where it is installed, and the font of the system otherwise. Set
  `--font` and `@font-face` in your own stylesheet.

The colours are those of Beer CSS: the colour roles of Material Design 3 have the contrast that text needs.

Tested are the engines of Chrome, Firefox and Safari in their current versions on Linux. The stylesheets use
`color-mix()`, `:has()` and cascade layers, which browsers have since December 2023.
