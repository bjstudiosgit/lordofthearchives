import type { Battle } from "./battleTypes";

export type DontFlopClashRecord = Partial<
  Pick<
    Battle,
    | "date"
    | "season"
    | "winner"
    | "winner2"
    | "resultSource"
    | "statusNote"
    | "archiveStatus"
    | "host"
    | "judges"
    | "clashSummary"
    | "performanceAnalysis"
    | "notableBars"
    | "coolMoments"
    | "oddMoments"
    | "postBattleContext"
    | "judgementSummary"
  >
>;

export const dontFlopClashData: Record<string, DontFlopClashRecord> = {
  "carbz-vs-zen-HBIOVCDPkM4": {
    season: "Don't Flop Third Quarter (Leeds Tryouts 2011)",
    date: "2011",
    winner: "ZEN",
    resultSource: "official",
    statusNote: "Zen wins 3-0 (Unanimous Decision)",
    archiveStatus: "complete",
    judges: ["Judge 1", "Judge 2", "Flex (Prison Planet Records)"],
    judgementSummary: {
      verdict: "Zen wins 3-0 (Unanimous Judges' Decision)",
      summary:
        "All three Don't Flop Leeds tryout judges awarded the battle unanimously to Zen, who also took home the winner's prize sponsored by Chimp Store. Judges noted that Carbz opened strongly in Round 1, but Zen's sharper punchlines, crowd-pleasing name flips, and relentless shock-comedy momentum swung Round 1 and Round 2 decisively in his favour—allowing him to edge Round 3 as well despite a brief mid-round slip.",
    },
    clashSummary:
      "Carbz and Zen met in a three-round debut tryout battle at Don't Flop's Third Quarter event in Leeds in 2011, with both MCs stepping into the ring for their first Don't Flop appearance and Chimp Store sponsoring prizes for event winners. Zen won the coin flip and elected to go second, putting Carbz on the front foot to open the clash.\n\nRound one saw Carbz come out with confident energy, promising to body Zen 'in 360s like one full rotational spin' before leaning heavily into religious and cultural shock angles—joking about Zen cheating on his religion by eating bacon, dropping a 'Bombay mix' pun, and pairing a Jewish Passover trainers joke with a Yorkshire 'God's country' line. Zen answered immediately with sharper comedic timing and personal roasts. He targeted Carbz's appearance with an Elmer Fudd comparison, mocked his mother's Reebok Classics in Manchester, dropped a Jeremy Kyle jab, joked that no fitted hat could hide the size of Carbz's ears, and closed with the round's cleanest name flip: pointing out that Carbz's girlfriend is always eating pizza and concluding that 'Carbs is something that she needs to lose.'\n\nRound two opened with Carbz attempting a quick rebuttal—'for the record, I'm single'—which drew an immediate 'Not surprised' reaction before he moved into pop-culture wordplay referencing Tekken, Nicolas Cage ('Gone in 60 Seconds'), Alzheimer's, and Simon from The Inbetweeners, followed by Primark and grime-bar comparisons. Zen kept control of the room with crude shock humour aimed at Carbz's sister, a Quagmire skank gag, and direct jabs at Carbz's music ('all your tunes are crap and basic'). When Zen mocked Bury for not even having a football team and Carbz protested, Zen seamlessly freestyled a quick rebuttal—'he said he does have a football team, but it's too shit to mention'—before locking into a tight multi-syllabic pocket ('Throw me in the lion's den / nobody can rhyme with Zen / blowing up like hydrogen') and closing on a 1-0 Leeds vs Man United football punchline.\n\nRound three brought Carbz's best technical stretch. He flipped Zen's hydrogen bar into a gymnastics punchline, compared them to Luigi and Bowser, and landed his sharpest bar of the battle with a Google Chrome gun-bar flip ('The only time you're holding Chrome is when your mouse is on Google's browser'). He followed with dark religious shock bars, a David Cameron comparison, and a 'Rogan Josh' box closer. Zen responded with Yorkshire pudding and sausage-roll roasts, a sexual health clinic punchline, and a return to Carbz's ears—briefly stumbling mid-round before regaining composure to land a Dumbo line. He finished with local Leeds vs Manchester football banter (referencing taking 'scum out of the cup' and a Zimmer frame dropkick) and a closing body roast. All three judges awarded the battle 3-0 to Zen, crediting Carbz's strong start while praising Zen's punchline consistency and recovery across all three rounds.",
    performanceAnalysis: [
      {
        performer: "ZEN",
        overview:
          "Zen delivered a poised, punchline-heavy Don't Flop debut that quickly won over the Leeds tryout crowd. Combining blunt northern shock humour with sharp name flips, an on-the-spot freestyle rebuttal, and a strong rhythmic pocket in Round 2, he maintained control of the battle and survived a brief Round 3 stumble to secure a clean 3-0 sweep.",
        lyricalThemes:
          "Carbs/diet name flips; big-ears and Dumbo appearance roasts; Leeds vs Manchester and Bury football rivalry; Elmer Fudd and Jeremy Kyle pop-culture jabs; crude family shock comedy; high-tempo multi-syllabic rhyme pockets.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'Carbs Is Something She Needs to Lose' Closer",
            description:
              "Built a multi-bar setup around Carbz's girlfriend eating pizza before landing a clean, memorable name flip that swung the opening round.",
          },
          {
            title: "Round 2 Bury Football Freestyle Rebuttal & Lion's Den Pocket",
            description:
              "Turned Carbz's mid-round objection into an instant freestyle punchline, then shifted gears into a tight 'lion's den / rhyme with Zen / hydrogen' rhyme run.",
          },
          {
            title: "Round 3 Composed Recovery",
            description:
              "Shook off a brief memory slip mid-round to close with Dumbo, Leeds vs Manchester cup banter, and crowd-pleasing local imagery.",
          },
        ],
      },
      {
        performer: "CARBZ",
        overview:
          "Carbz showed genuine debut confidence and earned praise from the judges for his Round 1 energy and clean pop-culture wordplay. His Round 3 Google Chrome flip was one of the cleverest individual lines of the clash, though he struggled to match Zen's punchline density and crowd momentum after Round 1.",
        lyricalThemes:
          "Religious and cultural shock angles; Tekken, Nicolas Cage, The Inbetweeners, and Super Mario references; Google Chrome gun-bar flip; Yorkshire 'God's country' and David Cameron topical bars.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 High-Energy Debut Opener",
            description:
              "Came out swinging with '360s like one full rotational spin' and kept strong projection that had judge Flex initially thinking he might edge the first round.",
          },
          {
            title: "Round 2 Nicolas Cage / Gone in 60 Seconds Wordplay",
            description:
              "Paired crisp movie wordplay ('caged like Nicholas... gone in 60 seconds') with an immediate rebuttal to Zen's girlfriend angle.",
          },
          {
            title: "Round 3 Google Chrome Gun-Bar Flip",
            description:
              "Delivered his standout line of the battle—'The only time you're holding Chrome is when your mouse is on Google's browser'—alongside a direct flip of Zen's hydrogen bar.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "ZEN",
        theme: "Appearance Roast",
        bar: "Don't ever try to chat to me with that pathetic front / When you look like Elmer Fudd if he was Oz's son.",
        explanation:
          "Zen opens his rebuttal of Carbz's tough talk with a blunt visual comparison that immediately gets the Leeds crowd laughing.",
      },
      {
        performer: "ZEN",
        theme: "Appearance Roast",
        bar: "You can wear any fitted hat, you little twat / It's not gonna hide the size of your ears.",
        explanation:
          "Establishes Zen's recurring big-ears angle in Round 1, setting up the Dumbo callback in Round 3.",
      },
      {
        performer: "ZEN",
        theme: "Name Flip Closer",
        bar: "Even though she's fat and ugly, she still thinks you're a feeble dude / So it's becoming quite apparent: Carbs is something that she needs to lose.",
        explanation:
          "Zen caps his first round with a clean double meaning on his opponent's stage name, flipping a girlfriend roast into the punchline that sealed Round 1.",
      },
      {
        performer: "ZEN",
        theme: "Freestyle Rebuttal",
        bar: "Act like you're from a gully scene, but you're from Bury—you don't even have a footie team... He said he does have a football team, but it's too shit to mention.",
        explanation:
          "When Carbz objects mid-round to Zen mocking Bury's football scene, Zen flips the interruption on the spot into a crowd-pleasing freestyle punchline.",
      },
      {
        performer: "ZEN",
        theme: "Rhyme Pocket & Football Closer",
        bar: "Throw me in the lion's den, nobody can rhyme with Zen / The dope is flowing, you know it, I'm blowing up like hydrogen... After I smash you, my record will be 1-0 like Leeds v. Man U.",
        explanation:
          "Zen locks into his tightest multi-syllabic sequence of the clash before closing Round 2 with a hometown Leeds United football punchline.",
      },
      {
        performer: "ZEN",
        theme: "Punchline & Callback",
        bar: "You've got so many dead gimmicks, you couldn't find a slag in a sexual health clinic... With ears that big and raw, I'm pretty sure you'd even make Dumbo feel insecure.",
        explanation:
          "Pairs a sharp Round 3 punchline with a composed recovery callback to his Round 1 ears angle after a brief mid-round stumble.",
      },
      {
        performer: "CARBZ",
        theme: "Opener",
        bar: "Fuck it, I'm taking a win / He's gonna get bodied in 360s like one full rotational spin.",
        explanation:
          "Carbz comes out with confident debut energy, setting an aggressive tone right from the first bar.",
      },
      {
        performer: "CARBZ",
        theme: "Wordplay",
        bar: "He ain't getting reaction like he was faking a fit.",
        explanation:
          "A crisp early Round 1 double entendre linking crowd reaction to a staged seizure.",
      },
      {
        performer: "CARBZ",
        theme: "Wordplay",
        bar: "No, your trainers are not sick / I ain't on no racial thing when I say they've been passed over more times than a Jewish festival.",
        explanation:
          "A clean Passover / 'passed over' footwear pun tucked into Carbz's Round 1 shock-humour stretch.",
      },
      {
        performer: "CARBZ",
        theme: "Pop-Culture Wordplay",
        bar: "If he wants to act, then he'll get KO'd like Tekken / I'm an animal, I should be caged like Nicholas / So if you want a battle, then you'll be gone in 60 seconds.",
        explanation:
          "A compact gaming-to-movie scheme in Round 2 chaining Tekken into Nicolas Cage and his 2000 action film Gone in 60 Seconds.",
      },
      {
        performer: "CARBZ",
        theme: "British Pop-Culture Wordplay",
        bar: "Kind of clueless at battle rapping like you've got a case of Alzheimer's / Came to Leeds, kind of felt like an outsider... feeling like an Inbetweener—Simon.",
        explanation:
          "Blends battle-rap dismissal with a dry British TV reference to The Inbetweeners.",
      },
      {
        performer: "CARBZ",
        theme: "Gun-Bar Flip",
        bar: "See, in comparison, you're Luigi and I am Bowser / The only time you're holding Chrome is when your mouse is on Google's browser.",
        explanation:
          "Carbz's sharpest technical punchline of the entire battle, deflating tough-talk 'chrome' gun imagery with a clean tech double entendre.",
      },
      {
        performer: "CARBZ",
        theme: "Rebuttal & Closer",
        bar: "You might think he's a hydrogen for the way he tries raising a bar / But if he does that, he's going to get flipped like a gymnast... I've just put Indian in a box—Rogan Josh.",
        explanation:
          "Directly flips Zen's Round 2 hydrogen line before signing off Round 3 with a takeaway-box punchline.",
      },
    ],
    coolMoments: [
      "Zen landed an immediate freestyle rebuttal in Round 2 after Carbz protested his Bury football team bar.",
      "All three judges praised the overall quality of the clash for a debut Leeds tryout battle, with Zen collecting the Chimp Store winner's prize.",
    ],
    oddMoments: [
      "Carbz's Round 2 opener 'for the record, I'm single' was immediately met with a deadpan 'Not surprised.'",
      "Zen suffered a brief mid-round stumble in Round 3 before resetting ('Hold on, it's cool') and finishing his verse.",
    ],
  },

  "coffee-brown-vs-sean-kray-skJzJZjQcgc": {
    season: "Don't Flop (UK vs US)",
    winner: "COFFEE BROWN",
    resultSource: "lota",
    statusNote: "Coffee Brown wins (LOTA result)",
    archiveStatus: "complete",
    judgementSummary: {
      verdict: "Coffee Brown wins 2-1 (LOTA Archive Judgement)",
      summary:
        "Although this UK vs US Don't Flop clash had no official judging panel, Coffee Brown edges it 2-1 on the LOTA scorecard. Sean Kray takes Round 1 on dry British wit and his crisp coffee/Mr Kipling punchline run, but Coffee Brown flips the battle in Round 2 with an instant two-bar rebuttal to Sean's tripod skit plus the clash's most cutting personal angle ('goon vs gooner' OnlyFans expose), before sealing Round 3 with an overwhelming clinic of UK-researched gun bars (Blind Beggar, till/register, pounds on a body, bangers & mash, and five hours ahead).",
    },
    clashSummary:
      "American battle rapper Coffee Brown travelled to the UK to face English battler Sean Kray in a three-round international Don't Flop showcase built around stark stylistic contrast: dry British pub-geezer comedy against aggressive US gun bars, crowd-pleasing rebuttals, and shock humour. Sean Kray opened each round, with Coffee Brown batting second.\n\nRound one set the UK vs US tone immediately. Sean Kray opened with self-deprecating banter before poking fun at Coffee's celebrated three years of celibacy ('there's only one celibate battle rapper, and his name is Cooper!'). He joked about how Top Boy warped Americans' view of Britain compared to Sainsbury's queues for soup and baked beans, leaned into his unapologetic 'man's man' persona, and landed a sharp string of coffee and British wordplay: 'I'll stick a knife in Coffee like I can't be arsed to wash a spoon,' 'I'll kill you on my lunch break... I could murder a coffee,' and a Mr Kipling closer ('I jam tarts in a box like Mr. Kipling... exceedingly good'). Coffee Brown fired straight back with a WhatsApp booking angle ('Who the fuck is Sean Kray?'), mocking his YouTube view counts ('don't have a single battle breaking 5K') and flipping the Kray Twins surname ('nothing like a Kray... got a lot in common with Ronald though, he ain't a killer, you just gay'). She turned his shootout challenge into a transgender 'strap it up' flip, roasted his appearance with Will Ferrell and Percy Pig comparisons, worked in British slang ('pitch a fag', 'Nothing like Brum, but he is a nitty'), and closed with a pub-pint drive-by punchline ('head shot him like a fresh pour, something at the top left spilling out').\n\nRound two delivered the battle's two biggest comedic set-pieces. Sean Kray spun a phone-call booking story ('I asked for Jaz the Rapper, you got me the shitter version'), flipped Coffee's bisexual OnlyFans background ('asked me if I thought she was beautiful — you know I couldn't give her a straight answer'), and then dedicated the second half of his round to dissecting a line from Coffee's Geechi Gotti battle ('Desert Eagle on a tripod'). He turned it into a hilarious Borough Market shootout skit where Coffee is still fumbling with folding tripod legs while he yells, 'Never mind adjusting the legs, shoot the fucking cunts in the head!' Coffee Brown answered the tripod angle immediately with a crisp rebuttal ('does it really matter where I sit my Desert Eagle on a stand? Because after I shoot it, you won't!'), before pivoting into a ruthless OnlyFans angle accusing Sean of being her top banned subscriber—paying a thousand pounds to watch her finger a beer can and asking her to sit on a Stella bottle ('I'm a goon, he's a gooner, we could never shake hands'). She piled on with 'coffee handle imprinted on his palm,' 'continental breakfast — everybody want coffee in the sheets,' and a parting UK jab asking whether his twitching made him 'EDL or ADHD.'\n\nRound three stayed high-energy to the finish. Sean Kray opened with playful transatlantic banter—roasting American beer pong, Bud Light ('tastes like Sprite'), and New York ('the city that never sleeps — shuts at 11')—before dropping a self-deprecating punchline about dating Black women ('finding one that likes me'). He then critiqued Coffee's writing since leaving Geechi Gotti's camp, clowning a line from her Gemini battle about dipping knives in faeces with a Blue Peter 'here's one I prepared earlier' bit, before signing off with classic pub bravado ('I'm here for the piss-up'). Coffee Brown closed the battle with an impressive barrage of UK-researched gun bars: an English breakfast flip ('beans got with toast, that mean Coffee got a gun'), a US/UK 'till / register' double entendre, East End Kray Twins history ('caught a headshot at the Blind Beggar'), crack-weight '15 stones' and 'pounds on a body' flips, a pub-crawl drive-by, a potato-silencer 'bangers and mash' bar, a Jamaican 'brown bread' punchline, and a jet-lag closer ('since I'm here on UK time... you owe me five hours ahead').",
    performanceAnalysis: [
      {
        performer: "COFFEE BROWN",
        overview:
          "Coffee Brown put on a commanding international road performance, blending relentless aggression and direct rebuttals with unusually thorough UK cultural research. From Percy Pig, Brum, and the Blind Beggar pub to UK/US slang flips ('till/register', 'pounds on a body', 'bangers and mash'), she tailored every round to the British crowd while landing the battle's most cutting personal angle in Round 2.",
        lyricalThemes:
          "WhatsApp booking and low-view dismissal; Kray Twins / Ronald Kray and Blind Beggar history; UK slang and pop-culture localization (Percy Pig, Stella, English breakfast, bangers and mash, till/register); Round 2 OnlyFans banned-subscriber angle; transatlantic time-zone closer.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Kray Twins & British Slang Localization",
            description:
              "Seamlessly wove Ronald Kray, Percy Pig, 'pitch a fag', and a pub fresh-pour headshot into her opening verse to win over the UK room early.",
          },
          {
            title: "Round 2 Tripod Rebuttal & OnlyFans 'Goon vs Gooner' Angle",
            description:
              "Defused Sean's elaborate tripod skit in two bars ('after I shoot it, you won't') before turning her own OnlyFans background into a hilarious banned-subscriber expose.",
          },
          {
            title: "Round 3 UK-Localized Gun-Bar Clinic",
            description:
              "Stacked English breakfast, till/register, Blind Beggar, 15 stones, pounds on a body, bangers and mash, and brown bread punches back-to-back into a five-hours-ahead closer.",
          },
        ],
      },
      {
        performer: "SEAN KRAY",
        overview:
          "Sean Kray leaned fully into dry British pub-geezer charm, self-deprecating timing, and imaginative angle-writing. Rather than trying to out-gun-bar an American battler, he used crisp coffee wordplay in Round 1, an unforgettable Borough Market tripod skit in Round 2, and a sharp Geechi Gotti / Gemini pen critique in Round 3 to keep the room laughing throughout.",
        lyricalThemes:
          "Coffee and Mr Kipling British wordplay; Top Boy vs Sainsbury's UK stereotypes; Jaz the Rapper booking mix-up; Round 2 Desert Eagle tripod shootout skit; US vs UK drinking culture (Bud Light, New York closing times); Geechi Gotti team and Gemini faeces-knife critique.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Coffee & Mr Kipling Punchline Run",
            description:
              "Chained 'stick a knife in Coffee like I can't be arsed to wash a spoon', 'murder a coffee', and 'jam tarts in a box like Mr. Kipling... exceedingly good' into a quintessentially British opener.",
          },
          {
            title: "Round 2 Borough Market Tripod Shootout Skit",
            description:
              "Took a single bar from Coffee's Geechi Gotti clash ('Desert Eagle on a tripod') and built a full comedic narrative around her fumbling with folding legs during a pub meet.",
          },
          {
            title: "Round 3 Blue Peter / Gemini Knife Breakdown",
            description:
              "Paired self-deprecating humour ('finding one that likes me') with a razor-sharp comedic deconstruction of Coffee's 'dipping knives in faeces' bar from her Gemini battle.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "SEAN KRAY",
        theme: "Self-Deprecating Opener",
        bar: "I promised myself I wasn't going to call you an absolute slag and I wasn't going to mention all the battlers you shagged / But then I got desperate—like all the battlers you shagged.",
        explanation:
          "Sean Kray immediately sets his dry British tone by turning a fake apology into a sharp double-edged punchline.",
      },
      {
        performer: "SEAN KRAY",
        theme: "Scene Inside Joke",
        bar: "I heard you recently celebrated three years celibacy... We know there's only one celibate battle rapper, and his name is Cooper!",
        explanation:
          "Clowns Coffee's celibacy claim by pivoting into a crowd-pleasing UK battle-rap inside joke.",
      },
      {
        performer: "SEAN KRAY",
        theme: "Name Flip & British Wordplay",
        bar: "I'll stick a knife in Coffee like I can't be arsed to wash a spoon... I'll kill you on my lunch break, I could murder a coffee.",
        explanation:
          "Sean Kray flips his opponent's stage name twice in quick succession using everyday British idioms—stirring coffee with a knife and 'murdering' a hot drink.",
      },
      {
        performer: "SEAN KRAY",
        theme: "British Closer",
        bar: "What, you think the coffin ain't big enough, or you're too thick to fit in? / I jam tarts in a box like Mr. Kipling... Take it from me love, it was exceedingly good.",
        explanation:
          "A quintessentially British Round 1 closer pairing coffin/tart wordplay with Mr Kipling's famous advert tagline.",
      },
      {
        performer: "SEAN KRAY",
        theme: "Booking Gag & Wordplay",
        bar: "I asked for Jaz the Rapper, you got me the shitter version... She's a bisexual OnlyFans model... She asked me if I thought she was beautiful—you know I couldn't give her a straight answer.",
        explanation:
          "Combines a comic phone-call booking story with a deadpan 'straight answer' pun on Coffee's bisexuality.",
      },
      {
        performer: "SEAN KRAY",
        theme: "Comedic Skit",
        bar: "You ain't got time for a tripod... They come with legs that fold! ... You stupid cow, never mind adjusting the legs—shoot the fucking cunts in the head!",
        explanation:
          "The payoff to Sean Kray's Round 2 Borough Market skit mocking Coffee Brown's 'Desert Eagle on a tripod' line from her battle with Geechi Gotti.",
      },
      {
        performer: "SEAN KRAY",
        theme: "UK vs US & Self-Roast",
        bar: "This is Bud Light—that shit don't even taste like beer, it's just Sprite... New York, the city that never sleeps—shuts at 11... What's that one big problem with Black women? Finding one that likes me.",
        explanation:
          "Rapid-fire transatlantic pub banter capped by one of the best-timed self-deprecating punchlines of the clash.",
      },
      {
        performer: "SEAN KRAY",
        theme: "Pen Critique",
        bar: "It's almost like your writing was better when you was on Geechi's team... Then we fast forward to your Gemini battle and you're dipping knives in faeces... Bring one you prepared earlier—put some Blue Peter shit in!",
        explanation:
          "Uses a classic UK Blue Peter reference to hilariously dissect Coffee's 'dipping knives in faeces' line from her Gemini clash.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "Dismissal & Kray Twins Flip",
        bar: "Opened the message: hold on, who the fuck is Sean Kray? ... Hit the PayPal, he ain't my pal, I'ma make Sean pay / You don't have a single battle breaking 5K / You're nothing like a Kray—he do got a lot in common with Ronald though: he ain't a killer, you just gay.",
        explanation:
          "Opens with ruthless view-count disrespect before flipping the Kray Twins surname using Ronnie Kray's real-life history.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "UK Slang & Visual Roasts",
        bar: "With a hat on he look like Percy Pig... Nothing like Brum, but he is a nitty... So I'll throw you off the stage—how do we say that here? Oh yeah, pitch a fag.",
        explanation:
          "Stacks rapid-fire British cultural references—Percy Pig, Birmingham slang, and a cigarette/throw-off-stage pun—to win over the UK crowd in Round 1.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "Pub Imagery Closer",
        bar: "I catch this geezer while he at his favourite pub chilling out / Then the headshot him like a fresh pour—something at the top left spilling out.",
        explanation:
          "Turns a pint of beer at a British pub into a vivid Round 1 gun-bar closer.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "Instant Rebuttal",
        bar: "Does it really matter where I sit my Desert Eagle on a stand? / Because after I shoot it, you won't!",
        explanation:
          "Coffee immediately flips Sean's entire Round 2 Borough Market tripod skit in two crisp bars.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "Personal Angle",
        bar: "He used to be my highest payer on OnlyFans... Remember when you paid me a thousand pounds to watch me finger a beer can? ... Cause see I'm a goon, he's a gooner—we could never shake hands.",
        explanation:
          "Weaponizes her own OnlyFans background into a hilarious, cutting Round 2 angle painting Sean as a banned top subscriber.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "Name Flip & Shock Humour",
        bar: "I feel like a continental breakfast—everybody want coffee in the sheets... I know he drank Starbucks, but he was like 'sheesh, I've never seen coffee cream like that.'",
        explanation:
          "Reclaims her own stage name with bold, crowd-pleasing double entendres.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "UK Localization & History",
        bar: "When I tell you that the beans got with toast, that mean Coffee got a gun... Beat you with the door box money in the head till it registers... Ain't it ironic, Kray? Police say she caught a headshot at the Blind Beggar.",
        explanation:
          "Three deeply researched Round 3 punches in a row—English breakfast, US/UK 'till / register' slang, and the infamous Blind Beggar pub shooting tied to the Krays.",
      },
      {
        performer: "COFFEE BROWN",
        theme: "Transatlantic Wordplay & Closer",
        bar: "I'm American, so you should know it's even easier for me to put pounds on a body... Silencer, potato on the barrel—that's bangers and mash... Since I'm here on UK time with this bitch, you owe me five hours ahead.",
        explanation:
          "Closes Round 3 with relentless UK/US currency, weight, food, and time-zone double entendres.",
      },
    ],
    coolMoments: [
      "Coffee Brown's immediate Round 2 rebuttal to Sean Kray's entire Desert Eagle tripod skit.",
      "Coffee Brown weaving deep UK references—from Percy Pig and the Blind Beggar pub to UK/US 'till / register' and 'bangers and mash' flips—throughout all three rounds.",
      "Sean Kray's Round 1 Mr Kipling 'exceedingly good' closer and Round 3 Blue Peter breakdown of Coffee's Gemini battle.",
    ],
  },
};

export const getDontFlopClashData = (slug: string): DontFlopClashRecord | undefined =>
  dontFlopClashData[slug];
