/*
Reviews array:
[
  {
    channel: 'YouTube' | 'TikTok';
    url: string (URL string)
    reviewer: string (review channel name)
  }
]
*/

const bookData = [
  {
    id: "22-facets-of-my-father",
    title: "22 Facets of my Father",
    tabTitle: "RikVerse Book",
    description: "A set of Tarot poems about my Dad",
    publishdate: "2001-07-01",
    coverimage: "/images/cover-22-facets-of-my-father.webp",
    blurb: `<p>A gifted car mechanic, a gadget enthusiast, a mobile disco entertainer and a man whose family lived in fear of his rages.</p><p>Drawing on memories of growing up on Romney Marsh in Kent, Rik Roots pieces together a portrait of his father and their sometimes troubled relationship. Using the Major Arcana of the Tarot as a framework, these twenty-two poems explore what it means to be a man's son, and what remains of him in the man you become.</p>`,
    download_epub: "/new-downloads/22-facets-of-my-father.epub",
    download_pdf: "/new-downloads/22-facets-of-my-father.pdf",
    report_link: "/reports/22-facets-of-my-father.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "play-time",
    title: "Play Time",
    tabTitle: "RikVerse Book",
    description: "The wierd and the wonderful (Episode 1)",
    publishdate: "2001-11-01",
    coverimage: "/images/cover-play-time.webp",
    blurb: `<p>A morning commute on the London Underground, a gathering of angels in an East End graveyard, a vampire adapting to modern life.</p><p>In this collection of twenty-two poems, Rik Roots plays with language, form and subject matter. By turns sexually frank, fantastical, funny and unsettling, these poems take some unexpected liberties with the familiar world.</p>`,
    download_epub: "/new-downloads/play-time.epub",
    download_pdf: "/new-downloads/play-time.pdf",
    report_link: "/reports/play-time.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "from-each-skull-a-story",
    title: "From Each Skull, A Story",
    tabTitle: "RikVerse Book",
    description: "The wierd and the wonderful (Episode 2)",
    publishdate: "2006-03-01",
    coverimage: "/images/cover-from-each-skull-a-story.webp",
    blurb: `<p>A woman who can read the history of objects by touching them. A man sleeping rough beneath a roost of starlings. A single-celled organism with a grievance against science.</p><p>In this second collection of "weird and wonderful" poems, Rik Roots turns his attention to the inhabitants of some peculiar worlds, not all of them so different from our own. Faith, sex, politics and death make appearances, alongside moments of tenderness and decidedly dark humour.</p>`,
    download_epub: "/new-downloads/from-each-skull-a-story.epub",
    download_pdf: "/new-downloads/from-each-skull-a-story.pdf",
    report_link: "/reports/from-each-skull-a-story.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "poems-to-quote-to-your-lover",
    title: "Poems to Quote to your Lover",
    tabTitle: "RikVerse Book",
    description: "A loose sequence of more erotic poems",
    publishdate: "2007-11-01",
    coverimage: "/images/cover-poems-to-quote-to-your-lover.webp",
    blurb: `<p>From a chance encounter on a moonlit beach to the pleasures of growing old together, Rik Roots offers a collection of love poems written from a gay man's perspective.</p><p>There are poems here about lust and longing, the fun of getting to know someone and the quiet joys of sharing a life. Some are tender, some are playful and some are perhaps best not quoted in polite company.</p>`,
    download_epub: "/new-downloads/poems-to-quote-to-your-lover.epub",
    download_pdf: "/new-downloads/poems-to-quote-to-your-lover.pdf",
    report_link: "/reports/poems-to-quote-to-your-lover.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "to-posterity",
    title: "To Posterity",
    tabTitle: "RikVerse Book",
    description: "The wierd and the wonderful (Episode 3)",
    publishdate: "2010-06-01",
    coverimage: "/images/cover-to-posterity.webp",
    blurb: `<p>RGhosts in government offices, dreams manufactured to order, memories stored in a fridge-freezer: the everyday takes some unexpected turns in this sequence of poems by Rik Roots.</p><p>Written in the shadow of illness and loss, these poems consider our relationships with the dead, the things they leave behind and the business of carrying on living. There is room here for the absurd as well as the sombre.</p>`,
    download_epub: "/new-downloads/to-posterity.epub",
    download_pdf: "/new-downloads/to-posterity.pdf",
    report_link: "/reports/to-posterity.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "snowdrop-a-story-in-verse",
    title: "Snowdrop",
    tabTitle: "RikVerse Book",
    description: "A story in verse",
    publishdate: "2012-03-01",
    coverimage: "/images/cover-snowdrop-a-story-in-verse.webp",
    blurb: `<p>Christmas in the 1980s, on the Romney Marshes in Kent. A girl sits beside the fire in her Gran's cottage, watching the Yule log burn. Then something steps out of the Christmas tree.</p><p>Snowdrop finds herself in Time Everlastin', a realm of perpetual winter night where the dead cannot die and the Wild Hunt stalks the woods. Among smugglers, Roman sailors and creatures of English folklore, she must unravel the mysteries of a place where even the rising of the sun demands a sacrifice. And somebody has been waiting for her.</p><p>Blending folk horror and dark fantasy, Rik Roots draws on the history, landscape and legends of the Romney Marshes to tell a disturbing tale of magic, survival and loss. This novel in verse unfolds across seventy-nine interwoven poems, employing ancient English alliterative verse, sonnets, songs and incantations.</p>`,
    download_epub: "/new-downloads/snowdrop-a-story-in-verse.epub",
    download_pdf: "/new-downloads/snowdrop-a-story-in-verse.pdf",
    report_link: "/reports/snowdrop-a-story-in-verse.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "paleorik",
    title: "PaleoRik",
    tabTitle: "RikVerse Book",
    description: "A selection of the early stuff",
    publishdate: "2017-09-01",
    coverimage: "/images/cover-paleorik.webp",
    blurb: `<p>A kingfisher offers swimming lessons, a cat takes exception to the rescue of a small dinosaur, and a crocus sets a challenge for the inhabitants of Hackney.</p><p>In this sequence of twenty-two poems, Rik Roots wanders between the landscapes of childhood and the streets of London, taking in love, loss, politics and the natural world along the way. Even the most familiar places have their surprises.</p>`,
    download_epub: "/new-downloads/paleorik.epub",
    download_pdf: "/new-downloads/paleorik.pdf",
    report_link: "/reports/paleorik.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "and-still-i-breathe",
    title: "And Still I Breathe",
    tabTitle: "RikVerse Book",
    description: "The wierd and the wonderful (Episode 4)",
    publishdate: "2017-10-01",
    coverimage: "/images/cover-and-still-i-breathe.webp",
    blurb: `<p>God has moved into the cloud, there are dragons in the office and a gang of magpies is eyeing up your property.</p><p>In this sequence of twenty-two poems, Rik Roots considers some of the peculiarities of modern life, both online and off. From the promises of technology to the politics of belonging, these poems are sometimes playful, sometimes angry, and still find much to marvel at in the world beyond the screen.</p>`,
    download_epub: "/new-downloads/and-still-i-breathe.epub",
    download_pdf: "/new-downloads/and-still-i-breathe.pdf",
    report_link: "/reports/and-still-i-breathe.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "more-love-poems-innit",
    title: "More Love Poems Innit",
    tabTitle: "RikVerse Book",
    description: "A sequence of love poems",
    publishdate: "2019-01-01",
    coverimage: "/images/cover-more-love-poems-innit.webp",
    blurb: `<p>Falling in love is one thing. Spending twenty-five years in love with someone is quite another.</p><p>In these twenty-two poems, Rik Roots celebrates the pleasures and peculiarities of loving men, from the attractions of a stranger in a gay bar to the man whose key you listen for in the front door.</p><p>There is lust here, and laughter, and the occasional exasperation that comes with sharing a life. Nobody said love had to be sensible.</p>`,
    download_epub: "/new-downloads/more-love-poems-innit.epub",
    download_pdf: "/new-downloads/more-love-poems-innit.pdf",
    report_link: "/reports/more-love-poems-innit.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "sonnets-of-dark-held-love",
    title: "Sonnets of dark-held love",
    tabTitle: "RikVerse Book",
    description: "A sequence of poems after the 'Sonetos del amor oscuro' by Federico García Lorca",
    publishdate: "2025-07-01",
    coverimage: "/images/cover-sonnets-of-dark-held-love.webp",
    blurb: `<p>In the last years of his life, the Spanish poet Federico García Lorca wrote eleven sonnets about the anguish and ecstasy of loving in secret. Murdered in 1936, he never saw them published.</p><p>In these English reworkings of Lorca's Sonetos del amor oscuro, Rik Roots brings his own poetic language to the intensity of the originals: the desperation of waiting for a lover's letter, the delight of hearing his voice, the fear of being discovered.</p><p>These are poems of queer desire in defiance of a hostile world.</p>`,
    download_epub: "/new-downloads/sonnets-of-dark-held-love.epub",
    download_pdf: "/new-downloads/sonnets-of-dark-held-love.pdf",
    report_link: "/reports/sonnets-of-dark-held-love.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "end-time",
    title: "End Time",
    tabTitle: "RikVerse Book",
    description: "A collection of poems for the last days of the world",
    publishdate: "2025-07-01",
    coverimage: "/images/cover-end-time.webp",
    blurb: `<p>It's the end of the world and a private detective still has bills to pay. His latest clients include a murdered pimp who won't stay dead and a lady looking for a man who should have returned from the dead. There's also a missing cat.</p><p>With the help of a not-quite-fallen angel and rather too much whisky, he sets about his investigations in a city where the dead walk the streets and Biblical characters prop up the bars.</p><p>In this sequence of twenty-two poems, Rik Roots brings together hard-boiled detective fiction and Biblical mythology. Salvation is by no means guaranteed.</p>`,
    download_epub: "/new-downloads/end-time.epub",
    download_pdf: "/new-downloads/end-time.pdf",
    report_link: "/reports/end-time.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "beyond-my-eyes",
    title: "Beyond my eyes, the show unwinds",
    tabTitle: "RikVerse Book",
    description: "You think you know me?",
    publishdate: "2025-08-01",
    coverimage: "/images/cover-beyond-my-eyes.webp",
    blurb: `<p>What does a prehistoric figurine tell us about our ancestors? What does a tourist see from his hotel balcony in Havana? And what does an artificial intelligence make of the man asking it questions?</p><p>In this sequence of twenty-two poems, Rik Roots looks at the world through its art, its histories and the lives of strangers. Taking in the pleasures of travel, the ugliness of human conflict and some uncomfortable moments of self-recognition, these poems explore the difference between seeing something and knowing it</p>`,
    download_epub: "/new-downloads/beyond-my-eyes.epub",
    download_pdf: "/new-downloads/beyond-my-eyes.pdf",
    report_link: "/reports/beyond-my-eyes.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "seeking-constantine",
    title: "Seeking Constantine",
    tabTitle: "RikVerse Book",
    description: "A sequence of poems after Constantine P. Cavafy",
    publishdate: "2025-11-01",
    coverimage: "/images/cover-seeking-constantine.webp",
    blurb: `<p>A young poet despairs of his achievements. A gambler turns down the offer of a respectable job. An older man remembers a night of love in a shabby rented room.</p><p>In these fifteen English reworkings of poems by the Alexandrian Greek poet Constantine P. Cavafy, Rik Roots revisits a world of artistic ambitions, illicit pleasures and cherished memories.</p><p>These are poems about the lives we choose to live, the lives society would have us live, and the moments of beauty that stay with us long after the event.</p>`,
    download_epub: "/new-downloads/seeking-constantine.epub",
    download_pdf: "/new-downloads/seeking-constantine.pdf",
    report_link: "/reports/seeking-constantine.md",
    is_chapbook: true,
    reviews: []
  },
  {
    id: "the-gods-in-the-jungle",
    title: "The Gods in the Jungle",
    tabTitle: "RikVerse Book",
    description: "On her third visit to Varoul's House, Delesse finally looked at a naked male of the species",
    publishdate: "2011-05-01",
    coverimage: "/images/cover-the-gods-in-the-jungle.webp",
    blurb: `<p>Deep in the jungles of the Vreski Empire lies Bassakesh, a city grown wealthy through its monopoly on a golden dye. An arranged marriage between Delesse, the Governor's daughter, and Loken, heir to one of the Empire's most powerful families, promises to secure that fortune. Meanwhile, among the city's Servant population, forbidden stories and promises of freedom are circulating.</p><p>When the wedding party brings plague to Bassakesh, the ambitions of the powerful and the hopes of the oppressed collide. Survival may depend on abandoning beliefs that have sustained their society for generations.</p><p>A novel of political intrigue, societal turmoil and human survival, set on Kalieda – an isolated world where life itself is not what it seems to be.</p>`,
    download_epub: "/new-downloads/the-gods-in-the-jungle.epub",
    download_pdf: "/new-downloads/the-gods-in-the-jungle.pdf",
    report_link: "/reports/the-gods-in-the-jungle.md",
    is_chapbook: false,
    reviews: []
  },
  {
    id: "the-story-portraits",
    title: "The Story Portraits",
    tabTitle: "RikVerse Book",
    description: "That doctor told me Frank's got maggots in his arse, Dot! What's Frank doing with maggots in his arse?",
    publishdate: "2011-09-01",
    coverimage: "/images/cover-the-story-portraits.webp",
    blurb: `<p>Frank is in hospital with an unusual medical complaint. A woman hears a song on the radio and finds herself thinking about her school friends. Jack discovers that death offers a surprisingly good view of his bathroom.</p><p>In these ten short stories and pieces of micro-fiction, Rik Roots takes us from English suburbia to the streets of Havana, where even the quest for a decent cup of tea becomes an adventure. Sometimes funny, sometimes unsettling, these are portraits of people whose lives aren't quite as ordinary as they might first appear.</p>`,
    download_epub: "/new-downloads/the-story-portraits.epub",
    download_pdf: "/new-downloads/the-story-portraits.pdf",
    report_link: "/reports/the-story-portraits.md",
    is_chapbook: false,
    reviews: []
  },
  {
    id: "spintrap-the-lonely-city",
    title: "SpinTrap: The Lonely City",
    tabTitle: "RikVerse Book",
    description: "Kal is a man out of his time, out of his depth and - literally - out of his mind",
    publishdate: "2013-06-01",
    coverimage: "/images/cover-spin-trap-the-lonely-city.webp",
    blurb: `<p>Kal is a man out of his time, out of his depth and – literally – out of his mind.</p><p>Born before metal tools reached the shores of the Thames, Kal is delighted by the latest incarnation of London. He's particularly impressed by washing machines. Unfortunately, he's here to do a job: to keep an ancient artefact known as the Band safe from those who covet its powers.</p><p>Yet his friends keep killing themselves to escape from some horror he cannot feel. Worse still, Sam, the man in whose head Kal lives, has discovered his presence and has some decidedly inconvenient ideas about who should be in charge of his body.</p><p>Yet his friends keep killing themselves to escape from some horror he cannot feel. Worse still, Sam, the man in whose head Kal lives, has discovered his presence and has some decidedly inconvenient ideas about who should be in charge of his body.</p>`,
    download_epub: "/new-downloads/spintrap-the-lonely-city.epub",
    download_pdf: "/new-downloads/spintrap-the-lonely-city.pdf",
    report_link: "/reports/spintrap-the-lonely-city.md",
    is_chapbook: false,
    reviews: [{
      channel: 'YouTube',
      url: 'https://www.youtube.com/watch?v=04lgJvuJjmU',
      reviewer: 'No Fluff Writing Advice'
    }]
  },
  {
    id: "spintrap-worlds-within-worlds",
    title: "SpinTrap: Worlds Within Worlds",
    tabTitle: "RikVerse Book",
    description: "In an alien world, where forgetting is survival, is the fight to stay true to yourself worth the cost of remembering everything?",
    publishdate: "2026-08-01",
    coverimage: "/images/cover-spin-trap-worlds-within-worlds.webp",
    blurb: `<p>Kal has a body of his own. He's fairly certain he knows who he is, and where he is. He's died again – though that's rarely been a cause for concern.</p><p>Unfortunately, nobody has come to collect him from his healing pool. His gang brothers are missing, the women's groves lie abandoned and the only people he can find are two spectacularly incompetent fishermen who seem to be new to this immortality.</p><p>Yet these strangers talk of things that stir some uncomfortable memories. As Kal ventures beyond the world he knows, he begins to discover just how much of himself he has forgotten.</p><p>This second book of the SpinTrap saga takes Kal a long way from the real world, and considerably further from the man he remembers being.</p>`,
    download_epub: "/new-downloads/spintrap-worlds-within-worlds.epub",
    download_pdf: "/new-downloads/spintrap-worlds-within-worlds.pdf",
    report_link: "/reports/spintrap-worlds-within-worlds.md",
    is_chapbook: false,
    reviews: []
  },
  {
    id: "riks-army-career",
    title: "Rik's Army Career",
    tabTitle: "RikVerse Book",
    description: "In 1988 I, Richard Roots, accidentally collided with the British Army. There were triumphs, and there were tears. There was even some mud involved. This is the story of the seven most scary - yet exciting - weeks (yes, weeks) of my life.",
    publishdate: "2019-12-01",
    coverimage: "/images/cover-riks-army-career.webp",
    blurb: `<p>In a summer somewhen in the late eighties, a young man skips work and near-accidentally walks into an Army recruitment office. Within weeks he signs away the next 22 years of his life to Queen and Country.</p><p>Decades later, I discovered my original basic training timetable, and the terrors behind the stories I'd been telling myself about my seven week "adventure holiday" in the British Army.</p><p>This is a memoir of military life as experienced by a reluctant, face-blind and occasionally competent recruit. Expect friendship, fear, personal discoveries, copious amounts of swearing and some entirely unnecessary mud. Never has a sock smiled so brightly!</p>`,
    download_epub: "/new-downloads/riks-army-career.epub",
    download_pdf: "/new-downloads/riks-army-career.pdf",
    report_link: "/reports/riks-army-career.md",
    is_chapbook: false,
    reviews: []
  }
];

export default bookData;
