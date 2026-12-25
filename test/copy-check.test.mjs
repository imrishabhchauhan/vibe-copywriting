import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { CHANNELS, characters, checkText, readPieces, sentences, smsParts } from '../skills/vibe-copywriting/scripts/copy-check.mjs';
import { run } from './helpers/run.mjs';

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'copy-check-'));
after(() => fs.rmSync(work, { recursive: true, force: true }));
const file = (name, text) => {
  const at = path.join(work, name);
  fs.writeFileSync(at, text);
  return at;
};
const rules = (text, options) => [...new Set(checkText(text, options).findings.map((f) => f.rule))];
const words = (n) => Array.from({ length: n }, (_, i) => `word${i}x`).join(' ');
const ad = (...lines) =>
  [
    ...['Fixed price from the start', 'Open on Sunday', 'Four mechanics in town', ...lines].map((l) => `Headline: ${l}`),
    'Description: We call you before we come.',
    'Description: Pay by card at the door.',
  ].join('\n');

// [rule, text that must be flagged with only this rule, text that must stay clear, options]
// prettier-ignore
const cases = [
  ['over-limit', words(25), 'Tax adviser in Lisbon.', { channel: 'instagram-bio', maxSentence: 99 }],
  ['over-limit', `${ad()}\nHeadline: Piano tuning at your home today`, ad('Piano tuning at your home soon'), { channel: 'google-ad' }],
  ['over-limit', `${ad()}\nPath: tuning-and-repair`, `${ad()}\nPath: tuning-repair`, { channel: 'google-ad' }],
  ['over-limit', `Body: Your order is ready.\nFooter: ${'f'.repeat(61)}`, `Body: Your order is ready.\nFooter: ${'f'.repeat(60)}`, { channel: 'whatsapp-template' }],
  ['over-limit', `Title: ${'t'.repeat(101)}`, `Title: ${'t'.repeat(60)}`, { channel: 'youtube' }],
  ['too-long', 'Subject: Everything you need to know about your parking permit', 'Subject: Parking permit: renew by 9 June', { channel: 'email' }],
  ['too-long', 'Body: Your order is ready.\nButton: Choose the day of your delivery', 'Body: Your order is ready.\nButton: Choose a delivery day', { channel: 'whatsapp-template' }],
  ['too-long', 'How to move a piano without a scratch and without a van in one day', 'How to move a piano without a scratch', { channel: 'meta-title' }],
  ['too-long', `Nobody answers after 17:00\n${words(17)}`, `Nobody answers after 17:00\n${words(16)}`, { channel: 'slide' }],
  ['too-long', 'One two three four five six seven eight nine ten eleven', 'One two three four five six seven eight nine ten', { channel: 'slide' }],
  ['too-long', words(71), words(70), { channel: 'poster', maxSentence: 99 }],
  ['too-long', `Voice: ${words(20)}. ${words(20)}.`.replace(/(\. )(.*)/, (_, a, b) => a + b.replaceAll('word', 'term')), `Voice: ${words(20)}.`, { channel: 'video:15' }],
  ['too-long', `One\n${words(12)}`, `One\n${words(11)}`, { maxWords: 12 }],
  ['too-many', 'Headline: Open on Sunday\nDescription: We call you.\nDescription: Pay by card.', ad(), { channel: 'google-ad' }],
  ['long-sentence', `${words(21)}.`, `${words(20)}.`],
  ['long-sentence', `${words(13)}.`, `${words(12)}.`, { maxSentence: 12 }],
  ['repeated-fact', 'The course costs €85.\nPay €85 today.', 'The course costs €85.\nPay today.'],
  ['repeated-fact', 'We close at 18:00.\nCall before 18:00.', 'We open at 8:00.\nCall before 18:00.'],
  ['repeated-fact', 'Your permit ends on 9 June.\nRenew by 9 June.', 'Your permit ends on 9 June.\nRenew by 7 June.'],
  ['repeated-words', 'We bake bread every single morning.\nFresh: we bake bread every single day.', 'We bake bread every morning.\nThe shop opens early.'],
  ['repeated-words', 'Voice: Dinner is ready in ten minutes.\nScreen: Ready in ten minutes', 'Voice: Dinner is ready before the news.\nScreen: 10 minutes', { channel: 'video:20' }],
  ['same-meaning', ad('Piano tuning at home', 'Home piano tuning now'), ad('Piano tuning at home', 'Your neighbours will hear it'), { channel: 'google-ad' }],
  ['placeholder', 'Dear [Name], your order is ready.', 'Read [our guide](https://example.com) first.'],
  ['placeholder', 'Dear {{1}}, your order is ready.', 'Dear Ana, your order is ready.'],
  ['placeholder', 'Body: Your order [number] is ready.', 'Body: Your order {{1}} is ready.', { channel: 'whatsapp-template' }],
  ['placeholder', 'Hello {first_name}, your order is ready.', '- [ ] Call the printer'],
  ['placeholder', 'Your order undefined is ready.', 'Your order is ready.'],
  ['variable', 'Body: {{1}}, your order is ready.', 'Body: Dear {{1}}, your order is ready.', { channel: 'whatsapp-template' }],
  ['variable', 'Body: Your order is ready, {{1}}.', 'Body: Your order is ready, {{1}}. Come by.', { channel: 'whatsapp-template' }],
  ['variable', 'Body: Dear {{1}} {{2}}, come by.', 'Body: Dear {{1}}, order {{2}} is ready.', { channel: 'whatsapp-template' }],
  ['variable', 'Body: Dear {{1}}, order {{3}} is ready.', 'Body: Dear {{1}}, order {{2}} is ready.', { channel: 'whatsapp-template' }],
  ['variable', 'Body: Come by.\nFooter: Shop {{1}} team', 'Body: Come by.\nFooter: Shop team', { channel: 'whatsapp-template' }],
  ['refused', ad('Same day repair!'), ad('Same day repair'), { channel: 'google-ad' }],
  ['refused', ad('Call 020 7946 0958'), ad('Repairs since 1998'), { channel: 'google-ad' }],
  ['special-letter', 'Your glasses are ready. We’re open until 18:00.', "Your glasses are ready. We're open until 18:00.", { channel: 'sms' }],
  ['too-long', words(25), words(20), { channel: 'sms', maxSentence: 99 }],
  ['weekday', 'Come on Saturday 14 March 2027.', 'Come on Sunday 14 March 2027.'],
  ['weekday', 'Come on Saturday, March 14.', 'Come on Sunday, March 14.', { year: 2027 }],
  ['unclear-time', 'The old card stops at midnight on Friday.', 'The old card stops on Friday 6 March, 23:59.', { channel: 'notice' }],
  ['two-in-one', 'Bring your card and/or a photo ID.', 'Bring your card or a photo ID.', { channel: 'notice' }],
  ['contrast', 'It is not a course, it is a start.', 'It is a course.'],
  ['contrast', 'This is not just a lamp. It is a habit.', 'The lamp does not get hot.'],
  ['contrast', 'The plan was the easy part. The people were the hard part.', 'The plan was easy to write.'],
  ['fragments', 'No forms. No waiting.', 'You fill in no forms.'],
  ['fragments', 'Every. Single. Sunday.', 'Every single Sunday.'],
  ['reveal', 'The result? Fewer calls.', 'What was the result of the test?'],
  ['surprise', 'It turns out people like bread at 3 pm.', 'People buy bread at 3 pm.'],
  ['tail', 'We write to you each week, helping you grow.', 'We write to you each week.'],
  ['empty', 'An all-in-one tool for teams.', 'A tool that plans shifts.'],
  ['empty', 'Welcome to our shop.', 'You are welcome to try it.'],
  ['no-name', 'Studies show that short words work.', 'The 2024 report by Unbounce covers 41,000 pages.'],
  ['idiom', 'See your costs at a glance.', 'See all costs on one page.'],
  ['filler', 'A really good pan.', 'A good pan.'],
  ['long-dash', 'One pan \u2014 four dinners.', 'Open 9\u201318 on weekdays.'],
  ['label-list', '- **Price:** forty euros for the whole evening\n- **Place:** the old school next to the river\n- **Food:** soup, bread and something sweet after', '- Forty euros\n- The old school\n- Soup'],
  ['emoji-list', '✅ Fast repair\n🔧 Own workshop\n🚲 All brands', '✅ Fast repair\nOwn workshop'],
  ['threes', 'It is fast, simple and safe. You get tea, coffee and cake. We wash, dry and iron.', 'It is fast, simple and safe.'],
  ['vague-button', 'Body: Your permit ends soon.\nButton: Learn more', 'Body: Your permit ends soon.\nButton: Renew my permit', { channel: 'email' }],
  ['tail', 'We bake at 3 am. Let that sink in.', 'The water sinks in the sink.'],
  ['chatbot', 'Great question! We open at 9:00.', 'A good question to ask is where the bread comes from.'],
  ['chatbot', 'We open at 9:00. I hope this helps.', 'The staff helps you at the door.'],
  ['chatbot', "Here's a polished version for you.", 'Here is a revised timetable for bus 4.'],
  ['lost-fact', 'The course is in Lisbon.', 'The course costs 85 euros in Lisbon.', { against: 'The course costs €85 in Lisbon.' }],
  ['lost-fact', 'You can park here.', 'You must not park here.', { against: 'You must not park here.' }],
  ['lost-fact', 'Save 20 on shoes.', 'Save 20 percent on shoes.', { against: 'Save 20% on shoes.' }],
  ['lost-fact', 'Read more there.', 'Read https://example.com/a there.', { against: 'Read https://example.com/a.' }],
  ['lost-fact', 'She does not sell it.', 'She said "I do not sell it" twice.', { against: 'She said “I do not sell it” to us.' }],
  ['added-fact', 'We bake for 500 families.', 'We bake for families.', { against: 'We bake for families.' }],
  ['unwanted', 'Our clients love it.', 'Our art class starts.', { words: ['clients? => customer', '(?:st)?ar'] }],
];
for (const [rule, bad, good, options] of cases)
  test(`${rule}: ${bad.replaceAll('\n', ' / ').slice(0, 60)}`, () => {
    assert.deepEqual(rules(bad, options), [rule]);
    const wrong = rules(good, options);
    assert.ok(!wrong.includes(rule), `${rule} was reported for: ${good}`);
  });

test('every rule has a case that fails', () => {
  const source = fs.readFileSync(new URL('../skills/vibe-copywriting/scripts/copy-check.mjs', import.meta.url), 'utf8');
  const all = [
    ...source
      .split('const RULES = {')[1]
      .split('\n};')[0]
      .matchAll(/^ {2}'?([\w-]+)'?: \[/gm),
  ].map((m) => m[1]);
  assert.ok(all.length > 20);
  assert.deepEqual(all.filter((r) => !cases.some(([c]) => c === r)), []); // prettier-ignore
});

test('X counts a link as 23 and an emoji as 2', () => {
  assert.equal(characters('Hi https://example.com/a/very/long/address/that/goes/on', { weighted: true }), 26);
  assert.equal(characters('👨‍👩‍👧‍👦', { weighted: true }), 2);
  assert.equal(characters('Hello 👋', { weighted: true }), 8);
  assert.equal(characters('日本', { weighted: true }), 4);
});

test('Google counts wide letters twice', () => {
  assert.equal(characters('日本語', { wide: true }), 6);
  assert.equal(characters('Service £59', { wide: true }), 11);
});

test('SMS parts follow the alphabet', () => {
  assert.equal(smsParts('a'.repeat(160)).parts, 1);
  assert.equal(smsParts('a'.repeat(161)).parts, 2);
  assert.equal(smsParts('a'.repeat(307)).parts, 3);
  assert.equal(smsParts(`${'a'.repeat(159)}€`).size, 161);
  assert.equal(smsParts(`${'a'.repeat(69)}ł`).parts, 1);
  assert.equal(smsParts(`${'a'.repeat(70)}ł`).parts, 2);
});

test('sentences keep abbreviations, prices and times together', () => {
  assert.deepEqual(sentences('Dr. Lee opens at 8 a.m. on weekdays. A visit costs €6.80 today.'), [
    'Dr. Lee opens at 8 a.m. on weekdays.',
    'A visit costs €6.80 today.',
  ]);
});

test('parts are read with Markdown, numbers and plural lists', () => {
  const pieces = readPieces(
    '# Ad for spring\n**Headline 1:** Open on Sunday\nHeadlines:\n1. Four mechanics\n- Pay by card\n\nDescription: One\ntwo',
    CHANNELS['google-ad'],
  );
  assert.deepEqual(
    pieces.map((p) => [p.name, p.text, p.line]),
    [
      ['headline', 'Open on Sunday', 2],
      ['headline', 'Four mechanics', 4],
      ['headline', 'Pay by card', 5],
      ['description', 'One\ntwo', 7],
    ],
  );
});

test('slides are counted one by one', () => {
  const { counts } = checkText('Nobody answers after 17:00\n---\nWe answer in 2 minutes', { channel: 'slide' });
  assert.deepEqual(
    counts.map((c) => [c.line, c.words]),
    [
      [1, 4],
      [3, 5],
    ],
  );
  assert.deepEqual(rules(`Heading here\n${words(30)}`, { channel: 'slide', readAlone: true, maxSentence: 50 }), []);
});

test('exit codes: 0 clear, 1 something, 2 could not tell', async () => {
  const good = file('good.md', 'Your glasses are ready. We are open until 18:00.');
  assert.equal((await run('copy-check.mjs', [good])).code, 0);
  assert.equal((await run('copy-check.mjs', ['-'], { input: 'No forms. No waiting.' })).code, 1);
  const german = file('de.md', 'Ihre Brille ist fertig und liegt bei uns im Laden bereit. Wir haben heute bis achtzehn Uhr geöffnet und morgen ab neun Uhr. Bringen Sie bitte Ihren Abholschein mit, dann geht es schnell. Bei Fragen rufen Sie uns gerne jederzeit an, wir helfen Ihnen weiter.'); // prettier-ignore
  const unknown = await run('copy-check.mjs', [german]);
  assert.equal(unknown.code, 2);
  assert.match(unknown.stdout, /could not tell/);
});

test('a rewrite with the same facts in other forms loses nothing', () => {
  for (const [old, now] of [
    ['We have 1,200 students and 1,00,000 readers.', '1200 students and 100000 readers.'],
    ['It takes three days.', 'It takes 3 days.'],
    ['May 5 is free. You may come.', 'You may come: 5 May is free.'],
    ['It costs $3.00.', 'It costs $3.'],
    ['1. Bake bread\n2. Eat it', '- Bake bread\n- Eat it'],
  ])
    assert.deepEqual(rules(now, { against: old }).filter((r) => /^(lost|added)-fact$/.test(r)), [], now); // prettier-ignore
  const swapped = checkText('The course costs $85.', { against: 'The course costs €85.' }).findings.map((f) => f.subject);
  assert.deepEqual(swapped, ['€85 (line 1 of the old text)', '$85']);
});

test('--against reads the old text from a file', async () => {
  const old = file('old.md', 'Your glasses are ready.\nWe are open until 18:00.');
  const now = file('now.md', 'Your glasses are ready.');
  const { code, stdout } = await run('copy-check.mjs', [now, '--against', old]);
  assert.equal(code, 1);
  assert.match(stdout, /lost-fact {2}18:00 \(line 2 of the old text\)/);
  assert.equal((await run('copy-check.mjs', [old, '--against', old])).code, 0);
});

test('wrong use ends with 2 and says why', async () => {
  const good = file('one.md', 'Your glasses are ready.');
  for (const [args, message] of [
    [[], /give one text file/],
    [[path.join(work, 'missing.md')], /ENOENT/],
    [[good, '--channel', 'fax'], /no channel "fax"/],
    [[good, '--channel', 'video'], /length of the film/],
    [[good, '--channel', 'video:30'], /no part found/],
    [[good, '--channel', 'email'], /no part found/],
    [[good, '--skip', 'nonsense'], /no rule "nonsense"/],
    [[good, '--max-words', '0'], /whole number/],
    [[good, '--words', file('empty.txt', '# only a comment\n')], /word list is empty/],
    [[good, '--words', file('broken.txt', '(open\n')], /not valid/],
    [[good, '--against', file('nothing.md', ' \n')], /old text is empty/],
    [[file('empty.md', ' \n')], /text is empty/],
  ]) {
    const { code, stderr } = await run('copy-check.mjs', args);
    assert.equal(code, 2, args.join(' '));
    assert.match(stderr, message);
  }
});

test('own words, skipped rules, JSON, UTF-16 and help', async () => {
  const own = file('own.txt', '# mine\nclients? => customer\n');
  const text = file('own.md', 'Our clients wait. No forms. No queue.');
  const both = await run('copy-check.mjs', [text, '--words', own]);
  assert.match(both.stdout, /unwanted {2}"clients" -> "customer"/);
  const json = JSON.parse((await run('copy-check.mjs', [text, '--words', own, '--skip', 'fragments', '--json'])).stdout);
  assert.deepEqual(json.findings.map((f) => f.rule), ['unwanted']); // prettier-ignore
  const wide = path.join(work, 'wide.md');
  fs.writeFileSync(wide, Buffer.from('\uFEFFNo forms. No waiting.', 'utf16le'));
  assert.match((await run('copy-check.mjs', [wide])).stdout, /fragments/);
  assert.match(both.stdout, /the user gets the text, not this report/);
  assert.match((await run('copy-check.mjs', ['--help'])).stdout, /Exit code/);
  const list = (await run('copy-check.mjs', ['--channels'])).stdout;
  for (const name of Object.keys(CHANNELS)) assert.ok(list.includes(name), name);
});
