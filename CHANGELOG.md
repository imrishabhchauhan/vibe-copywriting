# Changelog

## 1.5.0

- A slideshow for an app or a service starts with a trouble, a mistake or a ranking; the product comes on slide 3 or later, the last slide shows the name as people must type it, and the owner hears what the first picture in the store has to repeat.
- A list of viral title templates shows only the winners of large channels. The answer says so and compares a title with the channel's own usual number.
- Tested on 9 new slideshow and title jobs, two models, two judges: slideshows better in all four comparisons (+8 to +27 points of 100), titles better on Claude Sonnet and level on Claude Opus.

## 1.4.2

- The text comes in the language of its reader, with the user's language below it to check. Before, a voice file with the words "English only" gave a firm in Germany an English letter.
- A reason not to send a text at all, such as a law against cold emails or a wrong fact, stands above the text. Before, it stood below a finished text that could already be sent.
- The report of `copy-check.mjs` says that it is not for the user. Some answers had copied it.
- Tested on 48 new jobs with readers in other countries, two models, two judges: better on Claude Opus (+0.5 points of 10), level on Claude Sonnet, at the same cost. Level on the 24 general jobs.
- Tried and thrown away: rules of their own for first messages to strangers. They made the messages stiffer, and no judge preferred them.

## 1.4.1

- A joint check with the other skills lists every fault once again. The shorter text of 1.4.0 had lost these words, and a new check now holds them.

## 1.4.0

- Lighter: the skill opens everything it needs in one step and reads one file for most texts. In a new test with 24 writing jobs on two models it kept its quality (97.6% of the points against 97.7%, and 8.19 against 8.09 out of 10, by two judges) and took 28% less cost and 31 to 34% less time than 1.3.2.
- Corrected facts: WhatsApp broadcast limits, the rule on exclamation marks in Google ads, and the source for boxes that are ticked in advance.
- The checks for every text stand in SKILL.md only. The core file holds the main line and opens when a headline must carry the text.

## 1.3.2

- A title for search starts with the full name that people type, not with an internal code.
- A year in a title or text goes up only when the content was checked for that year. The year of a law, a report or an edition stays.

## 1.3.1

- Names the new sister skill Vibe Marketing and says what it does.

## 1.3.0

- Talks, pitches and spoken answers without slides: start from what the person really said, one sentence for one breath, one example for the whole talk, the ask last, then stop. The method follows Michael Hewitt's five steps (dump, cut, translate, picture, frame).
- Tested on six talks: 80% and 85% of the points, against 65% and 74% with version 1.2 and 62% and 54% without a skill. The second number of each pair comes from talks that were written after the rules.

## 1.2.0

- New in `copy-check.mjs`: `--against OLD` compares a rewrite with the old text. It lists lost numbers, prices, dates, links, quotes, conditions and "not", and numbers that are new.
- It also finds leftovers from a chat with an AI, such as "Great question" and "I hope this helps", and the empty line "Let that sink in".

## 1.1.1

- Names the new sister skill Vibe Researcher and says what it does.

## 1.1.0

- "Make this sound human" now starts the skill. Before, it did not start in half of our tests.
- New in `human`: what stays in a rewrite. Quotes letter by letter, an opinion at its full strength, how sure a statement is, dates and conditions. A text that is already human comes back unchanged.
- A rewrite gives the text and nothing else, except a question whose answer changes it.
- New in `core`: a number keeps its condition, and a fault in the offer is named, not covered with words.
- Instagram allows 5 hashtags for each post, now with its official page.
- Tested against four well-known skills. The numbers, also the ones where another skill won, are in `docs/sources`.

## 1.0.3

- New in `core`: a text that stays for years must be true next year too. "Since 2014" instead of "12 years", a date beside a number that grows, no "new" and "currently". Templates are tried with the longest name, an empty field and the second language.

## 1.0.2

- Names all four sister skills, says what each of them decides, and in which order they work on one job. Asked to check everything, it starts each one that fits and gives one list.
- Alternative texts of pictures are written here. Reads `SITE.md` for what may be claimed. Vibe SEO says what a search title and description must hold.
- The README shows how the skills work together. A check on every change finds a missing or wrong reference.

## 1.0.1

- Says where this skill ends and Vibe SEO begins: Vibe SEO decides what is worth writing for search and hands over a brief, this skill writes.

## 1.0.0

- One short map and 14 topic files: the core, human language, simple English, and 11 channels from first screens to posts.
- `copy-check.mjs` counts characters and words against the limits of 18 places, and finds repeated facts, machine patterns, wrong weekdays and leftover placeholders.
- The agent writes the draft first and uses the topic files to edit it. In blind tests this order won, the other order did not.
- Your own rules live in `VOICE.md`, in the project or in your home folder, and win over the skill.
