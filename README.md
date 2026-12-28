# axiom.securitybuffor.com

Product page for AXIOM, the pentest reporting platform. Built with [Hugo](https://gohugo.io), no theme.
Pushing to `main` deploys it to GitHub Pages.

```sh
hugo server                                    # preview while editing
hugo --gc --minify && node --test tests/       # build and check
```

| To change | Edit |
|---|---|
| All text, buttons and sections | `content/_index.md` |
| Screenshots, their order and captions | `data/screens.yaml`, images in `assets/images/screens/` |
| Page with the report designs | `content/designs.md`, pictures in `assets/images/designs/` |
| Menu, page title, description | `hugo.toml` |
| Documentation | `content/docs/`, one Markdown file for each page. `weight` is its place in the menu |
| Layout and search of the documentation | `layouts/_partials/docs.html`, `assets/css/docs.css`, `assets/js/docs.js` |
| The computer and the symbol on its screen | `assets/art/*.txt` |
| Colour | `--on` at the top of `assets/css/site.css` |

The designs offered for download and their example PDFs are in `static/designs/`; the Polish one keeps its first address in
`static/downloads/` and `static/examples/`. The files are exports from AXIOM. The English ones have their sources in the repositories:
`designs/security-buffor-report/` in AXIOM and `crates/siphon-core/src/axiom/design/` in SIPHON. After a change there, replace
the archive, the PDF and the picture here.

The look, fonts and letters are shared with [securitybuffor.com](https://securitybuffor.com).

Fonts are IBM VGA 9×16 and IBM CGA 8×8 from the
[Ultimate Oldschool PC Font Pack](https://int10h.org/oldschool-pc-fonts/) by VileR,
converted to WOFF2, under CC BY-SA 4.0. The licence asks for a credit: keep `static/fonts/CREDITS.txt`.
