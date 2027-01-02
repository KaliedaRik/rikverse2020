/*
Tags:

- Cat:              All things cat
- Communication:    Written, spoken, non-spoken
- Culture:          Arts and artistry; craft and craftery
- Ekphrasis:        Meditation on an object, idea, etc 
- Embodiment:       Things made flesh
- Eulogy:           Commemorating the passing of things
- Faith:            Religious and otherwise
- Family:           Anything to do with close relations (but not lovers), childhood, etc
- Graphic-poems:    Poems displayed on a canvas element
- Inheritance:      Intergenerational, historical, or imposed 
- Light:            Because not everything has to be serious or even profound (Poetry is Fun!)
- Love:             Anything that makes the world go round
- Machine:          Technological and industrial
- Noir:             Anything dark
- Object:           Anything (supposedly) inanimate
- Office:           Corporate life
- Olympic:          Anything to do with Olympian endeavour
- Other-published:  The poem has also been published by a third party
- Outsider:         On the edges of society, or beyond them
- Performance:      How people act to others
- Power:            Commercial, economic, religious, political - the unseen structures we inhabity
- Rural:            Not of the city
- Sex:              Usually gratuitous
- Surreal:          Imagined, perhaps
- Translation:      Specifically a poem translated into English
- Urban:            Of the city
- Violence:         Generally physical, sometimes emotional, occasionally spiritual
- Voyeur:           Generally with a tourist's eye
- Wonder:           A moment of transformation
- Yarn:             Prose poems, microfictions, short stories, excerpts, memoir
- 2026:             Poems written during 2026
*/

/*
Data structure

  {
    id:               String;     // alphanumeric and '-' only
    title:            String;
    description:      String;     // First line of the poem
    publishdate:      String;     // 'YYYY-MM-01' - date last edited (if edit is significant)
    tags:             String[];   // Tag strings defined above
    complete:         Boolean;    // Is considered to be publishable

    graphicPoem?:     Boolean     // Use a canvas to display/animate the poem

    showcase?:        Boolean;    // Can be randomly selected
    statusText?:      String;     // eg publication details

    audiofile?:       String;     // URL to audio file
    videofile?:       String;     // URL to video file
  },

*/

// ["Cat", "Communication", "Culture", "Ekphrasis", "Embodiment", "Eulogy", "Faith", "Family", "Graphic-poems", "Inheritance", "Light", "Love", "Machine", "Noir", "Object", "Office", "Olympic", "Other-published", "Outsider", "Performance", "Power", "Rural", "Sex", "Surreal", "Translation", "Urban", "Violence", "Voyeur", "Wonder", "Yarn"]


const poems = [
  {
    id: "a-balance-to-all-things",
    title: "A balance to all things",
    description: "I rearranged the bottles",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "a-change-is-as-good",
    title: "A Change is as Good as a Riot",
    description: "This moment, that mark. The time for buds",
    publishdate: "2025-07-01",
    tags: ["Power"],
    complete: true
  },
  {
    id: "a-dymchurch-rite",
    title: "A Dymchurch Rite",
    description: "I'm lying when I tell my friends",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Power"],
    complete: true
  },
  {
    id: "a-growl-for-sweet-complaint",
    title: "A growl for sweet complaint",
    description: "I have a fear: a loss of wonder glimpsed",
    publishdate: "2025-06-01",
    statusText: "After 'Soneto de la dulce queja' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "a-high-street-encounter",
    title: "A High Street Encounter",
    description: "Consider death, the butchered joint suggests",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Family", "Surreal"],
    complete: true
  },
  {
    id: "a-howl-for-garland-roses",
    title: "A howl for garland roses",
    description: "Know this: I'm dying! Now! A pretty crown!",
    publishdate: "2025-06-01",
    statusText: "After 'Soneto de la guirnalda de rosas' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "a-little-bit-of-culture",
    title: "A Little Bit of Culture",
    description: "John peered through the open door",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'The Story Portraits'",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "a-morning-walk-with-my-dog-bess",
    title: "A morning walk with my dog, Bess",
    description: "I dream of that gentle everwind, strokes",
    publishdate: "2027-01-01",
    tags: ["2026", "Eulogy", "Outsider", "Rural"],
    complete: true
  },
  {
    id: "a-night-of-sleepless-love",
    title: "A night of sleepless love",
    description: "That night and us aloft with the full moon",
    publishdate: "2025-06-01",
    statusText: "After 'Noche del amor insomne' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "a-sassanid-vase",
    title: "A Sassanid Vase, at Rest",
    description: "Within its clear lattice, a history of hands",
    publishdate: "2025-05-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Culture", "Ekphrasis", "Inheritance", "Object"],
    complete: true
  },
  {
    id: "a-scene-undated",
    title: "A Scene, undated",
    description: "A gargoyle sits in its arch and watches",
    publishdate: "2018-04-01",
    tags: ["Performance", "Urban", "Voyeur", "Yarn"],
    complete: false
  },
  {
    id: "a-tribute-of-sorts",
    title: "A tribute, of sorts",
    description: "Snow on the bough snuggles about",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Culture", "Eulogy"],
    complete: true
  },
  {
    id: "a-vigil",
    title: "A Vigil",
    description: "I sit on the eve of the day of the dead",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family", "Surreal"],
    complete: true
  },
  {
    id: "a-walk-in-the-woods",
    title: "A Walk in the Woods",
    description: "This miniature version of man",
    publishdate: "2025-07-01",
    tags: ["Family", "Inheritance", "Wonder"],
    showcase: true,
    complete: true
  },
  {
    id: "accessory",
    title: "Accessory",
    description: "Such a stupid hat",
    publishdate: "2006-05-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Performance", "Surreal"],
    complete: true
  },
  {
    id: "acolyte",
    title: "Acolyte",
    description: "He's tall in his pew, this ladding man",
    publishdate: "2006-01-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Communication", "Faith", "Performance", "Power", "Violence"],
    complete: true
  },
  {
    id: "after-class",
    title: "After Class",
    description: "After the first class, we went to the bar. Introduced",
    publishdate: "1999-07-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Love", "Performance"],
    showcase: true,
    complete: true
  },
  {
    id: "after-long-winter-laments",
    title: "After Long Winter Laments",
    description: "That moment between the brown of daffodils",
    publishdate: "2025-07-01",
    tags: ["Love"],
    complete: true
  },
  {
    id: "alteration",
    title: "Alteration",
    description: "I have wool; I have thread. I have",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "an-office-acquaintance",
    title: "An Office Acquaintance Offers Advice",
    description: "He said: love is",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Communication", "Office", "Performance", "Sex", "Voyeur"],
    complete: true
  },
  {
    id: "and-still-i-breathe",
    title: "And Still I Breathe",
    description: "The sky ripened and the sun bled",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Communication", "Wonder"],
    showcase: true,
    complete: true
  },
  {
    id: "annie",
    title: "Annie",
    description: "Annie sees dragons in all things",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Office", "Outsider", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "anniversary",
    title: "Anniversary",
    description: "The shock wears thin",
    publishdate: "2010-09-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Embodiment", "Power"],
    complete: true
  },
  {
    id: "apologies",
    title: "Apologies",
    description: "I remember that time I came home from school",
    publishdate: "2026-10-01",
    tags: ["2026", "Family"],
    complete: true
  },
  {
    id: "appreciation",
    title: "Appreciation",
    description: "In the kingdom of time suspended",
    publishdate: "1992-08-01",
    statusText: "Published in 'Magma 1' (March 1994)\nIncluded in the collection 'Play Time'",
    tags: ["Culture", "Other-published", "Performance", "Power", "Sex"],
    videofile: "/video/appreciation.mp4",
    showcase: true,
    complete: true
  },
  {
    id: "arcelormittal-orbit",
    title: "ArcelorMittal Orbit",
    description: "It might be a hundred",
    publishdate: "2025-06-01",
    tags: ["Culture", "Light", "Object", "Olympic"],
    complete: true
  },
  {
    id: "art",
    title: "Art",
    description: "It was speeded and slowed",
    publishdate: "1992-03-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Culture", "Outsider", "Urban", "Violence", "Voyeur"],
    complete: true
  },
  {
    id: "as-i-lean-in-to-farewell-you",
    title: "As I lean in to farewell you",
    description: "Why am I thinking of cheeks? Eyes open or closed",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "as-my-cat-stares-intent-i-say",
    title: "As my cat stares intent, I say",
    description: "Blake, part-raptured, sold handfuls of prints",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Machine"],
    complete: true
  },
  {
    id: "as-silence",
    title: "As Silence",
    description: "We watch as the celebrant calls in the quiet",
    publishdate: "2026-10-01",
    tags: ["2026", "Family", "Performance"],
    showcase: true,
    complete: true
  },
  {
    id: "as-silk-strokes-amber",
    title: "As Silk Strokes Amber",
    description: "If the cholera had achieved its aim to drain the last drops",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Communication", "Love", "Machine", "Wonder"],
    showcase: true,
    complete: true
  },
  {
    id: "as-the-gloaming-reached-her-street",
    title: "As the Gloaming Reached Her Street",
    description: "What did you catch? Oh, Just a bird",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'The Story Portraits'",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "at-ease",
    title: "At Ease",
    description: "At the edge of the sky stands a shack",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Family", "Surreal"],
    complete: true
  },
  {
    id: "attic",
    title: "Attic",
    description: "It takes more than a ladder",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Communication", "Eulogy", "Inheritance"],
    complete: true
  },
  {
    id: "autumn",
    title: "Autumn",
    description: "This year autumn arrives in August",
    publishdate: "1999-08-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Embodiment", "Eulogy", "Outsider", "Wonder"],
    complete: true
  },
  {
    id: "away-with-the-fairies",
    title: "Away with the Fairies",
    description: "Snow's melted; that's a good thing",
    statusText: "Included in the collection 'The Story Portraits'",
    publishdate: "2025-06-01",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "banshee",
    title: "Banshee",
    description: "She dabs his hot form",
    publishdate: "2010-08-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Embodiment", "Eulogy", "Surreal"],
    complete: true
  },
  {
    id: "bard",
    title: "Bard",
    description: "These lines I write, these verses - what of them?",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Culture", "Machine", "Power"],
    complete: true
  },
  {
    id: "be-told",
    title: "Be Told",
    description: "If you want it, you earn it",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Power"],
    complete: true
  },
  {
    id: "beachhead",
    title: "Beachhead",
    description: "Here lie brittlestars, evicted from deep-channel muds",
    publishdate: "1999-05-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Inheritance", "Love", "Rural", "Urban"],
    complete: true
  },
  {
    id: "before-i-split-the-tarot-deck",
    title: "Before I Split the Tarot Deck",
    description: "Let me tell you my fortune. Not with star",
    publishdate: "2026-10-01",
    tags: ["2026", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "beko-cda648fs-silver",
    title: "Beko CDA648FS Silver",
    description: "My new box sits in a corner",
    publishdate: "2010-09-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Eulogy", "Family", "Object"],
    complete: true
  },
  {
    id: "between-the-flints",
    title: "Between the Flints",
    description: "An amber chain links",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Noir", "Rural", "Wonder"],
    complete: true
  },
  {
    id: "beyond-the-manger",
    title: "Beyond the manger",
    description: "This play has no lines, its actors staged",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Faith", "Power", "Urban"],
    complete: true
  },
  {
    id: "beyond-the-story",
    title: "Beyond the story",
    description: "Forgive, and let go. Never give up",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Voyeur"],
    complete: true
  },
  {
    id: "beyond-the-vision",
    title: "Beyond the vision",
    description: "I don't get this human condition",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Ekphrasis"],
    complete: true
  },
  {
    id: "black-dog",
    title: "Black Dog",
    description: "When I first crawled I crawled first",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "blank-vista",
    title: "Blank Vista",
    description: "The day my shadow left I found a scrape",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Inheritance", "Machine", "Rural", "Violence", "Wonder"],
    complete: true
  },
  {
    id: "blue",
    title: "Blue",
    description: "Indulge me, please: I don't see emotions when I write",
    publishdate: "2025-05-01",
    tags: ["Communication", "Culture"],
    complete: true
  },
  {
    id: "building-for-the-future",
    title: "Building for the Future",
    description: "Beyond Stratford station's rust fence",
    publishdate: "2025-06-01",
    tags: ["Culture", "Machine", "Olympic", "Urban", "Voyeur"],
    complete: true
  },
  {
    id: "burn",
    title: "Burn",
    description: "I've been lost in memories so long",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Embodiment", "Eulogy", "Love", "Sex"],
    complete: true
  },
  {
    id: "candle",
    title: "Candle",
    description: "In an island of hard-polished desk",
    publishdate: "1991-11-01",
    statusText: "Published in Magma 4 (Spring 1995)\nIncluded in the collection 'Play Time'",
    tags: ["Eulogy", "Other-published", "Outsider", "Wonder"],
    videofile: "/video/candle.mp4",
    showcase: true,
    complete: true
  },
  {
    id: "candles",
    title: "Candles",
    description: "The days yet to pass stretch before us",
    publishdate: "2025-11-01",
    statusText: "After 'Κεριά' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "canny-valley",
    title: "Canny Valley",
    description: "My God eats his cherubs. Ego sum lux mundi",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Family", "Surreal"],
    complete: true
  },
  {
    id: "cap",
    title: "Cap",
    description: "We first met when I threw the ornament",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Ekphrasis", "Eulogy", "Faith", "Object", "Power"],
    complete: true
  },
  {
    id: "case-notes",
    title: "Case Notes",
    description: "The trouble with sobriety is the tendency to think clearly",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Noir", "Yarn"],
    complete: true
  },
  {
    id: "casework",
    title: "Casework",
    description: "Like all happy things, my commissions come in threes",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Noir", "Yarn"],
    complete: true
  },
  {
    id: "catch",
    title: "Catch",
    description: "Shall I make the wave stop mid-tumble, salt",
    publishdate: "2019-01-01",
    statusText: "Included in the collection To 'More Love Poems Innit'",
    tags: ["Love", "Surreal", "Wonder"],
    showcase: true,
    complete: true
  },
  {
    id: "caveat-emptor",
    title: "Caveat Emptor",
    description: "1. An unstrung tennis racket",
    publishdate: "2025-7-01",
    tags: ["Communication", "Light"],
    complete: true
  },
  {
    id: "celebration",
    title: "Celebration",
    description: "Perception and reality dance around the coffin",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "central-station-islington",
    title: "Central Station, Islington",
    description: "His walk is a stammer of toe pokes and heel scuffs",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Performance", "Voyeur"],
    complete: true
  },
  {
    id: "challenges",
    title: "Challenges",
    description: "Dare you open the door? There's nothing special",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Surreal"],
    complete: true
  },
  {
    id: "chariot",
    title: "Chariot",
    description: "In grey overalls, you are the greatest car",
    publishdate: "2001-01-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Machine"],
    audiofile: "/audio/chariot",
    videofile: "/video/chariot.mp4",
    complete: true
  },
  {
    id: "chickoan",
    title: "Chic|k|oan",
    description: "I see the face of a neoglyph within a mirror's frame",
    publishdate: "2025-06-01",
    tags: ["Family", "Inheritance", "Outsider", "Wonder"],
    complete: true
  },
  {
    id: "child-benefit",
    title: "Child Benefit",
    description: "November and the mist persists. I have lived",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Family", "Power"],
    complete: true
  },
  {
    id: "choice",
    title: "Choice no Choice",
    description: "Into the left eye shimmers a desert",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Embodiment", "Graphic-poems", "Surreal", "Violence"],
    complete: true
  },
  {
    id: "christmas-morning",
    title: "Christmas morning",
    description: "Belial's butt boy sent me a smile in the post",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Performance"],
    complete: true
  },
  {
    id: "circle-the-date",
    title: "Circle the date",
    description: "No, I say, this calendar is for death",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "city",
    title: "City",
    description: "One Tuesday, I tasted a different city",
    publishdate: "1994-05-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Office", "Urban", "Wonder"],
    complete: true
  },
  {
    id: "city-hall",
    title: "City Hall",
    description: "A welcome now for London's fair unlauded Mayor",
    publishdate: "2002-07-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Inheritance", "Power", "Urban"],
    complete: true
  },
  {
    id: "cliff",
    title: "Cliff",
    description: "As the hovercraft puffed its skirts",
    publishdate: "2006-03-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Family", "Sex"],
    showcase: true,
    complete: true
  },
  {
    id: "coda-to-self",
    title: "Coda to self",
    description: "So what's this? Another poem about dead relatives?",
    publishdate: "2026-10-01",
    tags: ["2026", "Culture", "Eulogy", "Family", "Office"],
    complete: true
  },
  {
    id: "cold-questions",
    title: "Cold Questions",
    description: "You loved your dad and he loved you",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "communion",
    title: "Communion",
    description: "For my first burlesque in the warm May sun",
    publishdate: "2025-06-01",
    tags: ["Embodiment", "Faith", "Performance"],
    complete: true
  },
  {
    id: "commuting",
    title: "Commuting",
    description: "Whitechapel, 8:38. We shuffle-pack onto the train, a mix",
    publishdate: "1999-05-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Office", "Performance", "Sex", "Urban"],
    complete: true
  },
  {
    id: "competitive-plucking",
    title: "Competitive Plucking",
    description: "My goose hisses as I walk the length",
    publishdate: "2025-06-01",
    tags: ["Light", "Performance", "Power", "Surreal"],
    complete: true
  },
  {
    id: "consent",
    title: "Consent",
    description: "It is contrived to a practiced degree",
    publishdate: "1996-11-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Embodiment", "Inheritance", "Love", "Violence"],
    complete: true
  },
  {
    id: "coots",
    title: "Coots",
    description: "Look at you, sloven shortwings, your nests",
    publishdate: "2006-07-01",
    statusText: "Featured in the Guardian Unlimited Poetry Workshop (July 2006)\nPublished in Shit Creek Review, Summer 2007\nIncluded in the collection 'From Each Skull, A Story'",
    tags: ["Ekphrasis", "Other-published", "Power", "Violence", "Voyeur"],
    showcase: true,
    complete: true
  },
  {
    id: "cremations",
    title: "Cremations",
    description: "The sun has swilled caskets of Spanish wine",
    publishdate: "1990-11-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Embodiment", "Eulogy", "Outsider", "Urban", "Wonder"],
    complete: true
  },
  {
    id: "crime-of-passion",
    title: "Crime of Passion",
    description: "He is a cold witness, as chill",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Communication", "Faith", "Noir"],
    complete: true
  },
  {
    id: "croutons",
    title: "Croutons",
    description: "I bought us salad",
    publishdate: "2025-06-01",
    tags: ["Graphic-poems", "Love"],
    complete: true
  },
  {
    id: "culling-a-dog-in-june",
    title: "Culling a Dog in June",
    description: "Put down the messenger, the dog who barked",
    publishdate: "2001-06-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Power", "Violence"],
    complete: true
  },
  {
    id: "cusp",
    title: "Cusp",
    description: "On the last morning of Summer",
    publishdate: "1993-11-01",
    statusText: "Published in Magma 1 (March 1994)\nIncluded in the collection 'Play Time'",
    tags: ["Other-published", "Urban", "Wonder"],
    complete: true
  },
  {
    id: "cyber-frustrations",
    title: "Cyber Frustrations",
    description: "There exists this old outfit called Google",
    publishdate: "2018-04-01",
    tags: ["Light"],
    complete: false
  },
  {
    id: "dad-somethings-wrong",
    title: "Dad, Something's Wrong with Nanna",
    description: "Son, you know it takes some time to see",
    publishdate: "2004-10-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Communication", "Family", "Noir", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "daisy",
    title: "Daisy",
    description: "Where is Daisy's baby?",
    publishdate: "1991-11-01",
    statusText: "Published in Magma 5 (Summer 1995)\nIncluded in the collection 'Play Time'",
    tags: ["Faith", "Family", "Other-published", "Outsider", "Urban"],
    complete: true
  },
  {
    id: "davey",
    title: "Davey",
    description: "Davey wants to swim",
    publishdate: "1990-08-01",
    tags: ["Outsider", "Power", "Voyeur"],
    complete: false
  },
  {
    id: "days-of-1896",
    title: "Days of 1896",
    description: "His humiliation was complete. His interests in love",
    publishdate: "2025-11-01",
    statusText: "After 'Μέρες του 1896' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "days-of-1901",
    title: "Days of 1901",
    description: "This was what was notable about him",
    publishdate: "2025-11-01",
    statusText: "After 'Μέρες του 1901' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "days-of-1903",
    title: "Days of 1903",
    description: "I don't see them anymore - they're lost already",
    publishdate: "2025-11-01",
    statusText: "After 'Μέρες του 1903' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "days-of-1908",
    title: "Days of 1908",
    description: "That year he found himself without work",
    publishdate: "2025-11-01",
    statusText: "After 'Μέρες του 1908' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "dear-irene",
    title: "Dear Irene",
    description: "How sweet of your husband to die",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Culture", "Ekphrasis", "Family", "Power"],
    complete: true
  },
  {
    id: "dear-john",
    title: "Dear John",
    description: "You laugh like a gutter - a whoop",
    publishdate: "2025-06-01",
    tags: ["Performance", "Sex"],
    complete: true
  },
  {
    id: "death",
    title: "Death",
    description: "I wake to find a ladybird trundling",
    publishdate: "2001-03-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Embodiment", "Family", "Inheritance"],
    audiofile: "/audio/death",
    complete: true
  },
  {
    id: "death-of-a-poem",
    title: "Death of a Poem",
    description: "They dragged it from its rank cell tied to a bookshelf bier",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Communication", "Culture", "Noir", "Power", "Surreal", "Violence", "Yarn"],
    complete: true
  },
  {
    id: "debate",
    title: "Debate",
    description: "So I sit myself on a step to wait for buses",
    publishdate: "2025-06-01",
    tags: ["Power"],
    complete: true
  },
  {
    id: "decorating",
    title: "Decorating",
    description: "I start with the lights. Good friends I've loved",
    publishdate: "2001-12-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Communication", "Inheritance", "Outsider", "Performance"],
    complete: true
  },
  {
    id: "democracy",
    title: "Democracy",
    description: "I smile to the video in the shop window",
    publishdate: "1992-07-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Communication", "Performance", "Power"],
    complete: true
  },
  {
    id: "demolish-dig-design",
    title: "Demolish Dig Design",
    description: "Each day a fresh terrain: dirt-yellow ants",
    publishdate: "2025-06-01",
    tags: ["Inheritance", "Machine", "Olympic", "Urban"],
    complete: true
  },
  {
    id: "dentist-monsters",
    title: "Dentist Monsters",
    description: "Stand By Your Beds - I think of those words",
    statusText: "Included in the collection 'Rik's Army Career'",
    publishdate: "2025-06-01",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "desires",
    title: "Desires",
    description: "Like beautiful, stilled bodies who failed to age",
    publishdate: "2025-11-01",
    statusText: "After 'Επιθυμίες' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "developer-diary-nov-10",
    title: "Developer Diary: Nov 10",
    description: "This morning I learn about kairos: the measure",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Machine", "Office"],
    complete: true
  },
  {
    id: "devil",
    title: "Devil",
    description: "Wally's World is a wonder of the art",
    publishdate: "2001-03-01",
    statusText: "Published in Magma 24 (Autumn 2002)\nIncluded in the collection '22 Facets of my Father'",
    tags: ["Family", "Other-published", "Performance"],
    audiofile: "/audio/devil",
    complete: true
  },
  {
    id: "dieu-et",
    title: "Dieu Et",
    description: "We knew it would happen; I know that life",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Eulogy", "Performance", "Power"],
    complete: true
  },
  {
    id: "dinosaur",
    title: "Dinosaur",
    description: "I have a dinosaur perched in my palm",
    publishdate: "1990-09-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Cat", "Embodiment", "Wonder"],
    complete: true
  },
  {
    id: "discovery",
    title: "Discovery",
    description: "This is a strange territory: I met it last",
    publishdate: "1994-09-01",
    statusText: "Published in Magma 4 (Spring 1995)\nIncluded in the collection 'PaleoRik'",
    tags: ["Family", "Love", "Other-published", "Wonder"],
    complete: true
  },
  {
    id: "dollpuss",
    title: "Dollpuss",
    description: "A patch of sunshine moves: stripes stretch",
    publishdate: "2025-07-01",
    tags: ["Cat"],
    complete: true
  },
  {
    id: "drafting",
    title: "Drafting",
    description: "I suppose a pen and a scrap of envelope",
    publishdate: "2001-03-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Communication", "Culture", "Performance"],
    complete: true
  },
  {
    id: "driving-not-driven",
    title: "Driving, not Driven",
    description: "Did I notice the signs? Perhaps",
    publishdate: "2010-04-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Machine", "Object"],
    complete: true
  },
  {
    id: "drone",
    title: "Drone",
    description: "Assimilation. Become part of. Be less and become more",
    publishdate: "2026-08-01",
    tags: ["2026", "Yarn", "Violence", "Noir"],
    complete: true
  },
  {
    id: "dust",
    title: "Dust",
    description: "Science is certain that when life ends",
    publishdate: "2026-10-01",
    tags: ["2026", "Embodiment", "Family", "Surreal"],
    complete: true
  },
  {
    id: "east-of-islington",
    title: "East of Islington",
    description: "Half-six of an evening and already",
    publishdate: "1991-12-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Office", "Urban"],
    complete: true
  },
  {
    id: "easy",
    title: "Easy",
    description: "Dying is easy: surviving is hard",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Culture"],
    complete: true
  },
  {
    id: "eating-out",
    title: "Eating Out",
    description: "When he laughs his tongue",
    publishdate: "2007-02-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Performance", "Voyeur"],
    showcase: true,
    complete: true
  },
  {
    id: "eclipse",
    title: "Eclipse",
    description: "For some you are pretty to look at; to others",
    publishdate: "1999-08-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Inheritance", "Power"],
    complete: true
  },
  {
    id: "economic-migration",
    title: "Economic Migration is an Eighty Mile Trek",
    description: "Economic Migration is an Eighty Mile Trek",
    publishdate: "2025-06-01",
    tags: ["Graphic-poems", "Power"],
    graphicPoem: true,
    complete: true
  },
  {
    id: "elemental-friend",
    title: "Elemental Friend",
    description: "Peter watches his lion lie",
    publishdate: "2010-08-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Embodiment", "Noir", "Surreal", "Violence"],
    complete: true
  },
  {
    id: "emperor",
    title: "Emperor",
    description: "You bought the first calculator",
    publishdate: "2001-01-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Machine"],
    audiofile: "/audio/emperor",
    videofile: "/video/emperor.mp4",
    complete: true
  },
  {
    id: "empress",
    title: "Empress",
    description: "The night your mum died I slunk",
    publishdate: "2001-01-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Inheritance", "Performance"],
    audiofile: "/audio/empress",
    videofile: "/video/empress.mp4",
    complete: true
  },
  {
    id: "endless",
    title: "Endless",
    description: "This need I feel for summaries? It comes",
    publishdate: "2026-03-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "english-breakfast",
    title: "English Breakfast",
    description: "Where you spill milk across marble",
    publishdate: "2017-04-01",
    tags: ["Love"],
    complete: false
  },
  {
    id: "exercising-my-right",
    title: "Exercising my Right",
    description: "I voted for sausage, once, at a winter",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Power"],
    showcase: true,
    complete: true
  },
  {
    id: "exhale",
    title: "Exhale",
    description: "And on the last day",
    publishdate: "2025-07-01",
    tags: ["Cat", "Eulogy", "Family", "Violence"],
    complete: true
  },
  {
    id: "exhibits",
    title: "Exhibits",
    description: "She was skipping over the rope, her body",
    publishdate: "2006-02-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Culture", "Love", "Performance", "Power", "Sex"],
    showcase: true,
    complete: true
  },
  {
    id: "facts-do-not-make-the-poem",
    title: "Facts do not make the poem",
    description: "I look good for my age. Strong genes, some would argue",
    publishdate: "2026-10-01",
    tags: ["2026", "Family", "Performance"],
    complete: true
  },
  {
    id: "fags",
    title: "Fagorettes",
    description: "They, the Authorities, the ones who know",
    publishdate: "2017-04-01",
    tags: ["Communication", "Power", "Urban"],
    complete: true
  },
  {
    id: "faith",
    title: "Faith",
    description: "His fortune lies in heaps",
    publishdate: "2006-04-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Faith", "Surreal"],
    complete: true
  },
  {
    id: "fall-tide",
    title: "Fall Tide",
    description: "A winter-withered wordman's remains",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Power"],
    complete: true
  },
  {
    id: "fallen",
    title: "Fallen",
    description: "Here lies a church: its bricks, dis-mortared",
    publishdate: "1994-06-01",
    statusText: "Published in Magma 2 (June 1994)\nIncluded in the collection 'PaleoRik'",
    tags: ["Ekphrasis", "Eulogy", "Inheritance", "Other-published"],
    complete: true
  },
  {
    id: "far-away",
    title: "Far Away",
    description: "I'd like to relate this memory",
    publishdate: "2025-11-01",
    statusText: "After 'Μακρυά' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "fiend",
    title: "Fiend",
    description: "Now you have a voice you are a terror",
    publishdate: "2025-06-01",
    tags: ["Cat"],
    complete: true
  },
  {
    id: "first-love",
    title: "First Love",
    description: "You're drowning me: water",
    publishdate: "2006-03-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Embodiment", "Love", "Violence"],
    complete: true
  },
  {
    id: "first-night",
    title: "First Night",
    description: "It was your eyes that sobered me: ice",
    publishdate: "2006-09-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "flame",
    title: "Flame",
    description: "Such a brief story",
    publishdate: "2009-01-01",
    tags: ["Object", "Olympic", "Power"],
    complete: false
  },
  {
    id: "flaw",
    title: "Flaw",
    description: "Flaw sits in my cupboards",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Graphic-poems", "Inheritance", "Surreal"],
    graphicPoem: true,
    complete: true
  },
  {
    id: "float",
    title: "Float",
    description: "She lets the sunlight warm her toes, and beak",
    publishdate: "2008-04-01",
    tags: ["Eulogy"],
    complete: false
  },
  {
    id: "flotsam",
    title: "Flotsam",
    description: "A parade of waves renders pale fat, salty",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'\nIncluded in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Ekphrasis", "Eulogy", "Power", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "fogshifts",
    title: "Fogshifts",
    description: "Remember the day",
    publishdate: "2025-06-01",
    tags: ["Eulogy", "Wonder"],
    complete: true
  },
  {
    id: "fool",
    title: "Fool",
    description: "The present you conceived for my mum",
    publishdate: "2000-10-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family"],
    audiofile: "/audio/fool",
    videofile: "/video/fool.mp4",
    complete: true
  },
  {
    id: "for-the-shop",
    title: "For the Shop",
    description: "He wraps them with neatness and care",
    publishdate: "2025-11-01",
    statusText: "After 'Του Mαγαζιού' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "fortune",
    title: "Fortune",
    description: "I cracked the foundation of Mum's love. Ten weeks",
    publishdate: "2001-02-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Violence"],
    audiofile: "/audio/fortune",
    videofile: "/video/fortune.mp4",
    complete: true
  },
  {
    id: "foxed-verse",
    title: "Foxed Verse",
    description: "(various and sundry)",
    publishdate: "2099-01-01",
    tags: ["Light"],
    complete: false
  },
  {
    id: "fritz-2006",
    title: "Fritz: Jan 1986 - Mar 2006",
    description: "I cannot sing for you, my cat",
    publishdate: "2025-07-01",
    tags: ["Cat", "Eulogy"],
    complete: true
  },
  {
    id: "from-the-asss-jaw",
    title: "From the Ass's Jaw",
    description: "Do you believe in destiny?",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Faith", "Noir"],
    complete: true
  },
  {
    id: "garden-party",
    title: "Garden Party",
    description: "I spot a crease in the lap",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Love"],
    showcase: true,
    complete: true
  },
  {
    id: "god",
    title: "God",
    description: "My God has skin that tints alongside time:",
    publishdate: "2000-02-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Faith", "Surreal"],
    complete: true
  },
  {
    id: "going-home",
    title: "Going Home",
    description: "They built a new railway, from me to you. They said",
    publishdate: "2026-11-01",
    tags: ["2026", "Inheritance", "Rural"],
    complete: true
  },
  {
    id: "good-boy",
    title: "Good Boy",
    description: "A hundred and twenty three: a tally",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "good-friday-1",
    title: "Good Friday #1",
    description: "Two hot spring weeks and already",
    publishdate: "2011-04-01",
    tags: ["Rural"],
    complete: false
  },
  {
    id: "good-friday-2",
    title: "Good Friday #2",
    description: "They fish in silence — the man",
    publishdate: "2011-04-01",
    tags: ["Rural"],
    complete: false
  },
  {
    id: "good-girl",
    title: "Good Girl",
    description: "Know; think; guess; or feel? Which poison",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Family", "Rural"],
    complete: true
  },
  {
    id: "gossip",
    title: "Gossip",
    description: "I heard your news. A quarrel of tits",
    publishdate: "2007-012-01",
    statusText: "Published in Magma Poetry 42 (Winter 2008)\nIncluded in the collection 'To Posterity'",
    tags: ["Communication", "Other-published"],
    showcase: true,
    complete: true
  },
  {
    id: "gran-says",
    title: "Gran Says",
    description: "Look at the state of you! You're late again",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Family", "Noir", "Surreal"],
    complete: true
  },
  {
    id: "grateful",
    title: "Grateful",
    description: "That way a dog scrunches its snout",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Performance"],
    complete: true
  },
  {
    id: "greatness",
    title: "Greatness",
    description: "When does a translation of a poem become",
    publishdate: "2026-11-01",
    tags: ["2026", "Culture", "Inheritance"],
    complete: true
  },
  {
    id: "hackney-marshes-two-hours-after-the-news",
    title: "Hackney Marshes, two hours after the news",
    description: "Pattern this: a grief that wounds",
    publishdate: "2026-09-01",
    tags: ["2026", "Family", "Wonder"],
    showcase: true,
    complete: true
  },
  {
    id: "half-a-sonnet-mid-roast",
    title: "Half a sonnet, mid roast",
    description: "Waiting for Christmas feast, and I realise",
    publishdate: "2026-12-01",
    tags: ["2026", "Machine", "Power"],
    complete: true
  },
  {
    id: "hangman",
    title: "Hangman",
    description: "I'm hunting you down — drafting a list",
    publishdate: "2001-02-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Machine"],
    audiofile: "/audio/hangman",
    complete: true
  },
  {
    id: "happening",
    title: "Happening",
    description: "This new prefab pop-up diner is a popular show",
    publishdate: "2025-06-01",
    tags: ["Power", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "harry",
    title: "Harry",
    description: "Harry has found a niche for the afternoon",
    publishdate: "1991-10-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Outsider", "Urban"],
    complete: true
  },
  {
    id: "headbreak",
    title: "Headbreak",
    description: "I've never had my heart broken. Never",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Communication", "Love"],
    complete: true
  },
  {
    id: "heat",
    title: "Heat",
    description: "It spackles my winter-worn face",
    publishdate: "2018-04-01",
    tags: ["Embodiment"],
    complete: false
  },
  {
    id: "hedgeman",
    title: "Hedgeman",
    description: "We wake before dawn, a welcome-mat frost laid",
    publishdate: "2001-02-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Inheritance", "Rural"],
    audiofile: "/audio/hedgeman",
    videofile: "/video/hedgeman.mp4",
    showcase: true,
    complete: true
  },
  {
    id: "hemmingway-ate-here",
    title: "Hemingway Ate Here",
    description: "He starts to build the fire before the sun",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Urban", "Voyeur"],
    showcase: true,
    complete: true
  },
  {
    id: "hero",
    title: "Hero",
    description: "Each evening, when we tell our day over dinner",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Love", "Outsider", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "hierophant",
    title: "Hierophant",
    description: "This morning we work together: I need",
    publishdate: "2001-03-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Inheritance", "Rural"],
    audiofile: "/audio/hierophant",
    videofile: "/video/hierophant.mp4",
    complete: true
  },
  {
    id: "history",
    title: "History",
    description: "Here lies the portrait of a woman long lost",
    publishdate: "1991-10-01",
    statusText: "Published in Magma 4 (Spring 1995)\nIncluded in the collection 'Play Time'",
    tags: ["Communication", "Ekphrasis", "Other-published", "Performance"],
    showcase: true,
    complete: true
  },
  {
    id: "home",
    title: "Home",
    description: "When the wind was warm and the day",
    publishdate: "1993-03-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Rural", "Surreal"],
    complete: true
  },
  {
    id: "honour",
    title: "Honour",
    description: "I know this answer. The premise was simple",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Office", "Power"],
    complete: true
  },
  {
    id: "hopping-along-the-astral-plane",
    title: "Hopping along the Astral plane",
    description: "To dream, to slip from ache; to taste silence",
    publishdate: "2026-10-01",
    tags: ["2026", "Light", "Surreal"],
    complete: true
  },
  {
    id: "hunt",
    title: "Hunt",
    description: "Beneath the moil of muddied pelts",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Noir", "Rural", "Surreal", "Violence"],
    complete: true
  },
  {
    id: "hunters",
    title: "Hunters",
    description: "From the desert brush a dappled cat",
    publishdate: "1992-03-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Cat", "Surreal"],
    complete: true
  },
  {
    id: "hutton",
    title: "Hutton",
    description: "Now the fair Lord has parsed the story's text and let",
    publishdate: "2004-01-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Communication", "Eulogy", "Performance", "Power"],
    showcase: true,
    complete: true
  },
  {
    id: "i-delve",
    title: "I Delve",
    description: "Within the nets, a bed, a history",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Voyeur"],
    complete: true
  },
  {
    id: "i-identify-as",
    title: "I Identify As",
    description: "I call myself Rik because it's a lot easier to say",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Performance"],
    complete: true
  },
  {
    id: "i-managed-to-write",
    title: "I Managed to Write that Rant Poem",
    description: "Arthur still sleeps",
    publishdate: "2017-04-01",
    tags: ["Power", "Surreal"],
    complete: false
  },
  {
    id: "i-poet",
    title: "I, Poet",
    description: "They drained a sea for cotton, that whitest of riches",
    publishdate: "2026-11-01",
    tags: ["2026", "Culture", "Power"],
    complete: true
  },
  {
    id: "i-tried-to-bind-you",
    title: "I tried to bind you in a villanelle",
    description: "Yet you deserve far more than playful rhymes",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "i-want-to-believe",
    title: "I want to believe",
    description: "There's a cat dead in the canal. Thin mist",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Urban"],
    complete: true
  },
  {
    id: "i-went",
    title: "I Went",
    description: "I do not stall. I loosen completely and go",
    publishdate: "2025-11-01",
    statusText: "After 'Επήγα' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "ice-cream-in-havana",
    title: "Ice Cream in Havana",
    description: "If you're pregnant, then I'll be pregnant too!",
    statusText: "Included in the collection 'The Story Portraits'",
    publishdate: "2025-06-01",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "ickyu",
    title: "Ick|yu",
    description: "You can't go far wrong",
    publishdate: "2025-06-01",
    tags: ["Faith", "Yarn"],
    showcase: true,
    complete: true
  },
  {
    id: "im-sorry-i-broke-your-cosmic-wheel",
    title: "I'm sorry I broke your cosmic wheel",
    description: "Nothing I write is original. Not a line, a sound, a dot",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Culture", "Eulogy"],
    complete: true
  },
  {
    id: "immersive",
    title: "Immersive",
    description: "Sod philosophy. I have a knot of two",
    publishdate: "2026-12-01",
    tags: ["2026", "Machine", "Power", "Surreal"],
    complete: true
  },
  {
    id: "in-dark-places",
    title: "In Dark Places",
    description: "Cold in the ice — sparkles on needles",
    publishdate: "2007-12-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Inheritance", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "in-deo-speramus",
    title: "In Deo Speramus",
    description: "They say it takes a thief to catch a diamond:",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Faith", "Noir"],
    showcase: true,
    complete: true
  },
  {
    id: "in-memoriam",
    title: "In memoriam: Rik's upper right molar",
    description: "Chattermay, cattermay",
    publishdate: "2025-07-01",
    tags: ["Light"],
    complete: true
  },
  {
    id: "in-the-airless-night",
    title: "In the Airless Night",
    description: "A man asked me today: did you ever",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Faith", "Noir"],
    complete: true
  },
  {
    id: "in-the-eye",
    title: "In the Eye",
    description: "Today I shall not be",
    publishdate: "2026-10-01",
    tags: ["2026", "Love", "Wonder"],
    complete: true
  },
  {
    id: "indulgence",
    title: "Indulgence",
    description: "That man, sat in the front pew, quiet and intent",
    publishdate: "2026-10-01",
    tags: ["2026", "Family", "Performance"],
    complete: true
  },
  {
    id: "ink",
    title: "Ink",
    description: "I love the way my wicked cat",
    publishdate: "2026-10-01",
    tags: ["2026", "Cat", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "innocent-experience",
    title: "Innocent Experience",
    description: "There's acid in the bottle. Care, now",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Ekphrasis"],
    complete: true
  },
  {
    id: "intel",
    title: "Intel",
    description: "Guns do not rattle. They punch through bones",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Faith", "Noir"],
    complete: true
  },
  {
    id: "intermission",
    title: "Intermission",
    description: "I have a task half done. It stares",
    publishdate: "2015-04-01",
    tags: ["Office"],
    complete: false
  },
  {
    id: "invicta",
    title: "Invicta",
    description: "I don't have a happy place to aim this poem at",
    publishdate: "2026-10-01",
    tags: ["2026", "Culture", "Performance", "Rural"],
    complete: true
  },
  {
    id: "it-comes-with-instructions",
    title: "It comes with instructions",
    description: "I see it written on cheap shopping bags",
    publishdate: "2026-10-01",
    tags: ["2026", "Performance", "Power"],
    complete: true
  },
  {
    id: "its-not-art",
    title: "It's Not Art",
    description: "Do you get it yet",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Eulogy", "Machine"],
    complete: true
  },
  {
    id: "jacks-final-contemplation",
    title: "Jack's Final Contemplation",
    description: "The first time Jack left his body, he had a revelation",
    statusText: "Included in the collection 'The Story Portraits'",
    publishdate: "2025-06-01",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "jacobs-new-game",
    title: "Jacob's New Game",
    description: "Jacob, love. Look, I'm sorry",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'The Story Portraits'",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "james",
    title: "James",
    description: "James watches the monkey organ-chained",
    publishdate: "1991-02-01",
    statusText: "Published in Magma 5 (Summer 1995)\nIncluded in the collection 'PaleoRik'",
    tags: ["Other-published", "Outsider"],
    complete: true
  },
  {
    id: "jennifer",
    title: "Jennifer",
    description: "For solace, she turns to paper",
    publishdate: "2025-06-01",
    tags: ["Outsider"],
    complete: true
  },
  {
    id: "joan",
    title: "Joan",
    description: "She hides herself in curtains. There's a ruck",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Outsider", "Surreal"],
    complete: true
  },
  {
    id: "joe",
    title: "Joe",
    description: "Joe is invisible today. He's lowered",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Outsider"],
    complete: true
  },
  {
    id: "jojo",
    title: "JoJo",
    description: "When you glove my hand in yours I hold",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Cat", "Love"],
    complete: true
  },
  {
    id: "joke-news",
    title: "Joke News",
    description: "Did you read the news?",
    publishdate: "2025-06-01",
    tags: ["Olympic"],
    complete: true
  },
  {
    id: "joke-therapy",
    title: "Joke Therapy",
    description: "Have you heard the one about the four brothers?",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Family"],
    complete: true
  },
  {
    id: "joy",
    title: "Joy",
    description: "You're fun! Not as funny as the time",
    publishdate: "2007-06-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love"],
    complete: true
  },
  {
    id: "judgement",
    title: "Judgement",
    description: "This was not the way for a man to die",
    publishdate: "2001-05-01",
    statusText: "Published in Avocado 1 (Spring 2003)\nIncluded in the collection '22 Facets of my Father'",
    tags: ["Eulogy", "Family", "Other-published", "Violence"],
    audiofile: "/audio/judgement",
    videofile: "/video/judgement.mp4",
    showcase: true,
    complete: true
  },
  {
    id: "just-do-it",
    title: "Just Do It",
    description: "It's like that moment when",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Love"],
    complete: true
  },
  {
    id: "justice",
    title: "Justice",
    description: "On the carpeted court I place the players. First you",
    publishdate: "2001-02-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Violence"],
    audiofile: "/audio/justice",
    complete: true
  },
  {
    id: "king-worm",
    title: "King Worm",
    description: "You said: we can pop them",
    publishdate: "2025-07-01",
    tags: ["Communication", "Love"],
    complete: true
  },
  {
    id: "kingfisher-pool",
    title: "Kingfisher Pool",
    description: "Once I found a waterfall",
    publishdate: "1990-11-01",
    statusText: "Published in Magma 1 (March 1994)\nIncluded in the collection 'PaleoRik'",
    tags: ["Embodiment", "Other-published", "Sex"],
    graphicPoem: true,
    complete: true
  },
  {
    id: "know-this",
    title: "Know This",
    description: "The apposite of radiance is - what? An absence?",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family", "Rural"],
    complete: true
  },
  {
    id: "language",
    title: "Language",
    description: "So when did we begin to evolve",
    publishdate: "2007-06-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Communication", "Love"],
    showcase: true,
    complete: true
  },
  {
    id: "learning-to-play",
    title: "Learning to play",
    description: "I had to steal my doll from a neighbour's bin",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family"],
    complete: true
  },
  {
    id: "learning-to-read",
    title: "Learning to read",
    description: "This is a sharp book",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family"],
    showcase: true,
    complete: true
  },
  {
    id: "leavings",
    title: "Leavings",
    description: "I have taken up crayons and cast my will",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Love", "Power"],
    complete: true
  },
  {
    id: "legend",
    title: "Legend",
    description: "He says: I was not the first superhero",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Noir", "Surreal"],
    complete: true
  },
  {
    id: "let-go",
    title: "Let Go",
    description: "So now let sit, let out and close my eyes",
    publishdate: "2026-10-01",
    tags: ["2026", "Embodiment", "Family", "Violence"],
    complete: true
  },
  {
    id: "let-it-simmer",
    title: "Let It Simmer",
    description: "I did not give you",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "life-in-a-bottle",
    title: "Life in a bottle",
    description: "Dementia, as I get it, I tell the drained plastic",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "limericks",
    title: "Limericks",
    description: "(various and sundry)",
    publishdate: "2099-01-01",
    tags: ["Light"],
    complete: false
  },
  {
    id: "little-arthur",
    title: "Little Arthur",
    description: "Hail the spore as it kisses the ant!",
    publishdate: "2025-06-01",
    tags: ["Embodiment", "Power"],
    showcase: true,
    complete: true
  },
  {
    id: "locus-delicti",
    title: "Locus Delicti",
    description: "Would you wear a killer's cardigan?",
    publishdate: "2010-08-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Love", "Noir"],
    complete: true
  },
  {
    id: "london",
    title: "London",
    description: "Should he ever speak of home",
    publishdate: "1990-10-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Inheritance", "Rural", "Urban"],
    complete: true
  },
  {
    id: "lost-in-worlds",
    title: "Lost in Worlds",
    description: "To you it might look like a damp patch on the wall",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Family", "Power"],
    complete: true
  },
  {
    id: "love-lies-suspended-in-the-poets-chest",
    title: "Love lies suspended in the poet's chest",
    description: "Never will you know how hard I love you",
    publishdate: "2025-06-01",
    statusText: "After 'El amor duerme en el pecho del poeta' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "lovers",
    title: "Lovers",
    description: "Your habits are a comfort. Tonight, Tuesday",
    publishdate: "2001-03-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family"],
    audiofile: "/audio/lovers",
    videofile: "/video/lovers.mp4",
    complete: true
  },
  {
    id: "lucy-plays-with-her-friends",
    title: "Lucy Plays with her Friends",
    description: "She lines them up in rows",
    publishdate: "2006-04-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Noir", "Outsider", "Sex"],
    complete: true
  },
  {
    id: "lych-woman",
    title: "Lych Woman",
    description: "They hoist old Grandad Clegg",
    publishdate: "2009-01-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Eulogy", "Outsider", "Rural"],
    showcase: true,
    complete: true
  },
  {
    id: "mad-mary",
    title: "Mad Mary",
    description: "She plucks history from the soil",
    publishdate: "2006-04-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Communication", "Outsider"],
    complete: true
  },
  {
    id: "madchen",
    title: "Mädchen",
    description: "She is, above all, a drama of curves",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Culture", "Ekphrasis", "Inheritance", "Object"],
    showcase: true,
    complete: true
  },
  {
    id: "maggots",
    title: "Maggots",
    description: "That doctor told me Frank's got maggots in his arse, Dot!",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'The Story Portraits'",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "magpies",
    title: "Magpies",
    description: "It's the way they eye you",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Light", "Noir", "Performance", "Urban"],
    showcase: true,
    complete: true
  },
  {
    id: "mandarins",
    title: "Mandarins",
    description: "It takes a squint to glimpse him",
    publishdate: "2010-09-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Communication", "Inheritance", "Office"],
    complete: true
  },
  {
    id: "manhattan-flower",
    title: "Manhattan Flower",
    description: "My tall dahlia. Scythed",
    publishdate: "2001-11-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Eulogy", "Power", "Violence", "Voyeur"],
    showcase: true,
    complete: true
  },
  {
    id: "march-tease",
    title: "March Tease",
    description: "This year the world around",
    publishdate: "2007-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Wonder"],
    complete: true
  },
  {
    id: "mechanical-me",
    title: "Mechanical Me",
    description: "I am no golem. The words",
    publishdate: "2026-11-01",
    tags: ["2026", "Culture", "Machine"],
    complete: true
  },
  {
    id: "memento",
    title: "Memento",
    description: "Mausoleums irk me. Pyramids on the horizon struck",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family", "Power"],
    complete: true
  },
  {
    id: "menses",
    title: "Menses",
    description: "A new year: my goodwill drains away with the dregs",
    publishdate: "1993-05-01",
    statusText: "Published in Magma 2 (June 1994)\nIncluded in the collection 'Play Time'",
    tags: ["Office", "Other-published", "Performance", "Sex", "Urban"],
    complete: true
  },
  {
    id: "midnap",
    title: "Midnap",
    description: "Be warned, I keep this dreamhouse",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Love", "Surreal"],
    complete: true
  },
  {
    id: "milestone",
    title: "Milestone",
    description: "I come home from school to find the party",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Performance", "Wonder"],
    complete: true
  },
  {
    id: "model",
    title: "Model",
    description: "Do you know me?",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Machine", "Performance"],
    showcase: true,
    complete: true
  },
  {
    id: "monkey-knows-all",
    title: "Monkey Knows All",
    description: "Somewhere light-less he shakes a page",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Culture", "Surreal"],
    complete: true
  },
  {
    id: "moon",
    title: "Moon",
    description: "You share a little secret with me, a monstrous",
    publishdate: "2001-04-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Performance", "Rural"],
    audiofile: "/audio/moon",
    complete: true
  },
  {
    id: "morning-walk",
    title: "Morning Walk",
    description: "Norman, Saxon, Viking, Roman: divide the kids",
    publishdate: "2026-12-01",
    tags: ["2026", "Inheritance", "Power", "Rural"],
    complete: true
  },
  {
    id: "morsels",
    title: "Morsels",
    description: "When I fed you I set you three courses",
    publishdate: "2006-03-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Performance"],
    complete: true
  },
  {
    id: "muse-inc",
    title: "Muse Inc",
    description: "Hello? Is that the strophe support hotline?",
    publishdate: "2026-11-01",
    tags: ["2026", "Culture", "Eulogy", "Power", "Surreal"],
    complete: true
  },
  {
    id: "mutatio-est-res",
    title: "Mutatio Est Res",
    description: "What if this grief is my pupa?",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "my-mate-ben",
    title: "My Mate Ben",
    description: "So there's this bloke I know. Well, I say I know him",
    publishdate: "2026-08-01",
    tags: ["2026", "Yarn"],
    complete: true
  },
  {
    id: "names",
    title: "Names",
    description: "This space is nice, bright and roomy",
    publishdate: "2025-11-01",
    tags: ["2026", "Family", "Yarn"],
    complete: true
  },
  {
    id: "nigel",
    title: "Nigel",
    description: "You snatched me back in ninety three",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Love"],
    complete: true
  },
  {
    id: "nocturne",
    title: "Nocturne",
    description: "I wish for rain",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Noir", "Urban", "Yarn"],
    complete: true
  },
  {
    id: "not-a-good-fit",
    title: "Not a Good Fit",
    description: "Our cozy office echoes more today",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Office", "Power"],
    showcase: true,
    complete: true
  },
  {
    id: "not-a-nice-person",
    title: "Not a nice person",
    description: "I have a Box of Hugs. It came with a card",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Performance"],
    complete: true
  },
  {
    id: "not-a-poem",
    title: "Not a poém",
    description: "Dear Mum. I have tried to write this poém",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family"],
    complete: true
  },
  {
    id: "nothing-much",
    title: "Nothing Much",
    description: "Look how quiet the room is: a cat",
    publishdate: "2006-06-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love"],
    complete: true
  },
  {
    id: "novel",
    title: "Novel",
    description: "The last word typed, I thank",
    publishdate: "2010-08-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Culture", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "now-we-are-all-grown-older",
    title: "Now we are all grown older",
    description: "I never witnessed the moment",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family", "Performance"],
    complete: true
  },
  {
    id: "october",
    title: "October",
    description: "I thought of writing two poems, today",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Light"],
    complete: true
  },
  {
    id: "oistins-on-friday",
    title: "Oistins on Friday",
    description: "Fish scales blue as chop sea",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Voyeur"],
    complete: true
  },
  {
    id: "of-the-fractured-god",
    title: "Of the Fractured God who loves us still",
    description: "Beyond love and thought, know this",
    publishdate: "2025-06-01",
    tags: ["Faith", "Yarn"],
    complete: true
  },
  {
    id: "on-the-front-door-line",
    title: "On the Front (Door) Line: v2010",
    description: "They start already, a !crack! as chrome",
    publishdate: "2025-06-01",
    tags: ["Communication", "Power"],
    complete: true
  },
  {
    id: "on-the-radio",
    title: "On the radio",
    description: "Hearing the song on the radio made her do it",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'The Story Portraits'",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "on-the-wounds-of-love",
    title: "On the wounds of love",
    description: "This searchlight beam, this fire that sears and eats",
    publishdate: "2025-06-01",
    statusText: "After 'Llagas de amor' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "one-night",
    title: "One Night",
    description: "The room was poor and filthy",
    publishdate: "2025-11-01",
    statusText: "After 'Μια Νύχτα' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "one-thursday-at-half-three",
    title: "One Thursday at Half Three",
    description: "Who watches me? Can that be you?",
    publishdate: "2026-09-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "nonsense",
    title: "Onas 28 Berk",
    description: "I crost a manch at sefan dibes",
    publishdate: "2025-06-01",
    tags: ["Light"],
    complete: true
  },
  {
    id: "painting",
    title: "Painting",
    description: "Walls are not blank. They soak in lives, each pore",
    publishdate: "2009-04-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Inheritance", "Love"],
    showcase: true,
    complete: true
  },
  {
    id: "paradise",
    title: "Paradise",
    description: "An exile in paradise",
    publishdate: "1992-08-01",
    statusText: "Included in the collection 'PaleoRik'\nIncluded in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Outsider", "Performance", "Power", "Violence", "Voyeur"],
    complete: true
  },
  {
    id: "party",
    title: "Party",
    description: "Said the man to the key",
    publishdate: "2025-06-01",
    tags: ["Light"],
    complete: true
  },
  {
    id: "party-political-fortune-cookies",
    title: "Party Political Fortune Cookies",
    description: "Labour: a mass of sweat",
    publishdate: "2025-06-01",
    tags: ["Communication", "Performance", "Power"],
    complete: true
  },
  {
    id: "pause",
    title: "Pause",
    description: "I'm sitting on a bench that looks over the canal",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "performing-for-art",
    title: "Performing for art",
    description: "I was thinking of writing an erasure poem",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "perhaps",
    title: "Perhaps",
    description: "The desk sits square on the side of the room",
    publishdate: "1992-01-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Ekphrasis", "Outsider", "Surreal"],
    complete: true
  },
  {
    id: "place-no-place",
    title: "Place no Place",
    description: "He set his nest in this city of dramas",
    publishdate: "2026-12-01",
    tags: ["2026", "Performance", "Rural", "Urban"],
    complete: true
  },
  {
    id: "planning-the-discussion-i-probably",
    title: "Planning the discussion I probably won't have with my therapist",
    description: "Fifty days between my brother's birthday",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Inheritance", "Performance"],
    complete: true
  },
  {
    id: "play-australias-water-rats",
    title: "Play Australia's Water Rats Learned to Kill",
    description: "So let's circle back",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Family", "Graphic-poems", "Machine"],
    complete: true
  },
  {
    id: "playing-truant",
    title: "Playing Truant",
    description: "I order the cloud: stop. To billow cold rain",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Family", "Power"],
    complete: true
  },
  {
    id: "plus",
    title: "Plus",
    description: "Today I tested positive",
    publishdate: "2009-04-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Embodiment", "Violence"],
    complete: true
  },
  {
    id: "politics",
    title: "Politics",
    description: "It's not often the corpse doesn't turn up",
    publishdate: "2026-10-01",
    tags: ["2026", "Family", "Performance"],
    complete: true
  },
  {
    id: "poppie",
    title: "Poppie",
    description: "Within the clutter, a clay cat",
    publishdate: "2025-06-01",
    tags: ["Communication", "Family", "Object"],
    complete: true
  },
  {
    id: "poppy",
    title: "Poppy",
    description: "They say: we must remember!",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Ekphrasis", "Object", "Performance", "Power"],
    complete: true
  },
  {
    id: "portsmouth-thoughts",
    title: "Portsmouth Thoughts",
    description: "With the marksman's lead threaded",
    publishdate: "2009-02-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Eulogy", "Inheritance"],
    showcase: true,
    complete: true
  },
  {
    id: "post-murder",
    title: "Post-murder",
    description: "I adore this stinking city. So many ways",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Noir", "Surreal", "Violence"],
    complete: true
  },
  {
    id: "postcard",
    title: "Postcard",
    description: "Molyvos must be",
    publishdate: "1999-10-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Communication", "Voyeur"],
    complete: true
  },
  {
    id: "poverty",
    title: "Poverty",
    description: "I want to write of iced desolations",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'\nIncluded in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Culture", "Performance"],
    complete: true
  },
  {
    id: "prep-asto-thero-like",
    title: "Prep Asto Thero Like",
    description: "So I asked the model, yo moddie, why do I sleep so no much?",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Machine"],
    complete: true
  },
  {
    id: "priestess",
    title: "Priestess",
    description: "A friend of the family had a donkey",
    publishdate: "2000-11-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Rural"],
    audiofile: "/audio/priestess",
    videofile: "/video/priestess.mp4",
    complete: true
  },
  {
    id: "priss",
    title: "Priss",
    description: "A shadow has stalked from the room,",
    publishdate: "2000-04-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Cat", "Eulogy"],
    complete: true
  },
  {
    id: "prophets",
    title: "Prophets",
    description: "Her pivot is her globe",
    publishdate: "2009-04-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Communication", "Embodiment"],
    complete: true
  },
  {
    id: "prosopagnosia",
    title: "Prosopagnosia",
    description: "On good days all I see are mouths. Some pout",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Ekphrasis", "Embodiment", "Outsider", "Surreal"],
    complete: true
  },
  {
    id: "prowler",
    title: "Prowler",
    description: "I see you! I have no clue why you stand",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Performance", "Sex"],
    complete: true
  },
  {
    id: "puppy-love",
    title: "Puppy Love",
    description: "When I heard that song on the radio",
    publishdate: "2007-04-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Performance"],
    complete: true
  },
  {
    id: "rachel-the-ewe-seeks-her-lambs",
    title: "The Ewe Seeks Her Lambs",
    description: "She has the prim hips of one",
    publishdate: "2025-06-01",
    tags: ["Noir", "Surreal"],
    complete: false
  },
  {
    id: "raft",
    title: "Raft",
    description: "Knock, knock! No wind, no cloud",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Family", "Surreal"],
    complete: true
  },
  {
    id: "rain-in-venice",
    title: "Rain in Venice",
    description: "We find her hidden from invaders beyond a tight arched alley",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Love", "Voyeur"],
    complete: true
  },
  {
    id: "rainbow-fukyus",
    title: "Rainbow Fukyus",
    description: "Red for the surge of",
    publishdate: "2025-07-01",
    tags: ["Love", "Sex"],
    complete: true
  },
  {
    id: "rapture-v2",
    title: "Rapture v2",
    description: "One day I woke and the world was stacked",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Machine"],
    showcase: true,
    complete: true
  },
  {
    id: "reading-the-runes",
    title: "Reading the runes of my YouTube feed algorithm",
    description: "You are exploring the early",
    publishdate: "2026-10-01",
    tags: ["2026", "Culture", "Light", "Machine"],
    complete: true
  },
  {
    id: "recognise-the-signs",
    title: "Recognise the signs",
    description: "Depression is the still murmur of mist across fields",
    publishdate: "2026-12-01",
    tags: ["2026", "Ekphrasis", "Embodiment", "Outsider"],
    complete: true
  },
  {
    id: "red-cross",
    title: "Red Cross",
    description: "I met you first on the back of a boot boy",
    publishdate: "2015-04-01",
    tags: ["Ekphrasis"],
    complete: false
  },
  {
    id: "reductions",
    title: "Reductions",
    description: "I saw you dead, a smorgasbord",
    publishdate: "2025-06-01",
    tags: ["Communication", "Love"],
    complete: true
  },
  {
    id: "refurbishment",
    title: "Refurbishment",
    description: "I took a chisel and hammer to the shapes",
    publishdate: "2026-09-01",
    tags: ["2026", "Culture", "Inheritance", "Light"],
    complete: true
  },
  {
    id: "regents-canal",
    title: "Regent's Canal",
    description: "Dogs walking their owners",
    publishdate: "2025-06-01",
    tags: ["Urban", "Voyeur"],
    showcase: true,
    complete: true
  },
  {
    id: "relativity",
    title: "Relativity",
    description: "Today I am left in bed, my head tethered",
    publishdate: "1995-11-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Eulogy"],
    complete: true
  },
  {
    id: "release",
    title: "Release",
    description: "What does it even mean, to die?",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "renewal",
    title: "Renewal",
    description: "We severed the band together, took a saw",
    publishdate: "2007-04-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Object"],
    showcase: true,
    complete: true
  },
  {
    id: "respect",
    title: "Respect",
    description: "It's strange how our fingers",
    publishdate: "2006-06-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Communication", "Love", "Performance"],
    complete: true
  },
  {
    id: "restarts",
    title: "Restarts",
    description: "I was hooked by a thought, just now: I don't need",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "resurrection",
    title: "Resurrection",
    description: "I see a bone of still-furled crocus, brave",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Urban", "Wonder"],
    complete: true
  },
  {
    id: "reverie-inc",
    title: "Reverie Inc.",
    description: "We've assembled a new dream for you",
    publishdate: "2009-04-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Culture", "Machine", "Noir", "Power"],
    showcase: true,
    complete: true
  },
  {
    id: "riot",
    title: "Riot",
    description: "The savageness takes me as I step through the door",
    publishdate: "1996-01-01",
    tags: ["Office", "Urban"],
    complete: false
  },
  {
    id: "rita",
    title: "Rita",
    description: "We gather like clotting scrapes, a clutter",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Eulogy", "Outsider", "Performance", "Urban"],
    showcase: true,
    complete: true
  },
  {
    id: "rituals",
    title: "Rituals",
    description: "Autumn would bring us rituals to school",
    publishdate: "1990-10-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Inheritance", "Performance", "Power", "Rural"],
    complete: true
  },
  {
    id: "roadkill",
    title: "Roadkill",
    description: "Carhorns on Christmas Eve: a feather slaps the road",
    publishdate: "2003-04-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Eulogy", "Faith", "Outsider", "Power", "Urban", "Violence"],
    complete: true
  },
  {
    id: "rogues",
    title: "Rogues",
    description: "A grift of sunshine teases bulbs to bloom",
    publishdate: "2006-06-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Inheritance", "Performance", "Urban"],
    showcase: true,
    complete: true
  },
  {
    id: "routine",
    title: "Routine",
    description: "I was wondering what was missing",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Family", "Light"],
    complete: true
  },
  {
    id: "rush-hour",
    title: "Rush Hour",
    description: "A surl of girls at bicker, their satchels",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Communication", "Office", "Urban"],
    complete: true
  },
  {
    id: "safe",
    title: "Safe",
    description: "You walked in my footsteps, once in time",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Love", "Rural"],
    complete: true
  },
  {
    id: "saturday",
    title: "Saturday",
    description: "Great sails across the garden, a billow",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Rural"],
    complete: true
  },
  {
    id: "saudade-unlocked",
    title: "Saudade: Unlocked",
    description: "It's more than a trenchcoat and a bottle",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Family", "Noir"],
    complete: true
  },
  {
    id: "scared",
    title: "Scared",
    description: "When the angels came to take the world",
    publishdate: "1992-03-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Eulogy", "Family"],
    showcase: true,
    complete: true
  },
  {
    id: "search",
    title: "Search",
    description: "I only search for him at the weekend",
    publishdate: "1991-10-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Sex", "Surreal"],
    complete: true
  },
  {
    id: "second-equinox",
    title: "Second Equinox",
    description: "I would bargain with death, I tell her. She wears",
    publishdate: "2026-09-01",
    tags: ["2026", "Family", "Surreal", "Wonder"],
    complete: true
  },
  {
    id: "second-sin",
    title: "Second Sin",
    description: "He brings a harsh heat into the room",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Noir", "Surreal"],
    complete: true
  },
  {
    id: "secret-voice-of-dark-held-love-you",
    title: "Secret voice of dark-held love, you!",
    description: "You, there! Secret voice of dark-held love!",
    publishdate: "2025-06-01",
    statusText: "After '¡Ay voz secreta del amor oscuro!' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "seduction",
    title: "Seduction",
    description: "Can you hear the dogs?",
    publishdate: "2025-06-01",
    tags: ["Embodiment", "Sex"],
    complete: true
  },
  {
    id: "semi-detached",
    title: "Semi-detached",
    description: "I fret about next door. There's noises",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Outsider"],
    complete: true
  },
  {
    id: "serving-the-muse",
    title: "Serving the Muse",
    description: "I chose to dine at A's establishment",
    publishdate: "2005-12-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Culture", "Performance", "Power"],
    complete: true
  },
  {
    id: "7-a-prickle-of-new-berries",
    title: "Sevenling (a prickle of new berries)",
    description: "A prickle of new berries where once",
    publishdate: "2025-06-01",
    tags: ["Love"],
    complete: true
  },
  {
    id: "7-as-he-settles-in-his-pot",
    title: "Sevenling (as he settles in his pot)",
    description: "As he settles in his pot his bones",
    publishdate: "2025-06-01",
    tags: ["Eulogy"],
    complete: true
  },
  {
    id: "7-so-the-devils-own-cur",
    title: "Sevenling (so the Devil's own cur)",
    description: "So the Devil's own cur must hang, his command chain",
    publishdate: "2025-06-01",
    tags: ["Power", "Violence"],
    complete: true
  },
  {
    id: "7-there-are-no-rules",
    title: "Sevenling (there are no rules)",
    description: "There are no rules for those who wait",
    publishdate: "2006-06-01",
    tags: ["Surreal"],
    complete: false
  },
  {
    id: "she-forgets-and-remembers",
    title: "She Forgets and Remembers by Touch",
    description: "She hums for Jesus as she cleans",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Faith", "Outsider", "Sex"],
    complete: true
  },
  {
    id: "she-loved-horses",
    title: "She Loved Horses",
    description: "Death: a strange season, a storm",
    publishdate: "2026-09-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "shoes-in-the-charity-shop",
    title: "Shoes in the Charity Shop",
    description: "Like a stack of footfalls they pile in tangles",
    publishdate: "2025-06-01",
    tags: ["Eulogy", "Object"],
    showcase: true,
    complete: true
  },
  {
    id: "shoot",
    title: "Shoot",
    description: "It's a time lapse, this hand. Watch how",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "shot",
    title: "Shot",
    description: "The fox is shot",
    publishdate: "1993-07-01",
    statusText: "Published in Magma 1 (March 1994)\nIncluded in the collection 'Play Time'",
    tags: ["Other-published", "Power", "Urban", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "showman",
    title: "Showman",
    description: "I am wonderstruck by the way",
    publishdate: "2000-10-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family"],
    audiofile: "/audio/showman",
    videofile: "/video/showman.mp4",
    complete: true
  },
  {
    id: "sic-transit-gloria-mundi",
    title: "Sic transit gloria mundi",
    description: "Glorious is the cat who's caught",
    publishdate: "2025-07-01",
    tags: ["Cat"],
    complete: true
  },
  {
    id: "sirens",
    title: "Sirens",
    description: "There is a deep-sea Jesus who once hammered",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Faith", "Sex"],
    showcase: true,
    complete: true
  },
  {
    id: "slap-stick",
    title: "Slap Stick",
    description: "Imagine a copse of clown-trees",
    publishdate: "2007-12-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Surreal"],
    complete: true
  },
  {
    id: "sniper",
    title: "Sniper",
    description: "Focus just here - I'll frame you in the street",
    publishdate: "2003-07-01",
    statusText: "Included in the collection 'From Each Skull, A Story'\nIncluded in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Power", "Violence"],
    complete: true
  },
  {
    id: "some-pleasantries-to-start",
    title: "Some pleasantries to start",
    description: "If I may, I'll not shake your hand",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family"],
    complete: true
  },
  {
    id: "something-watches",
    title: "Something Watches",
    description: "Something watches. The woods are silent",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Noir", "Rural", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "somewhen-along-a-hellenic-road",
    title: "Somewhen along a Hellenic road",
    description: "I ask Diogenes: is it enough",
    publishdate: "2026-10-01",
    tags: ["2026", "Power", "Surreal"],
    complete: true
  },
  {
    id: "spiralling",
    title: "Spiralling",
    description: "This September and midway done with it",
    publishdate: "2026-09-01",
    tags: ["2026", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "spring-fling",
    title: "Spring Fling",
    description: "We first furled as brown trees blushed pink",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Performance", "Sex"],
    showcase: true,
    complete: true
  },
  {
    id: "spring-haiku",
    title: "Spring Haiku",
    description: "The arch of the branch",
    publishdate: "2025-06-01",
    tags: ["Rural", "Urban"],
    complete: true
  },
  {
    id: "spring-in-the-lower-lea-valley",
    title: "Spring in the Lower Lea Valley",
    description: "From tilled earths grow strange plants",
    publishdate: "2025-06-01",
    tags: ["Machine", "Olympic", "Urban"],
    complete: true
  },
  {
    id: "spudding",
    title: "Spudding",
    description: "Rain, this morning, enough to turn sods",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Power", "Rural"],
    complete: true
  },
  {
    id: "stanley-in-moonlight",
    title: "Stanley in Moonlight",
    description: "He lopes slow-motioned, each foot-stride",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Embodiment", "Inheritance", "Power", "Voyeur"],
    showcase: true,
    complete: true
  },
  {
    id: "star",
    title: "Star",
    description: "Blackmanstone: your first home, a tumbled house",
    publishdate: "2001-04-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Inheritance", "Rural"],
    audiofile: "/audio/star",
    showcase: true,
    complete: true
  },
  {
    id: "stars-on-the-water",
    title: "Stars on the Water",
    description: "The pool is a portrait: it captures the sky",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Noir", "Rural"],
    complete: true
  },
  {
    id: "stood-outside-the-office",
    title: "Stood outside the office, smoking",
    description: "Winter spit taps on my skull",
    publishdate: "2007-01-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Office", "Urban"],
    complete: true
  },
  {
    id: "streetlamp-theatre",
    title: "Streetlamp Theatre",
    description: "Maggie stands tall tonight",
    publishdate: "2009-04-01",
    statusText: "Published in Shit Creek Review Issue 15 (December 2011)\nIncluded in the collection 'End Time'",
    tags: ["Noir", "Other-published", "Outsider", "Performance", "Urban", "Violence", "Voyeur"],
    showcase: true,
    complete: true
  },
  {
    id: "strength",
    title: "Strength",
    description: "Evening arrives with a clear sky and a hard frost",
    publishdate: "2001-01-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Inheritance"],
    audiofile: "/audio/strength",
    videofile: "/video/strength.mp4",
    showcase: true,
    complete: true
  },
  {
    id: "summersex",
    title: "Summersex",
    description: "We step barefoot across the still-wet humps",
    publishdate: "2007-06-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Rural", "Sex"],
    complete: true
  },
  {
    id: "sun",
    title: "Sun",
    description: "You made me in the end. You found",
    publishdate: "2001-05-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Communication", "Family", "Inheritance"],
    audiofile: "/audio/sun",
    complete: true
  },
  {
    id: "surprise",
    title: "Surprise!",
    description: "You boxed me back in ninety three",
    publishdate: "2025-06-01",
    statusText: "",
    tags: ["Love"],
    complete: true
  },
  {
    id: "sustainability",
    title: "Sustainability",
    description: "I wake, dead. Five foot six",
    publishdate: "1999-07-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Surreal"],
    complete: true
  },
  {
    id: "sweetness",
    title: "Sweetness",
    description: "It starts with a touch, a kiss, a sinew stroke",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Embodiment", "Power", "Violence"],
    complete: true
  },
  {
    id: "synthetic-rik-a-prompt",
    title: "Synthetic Rik: A Prompt",
    description: "These words contain zero me",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Machine", "Wonder"],
    complete: true
  },
  {
    id: "take-this-man",
    title: "Take this Man",
    description: "I married you on a couch in Clerkenwell",
    publishdate: "2007-01-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love"],
    showcase: true,
    complete: true
  },
  {
    id: "tally",
    title: "Tally",
    description: "While the online tests",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family", "Performance"],
    complete: true
  },
  {
    id: "tamarisk",
    title: "Tamarisk",
    description: "A feather of boughs, sweet as dawnlight",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Ekphrasis", "Object"],
    complete: true
  },
  {
    id: "team-spirit",
    title: "Team Spirit",
    description: "Half ten ay em: I am surrounded",
    publishdate: "1990-10-01",
    tags: ["Office"],
    complete: false
  },
  {
    id: "temperance",
    title: "Temperance",
    description: "Winter Sundays are the best time. I rise",
    publishdate: "2001-03-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family"],
    audiofile: "/audio/temperance",
    complete: true
  },
  {
    id: "template",
    title: "Template",
    description: "My mom, [comfortable first name, ethnically appropriate to the target audience]",
    publishdate: "2025-12-01",
    tags: ["Communication", "Culture", "Machine", "Performance"],
    complete: true
  },
  {
    id: "terror",
    title: "Terror",
    description: "It all starts with the word 'terror'",
    statusText: "Included in the collection 'Rik's Army Career'",
    publishdate: "2025-06-01",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "testament",
    title: "Testament",
    description: "I have attended too many funerals this year",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Performance"],
    complete: true
  },
  {
    id: "thanksgiving",
    title: "Thanksgiving",
    description: "They've concluded that televised epic that traced",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Eulogy", "Performance"],
    complete: true
  },
  {
    id: "that-time-i-watched",
    title: "That time I watched one YouTube video too many",
    description: "Why would God strangle two tigers?",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family", "Surreal"],
    complete: true
  },
  {
    id: "the-awaiting-room",
    title: "The Awaiting Room",
    description: "Beyond time, my space glows red",
    publishdate: "2026-11-01",
    tags: ["2026", "Culture", "Surreal"],
    complete: true
  },
  {
    id: "the-cake",
    title: "The Cake",
    description: "Simnel, it breaks our Lenten fast",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Communication", "Family", "Inheritance"],
    showcase: true,
    complete: true
  },
  {
    id: "the-call",
    title: "The Call",
    description: "Light a candle and watch it flame",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Faith", "Family", "Noir"],
    complete: true
  },
  {
    id: "the-cartographers",
    title: "The Cartographers",
    description: "You promise me treasure, offer",
    publishdate: "2006-03-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Embodiment", "Love"],
    complete: true
  },
  {
    id: "the-case-of-the-man-who-was-dead",
    title: "The Case of the Man who was Dead",
    description: "Come, she says. I'll show you",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Faith", "Noir", "Surreal"],
    complete: true
  },
  {
    id: "the-chant-of-summoning",
    title: "The Chant of Summoning",
    description: "Each step I take moves me from night to day",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Noir", "Rural"],
    complete: true
  },
  {
    id: "the-charity-collector",
    title: "The Charity Collector",
    description: "She stands in the wind with a tin in her mittens",
    publishdate: "2005-01-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Communication", "Performance", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "the-city",
    title: "The City",
    description: "You said: I will go to another land, another sea",
    publishdate: "2025-11-01",
    statusText: "After 'Κεριά' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-comfort-of-the-wallow",
    title: "The comfort of the wallow",
    description: "When I last edited me, I suffered",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Embodiment"],
    complete: true
  },
  {
    id: "the-cross-on-the-wall",
    title: "The Cross on the Wall",
    description: "The knots in this recall are a bramble",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "the-dangerous-ones",
    title: "The Dangerous Ones",
    description: "Said Myrtías (a student from Syria",
    publishdate: "2025-11-01",
    statusText: "After 'Τα επικίνδυνα' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-darkest-hour-is-not-before-the-dawn",
    title: "The darkest hour is not before the dawn",
    description: "The watchers are guarding the shore",
    publishdate: "2026-12-01",
    tags: ["2026", "Eulogy", "Inheritance", "Rural"],
    complete: true
  },
  {
    id: "the-digger",
    title: "The Digger",
    description: "I was on the losing end of three hands",
    publishdate: "2011-03-01",
    statusText: "Published in The Chimaera Issue 8 (July 2011)\nIncluded in the collection 'End Time'",
    tags: ["Noir", "Other-published"],
    showcase: true,
    complete: true
  },
  {
    id: "the-dinner-party",
    title: "The Dinner Party",
    description: "In this dream I convene my familiar ghosts",
    publishdate: "2026-10-01",
    tags: ["2026", "Family", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "the-dogs",
    title: "The Dogs",
    description: "Where are you now? In a safe place",
    publishdate: "2026-08-01",
    tags: ["2026", "Yarn", "Noir"],
    complete: true
  },
  {
    id: "the-end",
    title: "The End",
    description: "For every turn of the wheel",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Eulogy", "Power"],
    complete: true
  },
  {
    id: "the-fire-and-the-ice",
    title: "The Fire and the Ice",
    description: "Some nights I daydream of a life beyond the City",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Noir", "Yarn"],
    complete: true
  },
  {
    id: "the-first-step",
    title: "The First Step",
    description: "Young Eumenes was complaining",
    publishdate: "2025-11-01",
    statusText: "After 'Το Πρώτο Σκαλί' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-glamour-through-the-flame",
    title: "The Glamour through the Flame",
    description: "Look at the stag! He leaps at the trees",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Noir", "Rural", "Surreal"],
    complete: true
  },
  {
    id: "the-helm",
    title: "The Helm",
    description: "I dare not stare - those dark sockets demand",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Ekphrasis", "Object", "Performance"],
    complete: true
  },
  {
    id: "the-hidden-things",
    title: "The Hidden Things",
    description: "From all that I've done, from what I have said",
    publishdate: "2025-11-01",
    statusText: "After 'Κρυμμένα' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-hunter",
    title: "The Hunter",
    description: "So have I caught any? It's a bit of a strange question",
    statusText: "Included in the collection 'The Story Portraits'",
    publishdate: "2025-06-01",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "the-intelligent-designer",
    title: "The Intelligent Designer",
    description: "It starts as a web of dimensions rolled",
    publishdate: "2005-09-01",
    tags: ["Faith"],
    showcase: true,
    complete: true
  },
  {
    id: "the-it-of-it",
    title: "The It of It",
    description: "A river in flood, fast and deep and yet still – the base",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Communication", "Love", "Wonder"],
    showcase: true,
    complete: true
  },
  {
    id: "the-job",
    title: "The Job",
    description: "Nine strikes chime the length of the hall",
    publishdate: "2025-07-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Cat"],
    complete: true
  },
  {
    id: "the-knife",
    title: "The Knife",
    description: "She's messed me up, again: my shiny blade",
    publishdate: "2006-08-01",
    statusText: "Included in the collection 'From Each Skull, A Story'\nIncluded in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Communication", "Noir", "Object", "Violence"],
    complete: true
  },
  {
    id: "the-lammas-sun-has-gone",
    title: "The Lammas sun has gone",
    description: "Beyond the glassed face, fish",
    publishdate: "2007-09-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Sex"],
    complete: true
  },
  {
    id: "the-last-breath-is-the-first",
    title: "The Last Breath is the First Breath",
    description: "It's been a heavy year, my love",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Communication", "Faith", "Love"],
    showcase: true,
    complete: true
  },
  {
    id: "the-long-draft",
    title: "The Long Draft",
    description: "Did you hear",
    publishdate: "2010-09-01",
    tags: ["Faith", "Graphic-poems", "Machine"],
    complete: false
  },
  {
    id: "the-meal",
    title: "The Meal",
    description: "It's all in the timing beyond knowing the skill",
    publishdate: "2026-11-01",
    tags: ["2026", "Culture", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "the-micro-mule",
    title: "The Micro Mule",
    description: "There must be laws against this sort",
    publishdate: "2005-08-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Light", "Object", "Surreal"],
    showcase: true,
    complete: true
  },
  {
    id: "the-model-trader",
    title: "The Model Trader",
    description: "Today I have two heads",
    publishdate: "2026-10-01",
    tags: ["2026", "Culture", "Surreal"],
    complete: true
  },
  {
    id: "the-momentary-meanings-of-hugh",
    title: "The Momentary Meanings of Hugh",
    description: "He knows the mirror lies",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Outsider"],
    complete: true
  },
  {
    id: "the-new-lodger",
    title: "The new lodger",
    description: "A rat scrapes in the heat",
    publishdate: "2026-12-01",
    tags: ["2026", "Noir", "Urban"],
    complete: true
  },
  {
    id: "the-night-sky-offers-a-gift",
    title: "The night sky offers a gift",
    description: "In the window she sees clouds",
    publishdate: "2025-07-01",
    tags: ["Eulogy", "Family", "Inheritance", "Outsider"],
    complete: true
  },
  {
    id: "the-obligatory-az-poem",
    title: "The Obligatory AZ Poem",
    description: "April blossom comes",
    publishdate: "2025-06-01",
    tags: ["Culture", "Light"],
    complete: true
  },
  {
    id: "the-office-as-a-form",
    title: "The Office as a Form of Inspiration",
    description: "These angularities that pin me in",
    publishdate: "2005-07-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Machine", "Office"],
    complete: true
  },
  {
    id: "the-one",
    title: "The One",
    description: "There are many different ways to be a man",
    publishdate: "2019-01-01",
    statusText: "Included in the collection To 'More Love Poems Innit'",
    tags: ["Love"],
    showcase: true,
    complete: true
  },
  {
    id: "the-person-you-are-calling",
    title: "The person you are calling",
    description: "I grate at how tech moves the frontier",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Eulogy", "Machine"],
    complete: true
  },
  {
    id: "the-place-maker",
    title: "The Place Maker",
    description: "I met Mother Drum when she came for beer",
    publishdate: "2006-04-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Communication", "Performance", "Rural"],
    complete: true
  },
  {
    id: "the-poet-asks-his-love-about",
    title: "The poet asks his love about the «Enchanted City» of Cuenca",
    description: "You liked the city that by drop on drop",
    publishdate: "2025-06-01",
    statusText: "After 'El poeta pregunta a su amor por la «Ciudad Encantada» de Cuenca' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-poet-says-to-the-truth",
    title: "The poet says to the truth",
    description: "I want to weep my heart-wrecks: I say this",
    publishdate: "2025-06-01",
    statusText: "After 'El poeta dice la verdad' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-poet-speaks-on-the-phone",
    title: "The poet speaks on the phone to love",
    description: "Your voice, it watered dunes within my chest",
    publishdate: "2025-06-01",
    statusText: "After 'El poeta habla por teléfono con el amor' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-practicalities-of-hate",
    title: "The Practicalities of Hate",
    description: "It has been eight days since the fact",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Performance", "Power", "Violence"],
    complete: true
  },
  {
    id: "the-price-and-yes-worth",
    title: "The Price and yes Worth of Excavation",
    description: "The folks who keep plenty have much to give",
    publishdate: "2026-12-01",
    tags: ["2026", "Culture", "Family", "Surreal"],
    complete: true
  },
  {
    id: "the-procrastinator",
    title: "The Procrastinator",
    description: "My verse",
    publishdate: "2025-06-01",
    tags: ["Graphic-poems", "Light", "Sex"],
    complete: true
  },
  {
    id: "the-production-line",
    title: "The Production Line",
    description: "Within the workshop",
    publishdate: "2025-06-01",
    tags: ["Culture"],
    showcase: true,
    complete: true
  },
  {
    id: "the-salvationist",
    title: "The Salvationist",
    description: "She sits in stockings and sensible Christian",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Inheritance", "Performance"],
    complete: true
  },
  {
    id: "the-seer",
    title: "The Seer",
    description: "Beyond the dock, a shamble of shacks",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Faith", "Noir", "Urban"],
    complete: true
  },
  {
    id: "the-shoppers-choice",
    title: "The Shopper's Choice",
    description: "My weighted basket",
    publishdate: "2010-04-01",
    tags: ["Power"],
    complete: true
  },
  {
    id: "the-song-of-the-ever-man",
    title: "The Song of the Ever Man",
    description: "I do not want to live forever. Days",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Love", "Outsider"],
    complete: true
  },
  {
    id: "the-tiger-hunts",
    title: "The Tiger Hunts",
    description: "She walks the sods and the soils of the Marsh",
    publishdate: "2012-07-01",
    statusText: "From 'Snowdrop - a story in verse'",
    tags: ["Cat", "Noir", "Rural", "Surreal", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "the-wall",
    title: "The Wall",
    description: "Behind the fence, a scurry of screams",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Rural"],
    complete: true
  },
  {
    id: "the-warrior",
    title: "The Warrior",
    description: "There is no chill to the mists that lap",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'End Time'",
    tags: ["Faith", "Noir", "Urban", "Violence"],
    complete: true
  },
  {
    id: "the-well",
    title: "The Well",
    description: "It is as if it has no floor",
    publishdate: "1990-07-01",
    tags: ["Ekphrasis", "Faith", "Rural"],
    complete: true
  },
  {
    id: "the-windows",
    title: "The Windows",
    description: "In this dark apartment, where I pass",
    publishdate: "2025-11-01",
    statusText: "After 'Τα παράθυρα' by Constantine Cavafy",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "the-wound",
    title: "The Wound",
    description: "I came to breath complete and entire, and yet",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Performance", "Violence"],
    complete: true
  },
  {
    id: "they-shift-watermelons",
    title: "They shift watermelons",
    description: "Moscow is jam-packed with watermelons",
    publishdate: "2025-05-01",
    statusText: "After 'Торгуют арбузами' by Andrei Voznesensky",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "theyre-not-supposed-to-be-wells",
    title: "They're not supposed to be wells",
    description: "They're supposed to be people. I can see",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Surreal"],
    complete: true
  },
  {
    id: "thing-no-thing",
    title: "Thing No Thing",
    description: "If death is no thing, what of rocks?",
    publishdate: "2026-10-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "things-dads-teach-their-sons",
    title: "Things Dads Teach Their Sons",
    description: "Dad taught my brothers to swim",
    publishdate: "2026-12-01",
    tags: ["2026", "Family", "Performance", "Violence"],
    complete: true
  },
  {
    id: "things-i-love-about-my-bed",
    title: "Things I Love About My Bed",
    description: "The bole of the head post has faces",
    publishdate: "2010-09-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Ekphrasis", "Love", "Object"],
    complete: true
  },
  {
    id: "things-to-do-when-things",
    title: "Things to do when things are the same",
    description: "There's moss on my hook",
    publishdate: "2026-11-01",
    tags: ["2026", "Machine", "Power", "Surreal"],
    complete: true
  },
  {
    id: "thirteen-ways-to-stir-at-grief",
    title: "Thirteen ways to stir at grief",
    description: "If I break the wings",
    publishdate: "2026-10-01",
    tags: ["2026", "Culture", "Family"],
    complete: true
  },
  {
    id: "this-thing-we-share",
    title: "This thing we share is not that thing",
    description: "We were too drunk, that first time, a mix",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Communication", "Eulogy", "Love"],
    complete: true
  },
  {
    id: "thoughts-prayers",
    title: "Thoughts; Prayers",
    description: "Soon, I shall perform grief. Organisers have determined",
    publishdate: "2026-09-01",
    tags: ["2026", "Family", "Office", "Power"],
    complete: true
  },
  {
    id: "three-strophes-to-change",
    title: "Three strophes to change your life forever!",
    description: "Shall I lie to you, today",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Performance"],
    complete: true
  },
  {
    id: "thrice-blind",
    title: "Thrice Blind",
    description: "My mother's house is haunted: they're cold",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Surreal", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "tick",
    title: "Tick",
    description: "We are building men of straw, and sticks",
    publishdate: "2026-12-01",
    tags: ["2026", "Communication", "Rural", "Surreal"],
    complete: true
  },
  {
    id: "to-alan",
    title: "To Alan",
    description: "The cottage is tiny - 'bijou', some would say",
    publishdate: "2027-01-01",
    tags: ["2026", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "to-his-love-the-poet-asks",
    title: "To his love the poet asks: write to me",
    description: "My bowel-nested love, my death in life",
    publishdate: "2025-06-01",
    statusText: "After 'El poeta pide a su amor que le escriba' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "to-my-armchair-therapists",
    title: "To My Armchair Therapists",
    description: "Dear Sirs and Madames, as you desire",
    publishdate: "2026-11-01",
    tags: ["2026", "Culture", "Family", "Light"],
    complete: true
  },
  {
    id: "to-my-simulation",
    title: "To My Simulation",
    description: "I do not know if I truly breathe",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Embodiment", "Machine"],
    complete: true
  },
  {
    id: "to-posterity",
    title: "To Posterity",
    description: "I am not your friend",
    publishdate: "2010-02-01",
    statusText: "Included in the collection 'To Posterity'",
    tags: ["Communication", "Inheritance"],
    showcase: true,
    complete: true
  },
  {
    id: "to-save-the-marriage",
    title: "To save the marriage",
    description: "The gift of a baby can be a fraught concept",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family"],
    complete: true
  },
  {
    id: "to-shirley",
    title: "To Shirley",
    description: "By the time you reached my vexed age",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Family"],
    showcase: true,
    complete: true
  },
  {
    id: "to-the-great-stone",
    title: "To the Great Stone of Mabley Green",
    description: "I do not need to atone, I tell the rock",
    publishdate: "2026-09-01",
    tags: ["2026", "Family", "Inheritance", "Object"],
    complete: true
  },
  {
    id: "to-the-victors-the-spoils",
    title: "To the Victors, the Spoils",
    description: "Sprinting to work, late like the binmen, I spill",
    publishdate: "2009-01-01",
    tags: ["Olympic"],
    complete: false
  },
  {
    id: "toby",
    title: "Toby",
    description: "To the cat on his back who sulks",
    publishdate: "2025-06-01",
    tags: ["Cat"],
    complete: true
  },
  {
    id: "today-we-count-in-perfections",
    title: "Today we count in perfections",
    description: "My first wart grew where my fingers would cross",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Embodiment", "Light"],
    complete: true
  },
  {
    id: "token",
    title: "Token",
    description: "I buy a rose to mark",
    publishdate: "2006-03-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love"],
    complete: true
  },
  {
    id: "tourist-trapped",
    title: "Tourist Trapped",
    description: "Another hot day in Havana. This morning I remember to put on",
    statusText: "Included in the collection 'The Story Portraits'",
    publishdate: "2025-06-01",
    tags: ["Yarn"],
    complete: true
  },
  {
    id: "tournesols",
    title: "Tournesols",
    description: "This image presented, dead as the hand that",
    publishdate: "2025-05-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Culture", "Ekphrasis", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "tower",
    title: "Tower",
    description: "The Martello gun points to France, a long",
    publishdate: "2001-05-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family"],
    audiofile: "/audio/tower",
    complete: true
  },
  {
    id: "trade",
    title: "Trade",
    description: "You grab my hand and net aside",
    publishdate: "2007-06-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Performance", "Sex"],
    complete: true
  },
  {
    id: "trafalgar-week",
    title: "Trafalgar Week",
    description: "Dancers on the stage built beside",
    publishdate: "2025-06-01",
    statusText: "Included in the collection 'Beyond my eyes, the show unwinds'",
    tags: ["Performance", "Urban", "Violence"],
    showcase: true,
    complete: true
  },
  {
    id: "transaction",
    title: "Transaction",
    description: "My friends ask me: how much does that special smile",
    publishdate: "2006-03-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Performance"],
    complete: true
  },
  {
    id: "traveller",
    title: "Traveller",
    description: "To remove the shirt as Man examines",
    publishdate: "2004-05-01",
    statusText: "Included in the collection 'Play Time'",
    tags: ["Embodiment", "Faith", "Performance", "Sex"],
    complete: true
  },
  {
    id: "trespasser",
    title: "Trespasser",
    description: "My Gran, she warned me of you",
    publishdate: "2003-04-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Surreal"],
    complete: true
  },
  {
    id: "tumblewords",
    title: "Tumblewords",
    description: "It's like a boil, this need to write",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Culture"],
    complete: true
  },
  {
    id: "twenty-twenty",
    title: "Twenty Twenty",
    description: "I have a chip that lets me palm",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Communication", "Machine"],
    complete: true
  },
  {
    id: "twenty-twenty-six",
    title: "Twenty Twenty Six",
    description: "You came at me hard, year. You dosed",
    publishdate: "2026-12-01",
    tags: ["2026", "Embodiment", "Performance", "Violence"],
    complete: true
  },
  {
    id: "untitled-20150409",
    title: "Untitled - 2015-04-09",
    description: "A boy-ripped bough",
    publishdate: "2015-04-01",
    tags: ["Wonder"],
    complete: false
  },
  {
    id: "untitled-20150410",
    title: "Untitled - 2015-04-10",
    description: "When I cough too long",
    publishdate: "2015-04-01",
    tags: ["Embodiment", "Surreal"],
    complete: false
  },
  {
    id: "uri",
    title: "Uri",
    description: "Uri slides motionless across the curve of the skies",
    publishdate: "1991-02-01",
    statusText: "Included in the collection 'PaleoRik'",
    tags: ["Outsider"],
    complete: true
  },
  {
    id: "vampyr",
    title: "Vampyr",
    description: "Dogs have knocked the coffin down",
    publishdate: "1999-06-01",
    statusText: "Published in Magma 18 (Autumn 2000)\nIncluded in the collection 'Play Time'",
    tags: ["Eulogy", "Noir", "Other-published", "Performance", "Surreal"],
    videofile: "/video/vampyr.mp4",
    showcase: true,
    complete: true
  },
  {
    id: "vanitas",
    title: "Vanitas",
    description: "If I grind the mirror to the flat",
    publishdate: "2009-04-01",
    tags: ["Wonder"],
    complete: false
  },
  {
    id: "vessels-in-silhouette",
    title: "Vessels in silhouette, horizoned at dawn",
    description: "Dad killed a man, once. He was proud of his lack",
    publishdate: "2026-11-01",
    tags: ["2026", "Family", "Inheritance"],
    complete: true
  },
  {
    id: "walking-home-from-an-appointment",
    title: "Walking home from an appointment",
    description: "I always feel the urge to eat",
    publishdate: "2026-11-01",
    tags: ["2026", "Eulogy", "Urban"],
    complete: true
  },
  {
    id: "walking-to-the-care-assessment-home",
    title: "Walking to the care assessment home on the edge of town",
    description: "It is not my town, my home. This is mother",
    publishdate: "2026-11-01",
    tags: ["2026", "Communication", "Family", "Inheritance", "Rural"],
    complete: true
  },
  {
    id: "water-by-spoon",
    title: "Water by spoon",
    description: "A hot breeze, today, grit in its teeth",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Family"],
    showcase: true,
    complete: true
  },
  {
    id: "water-dragon-wood-dragon",
    title: "Water Dragon; Wood Dragon",
    description: "Because my now is the twenty twenties",
    publishdate: "2026-10-01",
    tags: ["2026", "Communication", "Eulogy", "Family"],
    complete: true
  },
  {
    id: "we-added-some-herbs",
    title: "We Added Some Herbs to the Brew",
    description: "Sharp: a glance of you, bones",
    publishdate: "2025-07-01",
    tags: ["Embodiment", "Love"],
    complete: true
  },
  {
    id: "well-met",
    title: "Well Met",
    description: "Four moons in the sky tonight: new waxed full",
    publishdate: "2019-01-01",
    statusText: "Included in the collection 'More Love Poems Innit'",
    tags: ["Performance", "Sex", "Urban", "Violence"],
    complete: true
  },
  {
    id: "westfield",
    title: "Westfield",
    description: "My Lord, we have built again",
    publishdate: "2025-06-01",
    tags: ["Olympic", "Power"],
    complete: true
  },
  {
    id: "whatever",
    title: "Whatever",
    description: "Lips as wide as an atlas moth",
    publishdate: "2018-04-01",
    tags: ["Sex", "Surreal"],
    complete: false
  },
  {
    id: "when-i-vote-on-7-may",
    title: "When I Vote on the Seventh of May",
    description: "Tyrocrat pyrocrat",
    publishdate: "2025-07-01",
    tags: ["Power"],
    complete: true
  },
  {
    id: "when-infinity-equals-negative-infinity",
    title: "When ∞ == -∞",
    description: "Shimminy jimminy",
    publishdate: "2025-07-01",
    tags: ["Light"],
    complete: true
  },
  {
    id: "when-the-battle-ends",
    title: "When the Battle Ends",
    description: "Look out of the window: see how",
    publishdate: "2006-04-01",
    statusText: "Included in the collection 'Poems to Quote to your Lover'",
    tags: ["Love", "Violence"],
    complete: true
  },
  {
    id: "when-the-net-goes-down",
    title: "When the net goes down",
    description: "Blue sky at noon: deep, smooth, no clutter",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Machine", "Office"],
    complete: true
  },
  {
    id: "when-we-were-very-young",
    title: "When We Were Very Young",
    description: "The first posts a starting line",
    publishdate: "2017-04-01",
    tags: ["Communication", "Graphic-poems", "Machine"],
    complete: false
  },
  {
    id: "whitehall",
    title: "Whitehall",
    description: "When I walk drunk through Saint James's Park",
    publishdate: "2006-04-01",
    statusText: "Included in the collection 'From Each Skull, A Story'",
    tags: ["Inheritance", "Surreal"],
    complete: true
  },
  {
    id: "who",
    title: "Who?",
    description: "My book has moved again, the edge of pens",
    publishdate: "2017-10-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Inheritance", "Outsider"],
    showcase: true,
    complete: true
  },
  {
    id: "wild-shannah",
    title: "Wild Shannah",
    description: "She would mock the betrayal of the storm",
    publishdate: "1989-11-01",
    tags: ["Surreal"],
    complete: false
  },
  {
    id: "with-gongorinesque-verve-a-poet-sends",
    title: "With Gongorinesque verve a poet sends a dove to his love",
    description: "This young Turian dove I send to you",
    publishdate: "2025-06-01",
    statusText: "After 'Soneto gongorino en que el poeta manda a su amor una paloma' by Federico García Lorca",
    tags: ["Translation"],
    complete: true
  },
  {
    id: "woman-and-man-in-traffic",
    title: "Woman and Man in Traffic, Imagined",
    description: "Meanwhile let's talk",
    publishdate: "2025-05-01",
    tags: ["Communication"],
    complete: true
  },
  {
    id: "workout",
    title: "Workout",
    description: "Health — an exercise",
    publishdate: "2009-01-01",
    tags: ["Olympic"],
    complete: false
  },
  {
    id: "worlds",
    title: "Worlds",
    description: "A long while later I found",
    publishdate: "2001-05-01",
    statusText: "Included in the collection '22 Facets of my Father'",
    tags: ["Family", "Inheritance"],
    audiofile: "/audio/worlds",
    complete: true
  },
  {
    id: "writing-verse-in-codes",
    title: "Writing verse in codes",
    description: "Exactly forty two lines of code",
    publishdate: "2025-06-01",
    tags: ["Communication", "Culture", "Graphic-poems"],
    graphicPoem: true,
    complete: true
  },
  {
    id: "wrong-question",
    title: "Wrong Question",
    description: "July, beyond school, and the forever wind",
    publishdate: "2026-09-01",
    tags: ["2026", "Family"],
    showcase: true,
    complete: true
  },
  {
    id: "youll-never-guess-what",
    title: "You'll Never Guess What",
    description: "I watch his mouth, let the slip of his lips",
    publishdate: "2015-04-01",
    statusText: "Included in the collection 'And Still I Breathe'",
    tags: ["Communication"],
    complete: true
  },
  {
    id: "your-round-mate",
    title: "Your round, mate",
    description: "I waste my time with cigarettes and cards",
    publishdate: "2026-12-01",
    tags: ["2026", "Love", "Performance", "Rural"],
    complete: true
  }
];

export default poems;
