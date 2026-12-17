# Chicago Travel Guide

A downtown Chicago walking guide and a travel budget calculator.

[Open the live website](https://niklasshi.github.io/shi-yucheng-project/)

Open index.html, choose Trip Budget, enter the number of days, daily spending and total budget, select an optional expense and click Calculate.

## Requirements

| ID | Location and evidence |
| --- | --- |
| H1 | index.html and tool.html — doctype, lang, head, header, nav, main and footer |
| H2 | Both pages — one h1, h2 sections and paragraphs. The guide uses strong and ol. |
| H3 | index.html — time in the itinerary and abbr for CTA |
| H4 | Both nav elements link the two pages. The guide links to the CTA website. |
| H5 | index.html — skyline figure with figcaption and Riverwalk image after the list, both with alt text |
| H6 | index.html — audio controls for media/chicago.wav |
| H7 | tool.html — labels for days, daily, budget and extra, plus the Calculate button |
| H8 | Both HTML files passed the W3C Nu Html Checker with no errors or warnings. |
| C1 | Both head elements link css/styles.css. All page styles are in that file. |
| C2 | css/styles.css — body, .error, nav a and a:hover |
| C3 | css/styles.css — universal border-box reset, nav padding and figure margin |
| C4 | css/styles.css — button background and rounded corners |
| C5 | css/styles.css — rem headings, main max-width and responsive img rule |
| C6 | css/styles.css — nav flex layout with wrapping |
| C7 | css/styles.css passed W3C CSS validation with no errors. |
| J1 | js/script.js — const for fields and let for cost, day and hasError |
| J2 | calculate() converts field values with Number and computes the total in cents using multiplication and addition |
| J3 | calculate() checks field validity and compares the total with the budget |
| J4 | calculate() builds one li per day in a for loop |
| J5 | money(cents) returns a formatted price. addText and calculate build the output. |
| D1 | js/script.js — button click listener and querySelector in calculate |
| D2 | addText uses createElement, textContent and append |
| D3 | calculate uses classList to highlight invalid fields and show inline errors |
| D4 | Logic tested with simulated fields. Browser console check pending. |

## Credits

- images/skyline.jpg — [Chicago Skyline and Lake Michigan](https://commons.wikimedia.org/wiki/File:Chicago_Skyline_and_Lake_Michigan.JPG) by Raidarmax, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Wikimedia 1280px rendition, no edits.
- images/riverwalk.jpg — [Chicago Riverwalk View](https://commons.wikimedia.org/wiki/File:Chicago_Riverwalk_View.jpg) by Kidfly182, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Original photograph, no edits.
- media/chicago.wav — new synthesized arrangement of the opening of the chorus from [Chicago (That Toddlin’ Town)](https://imslp.org/wiki/Chicago_(Fisher,_Fred)) by Fred Fisher, 1922, pages 3–4. The public-domain composition was adapted with a short ending. No commercial recording or samples were used. [Frank Sinatra’s recording](https://music.apple.com/us/song/749764971) is linked separately.

## Personal reflection

The hardest part of this project was making the budget calculator check the user’s input and display the correct result. I solved this problem by testing each input field and using JavaScript to show an error when the value was invalid. The MDN JavaScript and DOM manipulation skills tests helped me understand how to select elements, respond to button clicks, and add content to the page. Through this project, I became more confident using HTML, CSS, and JavaScript together.
