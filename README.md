# Vibe Copywriting

A skill that helps AI agents write, rewrite and check words that must win, explain or tell something: pages, ads, emails, chat messages, video scripts, posters, brochures, articles, slides, posts and notices.

The agent writes a draft, then edits it with a short map, 14 topic files with the faults that good drafts still have, and one script that counts characters and finds repeats. It works in Claude Code, Codex and other agents that read the [Agent Skills](https://agentskills.io) format.

## Install

**The easy way.** Paste this into your AI agent (Claude Code, Codex, Cursor or another one that can run commands):

```text
Install the skill from https://github.com/imrishabhchauhan/vibe-copywriting for all my projects.
Then tell me in three lines how to use it.
```

**With one command.** `-g` means all your projects. Leave it out to install in the current project only.

```bash
npx skills add imrishabhchauhan/vibe-copywriting -g
```

**As a Claude Code plugin.**

```bash
claude plugin install vibe-copywriting --marketplace imrishabhchauhan/vibe-copywriting
```

**In the Claude app, without a terminal.** Download `vibe-copywriting.zip` from the [latest release](https://github.com/imrishabhchauhan/vibe-copywriting/releases/latest). In Claude, open Plugins, then Add, then Upload skill (or Upload plugin), and choose the file.

**The whole family with one command.** See [Vibe Skills](https://github.com/imrishabhchauhan/vibe-skills).

Start a new session after the install. The script needs Node 22 or later and installs nothing. Without Node the agent still has all the topic files.

<details>
<summary>Update, remove, and notes for agents</summary>

|                    | Update                                                   | Remove                                                      |
| ------------------ | -------------------------------------------------------- | ----------------------------------------------------------- |
| `npx skills`       | `npx skills update vibe-copywriting -g`                  | `npx skills remove vibe-copywriting -g`                     |
| Claude Code plugin | `claude plugin update vibe-copywriting@vibe-copywriting` | `claude plugin uninstall vibe-copywriting@vibe-copywriting` |
| Claude app         | Upload the new zip                                       | Remove it in Plugins                                        |

If you are an agent that installs this for a user, run `npx -y skills add imrishabhchauhan/vibe-copywriting -g -y`. It asks no questions. Then check that `SKILL.md` is in the folder that the command prints, and tell the user to start a new session.

</details>

## Use

Ask in your own words. The skill starts when somebody will read the text.

| You say                                         | The agent does                                                                           |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------- |
| "Write the reminder for people who did not pay" | Asks for missing facts, writes subject, preview, text and button, and counts each part   |
| "This sounds like AI."                          | Writes it again from your facts, in your way of speaking                                 |
| "Make this fit on one slide."                   | Takes out repeats first and tells you which fact had to go                               |
| "Is this ad good?"                              | Lists the faults by harm to the reader, with a better line for each, and changes nothing |
| "Give me ten headlines to choose from."         | Starts from different ideas: a result, a scene, a number, a doubt                        |

"I would send it as it is" is a valid answer to a review.

To call it by name, type `/vibe-copywriting` in Claude Code or `$vibe-copywriting` in Codex. Do this with small models: they often do not start a skill by themselves.

## Your own voice

Your rules always win. Write them into `.vibe-copywriting/VOICE.md` in a project, or into `~/.vibe-copywriting/VOICE.md` for everything you write. The agent reads both first. A good voice file is short:

```markdown
We say "guests", never "customers". Prices always with tax.
Two sentences from our best email: ...
Never: "delicious", "culinary journey", exclamation marks.
```

Your list of unwanted words can be checked by the script: one pattern per line, `--words my-words.txt`. It stays on your computer.

## The family

Each skill has one job. It says where that job ends and which skill goes on. A job with several sides starts several of them. Each one also works alone.

| You say                                                                                          | Skill                                                                    |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| "The menu stutters when it opens." "The home page looks dated." "Name this button."              | [Vibe UI](https://github.com/imrishabhchauhan/vibe-ui)                   |
| "The page takes 6 seconds to open." "Typing lags with 5,000 rows." "Our bill doubled."           | [Vibe Performance](https://github.com/imrishabhchauhan/vibe-performance) |
| "Can other customers open this?" "Our key leaked." "Add coupon codes."                           | [Vibe Security](https://github.com/imrishabhchauhan/vibe-security)       |
| "Write the sales page." "Shorten this email." "This sounds like AI."                             | Vibe Copywriting                                                         |
| "Why are we not on Google?" "We change our domain." "ChatGPT never names us."                    | [Vibe SEO](https://github.com/imrishabhchauhan/vibe-seo)                 |
| "What do people say about this tool?" "Read this post with all its comments."                    | [Vibe Researcher](https://github.com/imrishabhchauhan/vibe-researcher)   |
| "Plan my posts for this month." "People say it is too expensive." "What works in these numbers?" | [Vibe Marketing](https://github.com/imrishabhchauhan/vibe-marketing)     |

All seven with one command: [Vibe Skills](https://github.com/imrishabhchauhan/vibe-skills).

**How Vibe Copywriting works with the others:**

- **A public page or an article:** Vibe SEO says first what people search and what the text must answer. Vibe Copywriting writes it. On a page, Vibe UI decides the order and the look.
- **Title and description for search:** Vibe SEO says what they must hold. The script here counts them.
- **What may be claimed:** the skill also reads your decisions for Vibe SEO (`SITE.md`), if you have them.
- **Alternative texts of pictures** are written here. Buttons, errors and empty screens of a product belong to Vibe UI, which follows the names and forbidden words in your voice file.
- **Login, reset and payment messages:** Vibe Security decides what they may reveal and who gets them.
- **A full check** with several of them gives one list: each fault once, the worst first.

## The script

It also works without an agent.

```
$ node copy-check.mjs reminder.md --channel email
count  line 1  subject: 31 characters, 6 words  (aim 50)
count  line 2  preview: 27 characters, 6 words  (aim 90)
count  line 3  body: 67 characters, 13 words  (150 words)
count  line 5  button: 15 characters, 3 words  (6 words)
check  line 2  repeated-fact  "9 june" stands 3 times: lines 1, 2, 4
         the same number, date or amount stands in several places
         -> keep it in its strongest place
check  line 4  weekday  "Tuesday 9 June 2027" in 2027 is a Wednesday
         the weekday does not fit the date
         -> check which one is right
```

After a rewrite, `--against old.md` lists every number, price, date, link, quote and "not" that got lost, and every number that is new. "€85" and "85 euros" count as the same.

It knows Google, Meta and LinkedIn ads, email, WhatsApp templates and messages, SMS, posts, bios, YouTube, search titles, slides, posters, notices and films (`--channels` lists them). It counts as the platform counts: a link on X is 23 characters, and one curly quote cuts an SMS from 160 to 70.

Exit code 0 means that no rule matched, 1 that there is something to look at, 2 that the script could not tell. The word patterns know English only.

## Does it help?

Yes, but less than you may expect with a strong model. We measured it on 24 December 2026 with Claude Opus 5.6.

**Whole texts, judged blind.** 24 writing tasks for invented brands, two texts each. A second model compared the texts in both orders and did not know which was which. A win needs both orders. The first row is clear. The second row is a small edge that could be chance.

| Compared with                                 | Skill better | Other better | No clear winner |
| --------------------------------------------- | ------------ | ------------ | --------------- |
| The first draft of the model                  | 31           | 2            | 15              |
| The draft after a second look without a skill | 20           | 13           | 15              |

In a small test of real use (10 new tasks, the skill installed and never named) it started every time. Four texts were better with it, two were better without it, four had no clear winner. A run cost about 3.5 times as much ($0.20 instead of $0.06), because the agent drafts, reads, edits and checks.

**Details that a judge does not see.** 25 short requests, two answers each. Each one tests one rule or limit and gives no hint.

| Right answers    | Without | With the topic file |
| ---------------- | ------- | ------------------- |
| Claude Opus 5.6  | 82%     | 96%                 |
| Claude Haiku 5.5 | 62%     | 88%                 |

**Making a text sound human.** 20 texts, two answers each, 240 points: what has to stay, what has to go, what nobody may add. Another company's model wrote the tasks and points.

| Version                                                | Points kept |
| ------------------------------------------------------ | ----------- |
| No skill                                               | 93%         |
| This skill, 1.0.3                                      | 93%         |
| This skill, 1.1.0                                      | 96%         |
| [humanizer](https://github.com/blader/humanizer) 5.0.2 | 97%         |

The humanizer showed us the gap, and 1.1.0 closes most of it. For sales texts, plans and marketing psychology we tested four files of [marketingskills](https://github.com/coreyhaines31/marketingskills) too. There, no skill made a difference that counts, ours included.

What we learned on the way:

- The first version made texts worse. The agent read the rules first and then wrote flat, careful texts. Now it writes the draft first and edits it with the rules.
- Most of the gain in whole texts comes from the second look itself. The files add platform limits, traps and the script.

Limits of this test: a model wrote the tasks, the rules came from the same author, and a model judged. No real readers and no sales numbers are behind it.

You can run the public cases in [`evals`](evals) yourself.

## Contributing

Issues and pull requests are welcome. Each rule lives in one file. Limits have a source in [`docs/sources`](docs/sources). A new line must say something that a strong model gets wrong without it.

```bash
npm install
npm run check   # structure, sizes, one home per topic
npm test
```

## License

[MIT](LICENSE) © Rishabh Chauhan
