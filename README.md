# misrajidecodes

Public pages that go with the Misra Ji Decodes (Hindi) and MisraGDecodes (English) videos.

Site: https://misrarah.github.io/misrajidecodes/

| Page | Hindi | English |
|---|---|---|
| How UPI works, and who pays for it | [upi/](https://misrarah.github.io/misrajidecodes/upi/) | [upi/en/](https://misrarah.github.io/misrajidecodes/upi/en/) |

## Turn the site on (once)
On GitHub: Settings → Pages → Source: **Deploy from a branch** → `main`, folder `/ (root)` → Save. It takes a minute or two.

## Add another page
1. Make a folder with a short name, such as `aadhaar/`, with an `index.html` for Hindi and `en/index.html` for English.
2. Link `assets/site.css` for the shared colours, fonts and buttons.
3. In the main `index.html`, copy the `<article class="card">` block and change its text, image and links.

Files to share, such as PDFs or images, can go in the topic's folder too. Everything in this repository is public.

## Update the UPI page
- Text, figures and sources: `upi/index.html` and `upi/en/index.html`. Change both, and the "as of" date above the sources.
- Flowchart steps and the fee calculator: `upi/upi.js`. Both languages are in that one file.
- **If the government announces an MDR date**, update the `mdr` section in both pages.

## Credits
Font: Poppins, SIL Open Font License (`assets/fonts/OFL.txt`). There is no build step and no tracking.
