import type { Project } from "@/lib/content/schema";

/**
 * Project data: case studies plus YouTube work.
 *
 * Real projects only. The invented layout placeholders were removed on
 * 2026-11-15. YouTube entries open in the lightbox, not a case study page.
 */

/** YouTube cover: the card shows the thumbnail; click plays in the lightbox. */
const youtube = (id: string, title: string, poster?: string) =>
  ({ kind: "youtube", src: id, alt: title, aspect: "16/9", hasAudio: true, poster }) as const;

/** Endeavor case study assets in /public, URL-encoded (filenames have spaces). */
const endeavor = (file: string) => `/images/endeavor/${encodeURIComponent(file)}`;

/** Lumin media, hot-linked from the Precious Studio case study page. */
const lumin = (file: string) =>
  `https://precious.studio/media/portfolio/lumin/${file}`;

export const PROJECTS: Project[] = [
  // ---------------------------------------------------------------------
  // ---------------------------------------------------------------------
  {
    // Real copy (2026-11-15) from the "Fractal Viewer case study draft" doc.
    // The prose is final as written there: do not reword it. The brief
    // (2026-11-16) is a restatement of that prose, with no new facts.
    // ⚠️ Credited to Precious Studio only. Never name the end client.
    slug: "threejs-fractal-viewer",
    workOrder: 8,
    workTabs: ["product-design"],
    title:
      "Can a browser draw 3D fractals fast enough to be useful? I had a week to find out.",
    client: "Precious Studio",
    year: 2026,
    tier: 1,
    discipline: "3d-code",
    tags: ["Creative Coding", "WebGL", "AI-Built"],
    featured: false,
    // Screen recording of the viewer (1920×1000, 3 s, ~12.7 MB original —
    // over the §6.2 budget; encode before launch). The live viewer itself is
    // the embed at the end of the body.
    cover: {
      kind: "local-loop",
      src: "/images/fractals/cover.mp4",
      alt: "A 3D fractal rotating in the browser viewer.",
      aspect: "16/9",
      hasAudio: true,
    },
    summary:
      "A proof of concept for Precious Studio: real-time 3D fractals in the browser, built in a week with AI writing every line of code. I did the research and the directing.",
    tools: ["Three.js", "GLSL", "lil-gui", "Vite", "Claude Code", "Antigravity"],
    isPublic: true,
    body: [
      {
        kind: "prose",
        paragraphs: [
          "It started with a simple question: can a browser draw 3D fractals smoothly enough to be worth building on? I had a week. Most of it went on homework, because before anything could be built I had to understand how fractals actually get made: the different types, how they grow out of a few rules, and how to get Three.js to draw them so they look right.",
          "Then I handed the building to AI. Every line of code and every bit of the interface came out of Claude Code and Antigravity. I pointed and they typed. By the end of the week there were four shapes you could spin, zoom and pull apart, and it stayed smooth by dropping detail while you move and sharpening when you stop. I sent it off for approval and got an immediate yes. The real models are proprietary, so this one is the concept test. Go on, play with it.",
        ],
      },
      // Short on purpose: the viewer is the case study. The brief only says
      // what it is and how it got built, in words already in the copy above.
      {
        kind: "brief",
        items: [
          {
            label: "What it is",
            text: "A proof of concept. Real-time 3D fractals, drawn in the browser, smooth enough to build on.",
          },
          {
            label: "How it got built",
            text: "One week. I did the research and the directing. Claude Code and Antigravity wrote every line of code.",
          },
          {
            label: "Where it landed",
            text: "Four shapes you can spin, zoom and pull apart. Sent for approval, and got an immediate yes.",
          },
        ],
      },
      {
        kind: "media",
        media: {
          kind: "embed",
          src: "https://fractals-omega.vercel.app/",
          alt: "Live 3D fractal viewer",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
      },
    ],
  },
  {
    // Real copy (2026-11-15) from the "Endeavor case study draft" doc. The prose
    // is final as written there: do not reword it. The brief, compare and
    // takeaways blocks (2026-11-16) restate that prose and add no new facts.
    slug: "endeavor-design-system",
    workOrder: 6,
    workTabs: ["product-design"],
    title:
      "90+ brands, 100+ mismatched components, and one design system built around the CMS.",
    client: "Endeavor Business Media",
    year: 2024,
    tier: 1,
    discipline: "ui-ux",
    tags: ["Design System", "CMS", "Web"],
    featured: false,
    // ⚠️ Cover.mp4 is 3.2:1 and is cropped to 16:9 here. Originals are
    // uncompressed (~80MB across this page's videos), far over the §6.2
    // budget; swap for encoded copies before launch.
    cover: {
      kind: "local-loop",
      src: endeavor("Cover.mp4"),
      alt: "Design tokens and type styles flowing into the new Endeavor brand pages.",
      aspect: "16/9",
      hasAudio: true,
    },
    summary:
      "Endeavor Business Media runs 90+ B2B brands on one CMS, with 100+ components that never matched. I spent six months turning that into one system every brand builds from.",
    role: "Sole designer",
    tools: ["Figma", "Figma variables"],
    isPublic: true,
    body: [
      {
        kind: "lead",
        text: "Endeavor Business Media has 90+ brands, and no two of their sites quite matched. My job was to fix that without breaking the CMS they all run on.",
      },
      {
        kind: "brief",
        items: [
          {
            label: "The problem",
            text: "One CMS carrying 100+ components that had nothing to do with each other, and three teams who all wanted the same page space.",
          },
          {
            label: "The opportunity",
            text: "One system every brand builds from, shaped around the spots where the CMS can actually bend.",
          },
          {
            label: "The result",
            text: "About 40% less design debt. All 90+ brands build from the same set now, and they're still adding to it.",
          },
        ],
      },
      {
        kind: "stats",
        items: [
          { label: "Role", value: "Sole designer" },
          { label: "Timeline", value: "About 6 months" },
          { label: "Scale", value: "90+ brands" },
        ],
      },
      {
        kind: "section",
        heading: "The problem",
        paragraphs: [
          "Everything lived on one CMS, Aspire, carrying 100+ components that had nothing to do with each other. Marketing, Editorial and Audience Engagement all wanted the same page space. Whatever I designed had to fit what the CMS could do and still work for all three teams.",
        ],
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: endeavor("old web.mp4"),
          alt: "The legacy Firehouse and Aviation Pros pages before the redesign.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "section",
        heading: "The call that made it work",
        paragraphs: [
          "Before drawing anything, we agreed on one thing: atomic design, all the way down. Small pieces first, bigger ones built from them. That early call is why the system scaled, and why I can change something at the foundation and it updates everywhere.",
        ],
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: endeavor("design sys.mp4"),
          alt: "Design tokens, type styles and components in the Endeavor design system.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: endeavor("WtSJuOdl2dmYnXPLq3U1G4AxK6U.jpg"),
          alt: "Figma colour variables for the Endeavor design system.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: endeavor("c771pCqc6ppttTvoM8ZQiaUXE.jpg"),
          alt: "Component properties for an Article Title component in Figma.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "section",
        heading: "Designing inside the CMS",
        paragraphs: [
          "Aspire is strict about some things and loose about others. Endeavor's PM has a developer background, so he knew exactly where it could bend. We built the system around those spots.",
        ],
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: endeavor("Article page with content metering pop up.png"),
          alt: "The finished Wastewater article page with a content metering pop-up.",
          aspect: "4/3",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: endeavor("Theme.mp4"),
          alt: "The same page switching between light and dark themes.",
          aspect: "1/1",
          hasAudio: true,
        },
      },
      {
        kind: "compare",
        before: {
          label: "How it was",
          points: [
            "100+ components that had nothing to do with each other",
            "No two brand sites quite matched",
            "Three teams pulling at the same page space",
          ],
        },
        after: {
          label: "How it is",
          points: [
            "One atomic system, small pieces first",
            "All 90+ brands build from the same set",
            "Change the foundation and it updates everywhere",
          ],
        },
      },
      {
        kind: "section",
        heading: "How it landed",
        paragraphs: [
          "About 40% less design debt. That came from cutting components and variations, simplifying the tokens and combining states into fewer blocks. All 90+ brands build from the same set now. The client is happy, I'm happy, and they're still adding to it.",
        ],
      },
      {
        kind: "takeaways",
        heading: "What I'm keeping",
        items: [
          {
            title: "Agree the method before you draw.",
            text: "Atomic design was settled before a single screen. That early call is why the system scaled.",
          },
          {
            title: "Find the person who knows where it bends.",
            text: "The PM's developer background told us exactly where the CMS had room. We built around those spots.",
          },
          {
            title: "Fewer pieces beat cleverer pieces.",
            text: "The debt came down by cutting components, simplifying tokens and combining states. Nothing fancy.",
          },
        ],
      },
    ],
  },
  {
    // Real copy (2026-11-15) from the "Lumin case study draft" doc. The prose is
    // final as written there: do not reword it. The brief, compare and
    // takeaways blocks (2026-11-16) restate it and add no new facts. Media is hot-linked
    // from the Precious Studio Lumin page until local copies land.
    slug: "lumin-fitness-motion",
    workOrder: 1,
    workTabs: ["motion"],
    title:
      "Making a fitness app feel like the studio it belongs to, with motion built in Rive.",
    // The Home card names no tool (Duminda, 2026-12-30); the case study
    // page keeps the full title and tags above and below.
    cardTitle: "Making a fitness app feel like the studio it belongs to.",
    cardTags: ["Motion Design", "Mobile App"],
    client: "Lumin Fitness",
    year: 2025,
    tier: 1,
    discipline: "motion",
    tags: ["Motion Design", "Rive", "Mobile App"],
    featured: true,
    featuredOrder: 1,
    cover: {
      kind: "local-loop",
      src: lumin("ZG9qQLBrKnMciYiOjlWdcuFWZ5o.mp4"),
      poster: lumin("ZG9qQLBrKnMciYiOjlWdcuFWZ5o.jpg"),
      alt: "Lumin app screens in motion.",
      aspect: "16/9",
      hasAudio: false,
    },
    summary:
      "Lumin's studios run on interactive screens, AI coaching and motion tracking. The app felt a tier behind. I built the motion that carries the studio onto the phone.",
    role: "Motion design, UI polish",
    result:
      "Assets about 10x smaller. Zero animation code from Lumin's developers.",
    tools: ["Rive", "Blender", "Figma"],
    isPublic: true,
    // Text sections and takeaways removed 2026-12-30 (Duminda): a motion
    // study needs only the intro and the work itself. Product design
    // studies keep their explanations.
    body: [
      {
        kind: "lead",
        text: "In a Lumin studio, every machine faces a big interactive screen, with AI coaching and motion tracking built in. The app had none of that. It just sat there. My job was to make the phone feel like part of the studio.",
      },
      {
        kind: "brief",
        items: [
          {
            label: "The problem",
            text: "The studio has wall-sized interactive screens, AI coaching and motion tracking. The app gave you nothing back when you tapped.",
          },
          {
            label: "The opportunity",
            text: "Make the phone move the way the studio does, without anyone on Lumin's side writing animation code.",
          },
          {
            label: "The result",
            text: "Assets about 10x smaller, zero animation code from Lumin's developers, and rewards that feel like rewards.",
          },
        ],
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: lumin("O8koo9XoQCeHIkxeOqnAq0IcIU.jpg"),
          alt: "Two people in silhouette in front of a large studio screen showing coloured score rings.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: lumin("jH3h40Z0gCtw3P8pU5tVEuAbg.jpg"),
          alt: "People on bikes in front of a neon-lit wall screen in the Lumin studio.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("jQPVbZjaSSBQzcc60v2FLj8qYEE.mp4"),
          poster: lumin("jQPVbZjaSSBQzcc60v2FLj8qYEE.jpg"),
          alt: "Three phones guiding the user to put in headphones and dock the phone.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("KSSt3ZwGaKL7qh3MdrSXmpAdW4.mp4"),
          poster: lumin("KSSt3ZwGaKL7qh3MdrSXmpAdW4.jpg"),
          alt: "The My Programs screen with workout classes.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("0uq4LkKUCrod2gcX0I9KcncTQlI.mp4"),
          poster: lumin("0uq4LkKUCrod2gcX0I9KcncTQlI.jpg"),
          alt: "A loading checklist, starting with Analyzing your Lumin Score.",
          aspect: "1/1",
          hasAudio: false,
        },
        fullWidth: true,
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("EtXC2wmxznulrsUUlWIDVKRQgtM.mp4"),
          poster: lumin("EtXC2wmxznulrsUUlWIDVKRQgtM.jpg"),
          alt: "The app asking for fitness level and experience preferences.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("4XWBPUtYhOkK8NoC5BLfncRn9w.mp4"),
          poster: lumin("4XWBPUtYhOkK8NoC5BLfncRn9w.jpg"),
          alt: "A phone in a dark gym, showing a lock icon unlocking.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: lumin("ujfAVAAgzwjZmY6Bx4TQBSM2F0k.jpg"),
          alt: "A Lumin Feature Unlock screen with a row of numbered steps.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("7nPhRatnertzICeRTDCJdztDQN4.mp4"),
          poster: lumin("7nPhRatnertzICeRTDCJdztDQN4.jpg"),
          alt: "A glowing purple sphere in the Rive editor, with its state machine.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("rMprLmAV4XvzG9Ku8Z1cdIuz8.mp4"),
          poster: lumin("rMprLmAV4XvzG9Ku8Z1cdIuz8.jpg"),
          alt: "A glowing square frame being built in the Rive editor.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: lumin("TcWW9zNDkbufSlxHPoo6mfOfgSw.mp4"),
          poster: lumin("TcWW9zNDkbufSlxHPoo6mfOfgSw.jpg"),
          alt: "A radial burst being built in an animation editor.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
    ],
  },
  {
    // Added 2026-12-30. A motion study: the intro and the work only (same
    // rule as Lumin). Media was rendered from the brand files in
    // F:\\Precious\\Raven (v2 logo, poster board, app overlay clips) and the
    // Figma app screens. Year, role and tools are inferred from those files
    // and from Duminda's brief ("branding and motion design"): confirm with
    // him before adding anything more specific.
    slug: "raven-brand-motion",
    workOrder: 3.5,
    workTabs: ["motion"],
    title: "Raven: a brand and motion system for a cricket app.",
    client: "Raven",
    year: 2025,
    tier: 2,
    discipline: "motion",
    tags: ["Branding", "Motion Design", "Mobile App"],
    featured: false,
    cover: {
      kind: "local-loop",
      src: "/images/raven/cover.mp4",
      poster: "/images/raven/cover.jpg",
      alt: "A fast brand film for Raven: colour bursts, posters, app screens and the logo.",
      aspect: "16/9",
      hasAudio: false,
    },
    summary:
      "Raven is a cricket app that tracks the ball, scores the session and calls the wicket. I worked on the brand and on the motion that carries it into the app.",
    role: "Branding, motion design",
    tools: ["After Effects", "Illustrator", "Figma"],
    isPublic: true,
    body: [
      {
        kind: "lead",
        text: "Raven is a cricket app. It tracks the ball, scores the session and calls the wicket. I worked on the brand and the motion: the logo, the posters, and the bursts that fire when someone hits a four, a six or gets out.",
      },
      {
        kind: "media",
        solo: true,
        fullWidth: true,
        media: {
          kind: "local-loop",
          src: "/images/raven/board.mp4",
          poster: "/images/raven/board.jpg",
          alt: "Raven posters and logo tiles in violet, yellow and pink, drifting slowly as a tilted wall.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        flush: true,
        media: {
          kind: "local-loop",
          src: "/images/raven/logo.mp4",
          poster: "/images/raven/logo.jpg",
          alt: "The white Raven logo drawing on in one stroke over violet, then the wordmark rising letter by letter.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/raven/energy.mp4",
          poster: "/images/raven/energy.jpg",
          alt: "A bowler celebrating while pink and yellow streaks of colour flow out above him.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        flush: true,
        solo: true,
        fullWidth: true,
        media: {
          kind: "local-loop",
          src: "/images/raven/phones.mp4",
          poster: "/images/raven/phones.jpg",
          alt: "Three phones showing practice footage, with bursts of colour for a four, an out and a catch.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        flush: true,
        solo: true,
        fullWidth: true,
        media: {
          kind: "image",
          src: "/images/raven/screens.jpg",
          alt: "Five Raven app screens: tripod setup, challenge list, field setting, session summary and sessions.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
    ],
  },
  {
    // Rebuilt 2026-11-15 in the Ferd case study style: imagery first, very
    // little copy. Anonymised: the client, the operator and the product are
    // never named. On-screen branding was swapped for the fictional
    // "Kestrel & Co." mark at capture time. The SwiftUI step is planned, not
    // done. Compositions were rendered from HTML (scratchpad/rec/comp) using
    // screens captured from the live prototype. Updated 2026-11-22 for the
    // iOS 26 system (Liquid Glass, Apple text styles) and the rebuilt
    // walkthrough: lineup, split, type, system and closing are v3, uicards is
    // v4 (whole components with padding), glass is new. 2026-12-30: lineup
    // is v4 and glass is v2, with the phone corners redrawn in proportion
    // to each phone's width (they had one fixed radius, so the small
    // phones looked pill-shaped).
    slug: "safari-guest-app",
    workOrder: 7,
    workTabs: ["product-design"],
    title:
      "We built the safari guest app first and designed it second. It took seven days.",
    client: "Luxury travel platform (NDA)",
    year: 2026,
    tier: 1,
    discipline: "ui-ux",
    tags: ["Product Design", "Prototyping", "AI-Built"],
    featured: false,
    cover: {
      kind: "local-loop",
      src: "/images/guest-app/cover-v2.mp4",
      poster: "/images/guest-app/cover-v2.jpg",
      alt: "A giraffe at sunset. Built backwards. Shipped in seven days.",
      aspect: "16/9",
      hasAudio: false,
    },
    summary:
      "A guest app for luxury safari travellers. We skipped the wireframes, built a working prototype on day one with AI, put it in everyone's hands, and designed the system around what survived.",
    role: "Product designer, prototyper",
    tools: ["Claude Design", "Claude Code", "Cursor", "React", "Vercel", "Figma"],
    isPublic: true,
    body: [
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/guest-app/phone-tour-v2.mp4",
          poster: "/images/guest-app/phone-tour-v2.jpg",
          alt: "The guest app on a phone: Home, then the day-first itinerary, then chat with the liaison.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "lead",
        text: "Normally a prototype comes last. We already knew how this app should look and behave, so we built it first, and let a week of testing decide what stayed.",
      },
      {
        kind: "brief",
        items: [
          {
            label: "The problem",
            text: "Sales, operations and guest services know the guests best, and none of them open Figma. A deck would have left everyone imagining the app.",
          },
          {
            label: "The opportunity",
            text: "We already knew how it should look and behave. So build it first, and let a week of real testing decide what stays.",
          },
          {
            label: "The result",
            text: "A working prototype on day one, tested and settled in seven, and a design system made only from what survived.",
          },
        ],
      },
      {
        kind: "stats",
        items: [
          { label: "Working prototype", value: "Day 1" },
          { label: "Tested and settled", value: "7 days" },
          { label: "Backend", value: "None" },
        ],
      },
      {
        kind: "section",
        heading: "Backwards, on purpose",
        paragraphs: [
          "The usual order is research, then wireframes, then UI, then a design system, and a prototype right at the end. We ran it the other way round. A prototype on day one, a real app the same day, a week of testing, and only then the system and the flows. A real thing to hold made every conversation shorter, because nobody had to imagine the app any more.",
        ],
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/guest-app/process-v2.mp4",
          poster: "/images/guest-app/process-v2.jpg",
          alt: "A looping timeline: prototype, real app, team testing, simplify, design system, UX flows, each connected to the next.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/dayone-v2.jpg",
          alt: "Day one: a paragraph prompt in Claude Design, the React build in Cursor and Claude Code, and the live app on a phone.",
          aspect: "16/9",
          hasAudio: false,
        },
        caption: "Claude Design for the canvas, Cursor and Claude Code for the build, a Vercel link by lunch.",
        fullWidth: true,
        solo: true,
      },
      {
        kind: "section",
        heading: "A link, not a deck",
        paragraphs: [
          "Sales, operations and guest services don't open Figma. They do open links. Everyone tested it on their own phone like a real trip, and a hidden demo menu let them jump to any day or state without me in the room. Their notes became the backlog.",
        ],
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/guest-app/feedback-v2.mp4",
          poster: "/images/guest-app/feedback-v2.jpg",
          alt: "Notes from guest services, sales, operations, leadership, product and a design audit, pinned around the Home screen.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/beforeafter-v3.jpg",
          alt: "Day one with grey placeholder blocks and the date strip under the switch, beside day seven in the brand serif, warm canvas and teal.",
          aspect: "16/9",
          hasAudio: false,
        },
        caption: "Same flow, same data. Day one had grey blocks where the photos go.",
        fullWidth: true,
        solo: true,
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/split-v3.jpg",
          alt: "A safari truck beside the PIN setup screen with Liquid Glass keys. Looks like the brand. Behaves like iOS.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/uicards-v4.jpg",
          alt: "Close-ups: the date strip and stay card, the permissions step, saved documents, and chat with the liaison.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "section",
        heading: "Day seven: the flows",
        paragraphs: [
          "With the screens settled, we mapped every flow properly: the happy path, the alternate paths and every error state. Then we walked the friction points a traveller actually hits mid-trip. No signal at camp, a mistyped PIN, a code that never arrives, a transfer that moves, a document that didn't download before the flight.",
          "Each of those got a recovery point and a fallback that works offline, so nobody is ever stuck on a screen with no way forward. That's where the product got its confidence.",
        ],
      },
      {
        kind: "section",
        heading: "Then the walkthrough went native",
        paragraphs: [
          "Sign-in became an email and a one-time code. Setup became one question per screen, with a step bar, a back button and a Skip, the way iOS onboarding works. Contacts come from the phone, permissions explain themselves before iOS asks, and the PIN pad uses the system's glass keys.",
        ],
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/lineup-v4.jpg",
          alt: "Seven walkthrough screens in a row: sign-in, welcome, details, emergency contact, medical info, updates and permissions.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/glass-v2.jpg",
          alt: "Three screens showing Liquid Glass: the tab bar on Home, bar buttons and one tinted Continue on a setup step, and a button over a photograph.",
          aspect: "16/9",
          hasAudio: false,
        },
        caption: "Glass for what you act on. Lists, cards and photos stay solid.",
        fullWidth: true,
        solo: true,
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/type-v3.jpg",
          alt: "Apple's eleven text styles set in Crimson Pro and Hanken Grotesk, beside eight colour roles from canvas to ink.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "section",
        heading: "The system came last",
        paragraphs: [
          "Only what survived testing became a component. Brands fill in roles, not hex values, so the next operator is a new token file, not a redesign. Then we lined it up with iOS 26: Apple's eleven text styles, Liquid Glass only on the navigation layer, and the SwiftUI line beside every pattern. The guidelines site sits beside the app, written for engineers, designers and writers alike.",
        ],
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/guest-app/system-v3.mp4",
          poster: "/images/guest-app/system-v3.jpg",
          alt: "Scrolling the Liquid Glass page of the design system guidelines site: where glass is used, its variants and its accessibility settings.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/guest-app/closing-v3.jpg",
          alt: "Week two: the same roles written as SwiftUI, with a glass-prominent Continue button, beside a camp pool.",
          aspect: "16/9",
          hasAudio: false,
        },
        fullWidth: true,
        solo: true,
      },
      {
        kind: "takeaways",
        heading: "What I'm keeping",
        items: [
          {
            title: "A real thing makes every conversation shorter.",
            text: "Nobody had to imagine the app any more. They just used it and told us what was wrong.",
          },
          {
            title: "Send a link, not a deck.",
            text: "Everyone tested on their own phone like a real trip. Their notes became the backlog.",
          },
          {
            title: "Systemise last.",
            text: "Only what survived testing became a component, so nothing in the system is there on a hunch.",
          },
        ],
      },
    ],
  },

  {
    // Knovo, the Knomadix helper character (2026-12-30). Short on purpose:
    // Duminda asked for media first and very little text. Credit Knomadix
    // only: do not name Wiggl or Precious Studio. Facts come from the 2023
    // Wiggl case study; Duminda confirmed the role (everything) and the
    // testing with children and teachers.
    slug: "knomadix-characters",
    workOrder: 9,
    workTabs: ["3d-characters"],
    title: "Knovo: a 3D helper character for a K-12 learning platform.",
    client: "Knomadix",
    year: 2023,
    tier: 2,
    discipline: "motion",
    tags: ["Character Design", "3D Animation", "Lottie"],
    featured: false,
    cover: {
      // 1200×800 source, so the 16/9 frame crops a little top and bottom.
      kind: "local-loop",
      src: "/images/knomadix/walkthrough.mp4",
      poster: "/images/knomadix/hero.png",
      alt: "Knovo, a round blue and red robot character, moving through a purple 3D city.",
      aspect: "16/9",
      hasAudio: false,
    },
    summary:
      "Knomadix wanted a character to help students through the tricky parts of a lesson. I designed, built and animated it.",
    role: "Character design, 3D, animation",
    tools: ["Blender", "After Effects", "Lottie"],
    isPublic: true,
    body: [
      {
        kind: "lead",
        text: "Knomadix is a K-12 learning platform. They wanted a character to help students through the tricky parts: fun, but actually useful. I designed, built and animated it.",
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/knomadix/concept-1.png",
          alt: "A row of early white robot character concepts.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/knomadix/concept-2.png",
          alt: "Three early orange and blue robot character concepts.",
          aspect: "16/9",
          hasAudio: false,
        },
        caption: "Early concepts, tested with children and teachers.",
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/knomadix/concept-bot.mp4",
          poster: "/images/knomadix/concept-3.png",
          alt: "An early white robot concept blinking in 3D.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "image",
          src: "/images/knomadix/concept-4.png",
          alt: "Two later 3D character concepts side by side.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        solo: true,
        media: {
          kind: "local-loop",
          src: "/images/knomadix/tablet.mp4",
          poster: "/images/knomadix/tablet.png",
          alt: "Knovo popping up with a tip inside a solar system lesson on a tablet.",
          aspect: "4/3",
          hasAudio: false,
        },
        caption: "Knovo inside the platform.",
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/knomadix/states.mp4",
          poster: "/images/knomadix/talking.png",
          alt: "Knovo cycling through its entrance, idle, talking and reaction animations.",
          aspect: "1/1",
          hasAudio: false,
        },
      },
      {
        kind: "media",
        media: {
          kind: "local-loop",
          src: "/images/knomadix/flying.mp4",
          alt: "Knovo flying on a small rocket.",
          aspect: "1/1",
          hasAudio: true,
        },
        caption: "Animation states, delivered as Lottie files.",
      },
      {
        kind: "media",
        solo: true,
        media: {
          kind: "local-loop",
          src: "/images/knomadix/poses.mp4",
          poster: "/images/knomadix/poses.png",
          alt: "Seven Knovo poses animating together on a dark background.",
          aspect: "16/9",
          hasAudio: false,
        },
      },
    ],
  },

  // YouTube work (2026-11-15). Cards on /work open the video in the
  // lightbox; there is no case study page (see isCaseStudy). Years unknown.
  {
    slug: "austin-next",
    workOrder: 4,
    workTabs: ["motion"],
    title: "Austin Next: motion design and editing for a real broadcast.",
    client: "Austin Next",
    tier: 2,
    discipline: "motion",
    tags: ["Motion Design", "Video Editing", "Broadcast"],
    featured: true,
    featuredOrder: 4,
    cover: youtube("EDxnibdrOW8", "Austin Next video"),
    summary: "Motion design and video editing for a broadcast piece.",
    role: "Motion design, video editing",
    tools: [],
    isPublic: true,
    body: [],
  },
  {
    slug: "sxsw-wiggl-promo",
    workOrder: 2,
    workTabs: ["motion", "3d-characters"],
    title: "Wiggl at SXSW: a 3D character promo, built for broadcast.",
    client: "Wiggl",
    tier: 2,
    discipline: "motion",
    tags: ["Motion Design", "3D Animation", "Character Design", "Broadcast"],
    featured: true,
    featuredOrder: 2,
    cover: youtube("BHLFIod2Elg", "SXSW wiggl promo video"),
    summary: "Character design, 3D animation and motion design for a SXSW promo.",
    role: "Character design, 3D animation, motion design",
    tools: [],
    isPublic: true,
    body: [],
  },
  {
    slug: "cst-childrens-story-time",
    workOrder: 3,
    workTabs: ["motion", "3d-characters"],
    title: "Children's Story Time: 3D characters telling the story.",
    client: "CST",
    tier: 2,
    discipline: "motion",
    tags: ["Motion Design", "3D Character", "Broadcast"],
    featured: true,
    featuredOrder: 3,
    cover: youtube("mnBc1M0PCOQ", "CST Children's Story Time video", "/images/thumbnails/cst-childrens-story-time.jpg"),
    summary: "Motion design and 3D characters for a broadcast children's series.",
    role: "Motion design, 3D characters",
    tools: [],
    isPublic: true,
    body: [],
  },
  {
    slug: "xoogler-promo",
    workOrder: 5,
    workTabs: ["motion"],
    title: "Xoogler: a promo cut with motion design on top.",
    client: "Xoogler",
    tier: 2,
    discipline: "motion",
    tags: ["Promo", "Video Editing", "Motion Design"],
    featured: false,
    cover: youtube("CxNORwj-cBU", "Xoogler promo video", "/images/thumbnails/xoogler-promo.jpg"),
    summary: "Video editing and motion design for a promo video.",
    tools: [],
    isPublic: true,
    body: [],
  },
  {
    // Added 2026-12-30. A reel Duminda made for Precious Studio "a long
    // time ago" (his words); all the work in it is cleared to show. A local
    // file, not YouTube: the card loops it silently and the lightbox plays
    // it with sound. No role or year yet: he has not given them.
    slug: "precious-studio-reel",
    workOrder: 3.75,
    workTabs: ["motion"],
    title: "Precious Studio reel: the studio's work in 81 seconds.",
    client: "Precious Studio",
    tier: 2,
    discipline: "motion",
    tags: ["Motion Design", "Showreel"],
    featured: false,
    cover: {
      kind: "local-loop",
      src: "/video/work/precious-reel.mp4",
      poster: "/video/work/precious-reel.jpg",
      alt: "Precious Studio showreel: bold type, app screens and 3D product shots cut together.",
      aspect: "16/9",
      hasAudio: true,
    },
    summary: "A showreel for Precious Studio.",
    tools: [],
    isPublic: true,
    body: [],
  },
];
