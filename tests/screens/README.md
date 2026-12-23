# Screen check

Opens the screens of the app at phone and tablet sizes with sample data (long names, several gifts waiting, full lists)
and fails when a text or a button is covered, cut off, drawn through another one, past the edge of the screen, or in the
colour of its background. It also taps "Đã trao" on the second gift and checks that only that gift is handed over.

Nothing here is shipped: Cloudflare serves `public/` only. The check never changes `public/`.

## Run it

```sh
cd tests/screens
npm install
node run.mjs                                   # everything, 10 sizes (about 10 minutes, 4 sizes at a time)
node run.mjs --size iphone-11,iphone-15-ngang  # some sizes
node run.mjs --only "quà"                      # screens whose name matches
node run.mjs --no-questions                    # skip the 90 kinds of question
node run.mjs --only "du lịch"                  # the travel world for 11 to 14; --no-travel leaves it out
node run.mjs --no-questions & node run.mjs --only "^(câu|bài mới)" --part 1/4   # questions and lessons in parts, side by side
node run.mjs --shots out                       # also save a picture of every screen (slower)
```

It needs Node 22 and, on Linux, downloads a test browser once. Elsewhere, set `CHROME` to a Chrome program.
Exit code 0 means nothing was found. `COULD NOT CHECK` also counts as a failure.

## What it covers

Age choice, welcome screen, map and its sheets, every kind of question (flat, in columns, with each step of the hint and the worked answer), every step of the teaching screens, results, egg, friends,
garden, tasks, dance, the travel world for 11 to 14 (every open city: each step, each answer, sliders at both ends, reward, passport, journey), scratch pad, the parents' pages, the practice page, the 7 land missions, space, the block village and island.
Sizes: iPhone SE, 11, 15, Pro Max, iPad mini, iPad Pro upright; iPhone SE, 15, iPad mini, iPad Pro sideways, with notch margins.
Also a television (`tivi`, 1280 x 720 with the remote layout).

## The lessons themselves

```sh
node bai.mjs 200     # 200 questions of every kind: hints never show the answer, wrong answers are caught, lessons and speech, the way and the placement
node giong.mjs w.json  # word groups the recorded voice does not have yet; tools/giong/doc.py records them
```

## What it cannot see

- Things painted inside a picture or a 3D world (numbers on wheat, planets, blocks). Only texts and buttons of the page are read.
- Safari itself: it runs Chrome at iPhone and iPad sizes.
- Later steps of the land missions and block jobs, and screens nobody has added to `screens.mjs`.

## A new screen

Add one line to `screens` in `screens.mjs`, with sample data that fills it (several rows, long words).
If something overlaps on purpose, add it to `allow` with the reason.
