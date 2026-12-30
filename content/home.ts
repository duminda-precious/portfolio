/**
 * Homepage copy (motion-led messaging, 2026-12-30).
 *
 * ⚠️ Nothing outside src/lib/content/ may import this file directly (§4).
 *
 * Every fact here is from a case study, the CV or Duminda directly. Do not
 * add a client, a result, a quote or a number he has not given.
 * Design: docs/superpowers/specs/2026-12-30-motion-led-messaging-design.md
 */
export const HOME = {
  hero: {
    headline: "I'm Duminda. I design motion for products, brands and broadcast.",
    credential:
      "2D and 3D animation, from the first storyboard to the final file. Director of Design at Precious Studio, Texas, USA. 10+ years in, based in Sri Lanka.",
    links: [
      { label: "See the motion work", href: "#featured-work" },
      { label: "Work with me", href: "#contact" },
    ],
  },

  workedWith: {
    heading: "Worked with",
    // Eleven names (Duminda, 2026-12-30): Precious Studio is listed as a
    // client like the rest, and Raven took Rareover's place.
    // ⚠️ MAS is a name only: that work is never shown or described.
    // A logo is a single-ink, trimmed, transparent PNG in
    // public/images/logos/ink (made from the originals one folder up), plus
    // its pixel size and the height it shows at. The heights are balanced by
    // LETTERING size, not by the size of the whole file: a logo whose name
    // is a small part of it (Greenacres, Endeavor) shows taller, and one
    // that is all letters (CHINTHY, MAS, Lumin) shows shorter. A name with
    // no logo shows as text.
    names: [
      {
        name: "Precious Studio",
        logo: {
          // The wordmark from precious.studio's own header, set in ink.
          src: "/images/logos/ink/precious-studio.svg",
          width: 758,
          height: 56,
          displayRem: 1,
        },
      },
      {
        name: "Lumin Fitness",
        logo: {
          // Wordmark only: the symbol was cropped off (Duminda, 2026-12-30).
          src: "/images/logos/ink/lumin-fitness.png",
          width: 500,
          height: 147,
          displayRem: 1.375,
        },
      },
      {
        name: "Endeavor Business Media",
        logo: {
          src: "/images/logos/ink/endeavor-business-media.png",
          width: 762,
          height: 186,
          displayRem: 2,
        },
      },
      {
        name: "Wiggl",
        logo: {
          src: "/images/logos/ink/wiggl.png",
          width: 230,
          height: 240,
          displayRem: 2.75,
        },
      },
      {
        name: "Austin Next",
        logo: {
          // The lettering cut out of the show's cover art (no standalone
          // logo file exists on their site).
          src: "/images/logos/ink/austin-next.png",
          width: 1418,
          height: 160,
          displayRem: 1,
        },
      },
      {
        name: "Knomadix",
        logo: {
          // Wordmark only: the symbol was cropped off (Duminda, 2026-12-30).
          src: "/images/logos/ink/knomadix.png",
          width: 362,
          height: 53,
          displayRem: 1.125,
        },
      },
      { name: "Children's Story Time" },
      {
        name: "Raven",
        logo: {
          // From the file Duminda supplied (white on purple), set in ink.
          src: "/images/logos/ink/raven.png",
          width: 342,
          height: 240,
          displayRem: 3,
        },
      },
      {
        name: "Greenacres Leisure Resort and Spa",
        logo: {
          src: "/images/logos/ink/greenacres.png",
          width: 554,
          height: 240,
          displayRem: 3,
        },
      },
      {
        name: "MAS",
        logo: {
          src: "/images/logos/ink/mas.png",
          width: 288,
          height: 75,
          displayRem: 1.375,
        },
      },
      {
        name: "CHINTHY",
        logo: {
          // Redrawn in a heavy sans (Arial Black) at Duminda's request,
          // keeping the original's 3D look: a raised edge around each letter
          // and a block shadow, no glitter. The supplied artwork was a small
          // glitter raster. Not the artist's official logo file.
          src: "/images/logos/ink/chinthy.png",
          width: 1369,
          height: 200,
          displayRem: 1.25,
        },
      },
    ],
  },

  // Four services in the words people search for (wireframe approved
  // 2026-12-30). One outcome line each, kept generic on purpose: no file
  // formats, no tool names.
  services: {
    heading: "Services.",
    items: [
      {
        title: "Motion graphics and explainer videos",
        text: "Videos that make your product easy to understand and hard to scroll past.",
        covers: [
          "Explainer videos",
          "Promo videos",
          "Product videos",
          "Social media content",
        ],
      },
      {
        title: "UI and product animation",
        text: "Motion that makes your app or website feel polished, clear and alive.",
        covers: [
          "UI animation",
          "Micro-interactions",
          "Onboarding and transitions",
          "Interactive animation",
        ],
      },
      {
        title: "3D animation and character design",
        text: "Characters and 3D scenes that give your brand a face people remember.",
        covers: [
          "3D animation",
          "Character design",
          "Character animation",
          "Mascots",
        ],
      },
      {
        title: "Logo animation and brand motion",
        text: "Your logo and brand, moving the same way everywhere they show up.",
        covers: ["Logo animation", "Motion identity", "Animated brand assets"],
      },
    ],
    // Kept apart from the four services: a side note, not a fifth service.
    also: {
      label: "Also",
      text: "Beyond motion, I design apps and websites and build working prototypes.",
      // Not shown on the page: read out by screen readers as the list's name.
      linksLabel: "Case studies beyond motion",
      items: [
        { slug: "endeavor-design-system", name: "Endeavor design system" },
        { slug: "safari-guest-app", name: "Safari guest app" },
        { slug: "threejs-fractal-viewer", name: "Three.js fractal viewer" },
      ],
    },
  },

  // Empty until Duminda has real quotes. The schema refuses placeholders.
  quotes: [],

  about: {
    // "Again" because the hero already says "I'm Duminda" (his call).
    heading: "Hey, it's Duminda again.",
    paragraphs: [
      // Duminda's own words (2026-12-30).
      "I have actually been interested in design and fixing things since I can remember. I only got into the designing industry since 2015, and now I am Director of Design at Precious Studio in Texas.",
      // His message (2026-12-30): he designs and builds, so the work is
      // interactive inside a real product, not only a showreel piece.
      "I design it and I build it too. So what I deliver doesn't only look good in a showreel. It works inside your product, live and interactive.",
    ],
    // Opens the bottom sheet below. It replaced the /about page (2026-12-30).
    storyLabel: "Hear the longer story",
    story: {
      title: "It all started with a comic book.",
      audio: "/audio/about.mp3",
      // ⚠️ The transcript of about.mp3, word for word. Do not edit it unless
      // Duminda reopens the recording.
      paragraphs: [
        "So my first real memory of creating anything is sitting by a wall with my grandpa sketching birds from folktales. By the time I went to school, it turned into a full-blown obsession, actually. Like I ignored all my textbooks, sat in a corner in the classroom, and just drew weekly mini comic series. Everyone was expecting the next episode, so I had something to be happy about.",
        "I didn't realize it then, but that's where everything started. Not with software or design theory or anything, just pure storytelling.",
        "Eventually, those sketches evolved into compulsions to improve things, to customize things, to make things unique. Because I remember like I was trying all the tools back in the days to customize my desktop, creating custom wallpapers for my phone, and even painting over my old t-shirts to create unique prints. I actually proudly wore those also.",
        "So yeah, from that point, I started my bachelors, and after that, I ended up with this award-winning product design agency in Texas. With my decade-old experience in the whole production cycle, it never felt like I'm working, always like I'm making things better.",
        "Right now I'm learning tons of new things. I started a streetwear label, so now I'm into video editing, social media marketing, hooks and holds, pacing, and all the marketing shenanigans. Switching the perspective from the designer to the client, that's a whole new game.",
        "Now with AI and all, I feel like it completed me because I was really bad at coding. Now I can exactly communicate whatever I had in my mind — be it a 3D design or some app concept — and in a few days I can create a proper prototype.",
        "So yeah, at the end of the day, tech is just an amplifier. Whether I'm building a product or rigging a character, the root is still the same as it was in my childhood classroom. It's just a human telling a good story.",
      ],
    },
    // Every number is from a case study already on the site. `slug` links
    // the line under the number to that case study.
    stats: [
      {
        value: "10+ years",
        label: "making things move, across motion, product design and 3D",
      },
      {
        value: "10x smaller",
        label: "animation assets on the Lumin Fitness app",
        slug: "lumin-fitness-motion",
      },
      {
        value: "90+ brands",
        label: "on one design system at Endeavor Business Media",
        slug: "endeavor-design-system",
      },
      {
        value: "7 days",
        label: "from first working prototype to a settled design, safari guest app",
        slug: "safari-guest-app",
      },
    ],
  },

  // The closing ask, with the three steps inside the blue block.
  contact: {
    heading: "Got something that needs to move? I'm in.",
    steps: [
      {
        title: "You send a rough idea.",
        text: "Rough is plenty. I don't need a brief.",
      },
      {
        title: "We work out the shape.",
        text: "We agree what done looks like before I draw anything.",
      },
      {
        title: "I get moving.",
        text: "You see real things early, not a deck you have to imagine.",
      },
    ],
    emailLabel: "Email me your idea",
    whatsappLabel: "Or just WhatsApp me",
    resumeLabel: "Get the one-page resume",
  },
};
