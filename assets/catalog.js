/* RageRun Games: asset catalog. The ONLY file to edit when an asset ships, goes on sale or changes.
   index.html reads this file and builds the featured strip, the filters and the cards from it.

   ASSET FIELDS
   slug      short id, also the image name (card-<slug>.webp) and the click-counter key (store-<slug>). Don't rename live ones.
   name      full store name (shown on hover and searched)
   short     name on the card (keep it short)
   blurb     ONE short line (about 60 characters)
   tags      exactly 2 short tags
   price     list price in USD
   sale      { price: 17.49, ends: "YYYY-MM-DD" }  pill shows "-50% · N days left", hides itself after the end date.
             Launch sales are usually 14 days: ends = launch date + 14 (Wobbly 14 Nov -> 28 Nov).
   launch    "YYYY-MM-DD"  NEW ASSETS: the publish date. Sets released + live, the 14-day sale end (leave "ends" out)
             and the featured strip for launch week. launch: null = hidden until you set the date.
   soon      "YYYY-MM-DD"  optional, with launch: from this day until launch the card shows with a COMING SOON tag and the
             launch date (no price, store button or trailer). It switches to the launch look by itself on launch day.
   released  "YYYY-MM-DD"  sorts "Newest". NEW pill shows until 7 days after the sale ends (no sale: 21 days)
   live      "YYYY-MM-DD"  optional: the card stays hidden until this date (add a launch ahead of time)
   cat       ground | flight | balance | action    (category chips)
   creator   true = also listed under "Editors & Creators"
   id        Asset Store package number (null = links to the publisher page)
   key       Asset Store key image file (the part after /key-image/ in the store's image link). Shown first, so cards match the store.
   img       image version, e.g. 5 -> card-<slug>.webp?v=5: fallback if the key image can't load (null = drawn icon)
   local     optional fallback image URL
   demo      web demo folder, e.g. "demos/pro-skate/" (null = no demo button)
   icon      drawn icon used when there is no image
   engine    "unreal" for Fab assets (default Unity). Unreal cards use fab (link) instead of id, and price: null shows "Price on Fab".
   platforms optional badge list on the card art, e.g. ["unity", "windows"] (default: the engine)
   showcase  false = never a Featured carousel slide (free assets etc.)
   loop      short silent gameplay loop for the Featured carousel, e.g. "loops/<slug>.mp4" (854x480, ~8 s, no audio, ~1 MB)
   trailer   YouTube video id: adds a "Trailer" button on the carousel slide
   priceNote optional small text after the price (e.g. Fab licence prices)
   docs      optional docs / Quick Start page link (button), docsLabel for its text
   (tools) demo  optional web demo folder: adds a "Play demo" button on the tool card
   storeLabel / itch / itchLabel  optional: store button text, and a second button to the itch.io version

   FEATURED: the strip under the header. A launch is featured for its first 7 days automatically.
   Otherwise the newest asset on sale; hidden when nothing is on sale. Test any date with ?today=2026-11-26. */

window.RR_CATALOG = {
  /* Optional overrides only: a launch is featured automatically for its first 7 days. */
  featured: [],
  // showcase: ["slug", ...]  optional: pick the Featured carousel slides; leave it out to show the 5 newest assets.

  /* TOOLS section (apps sold outside the Asset Store). track = click-counter key prefix (keep it). */
  tools: [
    { slug: "trailer-cutter", name: "Trailer Cutter", track: "tc",
      blurb: "Cut your game trailer on the music's bars: Auto Cut, 20 transitions, effects, Shorts and store copies.",
      price: 19.99, platform: "runs on your PC", img: "tool-trailer-cutter.webp",
      alt: "Trailer Cutter: the trailer timeline cut on the music's bars",
      buy: "https://ragerun.itch.io/trailer-cutter", buyLabel: "Buy on itch.io", page: "trailer-cutter/",
      live: "2026-12-02" /* launched 2 Dec 2026 (itch.io page Public) */ },
    { slug: "vertical-shorts-editor", name: "Vertical Shorts Editor", track: "vse",
      blurb: "Make Shorts of your game in minutes: timeline, big text, transitions, end cards and posting texts.",
      price: 12.99, platform: "runs on your PC", img: "tool-vertical-shorts-editor.webp",
      alt: "Vertical Shorts Editor: a Short of a toppling toy tower next to the editor",
      buy: "https://ragerun.itch.io/vertical-shorts-editor", buyLabel: "Buy on itch.io", page: "vertical-shorts-editor/" },
    { slug: "comedy-sound-synth", name: "Comedy Sound Synth", track: "css",
      blurb: "Cartoon sound effects you design yourself: boings, bonks, splats, layers, effects and 294 ready sounds.",
      price: 14.99, platform: "runs on your PC", img: "tool-comedy-sound-synth.webp",
      alt: "Comedy Sound Synth: the sound type list next to the title",
      buy: "https://ragerun.itch.io/comedy-sound-synth", buyLabel: "Buy on itch.io", page: "comedy-sound-synth/", demo: "demos/comedy-sound-synth/",
      live: "2026-11-23" /* launched 23 Nov 2026 (itch.io page Public) */ },
    { slug: "canvas", name: "RageRun Canvas", track: "rrc",
      blurb: "Store images, capsules, thumbnails and key art for your game: layout ideas, effects, game-style text and every platform size.",
      price: 9.99, platform: "runs on your PC", img: "tool-canvas.webp",
      alt: "RageRun Canvas: store images and capsules made from one design",
      buy: "https://ragerun.itch.io/canvas", buyLabel: "Buy on itch.io", page: "canvas/" }
  ],

  assets: [
    { slug: "urban-rides-controller", trailer: "ZlfIqFYcibQ", loop: "loops/urban-rides-controller.mp4", name: "Urban Rides Controller – Scooter, BMX & Hover Rides", short: "Urban Rides Controller",
      blurb: "Scooter, BMX, motorbike and hover rides in city, road and forest.",
      tags: ["Park Builder", "16 riders"], price: 39.99, sale: { price: 19.99 },
      soon: "2026-12-24", launch: "2026-12-27" /* release moved? change this date */, cat: "ground", creator: true, id: null /* set to the store package number once the page is live */, img: 1, demo: "demos/urban-rides-controller/", icon: "scooter" },

    { slug: "ragerun-mascot-platformer", trailer: "jk_--U8iwko", loop: "loops/ragerun-mascot-platformer.mp4", name: "RageRun Mascot Platformer Controller", short: "RageRun Mascot Platformer",
      blurb: "Free 3D platformer controller: double jump, wall jump, ground pound and ledges.",
      tags: ["Free", "Platformer"], price: 0,
      released: "2026-12-21", cat: "action", id: 448960, img: 1, demo: "demos/ragerun-mascot-platformer/", icon: "ball" },

    { slug: "comedy-sound-synth-unity", trailer: "0vAIwwxMT6U", loop: "loops/comedy-sound-synth-unity.mp4", key: "4c604f4f-a88e-4cc5-9ee4-692bc579dd40.jpg", name: "Comedy Sound Synth: Cartoon SFX Designer & 294 Sounds", short: "Comedy Sound Synth",
      blurb: "Design cartoon boings, bonks and splats inside Unity, plus 294 ready sounds.",
      tags: ["Sound Designer", "294 sounds"], price: 19.99, sale: { price: 9.99 },
      launch: "2026-12-19", cat: "action", creator: true, id: 427026, img: null, demo: "demos/comedy-sound-synth/", icon: "ball" },

    { slug: "ultimate-flying-system", key: "04af24f4-76c4-4977-a912-d28aef1da7b7.jpg", trailer: "JHjS4E1XCaQ", loop: "loops/ultimate-flying-system.mp4", name: "Ultimate Flying System: Flight Controllers and Creators", short: "Ultimate Flying System",
      blurb: "Planes, helicopters, a UFO, jetpacks and gliders on one set of controls.",
      tags: ["Craft Creator", "10+ Craft"], price: 49.99, sale: { price: 24.99 },
      launch: "2026-12-16", cat: "flight", creator: true, id: 446044, img: 1, demo: "demos/ultimate-flying-system/", icon: "drone" },

    { slug: "shorts-maker", key: "67c6c4e8-51af-43d7-8f60-9572983478ad.jpg", trailer: "ek4n15m5cbE", loop: "loops/shorts-maker.mp4", name: "Shorts Maker for Unity: Record, Cut & Export Vertical Videos in the Editor", short: "Shorts Maker for Unity",
      blurb: "Record your game, cut vertical Shorts and export them, all inside Unity.",
      tags: ["Video Editor", "Shorts"], price: 19.99, sale: { price: 9.99 },
      launch: "2026-12-04" /* set to the real publish date */, cat: "action", creator: true, id: 433398, img: 2, demo: null, icon: "ball",
      storeLabel: "Unity Asset", itch: "https://ragerun.itch.io/vertical-shorts-editor", itchLabel: "Windows App (itch.io)",
      platforms: ["unity", "windows"] },

    { slug: "drone-flight-unreal", loop: "loops/drone-flight-pro.mp4", name: "Drone Flight Controller Pro: Realistic Physics & Creator (Unreal Engine)", short: "Drone Flight Controller Pro",
      blurb: "Real multirotor drone physics and a Drone Creator for Unreal Engine 5.",
      tags: ["Drone Creator", "UE 5.8"], price: 29.99, priceNote: "Personal · Pro $59.99" /* Fab licences */,
      released: "2026-12-04", engine: "unreal", fab: "https://www.fab.com/listings/ef2e34fd-c2e0-4b91-b392-5416dc8df480",
      cat: "flight", creator: true, img: 1, demo: "demos/drone-flight-pro/" /* same demo as the Unity version */, docs: "unreal/drone-flight-controller/", icon: "drone" },

    { slug: "tetherforge", key: "1b1bfaa8-9592-446d-9b6c-ebb6c66909ca.jpg", trailer: "6e05DFeuQuk", loop: "loops/tetherforge.mp4", name: "TetherForge: Tether Beam & Telekinesis Creator", short: "TetherForge",
      blurb: "Latch a springy beam: lift, throw, link, whip and vacuum anything.",
      tags: ["Telekinesis", "3D + 2D"], price: 34.99, sale: { price: 17.49 },
      launch: "2026-12-02", cat: "action", creator: true, id: 438128, img: 2, demo: "demos/tetherforge/", icon: "ball" },

    { slug: "winter-sports", key: "46b0e371-ada9-4b4c-b060-df0e637f71bb.jpg", trailer: "y3oCWYu3Ueg", loop: "loops/winter-sports.mp4", name: "Winter Sports Controller", short: "Winter Sports Controller",
      blurb: "Ski, snowboard, sled and snowmobile on real snow, now with freestyle tricks and a Trick School.",
      tags: ["Slope Builder", "Ski Creator"], price: 39.99, sale: { price: 19.99 },
      launch: "2026-12-06", cat: "ground", creator: true, id: 440490, img: 2, demo: "demos/winter-sports/", icon: "skate" },

    { slug: "bmx-trick", name: "BMX Trick Controller: Physics BMX, Tricks & Park Builder", short: "BMX Trick Controller",
      blurb: "Physics BMX with flips, barspins, peg grinds and a Park Builder.",
      tags: ["Bike Creator", "Park Builder"], price: 24.99, sale: { price: 12.49 },
      launch: null /* set to the publish date, e.g. "2026-11-26", plus id below */, cat: "ground", creator: false, id: null, img: null, demo: "demos/bmx-trick/", icon: "bike" },

    { slug: "silly-car", key: "19ef2321-244e-422a-ac68-3739afdfae63.jpg", trailer: "buYQgrXPDg8", loop: "loops/silly-car.mp4", name: "Silly Car Physics Controller: Jelly Cars, Stunts & Car Creator", short: "Silly Car Physics Controller",
      blurb: "Jelly cars, a driver who flies out, stunts and a Car Creator.",
      tags: ["Car Creator", "Park Builder"], price: 34.99, sale: { price: 17.49 },
      launch: "2026-12-01", cat: "ground", creator: true, id: 422436, img: 6, demo: "demos/silly-car/", icon: "flycar" },

      { slug: "ultimate-swing", key: "1c140f60-b46e-4f8d-916b-29b4b6bff82f.jpg", trailer: "UKq51Kik4_M", loop: "loops/ultimate-swing.mp4", name: "Ultimate Swing Controller: Rope Swinging, Grapple & Ragdoll", short: "Ultimate Swing Controller",
      blurb: "Rope swinging, two-hand grapple and active ragdoll, in 3D and 2D.",
      tags: ["Rope Swinging", "Ragdoll"], price: 34.99, sale: { price: 17.49, ends: "2026-12-10" },
      released: "2026-11-26", cat: "action", creator: true, id: 419686, img: 2, demo: "demos/ultimate-swing/", icon: "ball" },

    { slug: "morph-tool-studio", loop: "loops/morph-tool-studio.mp4", key: "1bf91260-d3d7-4c04-a9fa-fab620fa256f.jpg", trailer: "AT6m7uhWFCE", name: "Morph Studio: Morph Any Model Into Any Other", short: "Morph Studio",
      blurb: "Morph any model into any other, now with evolving characters.",
      tags: ["Evolution", "Prop Hunt demo"], price: 29.99, sale: { price: 14.99, ends: "2026-12-02" },
      released: "2026-11-19", cat: "action", creator: true, id: 424006, img: 2, demo: "demos/morph-tool-studio/", icon: "ball" },

    { slug: "wobbly-brawl", loop: "loops/wobbly-brawl.mp4", key: "693beeaa-e088-4758-8434-c71ffc1aff5d.jpg", name: "Wobbly Brawl: Party Fighting Kit", short: "Wobbly Brawl",
      blurb: "Active-ragdoll party brawler: punch, grab and throw.",
      tags: ["Up to 8 players", "5 modes"], price: 34.99, sale: { price: 17.49, ends: "2026-11-28" },
      released: "2026-11-14", cat: "action", creator: false, id: 418486, img: 2, demo: "demos/wobbly-brawl/", icon: "ball" },

    { slug: "silly-character-kit", loop: "loops/silly-character-kit.mp4", key: "2960e8e1-6bca-4298-97be-4bd694286c8e.jpg", name: "Silly Character Kit: Googly Eyes & Wobbly Body", short: "Silly Character Kit",
      blurb: "Googly eyes, cartoon faces and wobbly bodies for any character.",
      tags: ["17 body types", "Setup Window"], price: 19.99,
      released: "2026-11-09", cat: "action", creator: true, id: 417970, img: 5, demo: "demos/silly-character-kit/", icon: "ball" },

    { slug: "abilityforge-3d", loop: "loops/abilityforge-3d.mp4", key: "58800bc1-8c40-42a8-a6c1-ef5d6f6ee65f.jpg", name: "AbilityForge 3D: First-Person Abilities & Throwable Weapons", short: "AbilityForge 3D",
      blurb: "40+ first-person abilities and throwables you can recall.",
      tags: ["Ability Creator", "Throwables"], price: 34.99,
      released: "2026-11-06", cat: "action", creator: true, id: 418184, img: 6, demo: "demos/abilityforge-3d/", icon: "ball" },

    { slug: "pogo-stick", loop: "loops/pogo-stick.mp4", key: "43b81561-f758-4164-be44-9e3df0a7f0d2.jpg", name: "Pogo Stick Controller 2.0: Physics Pogo, Tricks & Party Modes", short: "Pogo Stick Controller 2.0",
      blurb: "Bouncy pogo physics, air tricks and four party modes.",
      tags: ["Game template", "4 modes"], price: 29.99,
      released: "2026-11-04", cat: "action", creator: false, id: 418050, img: 7, demo: "demos/pogo-stick/", icon: "ball" },

    { slug: "swarm-shapeshifter", loop: "loops/swarm-shapeshifter.mp4", key: "b9233d2c-f9fd-4e76-a7c4-c81e652310ad.jpg", name: "Swarm Shapeshifter Controller: Morphing Swarm Body & Form Creator", short: "Swarm Shapeshifter",
      blurb: "A body of thousands of leaves that morphs into 18 forms.",
      tags: ["Form Creator", "18 forms"], price: 44.99,
      released: "2026-11-01", cat: "action", creator: true, id: 422438, img: 8, demo: "demos/swarm-shapeshifter/", icon: "ball" },

    { slug: "pro-skate", loop: "loops/pro-skate.mp4", key: "5555258f-1054-49a4-8c89-7d53a791ff1a.jpg", name: "Pro Skate Controller: Skateboarding Physics, Tricks & Park Builder", short: "Pro Skate Controller",
      blurb: "Flick-stick skateboarding with grinds, manuals and a Park Builder.",
      tags: ["Skateboard Creator", "Park Builder"], price: 39.99,
      released: "2026-10-28", cat: "ground", creator: true, id: 419320, img: 8,
      local: "https://assetstorev1-prd-cdn.unity3d.com/key-image/1b5c9b09-05c5-4dc3-9273-8eb31ea14f81.jpg?v=1", demo: "demos/pro-skate/", icon: "skate" },

    { slug: "hybrid-vehicle", loop: "loops/hybrid-vehicle.mp4", key: "ce7ef2d2-9243-43b7-9d08-4c0ef1f69214.jpg", name: "Hybrid Vehicle Controller 2: Flying Car, Drone, Stunts & AI", short: "Hybrid Vehicle Controller 2",
      blurb: "A car that folds its wheels into fans and flies like a drone.",
      tags: ["AI racers", "Stunts"], price: 29.99,
      released: "2026-10-24", cat: "flight", creator: false, id: 418642, img: 6, demo: "demos/hybrid-vehicle/", icon: "flycar" },

    { slug: "drone-flight-pro", key: "5b57cf5f-4bfb-43b5-8136-345376104f8d.jpg", trailer: "-hDdkYj28nU", loop: "loops/drone-flight-pro.mp4", name: "Drone Flight Controller Pro: Drone Physics & Drone Creator", short: "Drone Flight Controller Pro",
      blurb: "Real multirotor physics, AI drones, turrets and missiles.",
      tags: ["Drone Creator", "Combat"], price: 34.99,
      released: "2026-10-20", cat: "flight", creator: true, id: 418284, img: 3, demo: "demos/drone-flight-pro/", icon: "drone" },

    { slug: "paper-plane-controller-3", key: "8f57bbba-1043-4210-a624-17c4648b005d.jpg", trailer: "jDLIbODlIKE", loop: "loops/paper-plane-controller-3.mp4", name: "Paper Plane Controller 3.0: Creator, Throw & Race Modes", short: "Paper Plane Controller 3.0",
      blurb: "Design a paper plane, throw it, race it, fly it.",
      tags: ["Plane Creator", "5 Game Modes"], price: 17.99, sale: { price: 8.99 },
      launch: "2026-12-06", cat: "flight", creator: true, id: 440384, img: 2, demo: "demos/paper-plane-controller-3/", icon: "plane" },

    { slug: "fold-and-fly", loop: "loops/fold-and-fly.mp4", key: "bc3a135e-0547-48cc-8ce1-abcc9a9d8095.jpg", name: "Fold & Fly: Paper Plane Controller With Creator", short: "Fold & Fly",
      blurb: "Fold it, throw it, fly it: physics paper planes.",
      tags: ["Plane Creator", "Mobile + touch"], price: 24.99,
      released: "2026-10-16", cat: "flight", creator: true, id: 418984, img: 8,
      local: "https://assetstorev1-prd-cdn.unity3d.com/key-image/75e59232-e464-4dab-bf2d-619eb1cdfd71.jpg?v=1", demo: "demos/fold-and-fly/", icon: "plane" },

    { slug: "ball-balance", loop: "loops/ball-balance.mp4", key: "38befe35-787c-4910-ae92-2ac0d09f41d0.jpg", name: "Ball Balance Controller: Rolling Ball Physics & Party Game", short: "Ball Balance Controller",
      blurb: "A googly-eyed rider balancing on a giant rolling ball.",
      tags: ["11 games", "Level designer"], price: 24.99,
      released: "2026-10-12", cat: "balance", creator: false, id: 417744, img: 7,
      local: "https://assetstorev1-prd-cdn.unity3d.com/key-image/c21efb35-bd57-4121-a2bc-3e166b6ff1cd.jpg?v=1", demo: "demos/ball-balance/", icon: "ball" },

    { slug: "roller-skate", loop: "loops/roller-skate.mp4", key: "0176c5f6-19f4-4acf-af93-19c02eafee0b.jpg", name: "Roller Skate Controller: Physics Inline Skating Kit", short: "Roller Skate Controller",
      blurb: "Inline skating with grinds, powerslides and wall rides.",
      tags: ["Skate Creator", "IK body"], price: 32.99,
      released: "2026-10-08", cat: "ground", creator: false, id: 417478, img: 8,
      local: "https://assetstorev1-prd-cdn.unity3d.com/key-image/3239068b-2bae-48f8-a6da-6804c88f33fb.png?v=1", demo: "demos/roller-skate/", icon: "skate" },

    { slug: "unicycle", loop: "loops/unicycle.mp4", key: "87a0a369-5555-4d37-9499-694da6a063cb.jpg", name: "Unicycle Controller: Physics Balance & Party Game", short: "Unicycle Controller",
      blurb: "Keep pedalling to stay up: balance, ragdoll falls, tricks.",
      tags: ["Local multiplayer", "CPU riders"], price: 29.99,
      released: "2026-10-04", cat: "balance", creator: false, id: 418182, img: 7,
      local: "https://assetstorev1-prd-cdn.unity3d.com/key-image/cd1a4aba-d767-4f97-9ec1-b235b54b8586.jpg?v=1", demo: "demos/unicycle/", icon: "unicycle" }
  ]
};
