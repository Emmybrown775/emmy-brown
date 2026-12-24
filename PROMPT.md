# Rebuild emmycodes.xyz

Replace the current portfolio in this repo with a new design called "the track". The design is settled. Reproduce it faithfully, then make it fast on mobile data.

The idea: the whole site is one track. A one-wheeled robot, whose wheel is the EmmyCodes logo, drives along a road of my projects on the home page. The same projects appear below as stops on a winding path. On each project page the path runs down the page, and the robot rides it as you scroll.

**It must never turn into a normal portfolio** with card grids, spec tables or paragraphs of text. Each stop is one big drawing and one line. If something isn't covered here, ask what belongs on the track.

## Before you write code

1. Read both files in `design/`. They are the source of truth for layout, copy, colours, drawings and motion:
   - `design/Home.dc.html`: home
   - `design/Project.dc.html`: project page, using da Vinci 2.0
2. They are mockups, not app code. `{{name}}`, `<sc-for>`, `<sc-if>`, `<x-dc>`, `data-picture-slot` and `support.js` belong to the mockup tool. Translate them to React and ship none of it. The script at the bottom of each file holds the real logic, so port it.
3. Use the drawings in `design/art/`. Don't draw replacements, and don't use stock icons or generated images.
4. Work on a new branch called `rebuild`. Give me your plan in a few lines, then carry on and build.

## The repo as it is now

Next.js 15 App Router, React 19, TypeScript, Tailwind 4, `src/` folder with the `@/*` alias. Keep all of that.

- Remove the old sections in `src/components`, the old theme in `globals.css`, `framer-motion`, `@deemlol/next-icons` and any other dependency nothing uses.
- Delete images nothing uses, including `public/image.png` and `public/testing.png`, which are stock photos of someone else.
- There are two lockfiles, `package-lock.json` and `pnpm-lock.yaml`. Ask me which package manager I use, and delete the other one's lockfile.
- Update Next.js to the latest patched 15.x release and match `eslint-config-next` to it. Then run an audit.
- `layout.tsx`, `robots.ts` and `sitemap.ts` point at `emmycodes.pxxl.pro`. Change them to `https://emmycodes.xyz`, set once in one place.
- The metadata points at `/favicon.png`, which doesn't exist. Make the icons from `public/brand/mark.svg`.
- Keep the Google verification environment variable.

## Routes

| Route | What it is |
|---|---|
| `/` | Home |
| `/work/[slug]` | One page per project, statically generated from the content file |
| 404 | The robot, unimpressed, where the path runs out, with a link home |

Every stop and every "See how it works" button goes to its own project page. In the mockup they all open da Vinci.

## Look

- Colours: mint `#EEFFEA` for the page, charcoal `#1D2022` for text and outlines, green `#007A2C`, bright green `#029336`, screen green `#38E070`, path `#A9DDB2`, soft mint `#BFE8C7`, hills `#D2F3D7`, white. Define them once as tokens.
- Screen green is for the robot's eyes and small lights, never for text on mint. White text goes on `#007A2C` or charcoal, never on `#029336`.
- Fonts through `next/font`: Space Grotesk for headings and stop captions, Manrope for everything else.
- The logo is `public/brand/mark-charcoal.svg` plus the word EmmyCodes in Manrope: "Emmy" at 800, "Codes" at 400, tight spacing, as in the design's header.
- The site is light. Don't add a dark mode.

## Home

- **The road:** port the driving physics, the camera, the arm's lift, the wallet gate, the LED, the omni robot and e-bike rides, and every face and reaction. Update the SVG through refs in one `requestAnimationFrame` loop, not through React state. Stop the loop when nothing moves and when the road is off screen.
- **Controls:** arrow keys when the road is focused, hold buttons, and tapping the road. Page scrolling must still work normally with a finger on the road.
- **All the stops:** eight stops on a path that snakes left to right, then right to left. Four across on wide screens, two across on phones, with a separate path drawing for each, as in the design. The HTML order stays 1 to 8, so keyboards and screen readers follow the project order.
- **I film the fails too:** each phone has a poster image and links to the TikTok. Load nothing from TikTok until someone taps. Until I add clips, hide the phones on the live site and keep the heading and button.
- The headline, stops and links must be in the server-rendered HTML, so the page makes sense before any script runs.

## Project pages

The order is always: giant title with the last word in green, the opening stop with its toy, the other stops alternating left and right, then the full-width "Next stop" link. The last project's next stop goes back to the first.

- **The path** is drawn behind everything and passes under each stop. The mockup's path is drawn by hand for five stops. Generate it instead from the real position of each stop, so it fits any number of stops and any screen width. Redraw it when the layout changes.
- **The robot** follows the path as you scroll, with his wheel turning. He passes behind the drawings and captions, never over text. With reduced motion he waits at the start.
- **Stops** need only an `art` file or a `media` item, one `line`, and a blob colour. Alternate the colours as in the design. Check that the drawing stands out from its blob: use a light blob for dark or green drawings, and charcoal for white ones.
- Media can be an image, an MP4 or a YouTube video, in the rounded frame from the design.

### Opening toys

- **da Vinci 2.0:** the drawing board from the design.
- **Finger arcade:** an 8 × 8 LED grid. The cell under the pointer lights up and leaves a fading trail. It starts with the heart.
- **Hardware wallet:** the wallet from the road, large. It asks "Send 1 robot?" with Approve and Reject.
- **Let It Smoke:** the LED circuit from the road, large, with the same switch, burn-out and "Swap the LED".
- **The others:** the project's drawing, large, in a blob.

## Content

Put projects in one typed file, `src/content/projects.ts`, with comments, because I'll edit it myself. Put my email, socials and video list in `src/content/site.ts`.

- Email: `emmycodes775@gmail.com`
- TikTok: `https://www.tiktok.com/@emmy_codes775`
- X: `https://x.com/emmycodes775`
- GitHub: `https://github.com/Emmybrown775`

Use the lines below as written. **Never invent specs, dates, awards, clients or numbers.** Anything in `[square brackets]` is for me to fill in. Show it in development. On the live site, hide the whole stop until it's filled. Media stops without a file are hidden too.

### 1. `da-vinci`, da Vinci 2.0
Everything is in `design/Project.dc.html`.

### 2. `omni-robot`, Omni robot
Opening: "Four wheels that slide as well as roll. It goes any way it likes without turning."
1. `part-wheel`: "Mix the wheel speeds and it moves sideways."
2. `part-esp32`: "An ESP32 gives the orders. Two Arduino Nanos run the wheels."
3. Media, video of it sliding: "Watch it go sideways."
4. `part-laptop`: "I steer it over WiFi from a Python app."
5. `robot-unimpressed`: "It used to drift. Tiny errors added up, so now it measures from where it should be, not where it stopped."

### 3. `five-axis-arm`, Five-axis arm
Opening: "He's the one who picks up the robot. Five joints, and he knows where each one is."
1. `part-servo`: "A servo moves each joint. An encoder checks it got there."
2. Media, video of it moving: "All five at once."
3. `part-broken-gear`: "The shoulder carried the whole arm, and its metal teeth gave up."
4. `part-gears`: "The fix is a 2:1 reduction. The motor supplies half the torque."

### 4. `finger-arcade`, Finger arcade
Opening: "No controller. Point at it."
1. `part-hand`: "A camera follows your fingertip, and the game follows that."
2. Media, video of someone playing: "Dodge, play pong, or paint in the air."
3. `part-stopwatch`: "Built in 24 hours for a showcase."
4. `part-power`: "The lights flickered random colours until they got their own power supply."

### 5. `hardware-wallet`, Hardware wallet
This is my job. Describe it only as firmware for a hardware wallet. Don't name the company, the product or the supported coins, and don't show code or screenshots. The old site names the company, so make sure that's gone.

Opening: "It keeps crypto keys off your computer. I write the firmware."
1. `hardware-wallet`: "You read what you're signing on its own screen, where your laptop can't lie to you."
2. `part-chip`: "All of it has to fit on one small STM32 chip."
3. `robot-neutral`: "Need firmware for your own device? Email me." Link the last two words to my email.

### 6. `let-it-smoke`, Let It Smoke
Opening: "A game that teaches electronics by letting you burn things. Flip the switch."
1. `part-resistor`: "Forget the resistor and you'll find out what it was for."
2. Media, screen recording: "Build real circuits on a 3D workbench."
3. `part-burnt-led`: "Burnt parts stay burnt."
4. `robot-happy`: "[Say when it's out, or where to follow along]"

### 7. `swyft-mobility`, Swyft Mobility
Opening: "Electric bicycle deliveries in Port Harcourt."
1. `part-phone-map`: "I work on the app, in React Native."
2. `part-laptop`: "And on the backend behind it, in Flask."
3. Media, app screenshots: "What it looks like."
4. `robot-wide`: "[Add one real story about what was hard]"

### 8. `step-to-sign`, Step-to-Sign
Opening: "A crypto wallet in a shoe. You approve a payment by moving your foot."
1. `part-esp32`: "An ESP32 in the shoe signs the payment offline."
2. `part-phone-map`: "A phone app sends it over Bluetooth and passes the signed one on."
3. `part-key`: "The key never leaves the shoe."
4. Media, `public/images/step.jpeg`: "The app that goes with it."

Add two links under the opening: "See the demo" to `https://x.com/EmmyCodes775/status/1962200410493534653` and "Read the code" to `https://github.com/Emmybrown775/step-to-sign-app`.

## Quality bar

- Works at 360, 768 and 1440 px with no sideways scroll.
- Everything works by keyboard, focus is visible, touch targets are at least 44 px, and `prefers-reduced-motion` turns off camera easing, blinking, waving and the scroll ride.
- The road never traps the keyboard: Tab always moves on.
- Drawings that add meaning have alt text. Decorative ones are hidden from screen readers.
- Aim for a home page under 200 KB of JavaScript, compressed. Don't add an animation or 3D library.
- Each page has its own title, description and share image. The home share image is the robot on the road with "I build robots. Drive this one."

## Finish

1. Run lint, type checking and a production build, and fix what fails.
2. Drive the whole road in both directions at 390 and 1440 px, by keyboard and by buttons. Check that the gate blocks until approved and the arm lifts both ways.
3. Scroll every project page at both sizes. Check that the path reaches every stop, and that neither it nor the robot ever covers text.
4. Compare Home and da Vinci with their design files and fix differences.
5. Finish with a short summary: what's built, every placeholder left and where it is, and anything you couldn't check.

Don't push, merge or deploy unless I ask.
