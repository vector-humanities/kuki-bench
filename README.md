# Kuki Research Bench

**Version:** 0.2.74 (bench-kit 1.9.18)  
**Live:** https://vector-humanities.github.io/kuki-bench/  
**The book:** [https://doi.org/10.5281/zenodo.24631692](https://doi.org/10.5281/zenodo.24631692) (Zenodo)

A research bench for reading the vector translation of Kuki Shūzō's 偶然性の問題 (*The Problem of Contingency*, Iwanami Shoten, 1935) beside its source. It is built on [bench-kit](https://github.com/critical-code-studies/bench-kit), from its translation template, and reads a translation made by the [vector translation method](https://github.com/vector-humanities/vector-translation).

The translation is preliminary (October–November 2026): the whole text is translated, in a literal translation and the translation, and the translation read against the literal; it has not yet been checked against the *Collected Works* or Omodaka's French translation (1966).

<p align="center"><img src="img/readme/highlight-links.gif" width="800" alt="Book on page 81: the pointer moves over three sentences of the translation, and each lights its columns on the page of the 1948 printing; then over a place on the page, which lights its sentence"></p>

*Highlight links on p. 81: a sentence of the translation lights its columns on the page of the 1948 printing, and a place on the page lights its sentence.*

## What is here

- **Pages**: each page of the 1948 printing, from the bench's own copies of the National Diet Library's images, beside the translation; Compare sets the literal translation beside them, the texts held at the same page as either is scrolled. A click on the image opens it larger, to zoom. **Notes**: the translator's notes stand beside the text, in its typeface a size smaller, each level with its number in the text and numbered from 1 in each chapter, as in the typeset book; a long note shows its first eight lines, with "more" to open it, and where there is no room beside the text (a narrow window, Compare) a click on the number opens the note. The eye after Notes in the toolbar (set apart from Images by a rule) puts them away. The literal translation is set beside the translation from Compare; its notes are in the text, in 〔Tr.: 〕. **Highlight links**: a sentence of the translation under the pointer lights its place on the page image, filled in indigo, and a place on the image lights its sentence; a click holds both. A sentence that runs over a page turn is lit on both pages. The places are estimated: while the pointer is on the image they show a dashed edge (see *Highlight links* below). Settings ▸ Book ▸ Highlight links sets a colour of your own or turns them off.
- **Share page** and **Share highlight**: Share page copies a link to Book at the page shown. Share highlight appears while a highlight link is held and opens a picture of the page with the place marked and the sentence beside it, cited as *Kuki Shūzō, The Problem of Contingency (1948 [1935]), p. N, trans. David M. Berry (2026)*, with Copy link (a link that reopens the page with the sentence held), Email… (the picture and the sentence to Mail; where the browser cannot pass the picture, it is copied for pasting into the message), Download PNG and Copy PNG.
- **Edit**: the text as its file has it (Markdown), in a box of its own beside the page image: greyed while locked, white with an indigo edge once the padlock is opened. A save downloads a change list, each change an OLD and a NEW that the method's `vt_apply` applies to the master; a page marker moved a few words is one change, and a paragraph taken out shows as applied once it is gone. File ▸ Open a folder… edits a working copy instead. `tools/edit-crosscheck.js` runs 400 random edits through Edit and the real `vt_apply.py` and checks the text and Edit's own reading of it agree.
- **The book**: the translation typeset as a book, [a PDF of 238 pages](translation/book/Kuki_Problem-of-Contingency.pdf), Preliminary edition, version 1.1 (27 November 2026), also on Zenodo as [doi:10.5281/zenodo.24631692](https://doi.org/10.5281/zenodo.24631692) (front matter i–xxii, Kuki's preface from p. 1); the book has its own version number, apart from the bench's, copied with the text at the same commit of the working repository.
- **Read**: each version line by line, with a search, annotations shared through a Hypothesis group, citations and export.
- **Glossary**: each Japanese term, its renderings, and where each rendering falls in the translation, section by section; ⚠ marks an English word that renders more than one Japanese term (determination: 規定 and, in the causal sense, 決定). Renderings are read with their case, so Ground (根據) and ground (理由), Encounter (邂逅) and encounter (遭遇), Modality (樣相性) and modality (樣相) are counted apart.
- **Changes**: the change lists of the terminology pass and the read-through, each change at its page, with the Japanese where the list gives it, and whether it is in the text now.
- **Search**: a Japanese word in a Tesseract OCR of the 1948 printing, old character forms read as new, each hit linked to its page. That OCR reads the vertical columns as horizontal lines and is unreliable (it reads 偶然 as 借然 and never reads 邂逅); the page images are the source.
- **Library**: Kuki's book in its editions and translations, and the scholarship on it, 159 records. Its card catalogue is the **Zettelkasten** (slip box), named after the one Niklas Luhmann kept, with drawers by author, title, subject or relevance. **▤ Keyword index** goes through it the way Luhmann went through his box. A keyword (a subject, an author of two works or more, or a word shared by two titles) gives up to four cards, and each card refers on to up to six others, the steps kept as a thread. The two cards last shown copy as an image or download as PNG or PDF, and the thread exports to Word or Markdown or goes to My notes. **Share** in the Zettelkasten gives a link that opens the index at the same keyword with the same cards followed, and a work's **Share** gives a link that opens that work. Each author of a work is a keyword, and a person is one keyword however the name is written, romanised or with the Japanese script.
- **Versions ▾**, **Findings**, **My notes** and **Help**, as in every bench-kit bench.

## The texts

The translation is a copy, under `translation/`, of the translation's working repository at the commit named in `translation/SOURCE.json`. The working repository is the master: corrections are made there and the bench is refreshed from it with `tools/refresh.js`, which copies a fixed list of files, records the commit, and scans every file for what must not be published. `node tools/refresh.js <working repository> --check` compares the copies with the files at that commit, byte for byte.

| Path | What |
|---|---|
| `translation/Kuki_Problem-of-Contingency_literal.md` | the literal version |
| `translation/Kuki_Problem-of-Contingency_translation.md` | the translation, with the apparatus and the glossary |
| `translation/working/` | the agents' briefs, the change lists of the terminology pass and the read-through, the editor's notes |
| `translation/book/Kuki_Problem-of-Contingency.pdf` | the typeset book, built in the working repository from the same text |
| `translation/source/guzensei-ocr-raw.txt` | a Tesseract OCR of the page images, image by image, made in the working repository (for search only) |
| `figures/` | Kuki's 22 figures: the print files, the archival crops (`raw/`), `figures.json`, and the English labels (`overlays.json`), made by `kit/tools/vt-figures.js` |
| `img/pages/`, `img/spreads/`, `img/full/` | the bench's own copies of the 174 page images: each page at 560 and 900 pixels wide and at full resolution, each spread as a thumbnail and at full resolution, made by `tools/page-images.js` and `tools/ndl-copies.js`; `img/provenance.csv` gives each one's source |
| `regions/N.json` | the highlight links of page N: each sentence of the translation, its place on the page as boxes over its columns, and the Japanese read there, made by `tools/regions.js` |
| `js/images.js` | the 174 images in the library's IIIF service (bench-kit's `tools/iiif-map.js`): their keys, labels and sizes |

Markers in the texts: `[p. N]` begins page N of the 1948 printing; `[コマ N]` is the library's image of that spread (an odd page is the left half of image (N + 13) / 2, an even page the right half of image (N + 14) / 2). Insertions into Kuki's text are in 〔 〕; the translation's footnotes are the translator's and begin "Tr."; the literal's notes are inline in 〔Tr.: 〕.

## Highlight links

The places of the translation's sentences on the page images are estimated, not aligned by hand. macOS Vision reads each page image (`tools/page-ocr.swift`), giving the Japanese with a box for every character, its columns in reading order, right to left. `tools/regions.js` then gives each sentence of the translation, or the part of it on a page, the same share of the page's Japanese as it has of the page's English between the `[p. N]` markers, and moves its two ends to the nearest end of a Japanese sentence (。) within 7% of the page. Section headings are fixed points on both sides. A sentence of the translation that joins two of Kuki's lights both; the reading is approximate, to help find the place, and the Japanese it shows is Vision's, uncorrected.

```
swiftc -O tools/page-ocr.swift -o _tmp/ocr/page-ocr     # once (macOS 15 or later)
node tools/regions.js ocr                                # read the 331 pages into _tmp/ocr/raw/ (about six minutes)
node tools/regions.js                                    # write regions/N.json
```

Run `node tools/regions.js` again after each refresh of the translation: the reading of the pages does not change, and the places follow the text. `tools/page-iiif.js` writes the same reading as IIIF annotations on the library's own canvases (one AnnotationPage to a page, each column an annotation with its text and its place). The translation's working repository keeps the reading in both forms, Vision's own JSON and the IIIF annotations.

## Rare characters

A character outside the fonts most systems carry shows on the web as an empty box. The translation has one, 𩨒 (U+29A12, a form of 肌 written with 骨), in the translator's note on Kuki's quotation from the *Liezi* (note 6 of Chapter 1, called on p. 31); the typeset book sets it in Hanazono Mincho. The bench holds that one character from Hanazono Mincho B as a font of 852 bytes, `fonts/hanamin-b-u29a12.woff2`, made from GlyphWiki's font, whose glyphs are free to use and redistribute. `css/bench.css` names it first in the bench's serif, sans and monospace fonts with `unicode-range: U+29A12`, so it is used for that character alone and fetched only where it is shown; the text itself is unchanged, so copying, search, annotations and highlight links read the character as it is.

To add another such character: take it from a font that has it, with fontTools (`pyftsubset <font> --unicodes=U+XXXXX --flavor=woff2 --output-file=fonts/<name>.woff2`), and add a `@font-face` with its `unicode-range` in `css/bench.css`.

## Link previews

A link to the bench shared on LinkedIn, Bluesky, Mastodon, Slack and the like shows a card: the title "Kuki Research Bench: The Problem of Contingency", a line on what the bench holds, and `img/og.jpg`, a picture 1200 × 627 of Pages on p. 81 with a sentence of the translation and its columns on the page lit. The card comes from the Open Graph and Twitter tags in `index.html`, which the services read without running the page; `kit/tools/release.js` writes them at each release from `about.card` in `js/config.js`, and gives the picture's address a version taken from its bytes, so a new picture is fetched afresh; the Library page's card uses the same picture. A service keeps the card it first made for an address for some days: LinkedIn's Post Inspector reads the address again, and an address it has not seen (such as `?v=translation&tab=book`) gets a fresh card.

## Citing

The translation is cited as the typeset book, from its Zenodo record (Harvard):

> Kuki, S. (2026 [1935]) *The Problem of Contingency*. Translated by D. M. Berry. Preliminary edition, version 1.1. Brighton: Vector Humanities Press. Available at: https://doi.org/10.5281/zenodo.24631692.

The DOI 10.5281/zenodo.24631692 names version 1.1; the concept DOI [10.5281/zenodo.24631691](https://doi.org/10.5281/zenodo.24631691) resolves to the latest version. On the bench, Versions ▸ This version ▸ Cite this version gives the same citation for the translation; the literal translation, which is not in the book, is cited with the bench's address. Share highlight cites a page of the 1948 printing.

## Running it locally

```
git clone --recurse-submodules https://github.com/vector-humanities/kuki-bench
cd kuki-bench
python3 -m http.server 8000
```

and open `http://localhost:8000/`. File ▾ ▸ Open a folder… reads a working copy of the translation in place of the copy held here.

## Sources

九鬼周造『偶然性の問題』岩波書店, first printing 15 December 1935; fourth printing 20 April 1948, from National Diet Library Digital Collections, [pid 1037966](https://dl.ndl.go.jp/pid/1037966). Kuki died in 1941; the text is in the public domain. Page images and figures: 国立国会図書館 National Diet Library, JAPAN. The one character 𩨒 (U+29A12), in a translator's note on p. 31, is set in a one-character subset of Hanazono Mincho B (`fonts/hanamin-b-u29a12.woff2`), from GlyphWiki (https://glyphwiki.org), whose glyphs are free to use and redistribute.

## Colours

The default theme, Iki, takes its colours from Kuki's 「いき」の構造 (*The Structure of Iki*, 1930), which finds the colours of iki in three lines: grey (鼠色), brown (黄柄茶, 媚茶) and blue (紺, 御納戸). Kon is its dark counterpart. The hex values approximate those traditional colours.

## Licence

The bench's code is GPL-3.0 (`LICENSE`); bench-kit is GPL-3.0. The translation (the translation and the literal translation, notes and apparatus) is © David M. Berry 2026, under the Creative Commons Attribution 4.0 International Licence (CC BY 4.0). Kuki's Japanese text and the page images are in the public domain.
