# Copywriting guide

This guide describes how the text on torchsnap.app sounds and how it is
built. Read it before you write or change copy on the site, whether you
are a person or an agent. Its examples are lines from the site.

The site is one landing page. The Impressum beside it is German legal
text and stays outside this guide.

## Who the site talks to

The site talks to people who want a launcher or are curious about one.
Many of them know what a launcher is and are looking for a good one.
Others open their apps through the search their system came with and are
interested in something more.

At its heart, Torchsnap is made for people who like to keep their hands
on the keyboard, and the hero says so: "a keyboard-first launcher for the
apps, settings, and small tasks you reach for all day." Nobody has to be a
power user to feel at home on the page, though. The copy shows everyday
moments, like an emoji for a sentence or a quick calculation, and those
work for everyone.

The copy calls the reader "you" and the project "we": "before your
finger leaves the key", "We use what we ship".

Some readers are developers who might build a Gadget. The developer box
speaks to them and then hands them to the docs: "Ready to build your
own? The gadget guide walks you through your first one".

The site makes people want to try Torchsnap, and the docs at
docs.torchsnap.app explain how it works. Triggers, settings and
shortcuts belong there, and the site links to them.

## The page

The landing page is a walk through Torchsnap, and each part has one job.
Know the job before you change the text. The components live in
`web/src/landing/`, and their text sits in the component or in a data
file next to it.

- **The hero** says what Torchsnap is and gets the reader to the
  download. The line about the hotkey right below it shows how little
  there is to learn.
- **The cast** introduces the many versions of Snappy. It is there for
  the fun of it, and it gives Torchsnap a face.
- **The Gadgets** section shows what Torchsnap can do. It picks out a few
  Gadgets, mentions the others, and ends with an invitation to build your
  own.
- **The convictions** say what we believe a launcher should be. This is
  where the site makes its boldest promises.

The header, the footer and the page title live in `web/src/site/`.

## What the site stands for

The site argues for a launcher that never gets in the way. The Gadgets
lede says it outright: "None of it breaks the thing you were doing."

The Convictions section states three positions and calls them opinions
instead of features: "Just three opinions about what a launcher should
be, and a refusal to be anything else." Each position has its own card,
and new copy must not contradict any of them.

- Speed: "From thought to result. No detour."
- Everywhere: "One launcher. Three operating systems. Same muscle
  memory."
- Open: "No account. No telemetry. No catch."

Torchsnap is small, and everything it does is a Gadget. The developer
box puts it as "Gadgets all the way down." and states it as a contrast:
"Torchsnap is a small launcher with a plugin system. Not a big launcher
with a few extension points bolted on." Bundled Gadgets get no
special access: "No side door, no shortcut, just the same way in for
everyone."

Openness comes with proof the reader can check. The Open card ends with
"The source is on GitHub if you want to verify any of that yourself.",
and the hero puts "Free, forever." next to the license.

Platform status is stated as it is. The hero offers the download for the
visitor's system, macOS or Linux, and marks Linux as "Beta" and Windows as
"Coming soon".

## The voice

The copy is relaxed and playful. It wants to sell Torchsnap, and it has
fun doing so: with Snappy, with wordplay, with a wink here and there. The
facts underneath are real, but the page never reads like a data sheet.

**Play with the words.** "Strike a key, light the way." plays on the
torch in the name. "Search the web without first opening the web." turns
a feature into a small joke. If a line makes you smile and still says
something about Torchsnap, it belongs here. Leave the joke unexplained.

**Short sentences, fragments welcome.** They give the copy its rhythm:
"Esc and it's gone." "Free, forever." A longer sentence is fine in
between. Contractions are normal: "doesn't", "you'd", "That's".

**Show a moment.** Describe the situation in which a feature helps, and
the reader sees themselves in it. The Calculator text starts with
"Mid-thought, you need a number." The Gadgets lede does the same with
"the math you'd have opened a tab for".

**Let the reader feel the speed.** "ranking results before your finger
leaves the key" and "two letters away" say more than the word "fast".

**Use verbs you can see.** Strike, light, reveal, fall out of your
fingers. Verbs such as provide, enable or support leave the reader
without a picture.

**Say what Torchsnap leaves out.** A run of short negations has punch:
"No menu hunt. No app switch. No break in the writing."

**Save the exclamation marks.** Most lines work without one, so it still
counts when Snappy shouts "LAUNCH! BA-NA-NA!"

## Snappy

Snappy is Torchsnap's mascot. Snappy sits on the launcher window in the
hero, next to the name in the header and footer, and wears the costumes
in the cast.

In the copy, Snappy is a character with habits. Snappy picks, saves and
refuses: "Snappy refuses to wear the same thing twice." "Snappy picks a
different one every time you summon the launcher, saves the bunny for
Easter, the witch for Halloween, and something with claws for the full
moon." The Gadgets belong to Snappy too: "Snappy's gadgets."

The software is Torchsnap, and Torchsnap does the technical work:
"Torchsnap draws them with its own GPU renderer." So Snappy gets the
habits, and Torchsnap gets the actions.

The copy repeats the name instead of using a pronoun: "We've stopped
trying to talk Snappy out of it."

Snappy is odd, and the copy says so with affection: "Snappy is,
frankly, a little weird about cosplay. The good kind of weird." Keep
the oddness when you edit. A rewrite that sounds more professional than
the line it replaces has lost the point of the line.

The site does not say how Snappy or the costumes are made.

## Section shapes

The sections of the page are built alike, so the reader finds their way
around without thinking about it. Keep to these shapes when you change a
section or add one. The components show the details.

**A section opens with an eyebrow, a headline and a lede.** The eyebrow
is a few words that invite the reader in: "Meet the cast", "Open the
drawer". The headline comes in two halves. The first sets something up,
and the second pays it off: "Snappy refuses to wear / the same thing
twice." The lede then says in a few sentences what the section is about.

**A card or a row makes one point.** Its title says the point in a way
that works on its own, and a short text below fills it in. Someone who
only reads the titles should still get what Torchsnap is about.

**A picture and its text tell the same story.** A screenshot shows the
moment the text describes, and its alt text says what can be seen there.

**Many things go into a sentence.** The bundled Gadgets that get no row
of their own are named in running text. The set keeps growing, so the
text says so instead of giving a number.

**Buttons and links say where they lead.** "Download for macOS",
"Download for Linux" and "gadget guide" tell the reader what happens on a click.

**The page title and the description repeat the hero.** They show up in
search results and shared links, and they should promise what the visitor
then finds. When you change the hero, change them in
`web/src/site/Layout.astro` as well.

## The cast cards

The cast shows seven of Snappy's costumes as polaroid cards, on wide
screens four in the top row and three below. `cast.ts` holds them, and
its tests pin the count, so a new card replaces one that is there.

A card has three pieces of text:

- The eyebrow is a catalogue number and the costume in one word:
  "#042 · Dino", "#013 · Vampire". The number has three digits, and
  each card has its own. The last card is the mystery silhouette,
  labelled "#???".
- The headline is a short label that gives the costume a job or an
  edition: "Night shift", "Prehistoric run", "Lunar edition", "Peel &
  launch".
- The body is one or two sentences and carries the line.

### How a line works

Each line takes a familiar cadence and bends its end toward launching.
A first sentence often puts Snappy in the costume ("Snappy gone
prehistoric.", "Snappy armed with a banana.") or sets the scene
("Centuries of thirst."). The line itself keeps its rhythm and its
quirks and lands on apps, launching or the catalogue:

- "Life, uh, finds a way to launch."
- "I vant to launch your applications."
- "It belongs in the app catalogue."
- "LAUNCH! BA-NA-NA!"

The silhouette card keeps the cadence but skips the turn to launching.
Its line leaves the costume a riddle: "Hear that howl? Something
hairy this way comes."

### Writing a new card

1. Start from the costume picture. Name the costume in one plain word
   and give it a three-digit number no other card uses.
2. Find the line the costume calls up. Keep its cadence and its
   quirks: the hesitation, the accent spelling, the shouting.
3. Bend only its end toward launching, apps or the catalogue. Commit
   to the whole line. A line that only gestures at a joke reads as
   smirking.
4. If the line needs a setup, add a short first sentence that puts
   Snappy in the costume.
5. Never explain the line, and never name or hint at where it comes
   from. The card is the picture, the label and the line.

## Terms and spellings

- **Torchsnap** is one word with a capital T. **Snappy** is the mascot.
- **Gadget**, capitalized, is the name for a feature of the launcher,
  and the app launcher is one too: "a Gadget ecosystem", "bundled
  Gadgets", "a third-party Gadget".
- **plugin**, lowercase, is the system underneath: "a plugin system".
  The Gadgets H2 ties the two words together: "Every one of them a
  plugin."
- **Bundled** Gadgets ship with Torchsnap, and **third-party** Gadgets
  come from others.
- **hotkey** is the key combination that opens the launcher: "One
  global hotkey."
- Keys show as keycaps with their glyphs, ⌘ ⌃ ⌥ ⇧, and with "Space",
  "Esc" and "F19" spelled out.
- Platforms are macOS, Linux and Windows. The macOS download runs on "Apple
  silicon, macOS 12+", the Linux downloads on "x86_64 and ARM".
- The license is written "MPL-2.0".
- The costume count is "500-plus".
- A middle dot "·" separates the parts of a label: eyebrows, platform
  status, cast numbers, the footer.

## What to watch out for

- **Praise in small doses.** This is a marketing page, and it may praise
  Torchsnap. Adjectives like powerful, seamless or elegant are fine now
  and then, but don't let them carry the text. A line that shows what is
  good about Torchsnap is stronger than one that only says so.
- **No other launcher by name.** The page talks about Torchsnap.
- **"Just" means "only"**, as in "Just three opinions about what a
  launcher should be". As a filler it can go.
- **Finish a metaphor or say the thing plainly**, as in "We use what we
  ship".
- **Compare only with something the reader has in mind already.**
  "reveals more than an app launcher" works because the hero has called
  Torchsnap a launcher.
- **No em or en dashes in the visible copy.** Periods, commas and middle
  dots do that work. The page title is the exception.
