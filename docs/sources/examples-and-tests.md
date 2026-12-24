# Sources: examples and own tests

## Real lines quoted in `hero`

Seen in the page's own code on 24 December 2026. Pages change; the lines are there to study.

| Line | Page |
|---|---|
| "Your 24x7 Personal Mentor to Crack UPSC" | https://superkalam.com |
| "Attention on autopilot." | https://www.opal.so |
| "Understand your body. Own your health." | https://ouraring.com |
| "The current account for home and abroad" | https://wise.com/gb/ |
| "Get More Views From Every Video" | https://pikzels.com |
| "It's so incredible to finally be understood." | https://www.16personalities.com |
| "Your heart has a number. Your sleep has a score. Now your mind does too" | https://www.cognifit.com |

All other examples are invented.

## Which rules are in the skill, and why

A rule is here when a strong model breaks it without help. On 24 December 2026 Claude Opus 5.6 wrote 14 texts for invented brands, three times each and without a skill. A second model marked every general rule as kept or broken.

| Fault | Texts with it |
|---|---|
| A fact or idea said twice | 38 of 42 |
| Main line that a competitor could use | 24 of 41 |
| A small invented detail | 20 of 42 |
| An idiom or wordplay that a B1 reader can miss | 20 of 42 |
| Two names for one thing | 15 of 42 |
| Ending that repeats the start | 11 of 39 |
| Too long for the place (reminder email, chat message, poster, brochure page, proposal page, post) | 18 of 18 |
| Google headlines with the same meaning | 3 of 3 |
| Meta headline over 27 characters | 3 of 3 |
| Two ideas on one slide | 3 of 3 |
| "Midnight" without a clock time | 3 of 3 |

Rules that were kept in every run and are not in the skill, or only as half a line: one message in a text, no big empty words, an answer in the first two sentences of an article, claims as slide headings, slide headings up to 10 words, active voice, condition first in a notice, a calm tone in a reminder, a proof next to a survey number, an Instagram bio under 150 characters.

## What the comparisons changed

| Finding | Change |
|---|---|
| Texts written with the rules in mind: 19 better, 19 worse, 22 without a winner on 30 new tasks | The draft comes first, the files are for editing |
| "Say each fact once" took the price and the city out of ads, and "free" out of an email body | Once inside one view. A part that is read alone is complete |
| "Leave out your first ideas" gave films with strange scenes | Keep the scene that everybody knows, add one exact detail |
| Brackets for every missing fact | The text is complete without the fact. The question stands below it |
| "Write: reply to this email" for a missing way to cancel | No invented way. Name the gap |
| Short screen text in films | The screen text alone tells the story, for people without sound |
| Characters counted by the model beside 319 ad lines: 2 wrong, each by 1 | The script is a check, not a rescue |

## Four other skills, tested in December 2026

We read [marketingskills](https://github.com/coreyhaines31/marketingskills) by Corey Haines (copywriting, social, content strategy, marketing psychology) and [humanizer](https://github.com/blader/humanizer), both MIT, and tested them against this skill. Another company's model wrote the tasks and the points to check, before it saw any answer. Each task ran twice.

**Selling, plans, doubts and pressure: 12 tasks, 120 points**

| No skill | This skill, 1.0.3 | marketingskills | This skill with two new files |
|---|---|---|---|
| 91% | 88% | 92% | 88% |

No difference that counts. A strong model already knows this. We had written one file about content plans and one about doubts, urgency and the law. Asked for 12 facts from them, the bare model gave 55 of 56 points. Both files stayed out.

**Making a text sound human: 20 new tasks, 240 points**

| No skill | This skill, 1.0.3 | humanizer | This skill, 1.1.0 |
|---|---|---|---|
| 93% | 93% | 97% | 96% |

Here `humanizer` was better. It protects quotes, conditions and the strength of an opinion, and it leaves a good text alone. Version 1.1.0 does this too, in its own words. In a blind ranking of the last 10 tasks by the other model, 1.1.0 came first 8 times, `humanizer` 6, version 1.0.3 4 and no skill 2 times out of 20.

## The comparison of old and new text (24 December 2026)

The idea of comparing a rewrite with its old text comes from https://github.com/0xBreadguy/ai-slop-lint (MIT or Apache 2.0). No code or rule text was copied. Tried on the three sample texts of that project: all dropped numbers and the dropped link were found, and also a new number in the sample that was meant to be right.

## Talks and spoken answers (24 December 2026)

The method (dump, cut, translate, picture, frame) comes from Michael Hewitt, https://x.com/MichaelHewitt23/status/2135420433373761861. It is written here in own words. Tested with Claude Opus 5.6 at medium effort on raw voice notes: a pitch, a meeting update, an answer on a call. Nine points for each text, judged by Claude Sonnet 5.6.

| | No skill | Version 1.2 | Version 1.3 |
|---|---|---|---|
| Three talks, 3 runs each | 62% | 65% | 80% |
| Three new talks, written after the rules, 2 runs each | 54% | 74% | 85% |

Small invented details stay the most common fault in every column, so the text needs a check against the note.
