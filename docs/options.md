# Options

All options are in one setting. Every option can be left out.

```python
ALLAUTH_BEERCSS = {
    "SITE_NAME": "Bookshop",
    "LOGO": "bookshop/logo.svg",
    "HOME_URL": "/",
    "COLOR_SCHEME": "auto",
    "STYLESHEETS": ["bookshop/accounts.css"],
}
```

| Option | Default | |
|---|---|---|
| `SITE_NAME` | the name of the [site](https://docs.djangoproject.com/en/stable/ref/contrib/sites/), or the host | The name above the forms. `""` for none |
| `LOGO` | none | A picture in place of the name: its name among the static files, or an address. The name becomes its text for screen readers |
| `HOME_URL` | `"/"` | Where the name and the logo lead to |
| `COLOR_SCHEME` | `"auto"` | `"light"` or `"dark"` for one look. `"auto"` follows the system of the visitor |
| `STYLESHEETS` | none | A list of your own stylesheets, loaded after that of the theme |

`manage.py check` finds unknown options and wrong values.

## Colours

Beer CSS has the colour roles of [Material Design 3](https://m3.material.io/styles/color/roles) as variables. Set them in
a stylesheet of your own, for both schemes:

```css
/* bookshop/static/bookshop/accounts.css */
body {
    --primary: light-dark(#006a6a, #80d5d4);
    --on-primary: light-dark(#ffffff, #003737);
}
```

`light-dark()` has the value for light first. It works with every `COLOR_SCHEME`.

