/*
 * tour.js - this bench's guided tour (bench-kit's kit/tours.js). A stop: title, text, and where to
 * go: v (version), tab, find (a pattern for the line to select in Read), focus (a selector). EDIT.
 */
(function (root) {
  'use strict';
  var B = root.SW.BENCH;
  B.tourOffer = 'A short tour shows the pages, the glossary, the changes and the Library (seven stops, about a minute).';
  B.tours = {
    welcome: { title: 'Welcome to the bench', stops: [
      { title: 'The pages', v: 'translation', tab: 'book', focus: '#tabs [data-tab="book"]',
        text: 'Each page of the source beside the translation, with the translator’s notes in the margin beside it, in the text’s typeface a size smaller (the eye after Notes puts them away); Compare sets the literal translation beside them, the texts held at the same page as either is scrolled. Point at a sentence to light its place on the page, or at the page to light its sentence: the places are estimated, to help find them. A click holds a sentence, and Share highlight sends the page with it marked, as a picture or a link.' },
      { title: 'Editing', v: 'translation', tab: 'edit', focus: '#tabs [data-tab="edit"]',
        text: 'The text as the file has it, in a box beside the page’s image, locked until the padlock opens it. A save writes a change list, each change an OLD and a NEW, which vt_apply applies to the master; a moved page marker is one change.' },
      { title: 'The glossary', v: 'translation', tab: 'glossary', focus: '#tabs [data-tab="glossary"]',
        text: 'Each source term and its renderings, and where each falls in the translation, section by section.' },
      { title: 'The changes', v: 'translation', tab: 'changes', focus: '#tabs [data-tab="changes"]',
        text: 'Every change in the change lists, by its origin, and whether it is in the text now.' },
      { title: 'Search the source', v: 'translation', tab: 'search', focus: '#tabs [data-tab="search"]',
        text: 'A source word in the source’s OCR and in the translations.' },
      { title: 'The book', v: 'translation', tab: 'about', focus: '[data-menu="versions"]',
        text: 'The translation typeset as a book, a PDF of 238 pages, on this version’s page and at the foot of Versions ▾. It is published on Zenodo with the DOI 10.5281/zenodo.24631692, and Cite this version gives the book’s citation with it.' },
      { title: 'The Library', v: 'translation', tab: 'library', focus: '[data-libview="cat"]',
        text: 'The book’s editions and translations and the scholarship on it. This button opens the Zettelkasten, the card catalogue named after Niklas Luhmann’s slip box. ▤ Keyword index goes in by a keyword to a few cards and on from each card by what it refers to. The two cards copy as a picture, the thread exports to Word or Markdown, and Share gives a link that opens the same thread.' }
    ] }
  };
})(typeof window !== 'undefined' ? window : globalThis);
