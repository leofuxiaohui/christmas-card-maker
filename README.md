# Christmas card maker

Design a paper Christmas card that pops up in 3D when it opens. Pick a tree and a style, hang ornaments, hide a note in each gift, then send it to a friend as a link.

![A card arrives folded, then opens and its tree pops up](docs/demo.webp)

**[▶ Make a card at agentclassroom.dev/art/christmas-card](https://agentclassroom.dev/art/christmas-card)**: free, no sign-in, nothing to install.

## See it

<table>
<tr><td width="50%" align="center" valign="top"><img src="docs/design.webp" alt="Trees, papers and backdrops change one after another"><br><b>Design</b>: a tree, a paper and a backdrop</td><td width="50%" align="center" valign="top"><img src="docs/decorate.webp" alt="Ornaments from four collections go onto the tree"><br><b>Decorate</b>: more than 80 ornaments</td></tr>
<tr><td width="50%" align="center" valign="top"><img src="docs/message.webp" alt="A greeting is typed, then shown in four letterings"><br><b>Write</b>: your greeting, in your lettering</td><td width="50%" align="center" valign="top"><img src="docs/phone.webp" alt="On a phone, the card arrives folded, opens, and its tree stands up" width="180"><br><b>On a phone</b>: the card a friend gets</td></tr>
</table>

## What you can do

- **Design**: pick a tree and a style for the paper, with snow and lights.
- **Decorate**: hang ornaments, bows and stars from a shelf of more than 80. Make each one bigger or smaller, turn it, copy it or bring it to the front.
- **Write**: a greeting on the front, a note inside and a note in each gift, in your choice of lettering.
- **Watch it open**: the card folds open and its paper tree stands up. Drag to turn it.
- **Send it**: *Share card link* gives your friend a link that opens the card folded, ready for them to open. *Save picture* keeps a picture, and *Save playable card* keeps one HTML file that plays with no internet.

## How it works

No framework, no build step and no server: plain JavaScript, canvas and CSS 3D.

```mermaid
flowchart LR
    page["index.html<br/>the maker"] --> card["card.js<br/>the editor: Design,<br/>Decorate, Message"]
    card --> art["card-art.js<br/>draws the 360 × 480<br/>paper scene"]
    art --> catalogs["card-*-trees.js, card-covers.js,<br/>card-trimmings.js, ...<br/>the trees, covers and ornaments"]
    catalogs --> pics[("popup/<br/>tree and ornament<br/>pictures")]
    card --> stage["card-stage.js<br/>the pop-up in 3D:<br/>paper folds on a hinge"]
    card --> share["card-share.js<br/>the card in a link"]
    share -- "#card=…" --> foryou["for-you.html<br/>the card your friend opens"]
    card --> chimes["card-chimes.js<br/>music box chimes"]
    card --> fonts["card-fonts.js<br/>lettering, loaded<br/>when picked"]
```

- **One scene, three uses.** The editor, the folded card and the saved picture all draw the same 360 × 480 paper scene (`card-art.js`), so what you design is exactly what your friend opens.
- **Paper in 3D.** `card-stage.js` puts the hinge at the origin and folds each layer of paper around it, with an orthographic view so the paper keeps its proportions as you turn the card.
- **The card lives in the link.** A shared link holds only your choices, packed after `#card=`. The part after `#` never reaches a server, so your notes go only to whoever you send the link to. `for-you.html` is the same page with its own title, so a chat app's preview says *A Christmas card for you*.
- **A card that plays offline.** *Save playable card* writes one HTML file with the illustrations inside it.
- **Chimes in code.** Every sound is made by the browser's Web Audio from a small pentatonic music box, with no sound files.

## Run it yourself

It's a static page. Serve this folder with any static file server, then open the address it prints:

```bash
python -m http.server 8000      # then open http://localhost:8000
```

A link you share from your own copy opens `for-you.html` on your own server, so it works only where that server can be reached.

## Files

| File | What it is |
|---|---|
| `index.html` | The maker, as agentclassroom.dev serves it |
| `for-you.html` | The page a shared card opens on |
| `card.js`, `card.css` | The editor |
| `card-art.js`, `card-stage.js` | The paper scene and its pop-up |
| `card-share.js`, `card-gallery.js` | Links and the saved playable card |
| The other `card-*.js` | The trees, covers, backdrops, ornaments, lettering and chimes |
| `popup/` | The tree and ornament pictures, and their catalog |
| `fonts/` | The lettering fonts |
| `site/` | The icons the page shares with the rest of the site |
| `docs/` | The clips in this README, recorded from the page as it plays |

## Credits and license

- Code (`*.js`, `*.css`, the `.html` pages): MIT, in [LICENSE](LICENSE).
- Pictures and words: CC BY-NC-SA 4.0, in [LICENSE-ART.md](LICENSE-ART.md), which also lists the fonts (OFL).

## Part of Agent Classroom

The Christmas card maker is one of the art pieces at [agentclassroom.dev/art](https://agentclassroom.dev/art), next to a free hands-on course on building AI agents ([agent-classroom](https://github.com/leofuxiaohui/agent-classroom)). This repo is copied from the site's source each time the piece changes, so a pull request is applied there by hand. Issues are welcome.
