export interface ClashMoneyPerformanceAnalysis {
  performer: string;
  overview: string;
  lyricalThemes?: string;
  keyTechnicalHighlights?: {
    title: string;
    description: string;
  }[];
}

export interface ClashMoneyNotableBar {
  performer?: string;
  theme?: string;
  bar: string;
  explanation?: string;
}

export interface ClashMoneyClashRecord {
  winner?: string;
  resultSource?: "official" | "lota";
  score?: string;
  host?: string;
  judges?: string[];
  judgementSummary?: {
    verdict: string;
    summary: string;
  };
  clashSummary?: string;
  performanceAnalysis?: ClashMoneyPerformanceAnalysis[];
  notableBars?: ClashMoneyNotableBar[];
  oddMoments?: string[];
  coolMoments?: string[];
  postBattleContext?: string;
}

export const clashMoneyClashData: Record<string, ClashMoneyClashRecord> = {
  "blunt-ted-vs-trickyy": {
    winner: "Blunt Ted",
    resultSource: "official",
    score: "3-0 (Unanimous Judges' Decision)",
    host: "Clash Money Trials (Nottingham)",
    judgementSummary: {
      verdict: "Blunt Ted wins 3-0 (Unanimous Judges' Decision)",
      summary:
        "All three Clash Money judges awarded this three-round Nottingham Trials battle unanimously to Blunt Ted. While two judges noted how close the battle had been across the first two rounds—and both MCs endured brief shaky patches—Blunt Ted recovered faster from his Round 2 slip, landed the biggest comedic haymakers of the night ('Marlon Dingle', 'slide right under me door', and the crowd-reloaded 'bastard son of Sam Allardyce and Bruce Forsyth'), and closed strongly in Round 3 after Trickyy (battling here under his earlier alias Tricksta) suffered a decisive Round 3 choke.",
    },
    clashSummary:
      "Filmed in Nottingham for Clash Money Trials (uploaded 16 June 2015), BLUNT TED and TRICKYY—competing at the time under his earlier battle name Tricksta—squared off in an unapologetically gritty, three-round acapella war packed with dark British humour, local M1 corridor references, and genuine tension. Trickyy arrived off the back of his tryout win over Deco and chose to go first, while Blunt Ted came determined to bounce back from his debut loss to Grazza and prove he belonged on the Nottingham stage.\n\nRound one opened with Trickyy immediately attacking Blunt Ted's lifestyle, appearance, and previous battle choke ('Your last battle was just you spitting a rap, choking and then casually drinking your can'). Keeping a punchy, grime-inflected cadence, Trickyy took shots at Ted shopping in a 99p store, flipped their age gap ('I'm in my prime at 24, you're still fucking shit at 33'), and closed with a crisp backflip/spinning back kick finisher. Blunt Ted answered with ruthless comedic timing—opening with a Scatman/Batman/Sandman sequence before rolling out an ambitious 1-to-10 counting scheme ('First, you're going to come second... lyrical nines will leave ten holes'). From there, Ted had the Nottingham crowd laughing out loud with Emmerdale roasts ('Marlon Dingle in a snapback / spitting image of his uncle Shadrach'), a sharp flip of Trickyy's promo video ('you're so fucking skinny you can lay on the ground and slide right under me door!'), and hungry/Toffee Crisp jokes.\n\nRound two stayed razor-close. Trickyy came out sharp, attacking Ted's real name ('Lee D's never made no CDs, he's got green teeth'), dropping a slick topical punchline ('Why are you even trying to battle Marsden? You beating me would be a bigger heist than Hatton Garden!'), and pressing Ted on their opposite tryout records ('I won my tryout and he lost... you're a backseat rapper, you never get a seat in the front'). Blunt Ted opened his second by dismissing ghostwriting rumours before dismantling Trickyy's Facebook bragging over his debut win—pointing straight into the crowd at Deco ('your opponent that day, Deco, was reading his bars from his phone—that means that dickhead bodied himself!'). Mid-round, Ted briefly stumbled ('Fuck's sake... I've got it, I'm back on it, no sips!') before recovering cleanly into a shockingly dark prop gag holding a tape in his hand that drew audible gasps ('Oh my God!') across the venue.\n\nRound three decided the battle decisively. Trickyy started with real conviction—contrasting his three mixtapes and upcoming EP against Ted's local features, claiming 'Pacquiao and I'm that Mayweather,' calling Ted '99% of all the guys on Jeremy Kyle,' and landing a sharp angle calling out Ted for mocking Grazza's grammar while being dyslexic himself. Midway through the round, however, Trickyy lost his place completely ('It's gone, man. It's gone') and couldn't recover, handing Blunt Ted an open goal. Ted seized the moment with his best round of the night: questioning Trickyy's stage name ('there's another Tricksta, you and him are not the fucking same—anyone that views you didn't actually choose to'), triggering a roaring 'Say that again!' crowd reload with 'the bastard son of Sam Allardyce and Bruce Forsyth, because you've got a chin that looks like a backside with a crack in the middle,' dropping a Pedro mum-joke remix, and closing with a cheeky fake phone-message angle from Ty's little brother. All three judges unanimously gave it to Blunt Ted 3-0—praising the closeness of the clash, Ted's Sam Allardyce punchline, his quicker recovery under pressure, and Trickyy's decisive Round 3 choke.",
    performanceAnalysis: [
      {
        performer: "Blunt Ted",
        overview:
          "Blunt Ted showcased classic UK battle rap personality, fearless dark comedy, and sharp crowd command to sweep all three judges' cards. Despite a brief Round 2 stumble, he refused to fold—recovering on his own terms ('no sips!') to land his shocking prop punchline—and then ran away with Round 3 using crowd-pleasing British pop-culture roasts, real-time Deco crowd work, and a slick fake phone-message closer.",
        lyricalThemes:
          "1-to-10 counting wordplay; British TV & football lookalikes ('Marlon Dingle / Uncle Shadrach', 'Sam Allardyce and Bruce Forsyth'); skinny jokes flipping Trickyy's promo video ('slide right under me door', Toffee Crisp); dismantling Trickyy's debut win over Deco live in front of Deco; dark Round 2 tape prop gag; questioning the 'Tricksta' alias; Pedro mum-joke remix and Ty's little brother phone-message closer.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Counting Scheme, Emmerdale & 'Under Me Door' Flip",
            description:
              "Blended a structured 1-to-10 numerical scheme with laugh-out-loud British imagery ('Marlon Dingle in a snapback') and a surgical promo-video rebuttal.",
          },
          {
            title: "Round 2 Live Deco Callout & Composed Recovery",
            description:
              "Deconstructed Trickyy's prior victory directly in front of Deco in the crowd, then shook off a brief memory slip without panicking to land his memorable dark prop closer.",
          },
          {
            title: "Round 3 'Sam Allardyce & Bruce Forsyth' Reload & Phone Closer",
            description:
              "Capitalised ruthlessly on Trickyy's choke with the biggest reaction of the entire battle ('Say that again!') and a hilarious fake text-message sign-off.",
          },
        ],
      },
      {
        performer: "Trickyy",
        overview:
          "Battling under his earlier alias Tricksta, Trickyy brought confident grime-rooted cadence, sharp topical wordplay, and strong preparation across the first two-and-a-half rounds—with two judges explicitly calling the battle 'very, very close' prior to his Round 3 choke. His Hatton Garden heist bar, age-gap flips, tryout-record angles, and Round 3 Jeremy Kyle / Grazza grammar rebuttal proved he could hang bar-for-bar in acapella before the memory slip derailed his closer.",
        lyricalThemes:
          "Ted's debut battle choke ('casually drinking your can') and Grazza grammar hypocrisy; age gap ('prime at 24, still fucking shit at 33'); real-name 'Lee D / green teeth' and 'Marsden / Hatton Garden' wordplay; tryout record contrast ('backseat rapper'); work ethic (three mixtapes and an EP); Pacquiao/Mayweather and Jeremy Kyle roasts.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Pace, Choke Callback & Age-Gap Closer",
            description:
              "Set an aggressive early tone attacking Blunt Ted's debut choke and 99p-shop lifestyle before closing cleanly with crisp internal rhymes.",
          },
          {
            title: "Round 2 'Hatton Garden' Heist & Tryout Record Angles",
            description:
              "Delivered his sharpest stretch of the battle—pairing a clever surname/topical punch ('Marsden / bigger heist than Hatton Garden') with direct competition logic.",
          },
          {
            title: "Round 3 Strong Start Before Decisive Choke",
            description:
              "Opened Round 3 with heavyweight angles ('Mayweather', 'Jeremy Kyle', calling Ted out for correcting Grazza's grammar while dyslexic) before losing his lines mid-round.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Trickyy",
        theme: "Opening Pub Step & Debut Choke Callback (Round 1)",
        bar: "So it's Blunt Ted, the kind of guy you find pissed up on a pub step, upset ... Your last battle was just you spitting a rap, choking and then casually drinking your can!",
        explanation:
          "Trickyy went straight at Blunt Ted's debut performance on Clash Money Trials, mocking his composure and drinking mid-battle.",
      },
      {
        performer: "Blunt Ted",
        theme: "Basic Maths 1-to-10 Counting Scheme (Round 1)",
        bar: "I've got to teach this dickhead basic maths: so first, you're going to come second in this battle / Third, I heard your mum likes to take four or five dicks in a saddle / Triple sixes... seventh, I'm sending your ass to hell... bun an eighth of cheese... while my lyrical nines will leave ten holes in your cold lifeless body!",
        explanation:
          "Blunt Ted showed genuine technical ambition early in Round 1, weaving every number from one to ten into a single continuous scheme.",
      },
      {
        performer: "Trickyy",
        theme: "99p Shop & Knock His Eyes Straight (Round 1)",
        bar: "You can find my man buying a gift for his lass in a 99p shop with three kids in a pram ... When I spit bars at such a high rate right into this guy's face, I'll knock his fucking eyes straight and stop him looking sideways!",
        explanation:
          "Sharp, punchy acapella cadence mixing relatable working-class ridicule with classic visual battle-rap aggression.",
      },
      {
        performer: "Blunt Ted",
        theme: "Marlon Dingle & Uncle Shadrach Lookalike (Round 1)",
        bar: "And you look like Marlon Dingle in a snapback—and I swear to God, your bitch is the spitting image of his Uncle Shadrach!",
        explanation:
          "Peak British battle-rap comedy—an instant Emmerdale double-reference that lit up the Nottingham crowd.",
      },
      {
        performer: "Trickyy",
        theme: "Prime at 24 vs 33 & Spinning Back Kick Closer (Round 1)",
        bar: "I'm in my prime at 24, you're still fucking shit at 33 ... Carry on, I'll do a backflip, spinning back kick and leave him with a cracked rib and a fat lip to go back with!",
        explanation:
          "Closed Round 1 on a high note, flipping the age gap between the two MCs and landing a crisp multi-syllabic finisher.",
      },
      {
        performer: "Blunt Ted",
        theme: "Promo Chimney Flip & 'Slide Right Under Me Door' (Round 1)",
        bar: "In your videos you said some shit about coming down my chimney... I thought to myself, 'Yo blud, what the fuck for? You're so fucking skinny you can lay on the ground and slide right under me door!'",
        explanation:
          "A brilliant promo-video rebuttal that turned Trickyy's own pre-battle threat into one of the funniest skinny jokes of the clash.",
      },
      {
        performer: "Trickyy",
        theme: "Lee D / Green Teeth & Clean Sweep (Round 2)",
        bar: "Yo, Lee D's never made no CDs, he's got green teeth ... I'm a 3-0 this guy with a clean sweep, then buy some toothpaste and a toothbrush and teach him how to clean teeth!",
        explanation:
          "Opened Round 2 with tight internal rhymes targeting Blunt Ted's real name and hygiene.",
      },
      {
        performer: "Blunt Ted",
        theme: "Toffee Crisp & Bum-Chin Closer (Round 1)",
        bar: "I walked past you earlier with a Toffee Crisp and I could see the saliva—and I could hear his belly rumbling ... Have you seen this bum-chin? It splits off into sections!",
        explanation:
          "Kept the crowd laughing right through to time in Round 1 with relentless observational comedy.",
      },
      {
        performer: "Trickyy",
        theme: "Marsden / Bigger Heist Than Hatton Garden (Round 2)",
        bar: "I didn't even want to clash this Martian—why are you even trying to battle Marsden? You beating me would be a bigger heist than Hatton Garden!",
        explanation:
          "Trickyy's best punchline of the battle—tying his own surname into the 2015 Hatton Garden jewellery heist, repeating it to let the crowd absorb it.",
      },
      {
        performer: "Blunt Ted",
        theme: "Live Deco Callout — 'Bodied Himself' (Round 2)",
        bar: "Your opponent that day, Deco, was reading his bars from his phone—now that means that dickhead bodied himself! Deco, where are you? ... I'm sorry if that decision seemed a little bit harsh—in fact, I ain't fucking sorry because you were chatting shit out of your arse!",
        explanation:
          "Completely deflated Trickyy's Facebook bragging about his debut victory by putting Deco on the spot right inside the venue.",
      },
      {
        performer: "Trickyy",
        theme: "Won My Tryout / Backseat Rapper (Round 2)",
        bar: "Now I'm speaking it blunt because I won my tryout and he lost, so why am I beating the cunt? You're a backseat rapper, you never get a seat in the front—and you dressing up like some sort of G is just a front!",
        explanation:
          "Clever wordplay on Blunt Ted's name and 'front' while hammering home their contrasting Clash Money Trials records.",
      },
      {
        performer: "Blunt Ted",
        theme: "Dark Round 2 Tape Prop Closer (Round 2)",
        bar: "If you was wondering why I've been standing here for this whole time with this tape in my hand, mate, then I'm sorry to break it to you, but about four hours ago when you was on your way here, your bitch mum's pussy got raped!",
        explanation:
          "Recovered cleanly from a mid-round slip ('no sips!') to drop an audibly shocking dark prop gag that one judge specifically highlighted in his decision.",
      },
      {
        performer: "Trickyy",
        theme: "Second Clash in Notts & Eating Beef for Tea (Round 2 Closer)",
        bar: "So it's second clash in Notts, I ain't leaving with a loss / I'm a body bag and tag this twat and leave him in a box ... And if he wants beef, best believe it's going off, because I'm eating beef for tea right after we've just finished off!",
        explanation:
          "Wrapped up a strong Round 2 with confident Nottingham poise and a clean, cheeky closer.",
      },
      {
        performer: "Blunt Ted",
        theme: "Another Tricksta — 'Did It for the Views' (Round 3)",
        bar: "So Tricksta, where did you get that name? Because you see there's another Tricksta, but you and him are not the fucking same ... I can see why you did it, though—you did it for the views, but trust me, anyone that views you didn't actually choose to!",
        explanation:
          "A smart, surgical angle calling out the overlap with the well-known UK hip-hop producer/MC Tricksta.",
      },
      {
        performer: "Trickyy",
        theme: "Three Mixtapes, Pacquiao & Mayweather (Round 3)",
        bar: "I've got three mixtapes and an EP on the way, you just feature with your mates, brother / You can't keep up with Tricksta, bruv, I'm that pacesetter ... I'm talking my man's Pacquiao and I'm that Mayweather!",
        explanation:
          "Opened Round 3 with strong momentum and timely 2015 Mayweather–Pacquiao boxing wordplay.",
      },
      {
        performer: "Blunt Ted",
        theme: "Crowd-Reloaded Sam Allardyce & Bruce Forsyth Bar (Round 3)",
        bar: "And you look like the bastard son of Sam Allardyce and Bruce Forsyth, because you've got a chin that looks like a backside with a crack in the middle!",
        explanation:
          "The biggest punchline of the entire night—drawing shouts of 'Say that again!' from the crowd and earning direct praise from the first judge ('Anyone who mentions Sam Allardyce in a battle gets respect from me').",
      },
      {
        performer: "Trickyy",
        theme: "Jeremy Kyle & Dyslexic Grammar Rebuttal (Round 3)",
        bar: "As a kid he was a feminine child, his favourite band was Destiny's Child, and now he looks like 99% of all the guys on Jeremy Kyle / I saw him dissing Grazza's grammar when he's fucking dyslexic—at least try and get your spellings right if you're going to try and correct it!",
        explanation:
          "Trickyy's sharpest angle of Round 3—holding Ted accountable for mocking Grazza's grammar—right before his unfortunate choke cut the round short.",
      },
      {
        performer: "Blunt Ted",
        theme: "Came to Notty / Not Deco Reading Off a Phone (Round 3)",
        bar: "I know you came to Notty expecting to catch a body, but mate I'm sorry, you're getting lyrical volleys / Because my name's not Deco, I'm not the type to read my bars from my phone!",
        explanation:
          "Tied the Nottingham crowd and Deco callback right back into his Round 3 knockout run.",
      },
      {
        performer: "Trickyy",
        theme: "Gun-Bar Disclaimer & Chalk Outline (Round 2)",
        bar: "I've never seen or had a gun so I don't like to talk about it—but if I did ever get that strap, you'd see his body with that chalk around it!",
        explanation:
          "A refreshingly self-aware UK battle-rap setup that kept his aggression grounded rather than forcing fake gun-talk.",
      },
      {
        performer: "Blunt Ted",
        theme: "Pedro Mum-Joke Remix & Ty's Little Brother Closer (Round 3)",
        bar: "Quickly before I go I'm just going to remix this bar from Pedro: yo, it's mum joke hour! ... Hold on, my phone's going off—yo, Ty, I got a message, it's your little brother: he told me to go and tell Tricksta to go and fuck his mother!",
        explanation:
          "Closed out a 3-0 sweep with a classic Don't Flop/Pedro homage and a hilarious fake phone-message punchline.",
      },
    ],
    oddMoments: [
      "Midway through Round 2, Blunt Ted called out Trickyy's previous opponent Deco directly in the crowd ('Deco, where are you?'), got an 'I'm here!' reply, started to apologise, and immediately flipped it: 'In fact, I ain't fucking sorry because you were chatting shit out of your arse!'",
      "After a brief Round 2 slip ('Fuck's sake... I've got it, I'm back on it, no sips!'), Blunt Ted stood holding a tape prop before delivering a shockingly dark punchline that made the entire room gasp ('Oh my God!').",
      "Trickyy started Round 3 strongly with Mayweather, Jeremy Kyle, and Grazza-grammar bars before hitting a sudden hard choke ('It's gone, man. It's gone') that handed Blunt Ted the decisive round.",
      "Blunt Ted ended Round 3 by pretending his phone went off mid-battle to read out a fake text from Ty's little brother.",
    ],
    coolMoments: [
      "Blunt Ted's Round 3 'bastard son of Sam Allardyce and Bruce Forsyth' chin bar stopping the room cold and sparking repeated 'Say that again!' shouts from the crowd.",
      "Trickyy's topical Round 2 'Why are you even trying to battle Marsden? You beating me would be a bigger heist than Hatton Garden!' punchline.",
      "Blunt Ted's structured 1-to-10 counting scheme and Emmerdale ('Marlon Dingle / Uncle Shadrach') comedy run in Round 1.",
      "Judge 1 opening his unanimous 3-0 verdict by declaring: 'Anyone who mentions Sam Allardyce in a battle gets respect from me.'",
    ],
    postBattleContext:
      "This unanimous 3-0 Trials victory was a standout breakout showcase for Blunt Ted in Nottingham, bouncing back from his debut loss to Grazza with his trademark dark British humour. For Trickyy (who battled on Clash Money under his earlier alias Tricksta before later becoming an Ozone Prizefighter 2024 Season 1 & Season 3 finalist and Season 3 champion), the battle proved an early acapella proving ground—and he would later return to Clash Money to pick up an official grime clash victory over Moses.",
  },

  // Catalogued official verdict (live club audio transcript sparse; full breakdown pending clearer audio)
  "moses-vs-trickyy": {
    winner: "Trickyy",
    resultSource: "official",
    host: "Clash Money",
    judgementSummary: {
      verdict: "Trickyy (as Tricksta) wins (Official Judges' Decision on Reloads)",
      summary:
        "In this live Clash Money grime clash (where Trickyy competed under his earlier alias Tricksta), one judge initially tried to call the battle a draw ('Both of them went in mad—I'm calling it a draw'), before the panel ruled out a draw and awarded the official victory to Tricksta/Trickyy on the strength of earning more reloads ('The reloads did show it—Tricksta got more reloads. Moses went in though as well, both smashed it. Tricksta!').",
    },
    clashSummary:
      "A fiery Clash Money Main grime clash between Moses and Trickyy (performing under his early alias Tricksta). Moses came straight out swinging with clever biblical name-flips ('40 years they won't let Moses in the Promised Land', 'far from biblical', 'unsinkable Titanic'), Pingu beatbox lines, and aggressive personal jabs. Tricksta answered with relentless reloads, dark CCTV/DVD imagery, wrestling slams ('DDT', '3D through a table'), and crowd-moving grime presence ('I'm like an R1, you're like a rollback', 'great pyramid') to take the judges' nod on reloads.",
    performanceAnalysis: [
      {
        performer: "Trickyy",
        overview:
          "Commanding grime energy that pulled the decisive reloads from the room. Even when freestyling or brushing off prep, his cadence and aggression won the judges over.",
        lyricalThemes: "CCTV/DVD murder imagery, wrestling moves (DDT/3D), zombie horde energy, and R1/rollback comparisons.",
        keyTechnicalHighlights: [
          { title: "CCTV / DVD Scheme", description: "Relentless grime opening threatening to sell the footage on DVD." },
          { title: "Wrestling Pocket", description: "Chains 'DDT' straight into 'through a table just like a 3D'." },
        ],
      },
      {
        performer: "Moses",
        overview:
          "Sharp written punches and inventive name-flips. Held his own easily and pushed one judge to try calling a draw.",
        lyricalThemes: "Biblical Moses flips, Titanic/water wordplay, Pingu references, and Instagram/Facebook jabs.",
        keyTechnicalHighlights: [
          { title: "Promised Land Flip", description: "Strong opener: 'for 40 years, they won't let Moses in the Promised Land'." },
          { title: "Far From Biblical", description: "Clean multi-syllabic run: 'mythical / miracle / biblical / fictional / unsinkable'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Moses", theme: "Promised Land", bar: "For 40 years, they won't let Moses in the Promised Lands.", explanation: "Clean biblical opening flip." },
      { performer: "Moses", theme: "Far From Biblical", bar: "Your flaws like your name, mythical — can't beat me, I need any miracle, it's called Moses, but it's far from biblical.", explanation: "Tight multi-syllabic pocket." },
      { performer: "Moses", theme: "Pingu Beatbox", bar: "Put your lips clappin' like Pingu's flippers — trust me, I used her as a beatbox.", explanation: "Playful grime closer." },
      { performer: "Moses", theme: "Sausage Down the High Street", bar: "It's like throwing a sausage down the high street — I couldn't breathe.", explanation: "Classic UK comedy imagery." },
      { performer: "Moses", theme: "Hashtag", bar: "Closest thing you come to drugs — hashtag.", explanation: "Short, punchy jab." },
      { performer: "Moses", theme: "Insta-Hard", bar: "Put your roses on Instagram — you spit one bar, think you're Insta-hard.", explanation: "Social-media wordplay." },
      { performer: "Moses", theme: "Septic Breath", bar: "You should get a Tic-Tac cause you got septic breath.", explanation: "Quick disrespect bar." },
      { performer: "Moses", theme: "Nice iPad", bar: "You're gonna get smashed like a nice iPad.", explanation: "Modern grime simile." },
      { performer: "Trickyy", theme: "CCTV / DVD", bar: "See me bagging up a body blatantly on the CCTV... go sell the footage on a DVD.", explanation: "Big crowd-pleasing reload scheme." },
      { performer: "Trickyy", theme: "Leaking Burgundy", bar: "You get burnt with my verbal murder — leave the guy leaking burgundy.", explanation: "Sharp grime imagery." },
      { performer: "Trickyy", theme: "DDT / 3D", bar: "If she act up, get hit with a DDT... through a table just like a 3D.", explanation: "High-energy wrestling pocket." },
      { performer: "Trickyy", theme: "Zombie Horde", bar: "Feeding on brains like a zombie horde.", explanation: "Relentless mid-round cadence." },
      { performer: "Trickyy", theme: "R1 / Rollback", bar: "I'm like an R1, you're like a rollback.", explanation: "Clean motorbike/levels flip." },
      { performer: "Trickyy", theme: "Clash 10 Man", bar: "I would clash 1, 3, 7 or 10 man — if you wanna clash me, don't talk ten-fam.", explanation: "Confident grime veteran boast." },
      { performer: "Trickyy", theme: "Great Pyramid", bar: "I'm so fucking sick of these men... I don't got years of mystery like the Great Pyramid.", explanation: "Strong closing bar." },
    ],
    oddMoments: [
      "One judge initially tried to call the clash a draw before the panel awarded it to Tricksta/Trickyy on reloads.",
    ],
    coolMoments: [
      "Both MCs trading relentless energy — Moses with biblical wordplay and Trickyy with crowd-shaking reloads.",
    ],
    postBattleContext:
      "A standout early grime clash under Trickyy's Tricksta alias, adding another official Clash Money win to his archive.",
  },

  "deco-vs-trickyy": {
    winner: "Trickyy",
    resultSource: "official",
    score: "5-0 (Unanimous Judges' Decision)",
    host: "Clash Money Trials (Nottingham)",
    judges: ["Judge 1", "Blunted", "The Professor", "Judge 4", "Judge 5"],
    judgementSummary: {
      verdict: "Trickyy (as Tricksta) wins 5-0 (Unanimous Judges' Decision)",
      summary:
        "All five Clash Money Trials judges—including Blunted and The Professor—awarded this three-round Nottingham basement clash unanimously to Trickyy (battling here under his earlier alias Tricksta). Every judge praised Trickyy's superior preparation, flows, complexity, and punchlines, while noting that Deco visibly read his rounds off his phone with shaking hands and was advised to treat the debut as a learning curve and memorise his material next time.",
    },
    clashSummary:
      "Filmed in a packed, sweltering Nottingham basement for Clash Money Trials (uploaded 16 May 2015), local teenager DECO stepped up against Lancashire visitor TRICKYY—competing at the time under his earlier battle name Tricksta—in a three-round acapella tryout where the host even joked the winner would walk away with a Toffee Crisp. Having decided off camera to go first, Trickyy brought seasoned composure, sharp grime-influenced delivery, and zero hesitation, while Deco—still literally in school—landed a handful of genuinely funny local digs despite reading his lyrics off his phone.\n\nRound one saw Trickyy immediately go for the jugular, mocking Deco's pouting profile photos, dropping ruthless family and age angles ('I'm just glad that I'm not his dad—so is Chris Feeney and the rest of the lads'), comparing Deco to 'Roger from American Dad,' exposing his bad-boy persona as 'curtain twitching like a nosy neighbour,' and joking that 'it's Clash Money, but I ain't seen no cash for this clash' before closing with 'leave your slides gashed looking like bangers and mash.' Deco opened his first by turning his youth into an angle ('You've just been schooled by someone who's literally still at school!') before pausing mid-round to check his phone ('Um, one sec'). He recovered to land the biggest laugh of his entire performance—an ATM/Jobseeker's jab ('check his local ATM every fortnight at about 11:59 withdrawing his Jobseeker's') that even made Trickyy laugh and admit aloud, 'I can't front, that's been me many times!'\n\nRound two belonged cleanly to Trickyy. Opening by checking the pronunciation of his opponent's name ('Is it Deco or Deco?'), he flipped it into a sharp football punchline ('I'll take a red card just to take out this Deco'), mocked Deco and 'ten of his mates who all chip £2 on a tenner's of his,' contrasted their upbringings ('When I was your age I was peddling gear, and you still pedal a push bike with your foot as a brake'), and delivered a dark topical punchline referencing the 2015 Germanwings tragedy ('get dropped on purpose like a Germanwings—lock the pilot out his seat'). Deco fired back with solid written angles—accusing Trickyy of faking his Facebook out of shame, mocking a SoundCloud track crying about his ex, comparing him to a 'tribute act for MC Devvo,' and closing with a 'Die Hard With a Vengeance' bar—though his phone-reading undercut his conviction.\n\nRound three sealed the whitewash. Trickyy tore into Deco's cypher video ('one can't keep in time, the other can't rhyme or spit'), advised him to 'try really projecting instead of seeking attention,' claimed his secret obsession was Googling Justin Bieber, dropped a sharp geography flip ('I came all the way from Lancashire today just to come tie you in knots'), and closed with a cheeky photo-ID punchline that drew big laughs and applause. Deco stumbled at the start of his third ('Wait, wait') before recovering to attack Trickyy's longevity ('spraying out in '08, but you still ain't got 10k views to your name') and youth-looking appearance ('this guy still gets ID'd for filters and Rizla'). All five judges unanimously gave the battle 5-0 to Trickyy (Tricksta), praising his flows, punchlines, and stage readiness while encouraging Deco to come back prepared without his phone.",
    performanceAnalysis: [
      {
        performer: "Trickyy",
        overview:
          "Battling under his earlier alias Tricksta, Trickyy delivered a composed, polished 5-0 tryout clinic. He controlled the Nottingham basement from his first bar, blending clean grime-derived cadences, sharp football and topical punchlines, and confident stage presence without a single stumble—earning instant credibility on the Clash Money Trials roster.",
        lyricalThemes:
          "Deco's pouting profile pics and youth ('Roger from American Dad', push-bike brake, photo-ID closer); 'Deco' football red-card wordplay; Clash Money / no-cash humour; dark 2015 Germanwings topical scheme; roasting Deco's cypher video and Justin Bieber punchline; Lancashire-to-Nottingham ('tie you in knots') geography flip.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Stage Command & Relentless Imagery",
            description:
              "Immediately established the gap in experience with punchy multi-syllabics ('Roger from American Dad', 'curtain twitching like a nosy neighbour', 'bangers and mash').",
          },
          {
            title: "Round 2 'Deco' Red-Card Flip & Topical Germanwings Scheme",
            description:
              "Opened by clarifying Deco's pronunciation to set up a crisp football punchline, then stacked sharp age-gap and dark topical wordplay.",
          },
          {
            title: "Round 3 Cypher Breakdown & 'Lancashire / Tie You in Knots' Closer",
            description:
              "Closed out the 5-0 sweep with ruthless cypher-video critique, crisp wordplay ('Lancashire / tie you in knots'), and a crowd-pleasing photo-ID closer.",
          },
        ],
      },
      {
        performer: "Deco",
        overview:
          "Despite being visibly nervous, reading his bars from his phone with shaking hands, and slipping at the start of Round 3, school-aged Deco showed genuine flashes of writing wit. His Round 1 Jobseeker's ATM joke got a huge room laugh and a candid co-sign from Trickyy himself, and his MC Devvo, SoundCloud ex, and '08 views angles gave him respectable material even in a clear 5-0 defeat.",
        lyricalThemes:
          "Being literally still in school ('early April Fools'); Jobseeker's ATM fortnightly joke; bags under the eyes and smack/crack wordplay; Trickyy's Facebook name and SoundCloud breakup song; MC Devvo tribute-act lookalike; spraying since '08 without 10k views and getting ID'd for filters and Rizla.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'Still at School' & Jobseeker's ATM Haymaker",
            description:
              "Landed the single biggest laugh of his night with the 11:59 fortnightly Jobseeker's bar—earning an audible laugh and admission from Trickyy.",
          },
          {
            title: "Round 2 SoundCloud Ex & MC Devvo Lookalike Angles",
            description:
              "Showed real research and UK comedic instinct with his SoundCloud breakup jab and MC Devvo resemblance bar.",
          },
          {
            title: "Round 3 Longevity & 'ID'd for Filters' Closer",
            description:
              "Recovered from an early restart to close with sharp bars attacking Trickyy's view count since '08 and youthful look.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Trickyy",
        theme: "Opening / Profile Pics (Round 1)",
        bar: "You told me it was Deco, I was like, 'All right, sick'—then I checked him out, pictures of him pouting on his profile pics!",
        explanation: "Immediately undercuts Deco's credibility by mocking his social-media selfies.",
      },
      {
        performer: "Trickyy",
        theme: "Family Angle (Round 1)",
        bar: "I know it's kind of low and I shouldn't have even looked at that—I'm just glad that I'm not his dad, so is Chris Feeney and the rest of the lads!",
        explanation: "Ruthless local-name-drop punchline that set a ruthless early tone.",
      },
      {
        performer: "Trickyy",
        theme: "Race / Pace Metaphor (Round 1)",
        bar: "See, if this was a race, you'd be left at the back—I'd be setting the fastest lap records and that!",
        explanation: "Clean grime-rooted braggadocio flexing his pace and experience.",
      },
      {
        performer: "Trickyy",
        theme: "Lookalike Roast (Round 1)",
        bar: "You look like Roger from American Dad!",
        explanation: "Sharp animated lookalike jab that landed cleanly in the basement.",
      },
      {
        performer: "Trickyy",
        theme: "Paranoia Imagery (Round 1)",
        bar: "I'm here to expose this faker—he'll be at the window curtain twitching like a nosy neighbour!",
        explanation: "Dismantles Deco's tough-guy persona with classic British suburban imagery.",
      },
      {
        performer: "Trickyy",
        theme: "League Flip & Closer (Round 1)",
        bar: "So it's Clash Money, but I ain't seen no cash for this clash—leave your slides gashed looking like bangers and mash!",
        explanation: "Clever meta-flip on the league's name paired with a vivid Round 1 closer.",
      },
      {
        performer: "Trickyy",
        theme: "Name Flip / Football (Round 2)",
        bar: "Is it Deco or Deco? I ain't about to let no dead bloke get through my defence, so I'll take a red card just to take out this Deco!",
        explanation: "Crowd-pleasing football wordplay flipping Deco's name into former Chelsea/Portugal midfielder Deco.",
      },
      {
        performer: "Trickyy",
        theme: "Broke / Weed Angle (Round 2)",
        bar: "I'm about to tear this kid in front of ten of his mates who all chip £2 on a tenner's of his!",
        explanation: "Hilarious UK teenager joke mocking Deco and his mates pooling £2 each for a ten-bag.",
      },
      {
        performer: "Trickyy",
        theme: "Age-Gap Contrast (Round 2)",
        bar: "When I was your age, I was peddling gear—and you still pedal a push bike with your foot as a brake!",
        explanation: "Crisp 'peddling / pedal' homophone highlighting the gap in life experience.",
      },
      {
        performer: "Trickyy",
        theme: "Topical Dark Humour (Round 2)",
        bar: "Stop flexing your arms on the urban ting, 'cause you'll get dropped on purpose like a Germanwings—lock the pilot out his seat and that!",
        explanation: "Shock-value topical punchline referencing the March 2015 Germanwings flight crash.",
      },
      {
        performer: "Trickyy",
        theme: "Cypher Critique (Round 3)",
        bar: "You and your boys bouncing around in that cypher vid thinking you were kind of sick—one can't keep in time, the other can't rhyme or spit!",
        explanation: "Direct research angle tearing apart Deco's online cypher footage.",
      },
      {
        performer: "Trickyy",
        theme: "Delivery Advice (Round 3)",
        bar: "This adolescent isn't even a worthy contestant—you ain't ever progressing, so here's a suggestion: try really projecting instead of seeking attention!",
        explanation: "Tight multi-syllabic rhyme chain lecturing Deco on stage craft.",
      },
      {
        performer: "Trickyy",
        theme: "Pop-Culture Jab (Round 3)",
        bar: "After this battle you'll be feeling rejection—especially when I tell them all his secret obsession is searching pictures on Google of Justin Bieber's erection!",
        explanation: "Comedic shock punchline continuing the '-ection' rhyme scheme.",
      },
      {
        performer: "Trickyy",
        theme: "Geography Wordplay (Round 3)",
        bar: "So stop thinking that you might have a shot—I came all the way from Lancashire today just to come tie you in knots!",
        explanation: "Slick wordplay flipping Nottingham ('Notts') into 'tie you in knots' after travelling from Lancashire.",
      },
      {
        performer: "Trickyy",
        theme: "Age / Photo-ID Closer (Round 3)",
        bar: "After this she can come ride on my cock—but first I want to see some form of photo ID to make sure that she's right for the job!",
        explanation: "Cheeky Round 3 closer drawing huge laughter and applause from the Nottingham crowd.",
      },
      {
        performer: "Deco",
        theme: "Opening Flip (Round 1)",
        bar: "So this guy here thinks it's funny to clash a minor—really you must think I'm good-looking!",
        explanation: "Turns the age gap straight back on Trickyy in his opening bars.",
      },
      {
        performer: "Deco",
        theme: "School Wordplay (Round 1)",
        bar: "When you said you were gonna clash my name I raw thought you had me on for an early April Fools—you've just been schooled by someone who's literally still at school!",
        explanation: "Clever double meaning on 'schooled' leaning proudly into his own age.",
      },
      {
        performer: "Deco",
        theme: "Jobseeker's Haymaker (Round 1)",
        bar: "If you really want to catch this guy, then check his local ATM every fortnight at about 11:59 withdrawing his Jobseeker's!",
        explanation: "Biggest laugh of Deco's entire battle—even Trickyy laughed and admitted 'I can't front, that's been me many times!'",
      },
      {
        performer: "Deco",
        theme: "Appearance Roast (Round 1)",
        bar: "Withdrawing his Jobseeker's P's, you ain't over the grease—and them bags under your eyes go way more deep than you've had no sleep!",
        explanation: "Follows up the ATM punchline with a sharp look-based dig.",
      },
      {
        performer: "Deco",
        theme: "Smack / Crack Wordplay (Round 1)",
        bar: "I'm smelling some smack hidden in between this crack, and that's the favourite place where the fiend loves to search for his bags!",
        explanation: "Gritty Round 1 closer tying back to the 'bags under your eyes' setup.",
      },
      {
        performer: "Deco",
        theme: "Opening Threat (Round 2)",
        bar: "I'm going to make you hurt and cry, you're not certified—if this twat says 'you know' one more time, I'm going to buck him in the face!",
        explanation: "Mocks Trickyy's verbal filler to open Round 2.",
      },
      {
        performer: "Deco",
        theme: "Facebook Angle (Round 2)",
        bar: "Don't underestimate me 'cause I'm at the peak of my game—do you have to fake your Facebook 'cause you've got shame to your name?",
        explanation: "Calls out Trickyy's online alias with a clean internal rhyme.",
      },
      {
        performer: "Deco",
        theme: "SoundCloud Ex Angle (Round 2)",
        bar: "How can he think his lyrics will get him a wage when he made a song crying about his ex on his SoundCloud page?",
        explanation: "Effective research bar exposing an emotional track from Trickyy's catalogue.",
      },
      {
        performer: "Deco",
        theme: "Goalkeeper Wordplay (Round 2)",
        bar: "No wonder she cheated with your messed-up facial features—and he loves juggling balls, but nothing like goalkeepers!",
        explanation: "Piles on after the SoundCloud angle with a quick punchline.",
      },
      {
        performer: "Deco",
        theme: "MC Devvo Lookalike (Round 2)",
        bar: "I'm a polite guy, I usually say hello—but I looked at your face and thought you were a tribute act for MC Devvo!",
        explanation: "Spot-on UK cult-comedy lookalike dig referencing Yorkshire character MC Devvo.",
      },
      {
        performer: "Deco",
        theme: "Research / Movie Closer (Round 2)",
        bar: "I hope you've learnt one lesson: do your research before you walk through the entrance—like Bruce Willis, Die Hard With a Vengeance!",
        explanation: "Closes Round 2 with a classic action-film punchline.",
      },
      {
        performer: "Deco",
        theme: "Grime / Aggression (Round 3)",
        bar: "You swore this ain't grime at all—swinging paws, I'll be licking jaws, you'll get the full force, I'ma win this war!",
        explanation: "Recovers from an early Round 3 restart with rapid grime-style internal rhymes.",
      },
      {
        performer: "Deco",
        theme: "Views / Longevity Angle (Round 3)",
        bar: "So I see you've been doing your thing since back in day, spraying out in '08—but you still ain't got 10k views to your name!",
        explanation: "Strong veteran-vs-newcomer angle questioning Trickyy's online traction since 2008.",
      },
      {
        performer: "Deco",
        theme: "Chipmunk / Grime Scene (Round 3)",
        bar: "Tricksta's a chipmunk, just a grime-scene leech!",
        explanation: "Takes a quick jab at Trickyy's stature and grime-scene credentials.",
      },
      {
        performer: "Deco",
        theme: "ID'd Closer (Round 3)",
        bar: "This guy still gets ID'd for filters and Rizla—get out of the spot, like bye-bye, see you later!",
        explanation: "Flips Trickyy's age jokes back on him to close out Round 3.",
      },
    ],
    oddMoments: [
      "The host kicked off the Nottingham basement battle by joking that 'the winner wins a Toffee Crisp tonight!'",
      "Midway through Round 1, Deco had to pause ('Um, one sec') to read his lyrics off his phone with visibly shaking hands—something multiple judges cited directly in their 5-0 verdict.",
      "When Deco dropped his fortnightly 11:59 ATM Jobseeker's joke, Trickyy broke character laughing and openly admitted: 'I can't front, that's been me many times!'",
      "Deco stumbled at the opening of Round 3 ('Wait, wait') before restarting his grime-style opening lines.",
    ],
    coolMoments: [
      "Trickyy opening Round 2 by asking 'Is it Deco or Deco?' before immediately turning it into 'I'll take a red card just to take out this Deco!'",
      "Deco landing the biggest crowd laugh of his night with the '11:59 fortnightly Jobseeker's' ATM joke despite being a nervous school-aged debutant.",
      "Trickyy's crisp Lancashire-to-Nottingham geography punchline: 'I came all the way from Lancashire today just to come tie you in knots!'",
      "The Professor giving Deco encouraging post-battle feedback after the 5-0 verdict: 'That don't mean don't do it again, bro—take it as a learning curve.'",
    ],
    postBattleContext:
      "This unanimous 5-0 Trials victory launched Trickyy (then competing as Tricksta) onto the Clash Money radar in Nottingham—leading directly into his memorable Clash Money Trials battle against Blunt Ted (where Blunt Ted famously pointed Deco out in the crowd to joke about Deco reading off his phone!). Trickyy would later go on to win a Clash Money grime clash against Moses and become an Ozone Prizefighter 2024 Season 1 & Season 3 finalist and Season 3 champion.",
  },

  "brizzaling-vs-kinell": {
    winner: "Kinell",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Clash Money Main Stage Clash)",
    host: "Clash Money (Nottingham — Rocket Balls 1)",
    judgementSummary: {
      verdict: "Kinell edges Brizzaling (LOTA Editorial Verdict — Unjudged Main Stage Clash)",
      summary:
        "In this wild, unapologetically gritty Nottingham clash on Clash Money's Rocket Balls 1 card (sponsored by Mary Jane UK), Kinell (Carl Dunlop) edges Brizzaling (Bridey Squires) on sharper crowd-pleasing comedy, cleaner punchline economy, and relentless name-flipping across all three rounds. Brizzaling impressed with inventive writing, vivid imagery ('Blu-Tack as chewing gum,' 'pours acid on his cereal,' 'no weight... such a dumbbell,' 'limited leg room on a Ryanair flight,' and her eerie Round 3 'Carl Dunlop drowned at sea' closer), but Kinell stole the room from his opening 2016 Harambe line ('Cincinnati zookeepers will have me shot') through 'MC Discharge,' 'avocados,' 'Bridal Squirrel,' his 'Blunt Ted ghostwritten' jab, 'alternative models,' and his deadpan 'process of elimination we are actually related' Round 3 closer.",
    },
    clashSummary:
      "Filmed in Nottingham for Clash Money's Rocket Balls 1 event (uploaded 29 June 2016, sponsored by Mary Jane UK), BRIZZALING (Bridey Squires) and Nottingham battle-rap and poetry-slam veteran KINELL (Carl Dunlop) delivered an outrageously filthy, razor-sharp three-round acapella clash that swung wildly between surreal British comedy, dark shock humour, and genuine penmanship.\n\nRound one set the tone immediately. Brizzaling opened with bold aggression—calling out Kinell's slurring delivery ('did you use a whole pack of Blu-Tack as chewing gum?'), referencing Montgomery Burns' pill cabinet, dropping an American History X curb-stomp bar, and painting Carl as someone who 'pours acid on his cereal.' Kinell fired straight back with a nuclear 2016 Harambe opener ('when the footage drops, Cincinnati zookeepers will have me shot!') before announcing 'the most violent, offensive display of filth, hatred and misogyny the great city of Nottingham has ever seen.' From there he tore into Brizzaling's face ('nose genuinely looks like a smackhead's finger'), mocked her 'avocados' lifestyle, and branded her 'MC Discharge' ('discharge bars!').\n\nRound two kept both MCs trading haymakers. Brizzaling leaned into her own moniker ('it's Brizzaling, my bars so hot they're sizzling'), roasting Kinell's skinny frame ('pull your socks and trousers up... need ten good-up dinners down you... how the fuck does it work out that he's such a dumbbell?'), comparing him to a white guy at Hare Krishna rituals and a hobbit-ring thief, and closing with 'what's the Wicked Witch's business to a legitimate supervillain?' Kinell answered with surgical, crowd-pleasing comedy—flipping his own 'skinny, sharp with angles' traits into 'makes for a shit pair of eyebrows,' exposing her government name ('Bridey Squires autocorrects to Bridal Squirrel—genital grooming is kind of a bushy tail'), flexing his insane schedule ('third battle in four weeks... chewing the Ritalin'), and dropping a cheeky Nottingham callback ('so confident of winning this shit I contacted Blunt Ted and he's ghostwritten this bit').\n\nRound three brought both MCs' sharpest concepts. Brizzaling unleashed a blistering list of annoyances ('toothache, period pains, migraines... rotting veins, mosquito bites, limited leg room on a Ryanair flight'), tossed in a Game of Thrones 'Cersei Lannister' reference, and closed with an eerie real-life namesake angle ('last year Carl Dunlop died at sea... sucked down this whirlpool—seems to me all the Carl Dunlops drown'). Kinell closed just as ruthlessly: pulling rank from the poetry-slam circuit ('I'll beat you at slam poetry, acapella battle, or on beat'), delivering a sharp 'alternative models' rant, landing 'equal rights' wordplay, and detonating his deadpan closer ('not once looked at your holiday pictures and masturbated—given you're not overweight and you're not underage, by process of elimination we are actually related!'). With no official judges' decision recorded on the tape, LOTA awards the editorial edge to Kinell for the higher laugh-per-bar ratio and cleaner crowd control across all three rounds.",
    performanceAnalysis: [
      {
        performer: "Kinell",
        overview:
          "Kinell delivered a masterclass in fearless, self-aware UK battle-rap comedy. Combining a razor-sharp 2016 Harambe opener with relentless personal tags ('MC Discharge', 'Bridal Squirrel', 'avocados'), a hilarious Blunt Ted ghostwriting nod, and devastating deadpan closers ('process of elimination we are actually related'), he commanded the Nottingham room from start to finish.",
        lyricalThemes:
          "2016 Harambe opener; 'smackhead's finger' nose roasts; 'avocados' & 'MC Discharge'; 'Bridey Squires / Bridal Squirrel'; third battle in four weeks & Ritalin; 'Blunt Ted ghostwritten' callback; poetry slam pedigree; 'alternative models'; 'equal rights' & deadpan cousin closer.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Harambe Opener & 'MC Discharge' Tag",
            description:
              "Immediately hooked the Nottingham crowd with a timely topical opener before coining a sticky, crowd-chantable nickname.",
          },
          {
            title: "Round 2 'Bridal Squirrel' Autocorrect & Blunt Ted Callback",
            description:
              "Turned Bridey Squires' real name into pure comedy while tying his round seamlessly into Clash Money Nottingham lore.",
          },
          {
            title: "Round 3 'Process of Elimination' Deadpan Closer",
            description:
              "Flawlessly executed dark UK self-deprecating humour to seal the battle on a high.",
          },
        ],
      },
      {
        performer: "Brizzaling",
        overview:
          "Brizzaling showed fearless presence and inventive writing against an experienced Nottingham specialist. Her Round 1 'Blu-Tack as chewing gum' and 'acid on his cereal' imagery, Round 2 'dumbbell' weight flip, and Round 3 'Ryanair flight' annoyance chain and 'Carl Dunlop drowned at sea' closer proved she could trade creative concepts bar-for-bar.",
        lyricalThemes:
          "Kinell's slurring delivery ('Blu-Tack as chewing gum'); 'acid on his cereal'; 'American History X'; skinny/weightless roasts ('Skellybob', 'dumbbell'); Hare Krishna & Gollum lookalikes; 'Ryanair flight' annoyance barrage; 'Cersei Lannister' & 'Girl With the Dragon Tattoo'; 'Carl Dunlop died at sea' closer.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'Blu-Tack' & 'Acid on His Cereal' Imagery",
            description:
              "Established creative visual punchlines straight out of the gate against a hostile local favourite.",
          },
          {
            title: "Round 3 'Ryanair Flight' List & 'Carl Dunlop Drowned' Closer",
            description:
              "Finished with her strongest round—blending relatable British comedy with a memorable namesake fatality angle.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Kinell",
        theme: "Round 1 Cincinnati Zookeepers (Harambe) Opener",
        bar: "When the footage drops, Cincinnati zookeepers will have me shot!",
        explanation: "Timely, room-shaking 2016 Harambe topical opener launching his battle in Nottingham.",
      },
      {
        performer: "Kinell",
        theme: "Round 1 Most Violent Display in Nottingham",
        bar: "Who among you is ready for the most violent, offensive display of filth, hatred and misogyny the great city of Nottingham has ever seen?",
        explanation: "Classic pro-wrestling heel setup getting the whole crowd locked in.",
      },
      {
        performer: "Kinell",
        theme: "Round 1 Nose Like a Smackhead's Finger",
        bar: "Your nose genuinely looks like a smackhead's finger—all manky, bust capillaries, and your chin's the same but a bit bigger, like an image from a magnified mirror!",
        explanation: "Brutal, vivid visual roast earning big reactions early.",
      },
      {
        performer: "Kinell",
        theme: "Round 1 Close to a Million",
        bar: "I do not want to speculate as to how many dicks you've had in you—it could be a really low figure, on the other end of the spectrum it could be something close to a million!",
        explanation: "Deadpan delivery selling a classic battle-rap exaggeration.",
      },
      {
        performer: "Kinell",
        theme: "Round 1 Avocados Office Joke",
        bar: "You are the kind of person who goes on about avocados constantly—'I know it's really hard to get a perfectly ripe avocado from your office.' Shut the fuck up about avocados!",
        explanation: "Hilarious relatable middle-class caricature contrasting Nottingham grit.",
      },
      {
        performer: "Kinell",
        theme: "Round 1 MC Discharge Tag",
        bar: "Despite all this healthy shit you eat, you've always got some kind of disease—in fact you even follow through when you queef: discharge bars! Your grime name is MC Discharge!",
        explanation: "Coined a devastating running tag he rode through the rest of the clash.",
      },
      {
        performer: "Kinell",
        theme: "Round 2 Skinny, Sharp With Angles / Eyebrows",
        bar: "You said I'm skinny, but I'm sharp and I got angles—those are the attributes that help me win battles. But skinny, sharp with angles makes for a shit pair of eyebrows!",
        explanation: "Smart self-deprecating setup flipped instantly onto Brizzaling's look.",
      },
      {
        performer: "Kinell",
        theme: "Round 2 Government Name — Bridal Squirrel",
        bar: "The real name for Brizzaling is Bridey Squires—your government name autocorrects to Bridal Squirrel! Heard the story about your genital grooming is kind of a bushy tail!",
        explanation: "Hilarious autocorrect name-flip with a cheeky punchline.",
      },
      {
        performer: "Kinell",
        theme: "Round 2 Third Battle in Four Weeks & Ritalin",
        bar: "This is my third battle in four weeks showing no signs of bristling—working full-time like I'm chewing the Ritalin!",
        explanation: "Sharp work-ethic flex flipping her own stage name ('bristling').",
      },
      {
        performer: "Kinell",
        theme: "Round 2 Blunt Ted Ghostwritten Callback",
        bar: "I am so confident of winning this shit that I contacted Blunt Ted and he's ghostwritten this bit!",
        explanation: "Brilliant Clash Money Nottingham meta-joke referencing fellow local battler Blunt Ted.",
      },
      {
        performer: "Kinell",
        theme: "Round 3 Slam Poetry & Acapella Pedigree",
        bar: "I'll beat you at slam poetry, acapella battle, or on a beat—you don't even win poetry slams like I do, so you tried battle rap!",
        explanation: "Asserts genuine real-world lyrical hierarchy opening Round 3.",
      },
      {
        performer: "Kinell",
        theme: "Round 3 Alternative Models Rant",
        bar: "Like those girls who decide they're gonna become alternative models because they're massively fat—it's all just selling well-packaged shit at an inflated price!",
        explanation: "Cutting observational comedy hitting with precision.",
      },
      {
        performer: "Kinell",
        theme: "Round 3 Equal Rights Wordplay",
        bar: "You'll get clapped with the left hand about three or four times—don't worry, I'm not sexist, you'll get equal rights!",
        explanation: "Crisp classic battle-rap left/right double entendre.",
      },
      {
        performer: "Kinell",
        theme: "Round 3 Process of Elimination Closer",
        bar: "We have been mates on Facebook for ages, but I have not once looked at your holiday pictures and masturbated—given that you're not overweight and you're not underage, by process of elimination we are actually related!",
        explanation: "Arguably the funniest punchline of the entire clash—pure dark self-deprecating British wit.",
      },
      {
        performer: "Kinell",
        theme: "Round 3 Transgender Queen Sign-Off",
        bar: "Obviously Aunty Discharge is my cousin—looking like the transgender Queen!",
        explanation: "Ties his Round 1 nickname straight into his Round 3 closer.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Choke on Your Chuckle",
        bar: "You said to me that you're just doing this for a laugh—I'll make you choke on your chuckle!",
        explanation: "Confident opening jab flipping Kinell's pre-battle attitude.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Montgomery Burns' Pill Cabinet",
        bar: "Botched every bit of your stash—plus Montgomery Burns' pill cabinet and his nuclear power plant!",
        explanation: "Playful Simpsons reference setting up her drug/health angle.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Blu-Tack as Chewing Gum",
        bar: "How does one's mouth get so slack on the slurring front? Did you use a whole pack of Blu-Tack as chewing gum?!",
        explanation: "Creative visual punchline attacking Kinell's vocal articulation.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 American History X",
        bar: "Maybe he got curb-stomped, but that don't make this battle American History X!",
        explanation: "Sharp film reference adding grit to Round 1.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Pours Acid on His Cereal",
        bar: "Carl's found his calling—now every morning he pours acid on his cereal!",
        explanation: "Vivid surreal comedy capping her opening round.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Chaotic vs Hypnotic Closer",
        bar: "His delivery is chaotic, I'm hypnotic—truthfully, he wails!",
        explanation: "Clean contrast wrapping up Round 1 strongly.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Bars So Hot They're Sizzling",
        bar: "It's Brizzaling, my bars so hot they're sizzling—pull your socks and your trousers up, in every sense you're sagging!",
        explanation: "Sharp name-scheme opening Round 2.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Skellybob & Ten Dinners",
        bar: "My pile of butchered walking dead—you already look like a Skellybob anyway, you need ten good-up dinners down you!",
        explanation: "Classic working-class skinny roast drawing laughs.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 No Weight / Such a Dumbbell",
        bar: "There's no weight in his lyrical or physical self—so how the fuck does it work out that he's such a dumbbell?!",
        explanation: "Her cleanest double entendre of the entire battle.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Hare Krishna & Hobbit Rings",
        bar: "One of them white guys you find at Hare Krishna rituals—you talk the talk when you're a thief who steals precious rings from hobbits!",
        explanation: "Hilarious double-barrelled Lord of the Rings / lookalike roast.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Wicked Witch vs Supervillain",
        bar: "What's the Wicked Witch's business to a legitimate supervillain? Slow it down—you're a fucking shortcut with a nose like a heroin addict's finger!",
        explanation: "Direct rebuttal flipping Kinell's own Round 1 nose line right back at him.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Limited Leg Room on a Ryanair Flight",
        bar: "You sound like toothache, period pains mixed in with migraines, rotting veins, babies crying, mosquito bites, and limited leg room on a Ryanair flight!",
        explanation: "Relatable, tightly stacked British annoyance scheme opening Round 3.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Cersei Lannister",
        bar: "What will your kids think? Not when you birth crap babies, friend—you shame like Cersei Lannister!",
        explanation: "Timely 2016 Game of Thrones reference mid-Round 3.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Girl With the Dragon Tattoo",
        bar: "Sucks for you that I'm more dark than Girl With the Dragon Tattoo!",
        explanation: "Confident literary/film flex matching Kinell's dark humour.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Carl Dunlop Drowned at Sea Closer",
        bar: "True story: last year Carl Dunlop died at sea, yes a man with exactly your name—the tide pulled him down on holiday in Spain... seems to me all the Carl Dunlops drown!",
        explanation: "Eerie, memorable real-life namesake closer wrapping up her strongest round.",
      },
    ],
    oddMoments: [
      "Both MCs brought up the exact same insult—calling the other's nose a 'smackhead's / heroin addict's finger'!",
      "Kinell casually paused his Round 2 to joke that fellow Nottingham battler Blunt Ted had ghostwritten his next section.",
    ],
    coolMoments: [
      "Kinell opening Round 1 with a razor-sharp 2016 Harambe line ('Cincinnati zookeepers will have me shot!').",
      "Brizzaling's Round 2 'no weight in his lyrical or physical self, so how does it work out he's such a dumbbell?' and Round 3 'limited leg room on a Ryanair flight.'",
      "Kinell's deadpan Round 3 'by process of elimination we are actually related!' closer.",
    ],
    postBattleContext:
      "Filmed on Clash Money's Rocket Balls 1 card in Nottingham, this unjudged acapella clash remains a standout cult-comedy showcase of UK battlers pushing boundaries with fearless, dark British humour.",
  },

  "bru-c-vs-lady-shocker": {
    winner: "Bru-C",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Clash Money May Day Main Event)",
    host: "Clash Money (Nottingham — May Day)",
    judgementSummary: {
      verdict: "Bru-C edges Lady Shocker (LOTA Editorial Verdict — Unjudged Main Event)",
      summary:
        "Headlining Clash Money's May Day showcase in Nottingham, local veteran Bru-C edged cross-league clash vet Lady Shocker (Lord of the Mics, Don't Flop, Words & Weapons) in an electrifying, reload-heavy grime clash. Lady Shocker brought fearless poise and sharp angles ('looks like he should have on an apron,' 'you give yourself reloads,' 'took me to Paris and I've only clashed one time,' 'Craig Bellamy,' 'Mr Jam / shocker's cousin,' and 'clashing every other week, still can't reach top 10'), but Bru-C completely commandeered his hometown crowd—detonating a first-bar reload ('Lord of the Mics should've been called Lord of the Dykes!'), 'bacon sarnie / Damian Marley / Air Max 1s and a strap-on,' 'Bruce Lee meets Kimbo / paid in zubbies,' 'Bob's your uncle, Fanny's your aunt—and Fanny's your lunch,' 'Sainsbury's and you're Lidl,' and a wild Round 3 'Jar Jar Binks / Aki Mpumba' wheel-up.",
    },
    clashSummary:
      "The main event of Clash Money's May Day event in Nottingham (uploaded 20 June 2015) paired home-city vet BRU-C—actively promoting his *Black & Red* EP dropping 27 June—against battle-hardened cross-league veteran LADY SHOCKER, fresh off appearances across Lord of the Mics, Don't Flop, and Words & Weapons.\n\nRound one exploded immediately. After Lady Shocker joked Bru-C 'looks like he should have on an apron,' Bru-C answered on literally his very first bar with a thunderous hometown wheel-up: 'I saw you on Lord of the Mics—should have been called Lord of the Dykes!' ('What, first bar wheel? Alright then—controversial!' the host laughed). Bru-C kept piling on ('cut your dreads 'cause you're not a Rasta... go on iTunes, search Bru-C, buy my EP after the battle!'), before Lady Shocker hit back with calm veteran authority: 'This ain't your average rude girl, this is your favourite MC... Bru-C's only better at gassing—today no self reloads!' Bru-C countered with ruthless comedy ('you got a pussy like a bacon sarnie—you look like Damian Marley, you look like Barrington Levy... stood on the bed in nothing but Air Max 1s and a strap-on!'), sparking huge laughs across the Nottingham room.\n\nRound two stayed fiery. Lady Shocker opened sharp, mocking Bru-C's clash track record against her own rapid rise ('Don't Flop sideman, chokes don't lie fam—they took me to Paris and I've only clashed one time! You clashed for years, still haven't managed to be top tier in any league... washed-up shooters, I call them Craig Bellamy!'). Bru-C answered with blistering grime energy ('I'm the only MC with curb in my name... show you Bruce Lee meets Kimbo... hook you up like Mixsy did—we all know you clash every other week and get paid in zubbies!'), followed by classic British wordplay ('Bob's your uncle, Fanny's your aunt—Bob's your uncle and Fanny's your lunch!').\n\nRound three saw Bru-C pull clear on sheer crowd energy. Opening over the beat with 'My food's on a different scale—it's like I'm Sainsbury's and you're Lidl!' he brushed off Lady Shocker's 'shocker's cousin' rebuttal and detonated another roaring reload with 'it's like déjà vu because I'm battling Jar Jar Binks with Tardar Skin again... African hunter, Aki Mpumba, fetch me the water!' before flipping EastEnders ('lose it all to a lez like Martin Fowler') and dropping his *Black & Red* EP promo again. Lady Shocker closed proudly ('you've been clashing for years, every other week, still can't reach top 10!'). With no official judges' decision recorded, LOTA awards the edge to Bru-C for dominating the Nottingham crowd from his first-bar reload to the final bell.",
    performanceAnalysis: [
      {
        performer: "Bru-C",
        overview:
          "Commanding his hometown Nottingham stage, Bru-C delivered a masterclass in grime clash showmanship—triggering a first-bar wheel-up, dropping outrageous comedic imagery ('bacon sarnie', 'Air Max 1s and a strap-on', 'Fanny's your lunch'), and effortlessly turning the main event into a live launchpad for his *Black & Red* EP.",
        lyricalThemes:
          "'Lord of the Dykes' first-bar reload; *Black & Red* EP promo; 'bacon sarnie / Damian Marley / Barrington Levy'; 'Air Max 1s and a strap-on'; 'Bruce Lee meets Kimbo / paid in zubbies'; 'Fanny's your lunch'; 'Sainsbury's vs Lidl'; 'Jar Jar Binks / Aki Mpumba'; 'Martin Fowler.'",
        keyTechnicalHighlights: [
          {
            title: "First-Bar Studio Reload & 'Bacon Sarnie' Scheme",
            description:
              "Seized instant control of the Nottingham room on line one and kept the crowd roaring through Round 1.",
          },
          {
            title: "Round 2 'Fanny's Your Lunch' & Round 3 'Jar Jar Binks' Reload",
            description:
              "Paired classic British double-meaning comedy with relentless 140 BPM cadence.",
          },
        ],
      },
      {
        performer: "Lady Shocker",
        overview:
          "Crossing over from LOTM, Don't Flop, and Words & Weapons into Bru-C's hometown lion's den, Lady Shocker showed fearless veteran composure—landing sharp digs on Bru-C's self-reloading habits, lack of top-tier status, and relentless clash grind ('still can't reach top 10').",
        lyricalThemes:
          "'Should have on an apron'; 'no self reloads'; 'took me to Paris after one clash'; 'Craig Bellamy'; 'only MC with curb in my name'; 'Mr Jam / shocker's cousin'; 'clashing every other week, still can't reach top 10.'",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'Self Reloads' Callout & Round 2 'Paris' Flex",
            description:
              "Smartly deflated hometown hype while leveraging her international booking resume.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Bru-C",
        theme: "Round 1 First-Bar Reload (Lord of the Mics Flip)",
        bar: "I saw you on Lord of the Mics—should have been called Lord of the Dykes!",
        explanation: "Exploded the Nottingham crowd on literally his very first bar for an immediate wheel-up.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Pork Pie & EP Promo",
        bar: "Cut your dreads 'cause you're not a Rasta, she's been eating pork and a pie—go on iTunes, search Bru-C, buy my EP after the battle!",
        explanation: "Cheekily wove his *Black & Red* EP promo directly into his Round 1 hook.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Bacon Sarnie / Damian Marley",
        bar: "Clash me, you must be straight up army, you must have been taking Charlie—you got a pussy like a bacon sarnie, and you look like Damian Marley, you look like Barrington Levy!",
        explanation: "Hilarious multi-layered reggae lookalike and shock-comedy sequence.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Air Max 1s and a Strap-On",
        bar: "If she stripped and danced on her belly, you would not see one man with a semi—stood on the bed in nothing but Air Max 1s and a strap-on!",
        explanation: "Peak outrageous Nottingham grime imagery closing Round 1.",
      },
      {
        performer: "Bru-C",
        theme: "Round 2 Get Gashed / Get Smashed",
        bar: "In the clash an MC can get dashed, guarantee the fans will get gassed—straight on rap for the cash, Lady Shocker you will get smashed!",
        explanation: "Punchy, crowd-friendly 140 BPM rhythm opening Round 2.",
      },
      {
        performer: "Bru-C",
        theme: "Round 2 Bruce Lee Meets Kimbo",
        bar: "My flows are nuts, I'm a soldier bruv—I'll show you Bruce Lee meets Kimbo!",
        explanation: "Clean name-flip pairing his own moniker with MMA cult icon Kimbo Slice.",
      },
      {
        performer: "Bru-C",
        theme: "Round 2 Hook You Up Like Mixsy / Paid in Zubbies",
        bar: "I'll hook you up like Mixsy did—we all know you clash every other week, and you get paid in zubbies!",
        explanation: "Sharp Clash Money scene callback referencing fellow Nottingham vet Mixsy.",
      },
      {
        performer: "Bru-C",
        theme: "Round 2 Snooker / Arthur / Indian Father",
        bar: "With a hairstyle like that snooker, should've been named Arthur—which makes sense, 'cause he's got an Indian father!",
        explanation: "Playful multi-syllabic pocket mid-Round 2.",
      },
      {
        performer: "Bru-C",
        theme: "Round 2 Bob's Your Uncle / Fanny's Your Lunch",
        bar: "Bob's your uncle, Fanny's your aunt—Bob's your uncle and Fanny's your lunch!",
        explanation: "Clever twist on the classic British idiom earning huge crowd laughs.",
      },
      {
        performer: "Bru-C",
        theme: "Round 3 Sainsbury's vs Lidl",
        bar: "Female MCs make my balls shrivel, got no content just pure dribble—my food's on a different scale, it's like I'm Sainsbury's and you're Lidl!",
        explanation: "Crisp UK supermarket hierarchy bar opening Round 3.",
      },
      {
        performer: "Bru-C",
        theme: "Round 3 Jar Jar Binks / Aki Mpumba Reload",
        bar: "It's like déjà vu because I'm battling Jar Jar Binks with Tardar Skin again—is your name Aki Mpumba? Because you look like an African hunter!",
        explanation: "Detonated a loud Round 3 reload sending the crowd wild.",
      },
      {
        performer: "Bru-C",
        theme: "Round 3 Terrible Daughter & Zebra Line",
        bar: "Where are the zebra? Where are the elephants? You are a terrible daughter—don't mean to look down on you, but my lad Bru-C just clowned on you!",
        explanation: "Kept the crowd chanting straight off the reload.",
      },
      {
        performer: "Bru-C",
        theme: "Round 3 Martin Fowler / EastEnders",
        bar: "You're gonna lose it all to a lez like Martin Fowler!",
        explanation: "Cheeky British soap reference late in Round 3.",
      },
      {
        performer: "Bru-C",
        theme: "Round 3 Black & Red EP Plug",
        bar: "Make sure you cop my EP out 27th of June on iTunes—Black and Red!",
        explanation: "Showed business-savvy stage presence amid peak battle chaos.",
      },
      {
        performer: "Bru-C",
        theme: "Round 3 Side Chicks Split Your Jaw",
        bar: "I ain't never clashed with a chick before, you would not last one second of war—man I got side chicks that'll split your jaw!",
        explanation: "High-energy closer capping a clear hometown main-event win.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 1 Should Have on an Apron",
        bar: "He's shit and I ain't even hating—he don't look like he's an MC, he looks like he should have on an apron!",
        explanation: "Clean opening jab setting the playful confrontational tone.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 1 Favourite MC / Savage on Street",
        bar: "This ain't your average rude girl, no—this is your favourite MC! I'm a savage on street, I'm a savage on beat!",
        explanation: "Confident veteran presence refusing to be drowned out by the home crowd.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 1 Better at Everything",
        bar: "I'm better at football, better at clashing, better at style, better at macking, better at flows, better at trapping—Bru-C's only better at gassing!",
        explanation: "Rapid, rhythmic listing scheme landing cleanly on beat.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 1 No Self Reloads",
        bar: "Today no self reloads—you get high up in gas, then turn your back and whoop off like 'I swear that's a reload!'",
        explanation: "Hilarious, accurate roast of Bru-C's famous hometown wheel-up energy.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 2 Don't Flop Sideman / Took Me to Paris",
        bar: "Don't Flop sideman, chokes don't lie fam—he must be embarrassed, they took me to Paris and I've only clashed one time fam!",
        explanation: "Her sharpest angle of the night leveraging her international booking after a single clash.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 2 Still Not Top Tier",
        bar: "You clashed for years, still haven't managed to be top tier in any league—so how's he gonna bury me?",
        explanation: "Direct, cutting league-hierarchy critique.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 2 Washed-Up Shooters (Craig Bellamy)",
        bar: "You're all locked with washed-up shooters—I call them Craig Bellamy!",
        explanation: "Smart Premier League football punchline landing cleanly.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 2 Only MC With Curb in My Name",
        bar: "Write a quick 16, burn through the page—man can't say that man are not street, I'm the only MC with curb in my name!",
        explanation: "Confident grime cadence establishing strong mic control.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 3 Big Brows / Female MC Pride",
        bar: "What can you say about me—that I've got big brows? I'd rather be me than be some deadbeat!",
        explanation: "Quick prebuttal shrugging off surface-level appearance insults.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 3 Lady Leshurr Standard",
        bar: "Girl, damn, should not spray in the war unless your name's Lady Leshurr!",
        explanation: "High-bar UK grime reference mid-Round 3.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 3 Mr Jam & Shocker's Cousin",
        bar: "He told me the girl's Shocker's cousin—so any girl he gets, I know I can take, because I'm Lady Shocker and they love it!",
        explanation: "Clever angle flipping Bru-C's 'get the most girls' boast right back on him.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 3 Making Notts Look Shit",
        bar: "Never heard of Bru-C—no one's liking you, because you're making Notts look shit!",
        explanation: "Boldly attacked Bru-C inside his own home city.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 3 Surprised You're Allowed",
        bar: "This is my first time here—I'm surprised you're even allowed!",
        explanation: "Deadpan delivery keeping the crowd engaged late.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 3 Simon, Simon You Ain't a Threat",
        bar: "Simon, Simon, you ain't a threat—you've been clashing for years, every other week, still can't reach top 10!",
        explanation: "Piercing closer targeting Bru-C's longevity without reaching the elite tier.",
      },
      {
        performer: "Lady Shocker",
        theme: "Round 3 Give It Up Sign-Off",
        bar: "Best you just give it up—you clash everyone, no one gives a fuck!",
        explanation: "Defiant closing line wrapping up a fearless away-day main event.",
      },
    ],
    oddMoments: [
      "Bru-C got a roaring hometown reload on literally his very first bar—prompting the host to laugh: 'What, first bar wheel? Alright then, controversial!'",
      "Bru-C shamelessly plugged his *Black & Red* EP (out 27 June on iTunes) twice right in the middle of the clash.",
    ],
    coolMoments: [
      "Bru-C's Round 1 first-bar reload ('Lord of the Mics should have been called Lord of the Dykes!') and 'bacon sarnie / Air Max 1s and a strap-on.'",
      "Lady Shocker's Round 1 'no self reloads' callout and Round 2 'they took me to Paris and I've only clashed one time!'",
      "Bru-C's Round 2 'Bob's your uncle, Fanny's your aunt—and Fanny's your lunch' and Round 3 'Sainsbury's and you're Lidl!'",
    ],
    postBattleContext:
      "Filmed in May 2015 on Clash Money's May Day main event right ahead of Bru-C's *Black & Red* EP release, this clash remains one of Clash Money's signature early grime main events—years before Bru-C broke out into mainstream UK music.",
  },

  "brodes-vs-mixsy": {
    winner: "Mixsy",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Clash Money Grime Clash)",
    host: "Clash Money (Nottingham)",
    judgementSummary: {
      verdict: "Mixsy defeats Brodes (LOTA Editorial Verdict — Unjudged Grime Clash)",
      summary:
        "In this fiery all-Nottingham grime clash on Clash Money, seasoned vet Mixsy clearly outclassed Brodes across the board—controlling the room with relentless wheel-ups, tighter delivery, and sharp local comedy. Brodes had a few bright sparks ('kids asked for a Segway on Christmas, gave them a plank of wood,' 'I blaze weed and you blaze food,' 'head top looking like a dead cat / wet rat,' and 'Blunted wanked over Facebook pics'), but suffered a glaring mid-Round 1 choke ('the bar's gone out of my head!') and messy freestyle closer. Mixsy ran away with it via 'as real as Nike from Dunnington Market,' his booming 'wasteman' and 'granddad's creps from Skeg' reloads, 'thicker than Brucie's eyebrows,' 'followers of UKIP / smaller than a grain of grit,' 'long stale shoes / What are those?,' 'can't even play FIFA,' and his hilarious 'obese flamingo hopping down to bingo' closer.",
    },
    clashSummary:
      "An all-Nottingham showdown on Clash Money (uploaded 13 January 2016) pitted local clash veteran MIXSY against returning contender BRODES in a raw, beat-driven grime clash packed with hometown references—from Dunnington Market and Skegness to Brucie's eyebrows and Blunted.\n\nRound one belonged decisively to Mixsy. After Brodes opened aggressively ('sell it to your mum, the dirty crack addict'), Mixsy immediately tore into Brodes' street credibility ('about as real as Nike from Dunnington Market... gave the Oracle head!'), then ignited the room with a booming, reload-worthy 'wasteman' barrage ('how's your girlfriend's pump flaps? Wasteman! Wearing your granddad's creps, all from Skeg!'). Mixsy piled straight on with a hilarious local callback ('nothing intelligent comes out your mouth—fam, you're thicker than Brucie's eyebrows!'). When Brodes stepped up to answer, he immediately suffered an awkward choke ('the bar's gone out of my head! For fuck's sake, I don't even know where the bar is!') before salvaging his verse with a funny Christmas punchline ('your kids asked for a Segway on Christmas, gave them a plank of wood with wheels and said it's good business!').\n\nRound two stayed chaotic and fiercely competitive. Brodes rallied well attacking Mixsy's drug claims and hairline ('I blaze weed and you blaze food... against Marvin you got big views... head top looking like a dead cat / wet rat!'), even joking 'here is a pic of your momma!' Mixsy fired straight back mocking Brodes' outfit and look ('2-for-1 meal, over the moon—walk on with your long stale shoes, What are those?! Ginger hair and a pedo's tache!'). Brodes swung back with a crisp 'Blunted wanked over Facebook pics' line and a 'hairline' volley, before Mixsy cut straight through with sharp delivery ('you kids are like the brainwashed followers of UKIP... your dick's smaller than a grain of grit—make your mum's toes curl like Quavers crisps!').\n\nRound three sealed a comfortable editorial win for Mixsy. After Brodes mocked Mixsy's 'Beyoncé' line and 'singing lessons' ('murk him straight like a vertebrae / Let's Battersby'), Mixsy closed with effortless humour ('can't even play FIFA / wears a red tee through G-Star,' 'your mum's got one leg and a big belly—looks like an obese flamingo hopping down to bingo!'), while Brodes freestyled awkwardly to fill out the final stretch ('didn't write the last bar, so I'm gonna freestyle') and shouted about stealing bars from 'Rhymes Galore.' With no official judges' decision recorded, LOTA awards a clear editorial verdict to Mixsy for the tighter flow, sharper punchlines, bigger wheel-ups, and zero chokes.",
    performanceAnalysis: [
      {
        performer: "Mixsy",
        overview:
          "Nottingham veteran Mixsy delivered a confident, composed grime clash clinic—stacking sharp local references (Dunnington Market, Skegness, Brucie's eyebrows), memorable visual comedy ('What are those?!', 'obese flamingo hopping down to bingo'), and cleaner beat command while Brodes stumbled.",
        lyricalThemes:
          "'Nike from Dunnington Market'; 'wasteman' & 'granddad's creps from Skeg' reloads; 'thicker than Brucie's eyebrows'; 'followers of UKIP / smaller than a grain of grit / Quavers crisps'; 'What are those?!' stale shoes; 'can't even play FIFA / G-Star'; 'obese flamingo hopping down to bingo.'",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'Wasteman / Skeg' & 'Brucie's Eyebrows' Reloads",
            description:
              "Locked in straight away with infectious grime rhythm and local Nottingham laughs.",
          },
          {
            title: "Clean Delivery & Composed Pacing Throughout",
            description:
              "Never lost his place over the beat, contrasting sharply with Brodes' Round 1 choke and late freestyle scramble.",
          },
        ],
      },
      {
        performer: "Brodes",
        overview:
          "Brodes brought real hunger and landed a handful of genuinely funny punches ('Segway / plank of wood', 'I blaze weed and you blaze food', 'dead cat / wet rat', 'Blunted wanked over Facebook pics'), but a hard mid-Round 1 choke and an underwritten Round 3 freestyle cost him the clash clearly.",
        lyricalThemes:
          "'Segway on Christmas / plank of wood'; 'I blaze weed, you blaze food'; Marvin 100k views callback; 'head top like a dead cat / wet rat'; 'Blunted wanked over Facebook pics'; 'Beyoncé / singing lessons / Let's Battersby'; 'Rhymes Galore' stolen-bars closer.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'Segway / Plank of Wood' & Round 2 'Blunted' Dig",
            description:
              "Showed clever comedic instinct whenever he stayed on script.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Mixsy",
        theme: "Round 1 Beat Up for a Meal & Dunnington Market",
        bar: "In school Brodes got beat up for a meal—you're about as real as Nike from Dunnington Market, that's not real!",
        explanation: "Classic Midlands local comedy instantly putting Brodes on the back foot.",
      },
      {
        performer: "Mixsy",
        theme: "Round 1 Wasteman & Granddad's Creps From Skeg Reload",
        bar: "Look at the guy, wasteman, dressed like a wasteman! Why are you wearing your granddad's creps—all from Skeg? Better get a wheel-up again!",
        explanation: "High-energy Nottingham crowd-pleaser earning a roaring studio reload.",
      },
      {
        performer: "Mixsy",
        theme: "Round 1 Thicker Than Brucie's Eyebrows Reload",
        bar: "Nothing intelligent comes out your mouth—fam, you're thicker than Brucie's eyebrows! And that's because you're stupid!",
        explanation: "Brilliant Clash Money callback poking fun at fellow Nottingham vet Bru-C.",
      },
      {
        performer: "Mixsy",
        theme: "Round 1 Living With the Frogs",
        bar: "Put him in a bag, fit him in a box, chuck him in the roof—he'll be living with the frogs!",
        explanation: "Punchy internal rhymes keeping his Round 1 barrage moving.",
      },
      {
        performer: "Mixsy",
        theme: "Round 2 2-for-1 Meal & What Are Those Shoes",
        bar: "Sit this guy outside with a spoon, with a 2-for-1 meal he's over the moon—walk on with your long stale shoes: What are those?!",
        explanation: "Timely 2015/2016 viral meme roast landing cleanly on beat.",
      },
      {
        performer: "Mixsy",
        theme: "Round 2 Ginger Hair & Pedo's Tache",
        bar: "Ginger hair and a pedo's tache—your wife's your future for a £10 debt!",
        explanation: "Blunt, ruthless visual mockery mid-Round 2.",
      },
      {
        performer: "Mixsy",
        theme: "Round 2 Can't Even Play FIFA",
        bar: "Say you're a top man, I don't believe him—this pussyhole can't even play FIFA! Wears a red tee through G-Star!",
        explanation: "Funny, deadpan lifestyle and wardrobe jab.",
      },
      {
        performer: "Mixsy",
        theme: "Round 2 Brainwashed Followers of UKIP",
        bar: "You kids don't know nothing about movement—you're like the brainwashed followers of UKIP! Do what it says on the tin fam, you're stupid!",
        explanation: "Sharp political comedy standing out over the 140 BPM beat.",
      },
      {
        performer: "Mixsy",
        theme: "Round 2 Smaller Than a Grain of Grit",
        bar: "I'm an 80s kid—you ain't touched one with your baby dick, 'cause your dick's smaller than a grain of grit!",
        explanation: "Clean age-gap contrast mixed with shock humour.",
      },
      {
        performer: "Mixsy",
        theme: "Round 2 Toes Curl Like Quavers Crisps",
        bar: "I'll make his mum's toes curl like Quavers crisps—man told you he was a blatant prick!",
        explanation: "Hilarious classic British crisp simile.",
      },
      {
        performer: "Mixsy",
        theme: "Round 3 Dad Left You as a Baby",
        bar: "See your dad left you as a baby quick—not surprised, if I was your dad I would have left too!",
        explanation: "Cold, punchy delivery opening his closing stretch.",
      },
      {
        performer: "Mixsy",
        theme: "Round 3 Obese Flamingo Hopping Down to Bingo",
        bar: "Your mum's got one leg and a big belly—she looks like an obese flamingo! You can see her hopping down to bingo!",
        explanation: "Easily the funniest visual image of the entire clash.",
      },
      {
        performer: "Mixsy",
        theme: "Round 3 Birthmark Disease",
        bar: "That mole on your neck looks like fucking disease—birthmark!",
        explanation: "Deadpan closing shot keeping the room laughing.",
      },
      {
        performer: "Mixsy",
        theme: "Round 3 Spin Her Round Like a Reload",
        bar: "You ain't never gonna get a reload—your mum spins one round like a reload!",
        explanation: "Playful grime meta-wordplay closing out his final verse.",
      },
      {
        performer: "Mixsy",
        theme: "Round 3 Stole Bars From Rhymes Galore",
        bar: "You stole bars from Rhymes Galore—you ain't got no fucking head-top bars!",
        explanation: "Sharp finishing callout wrapping up a decisive editorial win.",
      },
      {
        performer: "Brodes",
        theme: "Round 1 Crack Addict Opener",
        bar: "Sell it to your mum, the dirty crack addict—you don't really want to win, know that you've had it!",
        explanation: "Short, aggressive opening jab before Mixsy seized Round 1.",
      },
      {
        performer: "Brodes",
        theme: "Round 1 Choke Recovery",
        bar: "The bar's gone out of my head! For fuck's sake, I don't even know where the bar is!",
        explanation: "Costly mid-Round 1 slip that momentarily derailed his momentum.",
      },
      {
        performer: "Brodes",
        theme: "Round 1 Segway on Christmas / Plank of Wood",
        bar: "Your kids asked for a Segway on Christmas—gave them a plank of wood with wheels and said it's good business!",
        explanation: "Brodes' sharpest comedic punchline of the entire battle, salvaging Round 1.",
      },
      {
        performer: "Brodes",
        theme: "Round 1 I Blaze Weed, You Blaze Food",
        bar: "Between me and you there's a very big difference—I blaze weed and you blaze food!",
        explanation: "Clean, hard-hitting drug contrast straight after his Christmas bar.",
      },
      {
        performer: "Brodes",
        theme: "Round 1 Against Marvin 100k Views",
        bar: "Against Marvin yeah you got big views—100k, man I see they get slewed!",
        explanation: "Acknowledged Mixsy's biggest viral clash while trying to diminish it.",
      },
      {
        performer: "Brodes",
        theme: "Round 2 Head Top Like a Dead Cat / Wet Rat",
        bar: "Head top looking like a fucking dead cat—why are you looking like a fucking wet rat?!",
        explanation: "Aggressive opening to his Round 2 hairline attack.",
      },
      {
        performer: "Brodes",
        theme: "Round 2 Opposite Day",
        bar: "Ever thought you got a win in this clash? Opposite day—winning meant losing! Cruising for a bruising!",
        explanation: "Playful schoolyard flip riding the beat cleanly.",
      },
      {
        performer: "Brodes",
        theme: "Round 2 Here Is a Pic of Your Mum",
        bar: "Man wanna draw for the pics? Well here is a pic of your momma!",
        explanation: "Quick visual gag drawing laughs in the booth.",
      },
      {
        performer: "Brodes",
        theme: "Round 2 Back to Back Mix / Lonely",
        bar: "Man are like back to back to back Mix—jump on the set and he come bare sniffed, lonely on some desperate shit!",
        explanation: "High-energy tempo attack mid-Round 2.",
      },
      {
        performer: "Brodes",
        theme: "Round 2 Blunted Wanked Over Facebook Pics",
        bar: "Trust, your wifey's got big tits—Blunted wanked over Facebook pics!",
        explanation: "Cheeky Clash Money insider name-drop referencing fellow local figure Blunted.",
      },
      {
        performer: "Brodes",
        theme: "Round 3 Fuck Beyoncé / Singing Lessons",
        bar: "You said 'fuck Beyoncé,' that was kinda gay—and you have singing lessons, they're not working mate! I'll murk him straight like a vertebrae!",
        explanation: "Crisp multi-syllabic pocket and wordplay in Round 3.",
      },
      {
        performer: "Brodes",
        theme: "Round 3 Let's Battersby / Casualty",
        bar: "Came to the clash shocking like 'Let's Battersby!' — no, Casualty, you're looking like Les!",
        explanation: "Fun Coronation Street / Casualty wordplay.",
      },
      {
        performer: "Brodes",
        theme: "Round 3 Your Mum Looks Like Chesney",
        bar: "Yeah, but your mum looks like Chesney, innit!",
        explanation: "Quick off-the-cuff Corrie lookalike jab.",
      },
      {
        performer: "Brodes",
        theme: "Round 3 Honest Freestyle Admission",
        bar: "Ugly prick—didn't write the last bar, so I'm gonna freestyle!",
        explanation: "Admitted running out of written material late in Round 3.",
      },
      {
        performer: "Brodes",
        theme: "Round 3 Lucky Your Mum Didn't Come",
        bar: "You're lucky your mum didn't come to support you, bro!",
        explanation: "Closing banter as the clash wrapped up.",
      },
    ],
    oddMoments: [
      "Brodes suffered a complete memory blank midway through Round 1 ('The bar's gone out of my head! For fuck's sake, I don't even know where the bar is!') before recovering into his best joke of the night.",
      "Late in Round 3, Brodes bluntly admitted live on mic: 'Didn't write the last bar, so I'm gonna freestyle!'",
    ],
    coolMoments: [
      "Mixsy's Round 1 'thicker than Brucie's eyebrows!' reload roasting fellow Nottingham Clash Money star Bru-C.",
      "Brodes' Round 1 'kids asked for a Segway on Christmas, gave them a plank of wood with wheels' recovery bar.",
      "Mixsy's Round 3 'she looks like an obese flamingo hopping down to bingo!' closer.",
    ],
    postBattleContext:
      "A classic early Nottingham Clash Money grime clash packed with local inside jokes referencing Bru-C, Blunted, Dunnington Market, and Skegness.",
  },

  "bru-c-vs-pedro": {
    winner: "Bru-C",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Written + Grab-Bag Freestyle Showcase)",
    host: "Clash Money (Nottingham)",
    judgementSummary: {
      verdict: "Bru-C edges Pedro (LOTA Editorial Verdict — Unjudged Showcase)",
      summary:
        "One of the wildest, most chaotic main events in Clash Money history—combining a written opener, a dedicated 'Mum Joke' round, and a hilarious grab-bag freestyle round where both MCs pulled random objects out of a carrier bag (a tambourine, Red Stripe can, flyer, sunglasses, t-shirt, GoPro, apricot, £2 scratch card, and a baby's pacifier). Pedro brought classic fearless freestyle chaos ('snorting Mandy from a plastic bank card,' 'vibrating barge pole,' 'El Chapo,' 'South Moroccan minor'), but Bru-C clearly edged the battle with a much stronger written Round 1 ('Napoleon Dynamite / no one would ever vote for Pedro,' 'got off the train in Newark instead of Nottingham,' 'Gilera Runner / write off a ped if he can't handle bars,' 'put Pedro on the wing like I managed Barcelona,' 'Chinese restaurant' scheme, 'Tetris piece / representing the block,' '3 and 6 in Monopoly / rolling with the 9,' and 'left Curtis wired like the Clash Money DJ') plus cleaner jokes in the grab-bag round.",
    },
    clashSummary:
      "Clash Money Nottingham served up pure unscripted mayhem for its main event between hometown standout BRU-C and legendary UK battle-rap freestyler PEDRO (making his Clash Money debut, uploaded 5 October 2015). Starting with a written Round 1 before descending into a 'Mum Joke Time' segment and a chaotic freestyle grab-bag pulled straight from a carrier bag, the battle played out like a classic British comedy showcase.\n\nRound one belonged decisively to Bru-C's razor-sharp writing. Opening with 'Life on the Powder,' he tore straight through Pedro's persona with 'it's like Napoleon Dynamite 'cause no one in this room would ever vote for Pedro,' roasted him for 'getting off the train in Newark instead of Nottingham' the night before, and reeled off a string of killer punchlines: 'I'll write off a ped if he can't handle bars,' 'put Pedro on the wing like I managed Barcelona,' a hilarious four-line 'Chinese restaurant' setup, '50 Cent didn't go bankrupt—Pedro robbed him and left Curtis wired like the Clash Money DJ,' 'Tetris piece / representing the block,' and '3 and 6 in Monopoly / rolling with the 9.'\n\nWhen the clash shifted into 'Mum Joke Time,' both MCs went completely off the rails. Bru-C kept the crowd howling ('your mum looks like a South Korean mob member / shots pussy outside Rochester station'), while Pedro answered with trademark unfiltered energy ('40 man deep at your nan's yard snorting Mandy from a plastic bank card,' 'vibrating barge pole,' 'eye of the tiger inside her vagina,' and 'escape from pen like El Chapo').\n\nThe final segment turned into pure prop-freestyle theatre as both MCs pulled random items out of a carrier bag—including a tambourine ('peel your wig off like a tangerine'), a Red Stripe can ('content empty like this can of Red Stripe'), a flyer, sunglasses, a GoPro ('GoPro / go home back to London'), an apricot ('this ain't an avocado, it's an apricot'), a £2 scratch card, and a baby's dummy/pacifier. Amid the laughter and off-the-top chaos, Bru-C stayed noticeably sharper—dropping 'Marvin Gaye, just the second word' and controlling the crowd cleanly right through to the final bell. With no official judges' decision recorded, LOTA awards the editorial verdict to Bru-C on the strength of his standout written Round 1 and cleaner grab-bag punches.",
    performanceAnalysis: [
      {
        performer: "Bru-C",
        overview:
          "Bru-C turned in one of his most entertaining early Clash Money showings—stacking elite punchline density in Round 1 ('vote for Pedro', 'Newark instead of Nottingham', 'Barcelona', 'Tetris', 'Monopoly 3 & 6') before holding his own effortlessly in the chaotic grab-bag freestyle finale.",
        lyricalThemes:
          "'Life on the Powder'; 'Napoleon Dynamite / vote for Pedro'; Newark train blunder; 'Gilera Runner / handle bars'; 'Barcelona' wing flip; 'Chinese restaurant' scheme; '50 Cent / Clash Money DJ'; 'Tetris block' & 'Monopoly 3 and 6'; grab-bag props (tambourine, Red Stripe, GoPro, apricot).",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Punchline Clinic",
            description:
              "Delivered arguably his cleanest written run on Clash Money—mixing wordplay, local travel banter, and pop-culture references effortlessly.",
          },
          {
            title: "Composure in the Grab-Bag Freestyle",
            description:
              "Turned random carrier-bag props (tambourine, flyer, sunglasses, Red Stripe) into quick crowd-pleasing punches.",
          },
        ],
      },
      {
        performer: "Pedro",
        overview:
          "Making his Clash Money debut, UK legend Pedro brought fearless energy, zero filter, and classic improvisational absurdity—shining in the 'Mum Joke' exchange ('plastic bank card', 'vibrating barge pole', 'El Chapo') and embracing the carrier-bag prop chaos with total confidence.",
        lyricalThemes:
          "'Snorting Mandy from a plastic bank card'; 'vibrating barge pole'; 'eye of the tiger'; 'escape from pen like El Chapo'; 'Harry Potter invisible cape / Danny Glover'; 'South Moroccan minor'; 'grab a bag of coke.'",
        keyTechnicalHighlights: [
          {
            title: "Unfiltered 'Mum Joke Time' Escalation",
            description:
              "Matched Nottingham's rowdy energy bar-for-bar with classic outrageous UK freestyle comedy.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Bru-C",
        theme: "Round 1 Life on the Powder",
        bar: "I put the pen to the page and make sure my lines are shower—you take MDMA and spit at 90 miles an hour! So obsessed with the hood you wear a knife in the shower: Life on the Powder!",
        explanation: "Opened Round 1 sharply contrasting their styles and mocking Pedro's pace.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Vote for Pedro (Napoleon Dynamite)",
        bar: "It's like Napoleon Dynamite—'cause no one in this room would ever vote for Pedro!",
        explanation: "Crisp, timeless movie punchline earning immediate crowd approval.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Newark Train Blunder",
        bar: "Do you want to know why I've already won this match? 'Cause last night you got off the train in Newark instead of Nottingham!",
        explanation: "Hilarious real-life travel receipt exposing Pedro's journey up.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Gilera Runner / Handle Bars",
        bar: "It's like a Gilera Runner when I prepare to dun you—'cause I'll write off a ped if he can't handle bars!",
        explanation: "Slick UK moped double entendre ('ped' / 'handle bars').",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Barcelona Wing Flip",
        bar: "Your girlfriend said I've got the larger boner—I'll put Pedro on the wing like I managed Barcelona!",
        explanation: "Clever football reference tying straight into former Barça star Pedro.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Chinese Restaurant Scheme",
        bar: "My bruddas deliver food to your door in a box like a Chinese restaurant—and I'm known for cooking up cats like a Chinese restaurant!",
        explanation: "Cheeky, rhythmic four-line setup landing cleanly in Round 1.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 50 Cent / Clash Money DJ",
        bar: "50 Cent didn't go bankrupt people—Pedro robbed him! Left Curtis wired like the Clash Money DJ!",
        explanation: "Brilliant topical 2015 50 Cent reference tied right into the room.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Tetris Piece / Representing the Block",
        bar: "It's like he went to a Halloween party dressed as a Tetris piece—'cause he's constantly representing the block!",
        explanation: "One of Bru-C's cleanest visual wordplay bars of the night.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Monopoly 3 and 6 / Rolling With the 9",
        bar: "It's like he got a 3 and a 6 in Monopoly and decided to keep them in his pocket G—'cause man's rolling with the 9!",
        explanation: "Inventive board-game double meaning keeping the crowd roaring.",
      },
      {
        performer: "Bru-C",
        theme: "Round 1 Hooks Up Like a Lazy Guy's Parking",
        bar: "He's always up the lines like a lazy guy's parking!",
        explanation: "Tidy cocaine/parking pun wrapping up his opening written barrage.",
      },
      {
        performer: "Bru-C",
        theme: "Mum Joke Round — Rochester Station",
        bar: "Your mum looks like a South Korean mob member—and she shots pussy outside the station at Rochester!",
        explanation: "Absurd, punchy opening to the Mum Joke segment.",
      },
      {
        performer: "Bru-C",
        theme: "Grab-Bag Tambourine / Tangerine",
        bar: "I'll peel your wig off like a tangerine—you're kind of like this tambourine, because your bell rings when you see the semi!",
        explanation: "Quick off-the-top prop wordplay right out of the carrier bag.",
      },
      {
        performer: "Bru-C",
        theme: "Grab-Bag Red Stripe Can",
        bar: "It's past your bedtime—your fucking content is empty like this can of Red Stripe!",
        explanation: "Clean, effortless freestyle jab using an empty tin.",
      },
      {
        performer: "Bru-C",
        theme: "Grab-Bag Marvin Gaye Flip",
        bar: "You're like Marvin Gaye—but just the second word!",
        explanation: "Simple, brutal comedy line landing cleanly in the crowd.",
      },
      {
        performer: "Bru-C",
        theme: "Grab-Bag GoPro Closer",
        bar: "What's this I pulled out the bag? It's a GoPro—you better go home, back to London!",
        explanation: "Smooth freestyle transition keeping the crowd engaged late.",
      },
      {
        performer: "Pedro",
        theme: "Mum Joke Round — 40 Man Deep",
        bar: "I be 40 man deep when I'm at your nan's yard, snorting Mandy from a plastic bank card—to be frank like Lampard!",
        explanation: "Classic fearless Pedro freestyle cadence mixing shock humour and football wordplay.",
      },
      {
        performer: "Pedro",
        theme: "Mum Joke Round — Vibrating Barge Pole",
        bar: "I shag your nan's arse with a vibrating barge pole—she tried ice skating on charcoal!",
        explanation: "Peak surreal Pedro absurdity drawing huge laughs.",
      },
      {
        performer: "Pedro",
        theme: "Mum Joke Round — Eye of the Tiger",
        bar: "She's got the eye of the tiger inside her vagina!",
        explanation: "Outrageous one-liner keeping the energy manic.",
      },
      {
        performer: "Pedro",
        theme: "Mum Joke Round — Fish Burger & Windsurfer",
        bar: "Your mum's pussy smells like a fish burger—put man in the sky like a windsurfer!",
        explanation: "High-tempo off-the-top rhyming.",
      },
      {
        performer: "Pedro",
        theme: "Mum Joke Round — Strip Bark From a Tree Trunk",
        bar: "Your mum's pussy could strip bark from a tree trunk—you lick arse like a cheese dunk!",
        explanation: "Classic unfiltered battle-rap imagery.",
      },
      {
        performer: "Pedro",
        theme: "Freestyle — Escape From Pen Like El Chapo",
        bar: "I get nicked by the feds at West Harrow—and escape from pen like El Chapo!",
        explanation: "Timely 2015 cartel reference flowing effortlessly.",
      },
      {
        performer: "Pedro",
        theme: "Freestyle — War Horse & Broadmoor",
        bar: "You be crying with your girlfriend watching War Horse—I own law force, locked in Broadmoor!",
        explanation: "Clever contrast mocking Bru-C's toughness.",
      },
      {
        performer: "Pedro",
        theme: "Freestyle — Harry Potter & Danny Glover",
        bar: "You'll need an invisible cape like what Harry Potter uses—I've got lethal weapons like Danny Glover movies!",
        explanation: "Crisp back-to-back pop-culture references.",
      },
      {
        performer: "Pedro",
        theme: "Freestyle — Maradona Open Goal",
        bar: "It's like Maradona shooting through an open goal—this Jammie Dodger's moving like he's frozen cold!",
        explanation: "Playful football imagery right before an honest memory slip.",
      },
      {
        performer: "Pedro",
        theme: "Freestyle — Rowdy Roddy Piper",
        bar: "I be teaching Bru-C how to rock a cypher—sending him up to Rowdy Roddy Piper!",
        explanation: "Classic wrestling homage mid-freestyle.",
      },
      {
        performer: "Pedro",
        theme: "Freestyle — Magic Johnson / Action Bronson",
        bar: "You make Magic Johnson look like Action Bronson—I've got a quick automatic Thompson!",
        explanation: "Tight multi-syllabic pocket bouncing back cleanly.",
      },
      {
        performer: "Pedro",
        theme: "Grab-Bag — Bag of Coke Flip",
        bar: "He only wanted to do a grab-bag because he thought he could grab a bag of coke and then run away!",
        explanation: "Sharp meta-flip turning the whole prop gimmick into a punchline.",
      },
      {
        performer: "Pedro",
        theme: "Grab-Bag — Blunt Ted / Unfed",
        bar: "Blunt Ted, you man are unfed—underweight, underpaid!",
        explanation: "Playful Nottingham shoutout pulling local legend Blunt Ted into the banter.",
      },
      {
        performer: "Pedro",
        theme: "Grab-Bag — Apricot & Avocado",
        bar: "This ain't an avocado, it's an apricot—I swear it is, I might be wrong!",
        explanation: "Hilarious confusion pulling mystery fruit out of the carrier bag.",
      },
      {
        performer: "Pedro",
        theme: "Grab-Bag — Pacifier Closer",
        bar: "He's got in his hand a pacifier—his nan has got a fat vagina!",
        explanation: "Wild, unapologetic closing punch capping one of Clash Money's funniest nights.",
      },
    ],
    oddMoments: [
      "The entire final stretch turned into a chaotic carrier-bag grab-bag freestyle where both MCs pulled out a tambourine, Red Stripe can, flyer, sunglasses, GoPro, apricot, £2 scratch card, and a baby's dummy.",
      "Bru-C exposed that Pedro had literally gotten off the train at Newark instead of Nottingham the night before the clash.",
    ],
    coolMoments: [
      "Bru-C's clinical Round 1 run ('no one would ever vote for Pedro', 'Tetris piece / representing the block', 'Monopoly 3 and 6 / rolling with the 9').",
      "Pedro's instant grab-bag meta-flip ('only wanted to do a grab-bag because he thought he could grab a bag of coke and run away!').",
    ],
    postBattleContext:
      "Pedro's chaotic Clash Money debut alongside hometown star Bru-C became an instant cult classic of Nottingham's mid-2010s underground scene.",
  },

  "bru-c-vs-unanymous": {
    winner: "Bru-C",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Nottingham Irish Centre Clash)",
    host: "Clash Money (Nottingham — Irish Centre)",
    judgementSummary: {
      verdict: "Bru-C edges Unanymous (LOTA Editorial Verdict — Unjudged Main Event)",
      summary:
        "In a true Clash Money classic at Nottingham's Irish Centre, local hero Bru-C narrowly edges Plymouth battle-rap heavyweight Unanymous in a razor-close clash of styles. Unanymous brought razor-sharp brevity, instant rebuttals ('if my teeth are throwing up gang signs, my orthodontist is a Compton Crip!'), crisp boxing/magic wordplay ('Donnie Yen', 'David Blaine', 'dressed as Superman / black Bruce Wayne'), and a savage real-life bomb claiming he had video footage of Bru-C getting banged out by Nottingham's Spitfire Riddler ('punched then urinated!'). However, Bru-C takes the LOTA editorial edge on sheer crowd control, elite comedy, and unforgettable concepts—including 'travelled 8 hours on a coach while I went JD & Nando's,' 'Plymouth / engine on a shopping trolley,' 'Wyclef Jean aftershave / Fugees fleeing Syria,' 'teeth throwing up gang signs / Judge Rinder / Fritzel's kids,' 'salmon, sweet potato, broccoli and avocado vs sausage and bean melt,' and 'sleeping on Youth Oracle's floor / youth hostel.'",
    },
    clashSummary:
      "Filmed at Nottingham's Irish Centre (uploaded 27 February 2016), BRU-C vs UNANIMOUS delivered one of the highest-level clashes in Clash Money history—pitting Nottingham's charismatic musician-turned-clash-vet against Plymouth's battle-tested Don't Flop / KOTD heavyweight.\n\nBru-C went first and delivered one of the funniest, most structured rounds of his entire career. Opening with a skit mocking his own practice routine ('Mum, I'm battling Unanymous, looks like Cartman'), he drew a sharp line between 'a musician and a battler' ('my new EP came out yesterday—you travelled 8 hours on a coach from Plymouth to the Irish Centre!'). His 'I went shopping at JD, went Nando's, washed it down with JD and Coke—man was on a coach!' bit had the room roaring, followed by 'last interesting thing in Plymouth was a guy attaching an engine to a shopping trolley,' 'thought Wyclef Jean was an aftershave and the Fugees were people fleeing Syria,' 'Mr Tumble through a TK Maxx sale,' a brutal teeth scheme ('teeth throwing up gang signs... had to go on Judge Rinder... seen less daylight than Fritzel's kids'), 'my son had salmon, sweet potato, broccoli and avocado—you'd feed yours a sausage and bean melt,' and roasting Unanymous for 'sleeping on Youth Oracle's floor—just because it's called Youth don't mean it's a youth hostel!'\n\nUnanymous stepped up declaring 'in terms of battling I think you're proper wack, so my verse ain't gonna be nearly as long as that'—and immediately detonated one of the cleanest instant rebuttals in Clash Money history: 'You said about my teeth throwing up gang signs? That means my orthodontist is a Compton Crip!' From there, Unan sliced through crisp, heavy-hitting punchlines ('body ten like I'm Donnie Yen,' 'David Blaine moved himself into a box again,' recalling his Superman clash against 'black Bruce Wayne,' 'turn that monobrow the same consistency as toothpaste'), before dropping a bombshell Nottingham street claim—alleging Bru-C once scrapped Nottingham's Spitfire Riddler and 'got banged out and pissed your pants,' even pulling out his phone claiming to hold the clip ('punched then urinated!'). Unanymous closed sharply flipping Jermaine Jenas/David Seaman and owning Plymouth's countryside roots ('without farmers, who'd milk the fucking cows? This morning I woke up and was getting pussy like a boss!'). With no official judges' decision recorded, LOTA awards a tight editorial edge to Bru-C for dominating the room with longer, denser, crowd-pleasing comedy across the Irish Centre clash.",
    performanceAnalysis: [
      {
        performer: "Bru-C",
        overview:
          "Bru-C turned in arguably the finest written Clash Money performance of his career—blending storytelling skits, ruthless 8-hour-coach humiliation, unforgettable teeth/parenting comedy, and sharp local callbacks (Youth Oracle's floor, Spitfire, Nottingham vs Plymouth) into a commanding hometown showcase.",
        lyricalThemes:
          "'Looks like Cartman'; 'grandma pops out the bin' (Don't Be a Menace); '8 hours on a coach / JD & Nando's'; Plymouth shopping-trolley engine; 'Wyclef Jean aftershave / Fugees'; 'teeth throwing up gang signs / Judge Rinder / Fritzel's kids'; 'avocado vs sausage and bean melt'; 'Youth Oracle's youth hostel'; 'Elliot Kane.'",
        keyTechnicalHighlights: [
          {
            title: "'Man Was on a Coach' & Teeth Scheme",
            description:
              "Built two of the most quotable, laugh-out-loud multi-bar concepts in Clash Money history.",
          },
          {
            title: "Parenting Contrast & Youth Oracle Flip",
            description:
              "Paired genuine real-life pride (working three jobs, feeding his son properly) with sharp insider humour.",
          },
        ],
      },
      {
        performer: "Unanymous",
        overview:
          "Plymouth heavyweight Unanymous delivered a concise, lethal veteran masterclass—firing back on the spot with an all-time rebuttal ('my orthodontist is a Compton Crip!'), crisp boxing/superhero imagery, and a ruthless local phone-clip bombshell ('Spitfire Riddler / punched then urinated').",
        lyricalThemes:
          "'Orthodontist is a Compton Crip' rebuttal; 'Donnie Yen / David Blaine'; 'Superman / black Bruce Wayne'; 'monobrow like toothpaste'; Spitfire Riddler scrap & phone clip ('punched then urinated'); 'Jermaine Jenas / David Seaman'; proud Plymouth farmer closer.",
        keyTechnicalHighlights: [
          {
            title: "'Compton Crip Orthodontist' Instant Rebuttal",
            description:
              "Turned Bru-C's longest comedy scheme into an instant punchline on literally line two.",
          },
          {
            title: "Spitfire Riddler Phone-Clip Angle",
            description:
              "Brought bold Nottingham-specific research right into Bru-C's hometown venue.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Bru-C",
        theme: "Opening Skit — Looks Like Cartman",
        bar: "I went back to my mum's yard to practice: 'Fuck you nan!' Mum came in like 'Josh, don't talk about your nan like that!' — 'No mum, I'm battling Unanymous, looks like Cartman!'",
        explanation: "Hilarious, effortless opener locking in the Nottingham Irish Centre crowd immediately.",
      },
      {
        performer: "Bru-C",
        theme: "Don't Be a Menace Grandma",
        bar: "The only time you'll see your nan strapped is the grandma that pops out the bin with two pistols on Don't Be a Menace!",
        explanation: "Classic comedy movie reference dismantling battle-rap tough talk.",
      },
      {
        performer: "Bru-C",
        theme: "8 Hours on a Coach (JD & Nando's)",
        bar: "I woke up, ate toast—man was on a coach! Went shopping in JD—man was on a coach! Went to Nando's, washed it down with JD and Coke—man was on a coach!",
        explanation: "Signature rhythmic crowd-pleaser mocking Unanymous's 8-hour journey from Plymouth.",
      },
      {
        performer: "Bru-C",
        theme: "Plymouth Engine on a Shopping Trolley",
        bar: "The last interesting thing to happen in his ends was a guy attaching an engine to a shopping trolley!",
        explanation: "Real-life Plymouth headline comedy landing cleanly.",
      },
      {
        performer: "Bru-C",
        theme: "Wyclef Jean & Fugees Wordplay",
        bar: "He probably thought Wyclef Jean was an aftershave—and the Fugees were a group of people trying to escape a war in Syria!",
        explanation: "Brilliant topical 2016 hip-hop double entendre.",
      },
      {
        performer: "Bru-C",
        theme: "Mr Tumble / TK Maxx Sale",
        bar: "You look like Chris from Family Guy with his head shaved—Mr Tumble if he stumbled through a TK Maxx sale!",
        explanation: "Rapid-fire British visual mockery keeping laughs relentless.",
      },
      {
        performer: "Bru-C",
        theme: "Teeth Throwing Up Gang Signs",
        bar: "How is it you're not the slightest bit hood, but your teeth are throwing up gang signs?!",
        explanation: "Iconic setup launching both his teeth scheme and Unan's legendary rebuttal.",
      },
      {
        performer: "Bru-C",
        theme: "Teeth — Fritzel's Kids",
        bar: "Your tooth on the left wants to go outside for a cig—and your teeth at the back have seen less daylight than Fritzel's kids!",
        explanation: "Shockingly dark comedic escalation that stunned the room.",
      },
      {
        performer: "Bru-C",
        theme: "Teeth — Judge Rinder ITV2",
        bar: "I heard your teeth had an argument—it got so bad they had to go on Judge Rinder on ITV2!",
        explanation: "Spot-on daytime TV humour capping the teeth scheme.",
      },
      {
        performer: "Bru-C",
        theme: "Salmon & Avocado vs Sausage and Bean Melt",
        bar: "My son had salmon, sweet potato, broccoli and avocado—imagine if this guy had kids, four words come to mind: sausage and bean melt!",
        explanation: "Sharp Greggs parenting punchline with crisp timing.",
      },
      {
        performer: "Bru-C",
        theme: "Three Jobs Real Talk",
        bar: "Outside of rapping I hold it down—I work three jobs, I support my kid! Unlike you, I can't call this a career until those jobs I can afford to quit!",
        explanation: "Grounded authenticity contrasting the musician vs battler dynamic.",
      },
      {
        performer: "Bru-C",
        theme: "Youth Oracle's Youth Hostel",
        bar: "Sleeping on Youth Oracle's floor every night—just because it's called Youth don't mean it's a youth hostel!",
        explanation: "All-time Clash Money insider name-flip.",
      },
      {
        performer: "Bru-C",
        theme: "Festival Tent",
        bar: "You're the kind of guy to come to a festival with man and ask to sleep in another man's tent!",
        explanation: "Hilarious follow-up keeping the 'homeless battler' angle rolling.",
      },
      {
        performer: "Bru-C",
        theme: "Break His Hand Like Elliot Kane",
        bar: "If this guy tries to get in my face I'll break this youth's hand—like my name was Elliot Kane!",
        explanation: "Crisp internal rhyme escalating energy late in his verse.",
      },
      {
        performer: "Bru-C",
        theme: "Trunks and Goten / No Pen",
        bar: "With a fusion like Trunks and Goten—spent the time, I don't need no pen!",
        explanation: "Confident Dragon Ball Z closer wrapping up a standout showcase.",
      },
      {
        performer: "Unanymous",
        theme: "Compton Crip Orthodontist Rebuttal",
        bar: "You said about my teeth throwing up gang signs—that means my orthodontist is a Compton Crip!",
        explanation: "One of the sharpest, fastest instant rebuttals in Clash Money history.",
      },
      {
        performer: "Unanymous",
        theme: "Short Verse Dismissal",
        bar: "In terms of battling I think you're proper wack—so my verse ain't gonna be nearly as long as that!",
        explanation: "Effortless composure immediately neutralizing Bru-C's time advantage.",
      },
      {
        performer: "Unanymous",
        theme: "Walkman Speaker & Donnie Yen",
        bar: "Bring a squad of men—I'll body ten like I'm Donnie Yen! Orthodox punches, thinking outside the box with them!",
        explanation: "Tight martial-arts and boxing wordplay hitting cleanly.",
      },
      {
        performer: "Unanymous",
        theme: "David Blaine Box Wordplay",
        bar: "Abracadabra, alakazam—it's gonna look like David Blaine moved himself into a box again!",
        explanation: "Clean punchline economy extending the boxing/box motif.",
      },
      {
        performer: "Unanymous",
        theme: "Public Suicide / Show Bruce the Ropes",
        bar: "This was suicide for you—I just came to publicly witness this prick hang! In fact, I'll show Bruce the ropes like a hitman!",
        explanation: "Menacing delivery shifting the tone completely.",
      },
      {
        performer: "Unanymous",
        theme: "Superman vs Black Bruce Wayne",
        bar: "Last time I was in Notts I was dressed as Superman throwing punches at the black Bruce Wayne—split his wig in half, turn Batman to Two-Face!",
        explanation: "Brilliant callback to his own previous Nottingham battle.",
      },
      {
        performer: "Unanymous",
        theme: "Monobrow Like Toothpaste",
        bar: "I've got a round to turn that monobrow the same consistency as toothpaste—you can choose between a bruised and a chewed face!",
        explanation: "Savage visual punchline aimed straight at Bru-C's signature feature.",
      },
      {
        performer: "Unanymous",
        theme: "Spitfire Riddler Scrap Bomb",
        bar: "I'ma bring up that time you and Nottingham's own Spitfire Riddler scrapped—and you got banged out and pissed your pants!",
        explanation: "Shocking hometown allegation that silenced the Irish Centre.",
      },
      {
        performer: "Unanymous",
        theme: "Clip in My Hand — Punched Then Urinated",
        bar: "I've got the clip in my hand my friend—do you know what rhymes with 'gut-wrenched, purest hatred'? Punched then urinated!",
        explanation: "Ice-cold punchline pairing a phone-clip angle with razor-sharp wit.",
      },
      {
        performer: "Unanymous",
        theme: "Kieran Dyer / Comparison Critique",
        bar: "Your comparisons are cold, it's just the way you set them up with no intelligence or wit—like 'you look like Kieran Dyer if he had the features of a minor!'",
        explanation: "Clever meta-critique mocking Bru-C's comedic formula.",
      },
      {
        performer: "Unanymous",
        theme: "Jermaine Jenas / David Seaman",
        bar: "You and Jermaine Jenas got the same features—you probably take semen in your mouth like the 90s version of Arsenal got the same keeper!",
        explanation: "Layered football double entendre landing with veteran polish.",
      },
      {
        performer: "Unanymous",
        theme: "Countryside Flip",
        bar: "We're in Nottinghamshire—there's a lot more countryside here than where I live!",
        explanation: "Clean geographic flip undercutting Bru-C's Plymouth farmer angle.",
      },
      {
        performer: "Unanymous",
        theme: "Don't Diss Farmers",
        bar: "If there was no fucking farmers, who'd milk the fucking cows bro? Who would give you eggs? You'd be fucked without us!",
        explanation: "Playful crowd-winning defence of his West Country roots.",
      },
      {
        performer: "Unanymous",
        theme: "Off the Top Flex",
        bar: "Straight up, I ain't even write half this shit—and I put them off the top!",
        explanation: "Highlighted his effortless improvisation under pressure.",
      },
      {
        performer: "Unanymous",
        theme: "Coach Flip Closer",
        bar: "I wasn't on the coach for eight hours—this morning I woke up and was getting pussy like a boss!",
        explanation: "Crisp final rebuttal flipping Bru-C's biggest Round 1 scheme right at the bell.",
      },
    ],
    oddMoments: [
      "Unanymous interrupted his own short verse to pull out his phone claiming he had video footage of Bru-C getting knocked out by Nottingham's Spitfire Riddler.",
      "Bru-C had to restart his 'man was on a coach' routine mid-way through just to get the rhythm right—making it hit even harder the second time.",
    ],
    coolMoments: [
      "Unanymous's instant Round 1 rebuttal: 'If my teeth are throwing up gang signs, that means my orthodontist is a Compton Crip!'",
      "Bru-C's 'salmon, sweet potato, broccoli and avocado vs sausage and bean melt' and 'Youth Oracle's youth hostel.'",
      "Unanymous's savage 'gut-wrenched, purest hatred / punched then urinated!' rhyme.",
    ],
    postBattleContext:
      "Widely regarded as one of the highest-quality acapella clashes ever filmed on Clash Money, pitting Nottingham's future chart-topping star Bru-C against one of the UK's most respected veteran battlers.",
  },

  "baron-mynd-vs-average-keith": {
    winner: "Average Keith",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Wolverhampton Clash — Barmageddon Rematch)",
    host: "Pete Cashmore & O'Shea (Clash Money Wolverhampton)",
    judgementSummary: {
      verdict: "Average Keith edges Baron Mynd (LOTA Editorial Verdict — Unjudged Clash)",
      summary:
        "Hosted by Pete Cashmore and O'Shea in Wolverhampton between two Barmageddon veterans, Average Keith edges Baron Mynd in a sharp, laugh-out-loud three-round battle. Baron Mynd impressed with two razor-clean highlights—his Round 2 'what rhymes with Average Keith? Massive teeth / wooden pegs / brush with death / dunces caps on his wisdom teeth' barrage and his ambitious Round 3 *Family Guy* scheme ('Herbert the Pervert,' 'Brian Griffin,' 'Joe Swanson,' 'Peter out,' 'Cleveland Brown,' 'Quagmire')—but Average Keith won on deeper angle variety, cleaner comedy, and crowd-winning consistency ('Peter Sutcliffe with a facelift,' 'honeymoon / monsoon,' 'put a ring on it, Argos card,' 'binman / pick it up as you go along,' 'FIFA sweeper / ain't a keeper,' 'Rolf Harris / Cyril Smith / Jimmy Savile,' 'Hot Wheels,' and 'carcinogenic / Marie Curie').",
    },
    clashSummary:
      "Clash Money Wolverhampton brought together hosts Pete Cashmore and O'Shea for a reunion between two veterans of Wolverhampton's original league, Barmageddon: Runcorn's AVERAGE KEITH (fresh off beating Ricky Wiley) and hometown vet BARON MYND (returning after a hiatus and a recent wedding).\n\nRound one saw Average Keith go straight after Baron Mynd's wedding, honeymoon, and day job. Opening with 'you look like Peter Sutcliffe with a facelift,' Keith delivered relentless relationship comedy ('why couldn't you have been Maroon? Caught up in a monsoon,' 'he liked it, he put a ring on it—Argos card,' 'waking up thinking my ex has remoulded her face,' 'with that beard you could easily go join ISIS'), before launching a brilliant binman scheme ('in that job you could be thick as fuck and not do it wrong, because you just pick it up as you go along,' 'his entire life's been down in the dump,' and 'every game of FIFA he only plays a sweeper—certainly ain't a keeper!').\n\nRound two produced Baron Mynd's sharpest counter-attack. After Keith kept piling on ('Amber Leaf in a Regal pack / mini Omid Djalili') and took a dark British-scandal volley ('Rolf Harris / Cyril Smith / Jimmy Savile / Sir Cliff'), Baron Mynd locked in with arguably the cleanest teeth scheme of the night: 'You know what rhymes with Average Keith? Massive teeth! Wooden pegs have such a stench, every night when you go to bed it's literally a brush with death... so thick his dentist put dunces caps on his wisdom teeth... every chick says it's like a trip to the dentist—lie back and say ahhh!'\n\nRound three sealed a tight battle in Keith's favour. Keith charmed the room with self-deprecating alcoholic honesty ('95% of the bars you spat are true... every time I down a beer my liver's like, do you really want me to die?'), mocked Baron's writing ('alphabetti spaghetti's bombarded it'), dropped edgy comedy ('call her Hot Wheels'), and closed cleanly ('my style is so carcinogenic, you're gonna need help from Marie Curie'). Baron Mynd responded with a super creative *Family Guy* closer—weaving Herbert the Pervert, Brian Griffin, Joe Swanson, Peter Griffin ('peter out'), Cleveland Brown, and Quagmire into one continuous scheme. With no official judges' decision recorded, LOTA awards a narrow edge to Average Keith for broader angles and a higher punchline hit-rate across all three rounds.",
    performanceAnalysis: [
      {
        performer: "Average Keith",
        overview:
          "Average Keith delivered a quintessential UK comedy-battle masterclass—combining relentless wedding and binman angles with sharp self-deprecating charm, crisp wordplay ('pick it up as you go along,' 'Marie Curie'), and fearless crowd work to take a tight editorial nod.",
        lyricalThemes:
          "'Peter Sutcliffe with a facelift'; wedding/honeymoon ('monsoon', 'Argos card', 'rebound'); 'binman' scheme ('pick it up as you go along', 'down in the dump'); 'FIFA sweeper / keeper'; 'Omid Djalili'; British scandal lookalikes; 'borderline alcoholic / morgue'; 'alphabetti spaghetti'; 'Hot Wheels'; 'Marie Curie.'",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Wedding & Binman Schemes",
            description:
              "Stacked two complete, crowd-pleasing comedic angles with zero wasted lines.",
          },
          {
            title: "Round 3 Self-Deprecating Charm & 'Marie Curie' Closer",
            description:
              "Owned Baron's Round 2 teeth bars effortlessly before closing with crisp science wordplay.",
          },
        ],
      },
      {
        performer: "Baron Mynd",
        overview:
          "Returning to face a fellow Barmageddon vet, Baron Mynd brought strong structure and two standout schemes—his razor-clean Round 2 teeth barrage ('brush with death', 'dunces caps on his wisdom teeth') and his ambitious Round 3 *Family Guy* closer.",
        lyricalThemes:
          "'Massive teeth / brush with death / dunces caps on his wisdom teeth'; 'lie back and say ahhh'; complete Round 3 *Family Guy* scheme (Herbert, Brian, Joe Swanson, Peter Griffin, Cleveland, Quagmire).",
        keyTechnicalHighlights: [
          {
            title: "Round 2 'Brush With Death' Teeth Scheme",
            description:
              "Delivered the single sharpest, cleanest comedic scheme of his entire battle.",
          },
          {
            title: "Round 3 *Family Guy* Character Scheme",
            description:
              "Wove six separate *Family Guy* characters cleanly into his final round.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Average Keith",
        theme: "Round 1 Peter Sutcliffe With a Facelift",
        bar: "Fuck you and your fakeness—you look like Peter Sutcliffe with a facelift, swanning around like you're top billing!",
        explanation: "Opened Round 1 with ruthless, deadpan British shock comedy.",
      },
      {
        performer: "Average Keith",
        theme: "Round 1 Honeymoon / Monsoon",
        bar: "You have a good honeymoon, Baron? Why couldn't you have been Maroon, Baron? Got caught up in a monsoon, Baron!",
        explanation: "Crisp internal-rhyme scheme targeting Baron Mynd's recent wedding.",
      },
      {
        performer: "Average Keith",
        theme: "Round 1 Put a Ring on It — Argos Card",
        bar: "He liked it, he put a ring on it—Argos card!",
        explanation: "Brutal three-word budget-wedding punchline.",
      },
      {
        performer: "Average Keith",
        theme: "Round 1 Beard / Join ISIS",
        bar: "She could be a model, you won't deny this—you, with that beard, could easily go and join ISIS!",
        explanation: "Blunt visual contrast drawing big laughs in Wolverhampton.",
      },
      {
        performer: "Average Keith",
        theme: "Round 1 Binman — Pick It Up as You Go Along",
        bar: "In any other business you have to be quick enough to pick it up as you go along—in that job you could be thick as fuck and not do it wrong, because you just pick it up as you go along!",
        explanation: "Keith's cleanest double entendre of the entire battle.",
      },
      {
        performer: "Average Keith",
        theme: "Round 1 Entire Life Down in the Dump",
        bar: "If you see him walking round with the hump, it's because he's a binman—his entire life's been down in the dump!",
        explanation: "Keeps the binman scheme rolling effortlessly.",
      },
      {
        performer: "Average Keith",
        theme: "Round 1 FIFA Sweeper / Ain't a Keeper",
        bar: "In every game of FIFA he only affords the players a sweeper—take one look at the keeper, so you certainly ain't a keeper!",
        explanation: "Clever football/relationship wordplay closing Round 1.",
      },
      {
        performer: "Average Keith",
        theme: "Round 2 Amber Leaf & Omid Djalili",
        bar: "You put Amber Leaf in a Regal pack, drink Carling from a Foster's glass—you're like a mini Omid Djalili!",
        explanation: "Hilarious British pub caricature opening Round 2.",
      },
      {
        performer: "Average Keith",
        theme: "Round 2 Rolf Harris / Jimmy Savile Volley",
        bar: "You look like Rolf Harris at a nun's parish—telling Jimmy Savile to put his tracky top back over his wrinkly tits!",
        explanation: "Dark, punchy British-scandal volley mid-Round 2.",
      },
      {
        performer: "Average Keith",
        theme: "Round 3 95% True / Borderline Alcoholic",
        bar: "95% of the bars you just spat are actually true! I'm a borderline alcoholic—every time I down a beer my liver's like, 'Do you really want me to die?'",
        explanation: "Disarming self-deprecating honesty winning over the room instantly.",
      },
      {
        performer: "Average Keith",
        theme: "Round 3 Cold Ones at a Morgue",
        bar: "You're like a shit beer, all vacant and warm—I crack open cold ones like I was stationed at a morgue!",
        explanation: "Clean, morbid double meaning continuing the beer angle.",
      },
      {
        performer: "Average Keith",
        theme: "Round 3 Alphabetti Spaghetti",
        bar: "It's hardly fire when you spit sentences like alphabetti spaghetti's bombarded it!",
        explanation: "Sharp delivery critique tearing into Baron's flow.",
      },
      {
        performer: "Average Keith",
        theme: "Round 3 Nice Ass vs Nice Scarf",
        bar: "I'm the type to look at a girl and think 'nice ass'—you're the type to look at a girl and think 'nice hat, nice scarf!'",
        explanation: "Simple, punchy comedy landing cleanly.",
      },
      {
        performer: "Average Keith",
        theme: "Round 3 Hot Wheels & Jamiroquai",
        bar: "Buy her new tyres so she can call me Dr Big Dick and I can call her Hot Wheels—scruffy-looking Jamiroquai!",
        explanation: "Outrageous dark humour late in Round 3.",
      },
      {
        performer: "Average Keith",
        theme: "Round 3 Carcinogenic / Marie Curie Closer",
        bar: "My style is so carcinogenic, you're going to need help from Marie Curie!",
        explanation: "Smart scientific closer sealing a strong three-round performance.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 What Rhymes With Average Keith?",
        bar: "You know what rhymes with Average Keith? Massive teeth!",
        explanation: "Iconic, simple four-word setup launching his best sequence of the clash.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 Dennis the Menace & Tooth Fairy",
        bar: "Can you imagine the trouble this fella would get in if Dennis the Menace and those gnashers meet? Even the Tooth Fairy took a look and walked away!",
        explanation: "Playful British comic-book comedy building the scheme.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 Literally a Brush With Death",
        bar: "Those wooden pegs have such a stench, every night when you go up to bed it's literally a brush with death!",
        explanation: "Baron Mynd's single best punchline of the entire battle.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 Dunces Caps on His Wisdom Teeth",
        bar: "He's so thick, his dentist put dunces caps on his wisdom teeth!",
        explanation: "Clever double-meaning pun keeping the teeth scheme sharp.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 Trip to the Dentist",
        bar: "Every chick that you've slept with has said 'do you like a trip to the dentist?'—because they'll just lie back and say ahhh!",
        explanation: "Hilarious closing punch capping his teeth barrage.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 Beat Your Cheek Literally",
        bar: "Every time you've disagreed and said you'd beat your cheek—I didn't think you'd mean it literally!",
        explanation: "Clean idiom flip mid-round.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 Drink Bleach to Rinse Them Clean",
        bar: "So hench his canines are grey—you'd have to drink some bleach to rinse them clean!",
        explanation: "Brutal visual insult rounding out the scheme.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 2 Poundland Story",
        bar: "Even Poundland tell this story—there's a reason you're single, Keith!",
        explanation: "Sharp working-class jab tying back to Keith's dating life.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 3 Family Guy Opener",
        bar: "The show Family Guy characterises and parodies life—that must be why you're a fan of it, because it's absolute shite!",
        explanation: "Smooth setup launching his themed Round 3 closer.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 3 Herbert the Pervert",
        bar: "Dependent on that cane for support like Herbert the Pervert!",
        explanation: "Sharp character reference building the scheme cleanly.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 3 White Dog Brian Griffin",
        bar: "Turn to the sherbet for blind ambition and them lines you're sniffing—I'm talking White Dog Brian Griffin!",
        explanation: "Clever cocaine/dog wordplay.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 3 Joe Swanson",
        bar: "You've had no use in either leg—you're Joe Swanson!",
        explanation: "Direct character punch keeping the *Family Guy* run moving.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 3 Relationships Always Peter Out",
        bar: "No Lois in the kitchen—keeps having women to speak about, but his relationships always Peter out!",
        explanation: "Smart 'Peter Griffin / peter out' double meaning.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 3 Cleveland Brown",
        bar: "I guess oral sex is your middle name like Cleveland Brown!",
        explanation: "Cheeky wordplay stacking character number five.",
      },
      {
        performer: "Baron Mynd",
        theme: "Round 3 Quagmire Closer",
        bar: "Family Guy bars, let's fucking go!",
        explanation: "Closed his themed Round 3 proudly after weaving six characters together.",
      },
    ],
    oddMoments: [
      "Hosted by UK battle rap legends Pete Cashmore and O'Shea, who opened by joking Average Keith 'comes from Runcorn, his mum has done porn.'",
      "Average Keith broke character at the start of Round 3 to openly admit '95% of the bars you just spat are actually true!'",
    ],
    coolMoments: [
      "Average Keith's Round 1 binman double entendre ('pick it up as you go along') and Round 3 'Marie Curie' closer.",
      "Baron Mynd's Round 2 'wooden pegs... literally a brush with death' and 'dentist put dunces caps on his wisdom teeth.'",
      "Baron Mynd's complete Round 3 *Family Guy* character scheme.",
    ],
    postBattleContext:
      "A beloved reunion between two Barmageddon veterans on Clash Money Wolverhampton, hosted by Pete Cashmore and O'Shea.",
  },

  "youthoracle-vs-blizzard": {
    winner: "Youthoracle",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Clash Money #REBELLION Clash)",
    host: "Clash Money (Nottingham — #REBELLION)",
    judgementSummary: {
      verdict: "Youthoracle edges Blizzard (LOTA Editorial Verdict — Unjudged #REBELLION Clash)",
      summary:
        "In one of the most compelling clash-of-ideologies battles in Clash Money history, league founder Youthoracle edges UK grime-battle veteran Blizzard on #REBELLION. Blizzard showed elite veteran polish and landed razor-sharp moments—'sleet or light rain / natural disaster,' 'videos rapping in an Asda,' his instant 'not wearing my glasses / 4K vs 720p!' flip, 'my fans sell out arenas and go platinum,' 'my battle with Mark Grist got you into battling,' 'came to the battle with shingles,' and 'not top five in Nottingham.' However, Youthoracle takes the LOTA editorial verdict with deeply researched, unforgettable comedic breakdowns—framing his founding of Clash Money to pay battlers, roasting Blizzard's twitching hands ('puppeteer'), ruthlessly dissecting the *Testing the Water* EP cover ('Testing the Snow', 'Testing the Air'), mocking his singing ('Maroon 5', 'Ed Sheeran', 'Jason Mraz', 'Sam Smith', 'James Arthur'), and exposing Blizzard's *Grime Report* '£5 munch' ('£3.42 for aloe vera water and green tea!').",
    },
    clashSummary:
      "Clash Money's #REBELLION event (uploaded 6 April 2015) delivered an iconic Clash Money story: league founder YOUTHORACLE—who openly broke down leaving Don't Flop to build a league that actually pays battlers—stepping into the ring against UK grime-battle star BLIZZARD.\n\nYouthoracle's Round 1 immediately set the narrative. Declaring 'I started Clash Money and now I'm on a mission to pay battlers,' he pivoted straight into hilarious, surgical character assassination: calling Blizzard an 'urban Teletubbie,' mimicking his twitching hands ('looks like he's got a puppeteer'), shutting down Blizzard's accent jokes ('there's about 400 people here who talk the same as me!'), and delivering one of the funniest promo-cover breakdowns in UK battle rap—tearing apart Blizzard's *Testing the Water* EP cover ('knee-deep in water in a three-piece suit with his hands in prayer! Next EP is *Testing the Snow* doing a snow angel, then *Testing the Air*!').\n\nBlizzard stepped up with polished, unbothered star power. Immediately turning Youthoracle's glasses jab into a classic flip ('I'm not wearing my glasses—one, they're broken, and two, I'm not letting you make a spectacle of me! He used to see in 4K and I was barely 720p!'), Blizzard brushed off Don't Flop pay jokes, reminded the room 'my fans sell out arenas and go platinum,' pointed out 'my battle with Mark Grist got you into battling,' hit home with 'you're from Nottingham and in the top five rappers in your city you're not in them,' and landed a hilarious closer ('you came to the battle with shingles my G, still no way that you're sicker than me!').\n\nRound two widened Youthoracle's comedic lead. Going straight for Blizzard's crossover singing career, he compared him to Maroon 5, Ed Sheeran, Jason Mraz, Sam Smith, and James Arthur, before dropping his viral *Grime Report* receipt: 'Lordie took him shopping for a £5 munch—he spent £3.42 on aloe vera water and green tea!' and calling his beats 'made for a SNES game / Pet Shop Boy.' Blizzard fired back smoothly mocking Youthoracle's newspaper-drawing art hustle ('when I was young I drew tits—you draw over tits!'), calling him out as '38 and still rapping about politics,' and claiming 'I'm eating off his rap money.' With no official judges' decision recorded, LOTA awards a tight editorial edge to Youthoracle for delivering the more memorable, researched, and crowd-pleasing moments on his own #REBELLION stage.",
    performanceAnalysis: [
      {
        performer: "Youthoracle",
        overview:
          "Youthoracle brought vision, passion, and laser-guided comedic research—combining his manifesto for founding Clash Money with three unforgettable Blizzard breakdowns (*Testing the Water* EP cover, twitching hands / puppeteer, and the *Grime Report* green tea receipt).",
        lyricalThemes:
          "Founding Clash Money to pay battlers; 'urban Teletubbie'; twitching hands / puppeteer; *Testing the Water* EP cover ('Testing the Snow', 'Testing the Air'); singing roasts (Maroon 5, Ed Sheeran, Jason Mraz, Sam Smith, James Arthur); *Grime Report* £3.42 aloe vera water & green tea; SNES beats / Pet Shop Boy; '38 and still rapping about politics' prebuttal.",
        keyTechnicalHighlights: [
          {
            title: "*Testing the Water* EP Cover Breakdown",
            description:
              "Hilariously imagined follow-up EPs (*Testing the Snow*, *Testing the Air*) to completely disarm Blizzard's serious artist image.",
          },
          {
            title: "*Grime Report* £3.42 Aloe Vera & Green Tea Receipt",
            description:
              "Precision online research turned into an instant laugh-out-loud grime-culture classic.",
          },
        ],
      },
      {
        performer: "Blizzard",
        overview:
          "Blizzard proved why he remains one of the UK's most polished veterans—handling a hostile #REBELLION room with effortless poise, crisp wordplay ('spectacle of me', '4K / 720p', 'shingles / sicker than me'), and brutal status separation ('Mark Grist got you into battling', 'not top five in Nottingham').",
        lyricalThemes:
          "'Sleet or light rain / natural disaster'; 'videos rapping in an Asda'; 'spectacle of me / 4K vs 720p' flip; 'Blue Cheese hat & £5 pay-as-you-go'; 'sell out arenas / go platinum'; 'Mark Grist got you into battling'; 'not top five in Nottingham'; 'came with shingles'; drawing on newspapers.",
        keyTechnicalHighlights: [
          {
            title: "Instant Glasses Rebuttal ('Spectacle / 4K vs 720p')",
            description:
              "Turned Youthoracle's pre-battle setup into one of the slickest wordplay flips of the entire card.",
          },
          {
            title: "Star-Power Separation & 'Shingles' Closer",
            description:
              "Used his real-world music career and Nottingham history to stay neck-and-neck throughout.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Youthoracle",
        theme: "Round 1 #REBELLION Manifesto",
        bar: "I started Clash Money and now I'm on a mission to pay battlers—I've got a vision, not just pay because I have to, now there's a bit of competition!",
        explanation: "Defines the entire ethos of Clash Money's #REBELLION event right in his opener.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 1 Urban Teletubbie",
        bar: "You've got glasses but you're not wearing them—you look very chubby, like some kind of urban Teletubbie!",
        explanation: "Cheeky opening laugh setting up Blizzard's later glasses flip.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 1 Hands Twitch / Puppeteer",
        bar: "When he spits, watch how he moves—this guy's hands twitch! The way his hands move, it's like he's got a puppeteer!",
        explanation: "Spot-on live performance observation getting the crowd watching Blizzard's hands.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 1 Accent Defence",
        bar: "You've got an annoying voice, sound like you've got a peg on your nose—talking about my accent in here? There's about 400 people here who talk the same as me!",
        explanation: "Smartly turned the entire Nottingham venue against Blizzard's accent angle.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 1 Testing the Water EP Cover",
        bar: "Blizzard's in a snapback and a three-piece suit, standing knee-deep in some water with his hands in prayer! His next EP is called 'Testing the Snow'—in a white tuxedo doing a snow angel!",
        explanation: "Arguably the funniest promo-cover roast in Clash Money history.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 1 Testing the Air",
        bar: "Then there's 'Testing the Air'—standing with a grin in a strong breeze, arms spread out and his tie flapping in the wind!",
        explanation: "Extended the *Testing the Water* gag to perfection.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 1 Homegrown Roots vs Homo Root",
        bar: "I'm about my homegrown roots—you just saw the homo root!",
        explanation: "Clean closer wrapping up a loaded Round 1.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 Harming Me With Them Harmonies",
        bar: "Your music's took a new dive, sound like a dude from Maroon 5—calm it Blizz, because you're harming me with them harmonies!",
        explanation: "Playful singing roast opening Round 2 cleanly.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 Choir / Jason Mraz / Sam Smith",
        bar: "He's like that little kid on the front line of the choir you want to strangle with a wire—Jason Mraz, Sam Smith, James Arthur's your rape father!",
        explanation: "Rapid-fire pop-singer comparisons hitting with comedic punch.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 Grime Report £3.42 Green Tea Receipt",
        bar: "They did a Grime Report on you—walking through the shop for a £5 munch and spent £3.42 on aloe vera water and green tea!",
        explanation: "Precision online research turned into an unforgettable grime laugh.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 SNES Game Beats & Pet Shop Boy",
        bar: "Your beats are dead lame, sound like they were made for a SNES game! Grime indie electro-pop—this Pet Shop Boy better know!",
        explanation: "Hilarious genre-bending takedown of Blizzard's production.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 Left Over 100 Pounds",
        bar: "Already gave him a hundred pounds—everybody say a hundred pounds!",
        explanation: "Playful callback reinforcing his Clash Money pay-the-battlers theme.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 Crowd Control & Energy",
        bar: "You put on a boring show—let's not, that noise better go!",
        explanation: "Kept Nottingham locked in through his second round.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 Three-Piece Suit / Hobo Suit",
        bar: "Can't believe you soaked those boots—took your first three-piece to a hobo suit!",
        explanation: "Callback to his biggest Round 1 visual.",
      },
      {
        performer: "Youthoracle",
        theme: "Round 2 Closer",
        bar: "You're a punch in the back—I'm the truth, firing this move!",
        explanation: "Closed out #REBELLION's signature main event cleanly.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Natural Disaster / Rapping in an Asda",
        bar: "I'm a Blizzard, you could fall for a natural disaster! I don't degrade myself with music videos rapping in an Asda!",
        explanation: "Sharp name-flip followed immediately by a hilarious supermarket video dig.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Too Soluble / Monocle",
        bar: "Me battling Youthoracle's honestly too comical—you'll dissolve standing in this weather, you're too soluble! Get a new monocle!",
        explanation: "Effortless multisyllabic writing highlighting Blizzard's polished pen.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Cancer vs Benign",
        bar: "I'm a cancer spreading sickness—you're staying benign!",
        explanation: "Cold, punchy medical wordplay early in Round 1.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Spectacle / 4K vs 720p Flip",
        bar: "I'm not wearing my glasses—one, they're broken, and two, I'm not letting you make a spectacle of me! Used to see in 4K and I was barely 720p!",
        explanation: "One of the slickest wordplay flips of the entire Clash Money archive.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 JDZ Spitfire Part 83",
        bar: "It's all about Illuminati and masonry—by next year he'll be on JDZ Spitfire part 83!",
        explanation: "Smart jab mocking Youthoracle's political themes and scene ceiling.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Blue Cheese Hat & £5 Pay-as-You-Go",
        bar: "When I perform I get expenses—you get a Blue Cheese hat and a five-pound pay-as-you-go!",
        explanation: "Hilarious contrast targeting Clash Money sponsor Blue Cheese.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Sell Out Arenas & Go Platinum",
        bar: "Your only fans are people that know battling—my fans sell out arenas and go platinum!",
        explanation: "Blunt, undeniable career-level separation.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Mark Grist Got You Into Battling",
        bar: "You said in an interview my battle with Mark Grist got you into battling—I'm the reason you're here in the first place!",
        explanation: "Devastating veteran receipt echoing his iconic Don't Flop classic.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Not Top Five in Nottingham",
        bar: "It's sad that you're from Nottingham—and the top five rappers in your city list, you're not in them!",
        explanation: "Fearless hometown punchline right inside Youthoracle's venue.",
      },
      {
        performer: "Blizzard",
        theme: "Round 1 Came With Shingles / Sicker Than Me",
        bar: "You came to the battle with shingles my G—but there's still no way that you're sicker than me!",
        explanation: "Clean, hilarious medical closer wrapping up Round 1.",
      },
      {
        performer: "Blizzard",
        theme: "Round 2 Draw Over Tits on Newspapers",
        bar: "When I was young I drew tits—but you draw over tits, that's gay fam! Real artists don't draw on newspapers!",
        explanation: "Clever roast targeting Youthoracle's visual-art hustle.",
      },
      {
        performer: "Blizzard",
        theme: "Round 2 Eating Off His Rap Money",
        bar: "This guy says that I'm not battling—that's because I'm eating off this rap money!",
        explanation: "Confident reminder of his music income outside battle rap.",
      },
      {
        performer: "Blizzard",
        theme: "Round 2 Album Launch Nobody's There",
        bar: "If you do an album launch, guarantee that nobody's there!",
        explanation: "Short, direct commercial-draw jab.",
      },
      {
        performer: "Blizzard",
        theme: "Round 2 38 and Still Rap About Politics",
        bar: "You're about 38 and still rap about politics—that shit's boring!",
        explanation: "Blunt, crowd-pleasing age and topic critique.",
      },
      {
        performer: "Blizzard",
        theme: "Round 2 Empty Your Wallet Closer",
        bar: "Old man, it's not worth any newspaper—I'll empty your wallet!",
        explanation: "Polished closing shot wrapping up a great clash of styles.",
      },
    ],
    oddMoments: [
      "Blizzard turned Youthoracle's 'you're not wearing your glasses' angle straight back into an instant crowd-pleasing triple flip ('make a spectacle of me / 4K / 720p').",
      "Youthoracle literally led the crowd in a 'hundred pounds!' chant highlighting that Clash Money actually paid its battlers.",
    ],
    coolMoments: [
      "Youthoracle's *Testing the Water* EP cover breakdown ('Testing the Snow', 'Testing the Air').",
      "Youthoracle's *Grime Report* receipt ('spent £3.42 on aloe vera water and green tea!').",
      "Blizzard's 'my battle with Mark Grist got you into battling' and 'came to the battle with shingles, still no way that you're sicker than me.'",
    ],
    postBattleContext:
      "Clash Money's #REBELLION clash between league founder Youthoracle and veteran Blizzard became one of the defining early moments of the league's mission to pay UK battlers.",
  },

  "blunt-ted-vs-pest": {
    winner: "Pest",
    resultSource: "official",
    score: "3-0 (Unanimous Judges' Decision)",
    host: "Clash Money (Nottingham)",
    judges: ["Cryptic", "Jed", "Judge 3"],
    judgementSummary: {
      verdict: "Pest wins 3-0 (Unanimous Judges' Decision)",
      summary:
        "All three Clash Money judges—Cryptic, Jed, and Judge 3—awarded this heated Nottingham vs Coventry clash unanimously to Pest (3-0). While judges credited Blunt Ted for heavy personal angles (exposing Pest's YouTube views/likes ratio, the 'Amy Winehouse' track title, and the ghostwriting inbox chat), all three agreed that Pest delivered the cleaner overall package—sharper punchlines, stronger performance, better entertainment value, and zero chokes—capping his debut Clash Money victory.",
    },
    clashSummary:
      "A tense Nottingham vs Coventry showdown on Clash Money (uploaded 19 January 2016) paired Nottingham veteran BLUNT TED against Coventry debutant PEST—whose bad blood dated back to an earlier event where Pest felt Blunt Ted had bodied his mate Dirty Wallz.\n\nRound one exploded straight away. Pest opened relentlessly attacking Ted's age, catalogue, and appearance ('34 years old with no music online,' 'since when did battle rap cross lanes with Benefit Street?,' 'old ass drunken bum in a park on a skateboard after dark,' 'bring me Blunt Ted and he brings me Devvo,' and 'every Blunt Ted bar was written in crayon'). Blunt Ted fired right back calling Pest 'a cockroach / fly buzzing around food,' exposing Pest for blocking him on Facebook as soon as the battle was booked, dropping 'more flips on your life than times Dirty Wallz stuck his dick in your wife,' and recalling confronting him at the last event ('split your wig with a brick').\n\nRound two kept both MCs trading blows. Pest ran through crisp multi-syllabic punchlines ('old school like PlayStation and Spyro,' 'jobseeker cashier,' 'Stevie Wonder blind faith,' 'hopscotch / hot rocks,' 'missing T poster,' 'ballet class / Wale's dad,' and 'carve BT's arms like an unpaid bill'). Blunt Ted answered with his sharpest researched angle of the night: calling out Pest's YouTube ratio ('25,000 views but only 30 likes—you pay for your views!'), blasting him for titling a track 'Amy Winehouse' just to generate clicks ('sold out a dead woman's name for a little bit of fame'), and flipping his Chamillionaire show ('unlike him you're not a millionaire, you're just a sham!').\n\nRound three sealed a unanimous 3-0 win for Pest. Showing real composure in his debut battle, Pest delivered 'lives in a flat with no pets and still smiles at cat shit,' 'look like the sperm that lost,' 'soft as a wet Coco Pop,' 'die from this like Presley,' exposing Ted's Facebook group-chat antics, and flipping the Dirty Wallz narrative ('they didn't judge that you were better bro, they judged that he was worse than you!'). Blunt Ted swung back claiming Pest had admitted in an inbox chat to ghostwriting for his mates Real Menace and Dirty Wallz, before getting cut off on time. All three judges—Cryptic, Jed, and Judge 3—voted unanimously 3-0 for Pest on better punchlines, performance, and overall consistency.",
    performanceAnalysis: [
      {
        performer: "Pest",
        overview:
          "Making his Clash Money debut, Coventry's Pest delivered a polished, confident 3-0 performance—combining crisp internal rhymes, sharp punchlines ('Benefit Street', 'written in crayon', 'sperm that lost', 'wet Coco Pop'), and strong stage energy with zero chokes.",
        lyricalThemes:
          "'34 years old with no music online'; 'Benefit Street'; 'Devvo' & 'written in crayon'; 'PlayStation and Spyro'; 'ballet class / Wale's dad'; 'unpaid bill'; 'sperm that lost'; 'wet Coco Pop'; Dirty Wallz choke flip; 'three nil, Cov City.'",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Energy & 'Benefit Street / Crayon' Punchlines",
            description:
              "Set an immediate entertainment gap that every single judge highlighted in the 3-0 decision.",
          },
          {
            title: "Round 3 Composure & Dirty Wallz Rebuttal",
            description:
              "Turned Blunt Ted's biggest local boast into a crisp debit-note punchline on his debut stage.",
          },
        ],
      },
      {
        performer: "Blunt Ted",
        overview:
          "Blunt Ted came loaded with strong personal research—calling out Pest's Facebook block, YouTube view/like ratio, the 'Amy Winehouse' track title, and the ghostwriting DMs—earning respect from all three judges for his angles, though they found his delivery flatter than Pest's.",
        lyricalThemes:
          "Pest cockroach/fly imagery; Facebook block receipt; Dirty Wallz prior event clash; '25,000 views / 30 likes' YouTube botting accusation; 'Amy Winehouse' clickbait; Chamillionaire 'sham' flip; ghostwriting inbox receipt.",
        keyTechnicalHighlights: [
          {
            title: "Round 2 '25,000 Views / 30 Likes' & 'Amy Winehouse' Angles",
            description:
              "His cleanest, most surgical research of the night—putting real pressure on Pest's online reputation.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Pest",
        theme: "Round 1 34 Years Old / No Music Online",
        bar: "34 years fucking old with no music online—since when did battle rap cross lanes with Benefit Street?!",
        explanation: "Immediate punchy opener framing Blunt Ted as an out-of-place veteran.",
      },
      {
        performer: "Pest",
        theme: "Round 1 Old Bum on a Skateboard",
        bar: "Old ass drunken bum in a park on a skateboard after dark—means he's going to fall off trying to impress the youth!",
        explanation: "Vivid visual mockery landing cleanly with the Nottingham crowd.",
      },
      {
        performer: "Pest",
        theme: "Round 1 Devvo & Written in Crayon",
        bar: "I said bring me Blunt Ted and he brings me fucking Devvo! Just remember, every fucking Blunt Ted bar was written in crayon!",
        explanation: "Crisp closer capping a dominant Round 1.",
      },
      {
        performer: "Pest",
        theme: "Round 2 PlayStation and Spyro",
        bar: "I like to keep it old school like PlayStation and Spyro—this old fool thinks old school is saying 'I still claim Ja Rule!'",
        explanation: "Clever retro-gaming and hip-hop contrast opening Round 2.",
      },
      {
        performer: "Pest",
        theme: "Round 2 Stevie Wonder / Blind Faith",
        bar: "It's got that same dumb look of wonder—that one that Stevie do, that's blind faith, because without this league you wouldn't see no views!",
        explanation: "Smart double meaning attacking Ted's reliance on Clash Money.",
      },
      {
        performer: "Pest",
        theme: "Round 2 Hopscotch & Hot Rocks",
        bar: "Jumping over squares like you like hopscotch—you got crack in a sock, a wrap of the rock, and clothes full of hot rocks!",
        explanation: "Tight multi-syllabic pocket keeping energy high.",
      },
      {
        performer: "Pest",
        theme: "Round 2 Missing T Poster",
        bar: "Watch it you dissing T—next poster you run could say that you're missing T!",
        explanation: "Tidy name-play on Ted's 'T' initial.",
      },
      {
        performer: "Pest",
        theme: "Round 2 Ballet Class / Wale's Dad",
        bar: "I love him on his toes like a ballet class—sick of son being a bitch when shit's meek, I feel like Wale's dad!",
        explanation: "Timely 2015/2016 Meek Mill / Wale hip-hop punchline.",
      },
      {
        performer: "Pest",
        theme: "Round 2 Unpaid Bill",
        bar: "Saturday night, I'll come to Notts to carve BT's arms like an unpaid bill!",
        explanation: "Smart wordplay flipping 'BT' (Blunt Ted / British Telecom).",
      },
      {
        performer: "Pest",
        theme: "Round 3 Smiles at Cat Shit",
        bar: "Lives in a flat with no pets—and he still smiles at cat shit!",
        explanation: "Sharp gross-out comedy opening Round 3.",
      },
      {
        performer: "Pest",
        theme: "Round 3 Sperm That Lost",
        bar: "Somehow you were born and still look like the sperm that lost!",
        explanation: "Simple, brutal one-liner drawing huge laughs.",
      },
      {
        performer: "Pest",
        theme: "Round 3 Soft as a Wet Coco Pop",
        bar: "You're soft as a wet Coco Pop without a pop standing in their sleeve!",
        explanation: "Classic deadpan UK breakfast simile.",
      },
      {
        performer: "Pest",
        theme: "Round 3 Die Like Presley",
        bar: "Nothing about you deadly except your career looks deadly—you could die from this shit like Presley!",
        explanation: "Crisp Elvis wordplay mid-Round 3.",
      },
      {
        performer: "Pest",
        theme: "Round 3 Dirty Wallz Choke Flip",
        bar: "They didn't judge that you were better bro—they judged that Wallz was worse than you!",
        explanation: "Cold rebuttal deflating Ted's biggest local boast.",
      },
      {
        performer: "Pest",
        theme: "Round 3 Cov City 3-0 Closer",
        bar: "I swear to God, three nil—Cov City!",
        explanation: "Confidently called the exact 3-0 unanimous result before the judges spoke.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Cockroach & Fly",
        bar: "I've already murdered one rapper from Coventry and now this cockroach is next—you're more like one of them flies buzzing around trying to shit on your food!",
        explanation: "Direct opening attack flipping Pest's own moniker.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Hooked on Sniffing Glue",
        bar: "You've got a sucked-in face looking like you're hooked on sniffing glue—biggest fiend in the room!",
        explanation: "Classic Blunt Ted deadpan visual roast.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Blocked Me on Facebook",
        bar: "When we confirmed this battle, the first thing you did was go and block me on Facebook—didn't need your bait book to expose your lies!",
        explanation: "Personal pre-battle receipt attacking Pest's confidence.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Dirty Wallz Wife Flip",
        bar: "I've got more flips on your life than times Dirty Wallz stuck his dick in your wife!",
        explanation: "Ruthless personal line aimed straight at Pest's camp.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Split Your Wig With a Brick",
        bar: "You got all emotional because I bodied your mate—I told you to leave the event before I split your wig with a brick!",
        explanation: "Recalled their tense real-life face-off at the prior Nottingham event.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 25,000 Views / 30 Likes",
        bar: "Do you pay for your views on YouTube? 'Cause 25,000 views but only 30 likes would suggest otherwise!",
        explanation: "His sharpest, most devastating receipt of the entire battle.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Use Loop",
        bar: "Like I said, you pay for your views on YouTube—so do you feel it's a requirement for your viewers to use Loop?!",
        explanation: "Cleverly extended the view-botting accusation.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Amy Winehouse Clickbait",
        bar: "You even had to name one of your tracks 'Amy Winehouse' just to generate some hits—sold out a dead woman's name for a little bit of fame!",
        explanation: "Strong moral angle putting real heat on Pest's catalogue.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Caravan Closer",
        bar: "You making it as a rapper? You've got more chance of moving your family out of that caravan!",
        explanation: "Punchy working-class dig closing his YouTube scheme.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Career Off Track",
        bar: "Them fake views make it hard to track your career—because your career's off track!",
        explanation: "Tidy train/track wordplay mid-Round 2.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Track Rapper vs Rap Battle",
        bar: "You're a track rapper, but this is a rap battle—so now you're stepping into my zone!",
        explanation: "Classic clash-purist framing.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Chamillionaire / Just a Sham",
        bar: "Did a show with Chamillionaire? Unlike him, you're not a millionaire—you're just a sham!",
        explanation: "Clean, memorable name-flip closing Round 2.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Ghostwriting Inbox Chat",
        bar: "Do you want to know what this dickhead told me in an inbox chat? He told me he ghostwrites bars for Real Menace and Dirty Wallz!",
        explanation: "Big personal reveal attacking Pest's crew credibility.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Body Your Bars a Second Time",
        bar: "Thanks for that, it was like a gift landing in my lap—now the crowd are going to see me body your bars for the second time!",
        explanation: "Cleverly tied the ghostwriting reveal back into his prior win over Wallz.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Your Bars That Were Spat",
        bar: "Nobody else to blame—because it was your bars that were spat, son!",
        explanation: "Cut off right at time before finishing his final bars.",
      },
    ],
    oddMoments: [
      "Pest paused his Round 3 to give genuine respect: 'Whoever put the shit up about his son, I ain't down with that—they are clowns!'",
    ],
    coolMoments: [
      "Pest's Round 2 'carve BT's arms like an unpaid bill' and Round 3 'soft as a wet Coco Pop.'",
      "Blunt Ted's Round 2 '25,000 views but only 30 likes' YouTube receipt and 'Chamillionaire / just a sham!'",
    ],
    postBattleContext:
      "A standout Clash Money debut for Coventry's Pest, securing a unanimous 3-0 decision over Nottingham vet Blunt Ted.",
  },

  "bdizzle-vs-frenzy": {
    winner: "BDizzle",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Clash Money Grime Clash)",
    host: "Clash Money (Nottingham)",
    judgementSummary: {
      verdict: "BDizzle edges Frenzy (LOTA Editorial Verdict — Unjudged Grime Clash)",
      summary:
        "In this wild, high-energy Clash Money grime clash, BDizzle takes the LOTA editorial edge over Frenzy on heavier crowd presence, funnier visual roasts, and more complete verses after Frenzy admitted running out of bars late ('I got no more bars, so I'm gonna freestyle!'). Frenzy landed solid early hits ('Phil Mitchell' opener, 'spit bars in your local pub / don't get paid,' 'eat pot noodles on wash days,' 'Sheff and Liquid,' 'ain't had a reload more than once,' and 'Lacoste jacket fake'), while BDizzle controlled the booth with relentless comedy ('rolling pin,' 'hooves on her feet,' 'NCT bus,' 'dinosaur neck,' 'Gary Lineker,' 'Digimon,' 'Jimmy Savile,' 'Newsnight / cooks like a white man, chicken is dry,' and 'head top looking like an obese turkey').",
    },
    clashSummary:
      "Clash Money delivered classic raw 140 BPM grime warfare when hometown MC BDIZZLE squared off against FRENZY in a loud, back-and-forth clash packed with ruthless family roasts and relentless comedy (uploaded 22 March 2016).\n\nRound one exploded immediately. Frenzy went straight for BDizzle's look ('don't wanna hear talk from BDizzle—came to the clash looking like Phil Mitchell!'), tossed in 'spit bars in your local pub, don't get paid,' and dropped 'you eat pot noodles on wash days!' BDizzle fired straight back matching the energy ('how did you get here fam, did you drive? No—NCT!'), dropping a brutal 'hooves on her feet / packing more than me' bar and 'sold your TV for a bag.'\n\nRound two stayed heated. BDizzle opened with crisp visual mockery ('girl kicked him out—Frenzy's got a dinosaur neck!'), mocked Frenzy's girlfriend ('built like Hollerob... looks like she just came from the coroner—she looks like Gary Lineker!'), and tossed in 'I know you still play Digimon!' Frenzy rallied well, exposing BDizzle's Nottingham scene status ('been spitting in Notts for how long? Still no one's doing vids with man!') and firing a sharp reload rebuttal ('been spitting for a hundred months and ain't had a reload more than once!').\n\nRound three sealed BDizzle's edge. While BDizzle kept unloading polished grime punchlines ('dad looks like Jimmy Savile when he dies,' 'seen Frenzy's mum on Newsnight / cooks like a white man, her chicken is dry!,' and 'head top looking like an obese turkey'), Frenzy ran dry late and openly admitted on mic: 'I got no more bars, so I freestyle—Lacoste jacket, yeah that's fake!' With no official judges' decision recorded, LOTA awards the editorial verdict to BDizzle for cleaner consistency and stronger comedic punchlines across the full clash.",
    performanceAnalysis: [
      {
        performer: "BDizzle",
        overview:
          "BDizzle brought relentless Nottingham grime energy and sharp comedic imagery—stacking quotable lookalikes ('dinosaur neck', 'Gary Lineker', 'Jimmy Savile', 'obese turkey') and staying fully written through to the bell.",
        lyricalThemes:
          "'NCT bus'; 'rolling pin' & 'hooves on her feet'; 'dinosaur neck'; 'Gary Lineker / coroner'; 'Digimon'; 'chip shop bread and butter'; 'Jimmy Savile'; 'Newsnight / chicken is dry'; 'obese turkey.'",
        keyTechnicalHighlights: [
          {
            title: "Round 2 'Gary Lineker' & Round 3 'Chicken Is Dry' Comedy",
            description:
              "Kept the crowd howling with effortless British pop-culture roasts.",
          },
        ],
      },
      {
        performer: "Frenzy",
        overview:
          "Frenzy swung hard early with 'Phil Mitchell,' 'eat pot noodles on wash days,' and sharp Nottingham-scene jabs ('no one's doing vids with man,' 'ain't had a reload more than once'), before running out of written bars in the closing freestyle.",
        lyricalThemes:
          "'Phil Mitchell'; 'local pub / don't get paid'; 'pot noodles on wash days'; 'no one doing vids with man'; 'ain't had a reload more than once'; 'Lacoste jacket fake.'",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'Phil Mitchell' & Round 2 'Reload More Than Once'",
            description:
              "Landed sharp, direct grime hits that kept the clash competitive through the middle.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "BDizzle",
        theme: "Round 1 Grown Man Dressing Like School",
        bar: "You're a grown man, but you're dressing like you're in school—don't ya think that is a bit odd?!",
        explanation: "Direct opening jab setting the comedic tone.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Spooked by a Little Fat Yute",
        bar: "Came across your clash on YouTube—you got spooked by a little fat yute!",
        explanation: "Sharp YouTube research callback early in Round 1.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Wanking With a Mop",
        bar: "You suck mop—you was in school wanking in the mop!",
        explanation: "Blunt, rowdy studio comedy.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 NCT Bus Travel Jab",
        bar: "How did you get here fam, did you drive? No—New Holland, NCT!",
        explanation: "Classic Nottingham City Transport local bus roast.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Hooves on Her Feet",
        bar: "Titties hang down to her knees, she's got hooves on her feet—I bet she's got a dick bigger than me!",
        explanation: "Outrageous grime imagery drawing loud laughs.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Sold Your TV for a Bag",
        bar: "Your mum's smoking crack—she even sold your TV for a bag!",
        explanation: "Gritty closing punch to Round 1.",
      },
      {
        performer: "BDizzle",
        theme: "Round 2 Dinosaur Neck",
        bar: "Cussing his girl 'cause she kicked him out—Frenzy's got a dinosaur neck, bent in a circle and fully spun round!",
        explanation: "Hilarious physical caricature opening Round 2.",
      },
      {
        performer: "BDizzle",
        theme: "Round 2 Coroner & Gary Lineker",
        bar: "Swear that she just came from the coroner—she looks like Gary Lineker! Frenzy, I'm sick of ya!",
        explanation: "Spot-on football presenter lookalike punchline.",
      },
      {
        performer: "BDizzle",
        theme: "Round 2 Still Play Digimon",
        bar: "You can't afford no kicking—I know you still play Digimon!",
        explanation: "Playful retro-anime insult landing cleanly.",
      },
      {
        performer: "BDizzle",
        theme: "Round 2 Bacon / Butter / Soup",
        bar: "Even Skepta ain't touching this yute—girlfriend's pussy looks like bacon, butter and soup!",
        explanation: "Classic shock-value grime comedy.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 One Bar Running Out the Room",
        bar: "All them man are fools—one bar will have them running out of the room! I ain't running out of fuel!",
        explanation: "High-energy rhythmic cadence opening Round 3.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Chip Shop Bread and Butter",
        bar: "Chip shop fanny looks like bread and butter—three-course meal for a sucker!",
        explanation: "Blunt, crowd-pleasing delivery.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Jimmy Savile When He Dies",
        bar: "How's this guy gonna battle with I when his dad looks like Jimmy Savile when he dies?!",
        explanation: "Dark, heavy-hitting grime lookalike.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Newsnight & Chicken Is Dry",
        bar: "Did you see Frenzy's mum on Newsnight? Cooks like a white man—her chicken is dry!",
        explanation: "Hilarious culinary roast late in Round 3.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Obese Turkey Closer",
        bar: "That swag there looking like you're 13—head top looking like an obese turkey!",
        explanation: "Sharp closing visual roast sealing his editorial edge.",
      },
      {
        performer: "Frenzy",
        theme: "Round 1 Phil Mitchell Lookalike",
        bar: "I don't wanna hear talk from BDizzle—came to the clash looking like Phil Mitchell!",
        explanation: "Instant classic EastEnders lookalike opener.",
      },
      {
        performer: "Frenzy",
        theme: "Round 1 Grab Five Ticks",
        bar: "Trying to get paid, trying to slap my quids—you go to your dealer and grab five ticks!",
        explanation: "Gritty local street jab.",
      },
      {
        performer: "Frenzy",
        theme: "Round 1 Local Pub / Don't Get Paid",
        bar: "You're so dead mate—you spit bars in your local pub, but you don't get paid!",
        explanation: "Clean, direct career critique.",
      },
      {
        performer: "Frenzy",
        theme: "Round 1 Eat Pot Noodles on Wash Days",
        bar: "You're not road, you're waste—you eat Pot Noodles on wash days!",
        explanation: "Hilarious broke-lifestyle punchline.",
      },
      {
        performer: "Frenzy",
        theme: "Round 1 Belly Dive on the Stage",
        bar: "Get drunk and belly dive on the stage—better move nicely!",
        explanation: "Playful visual dig closing Round 1.",
      },
      {
        performer: "Frenzy",
        theme: "Round 2 Belly Line Over Your Top",
        bar: "Talking grief, man know that you're washed—what's going on with your belly fam, looks like you've got a line all over your top!",
        explanation: "Direct appearance jab opening Round 2.",
      },
      {
        performer: "Frenzy",
        theme: "Round 2 Bullied in Your Ends / Sheff",
        bar: "Man know you get bullied in your ends—that's why you go Sheff and link with man!",
        explanation: "Regional travel callout pressing BDizzle.",
      },
      {
        performer: "Frenzy",
        theme: "Round 2 No One Doing Vids With Man",
        bar: "You've been spitting in Notts for how long? Still no one's doing vids with man!",
        explanation: "Frenzy's sharpest scene-credibility receipt of the night.",
      },
      {
        performer: "Frenzy",
        theme: "Round 2 Clash Not a Debate",
        bar: "All his bars sound the same fam—come on, it's a clash not a debate!",
        explanation: "Quick live rebuttal mocking BDizzle's cadence.",
      },
      {
        performer: "Frenzy",
        theme: "Round 2 Ain't Had a Reload More Than Once",
        bar: "Man's been spitting for a hundred months—and he ain't had a reload more than once!",
        explanation: "Cutting grime-stats roast hitting cleanly.",
      },
      {
        performer: "Frenzy",
        theme: "Round 2 Wifey Back It Up",
        bar: "I make your wifey back it up—try step for the G if you're bad enough!",
        explanation: "High-energy 140 BPM rhythm.",
      },
      {
        performer: "Frenzy",
        theme: "Round 3 Honest No-Bars Admission",
        bar: "I got no more bars, so I freestyle—I don't give a fuck!",
        explanation: "Candid mid-Round 3 admission costing him momentum.",
      },
      {
        performer: "Frenzy",
        theme: "Round 3 Lacoste Jacket Fake",
        bar: "Lacoste jacket, yeah that's fake! All of your bread, yeah that's fake!",
        explanation: "Repetitive freestyle hook mocking BDizzle's wardrobe.",
      },
      {
        performer: "Frenzy",
        theme: "Round 3 Market Gear",
        bar: "You got a Nike cut on your head—from the market, yeah that's fake!",
        explanation: "Extended the 'fake' freestyle scheme.",
      },
      {
        performer: "Frenzy",
        theme: "Round 3 All Your Bars Are Fake Closer",
        bar: "All of your bars, yeah that is fake!",
        explanation: "Final freestyle closer wrapping up a wild grime battle.",
      },
    ],
    oddMoments: [
      "Frenzy openly admitted mid-Round 3: 'I got no more bars, so I freestyle—I don't give a fuck!'",
    ],
    coolMoments: [
      "BDizzle's Round 2 'Gary Lineker' and Round 3 'cooks like a white man, her chicken is dry' comedy lines.",
      "Frenzy's Round 1 'eat Pot Noodles on wash days' and Round 2 'spitting for a hundred months, ain't had a reload more than once!'",
    ],
    postBattleContext:
      "Part of Clash Money's Midlands Tour, leading straight into the Blunt Ted vs Brizzaling battle on the same card.",
  },

  "bdizzle-vs-sykx": {
    winner: "BDizzle",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Clash Money #BARDEGA Grime Clash)",
    host: "Clash Money (Nottingham — #BARDEGA)",
    judgementSummary: {
      verdict: "BDizzle edges Sykx (LOTA Editorial Verdict — Unjudged #BARDEGA Clash)",
      summary:
        "A heated Nottingham vs Birmingham clash on Clash Money's #BARDEGA card (hosted by Kurtz on decks, sponsored by Blue Cheese). Birmingham's Sykx held his own well despite a hostile away room ('fuck your hometown advantage!'), landing 'mum and dad's money / baseball bat,' 'killed more than Kenny from South Park,' 'won my last three,' 'head like a Malteser,' and 'fear is a choice / in real life you appear to be moist.' However, Nottingham's BDizzle edges the LOTA editorial verdict with sharper crowd control, memorable punchlines ('dead wheel up,' 'treat me like apples / I'm in cider,' 'elephant hands,' '5r + 5r,' 'very cold flat,' 'Kangol / Sports Direct,' 'hair transplant,' and 'ask your pal Vandal and Braveheart').",
    },
    clashSummary:
      "Clash Money's #BARDEGA card (uploaded 20 December 2015, sponsored by Blue Cheese) delivered a gritty Nottingham vs Birmingham grime war pitting hometown MC BDIZZLE against 0121 visitor SYKX, with Kurtz spinning the instrumentals.\n\nRound one exploded immediately. Sykx opened attacking BDizzle's bravado ('fuck BDizzle... screaming \"my money, my money\" with a baseball bat—we all know that's your mum and dad's money!'). BDizzle hit straight back mocking Sykx's crowd reaction ('you ain't even got a wheel-up fam, just a pole tap!'), earning laughs before unveiling his sharpest wordplay of the clash: 'Why does your girl treat me like apples? You can ask her fam 'cause I'm in cider!' followed by 'elephant hands like the Elephant Man' and a hilarious 'fiver plus another fiver' scheme. Sykx openly called out 'fuck your hometown advantage!' and swung back hard ('killed more than Kenny from South Park,' 'won my last three and won before so I guess I won four').\n\nRound two stayed fiery and personal. BDizzle landed 'my flow's deeper, your head still looks like a Malteser,' 'granddad lived in a very cold flat,' and 'I came on my bike!' before Sykx answered with one of his sharpest grime pockets of the night: 'Old guys say Sykx is a menace—say fear ain't real, say fear is a choice; in your vids you appear to be hard, but in real life you appear to be moist!' plus 'you can never preach what real guys preach.'\n\nRound three sealed BDizzle's home-turf edge. Tearing into Sykx's wardrobe ('why are you wearing that Kangol beanie? £25! What's going on with your creps? Sports Direct!'), mocking his hairline ('your hairline's fake—man had a hair transplant!'), and dropping Birmingham insider names ('ask your pal Vandal and Braveheart!'), BDizzle closed loudly ('go back to Brum, you waste!') to take a tight LOTA editorial verdict in a fiercely contested M1 corridor clash.",
    performanceAnalysis: [
      {
        performer: "BDizzle",
        overview:
          "BDizzle commanded his Nottingham home stage with crisp wordplay ('I'm in cider'), relentless crowd banter ('pole tap / dead wheel-up'), sharp wardrobe/hairline roasts, and solid 140 BPM rhythm to edge a gritty clash.",
        lyricalThemes:
          "'Pole tap / dead wheel-up'; 'treat me like apples / I'm in cider'; 'elephant hands'; '5r + 5r' scheme; 'very cold flat'; 'Kangol beanie / Sports Direct'; 'hair transplant'; 'Vandal and Braveheart.'",
        keyTechnicalHighlights: [
          {
            title: "Round 1 'I'm In Cider' Wordplay & Round 3 Wardrobe Roast",
            description:
              "Controlled the Nottingham crowd with clean puns and relentless visual mockery.",
          },
        ],
      },
      {
        performer: "Sykx",
        overview:
          "Representing Birmingham 0121 on hostile away turf, Sykx refused to back down—calling out the hometown advantage directly and landing sharp grime hooks ('mum and dad's money,' 'Kenny from South Park,' 'fear is a choice / moist').",
        lyricalThemes:
          "'Mum and dad's money / baseball bat'; 'fuck your hometown advantage'; 'Kenny from South Park'; 'won my last three'; 'head like a Malteser'; 'fear is a choice / appear to be moist'; 'real guys preach.'",
        keyTechnicalHighlights: [
          {
            title: "Round 2 'Fear Is a Choice / Moist' Hook",
            description:
              "His cleanest, most memorable grime sequence cutting through the Nottingham room.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "BDizzle",
        theme: "Round 1 Pole Tap / Dead Wheel-Up",
        bar: "How you gonna scream 'fuck BDizzle' before you've even dropped a bar? You ain't even got a wheel-up fam—just a pole tap!",
        explanation: "Immediate on-the-spot counter taking control of the room.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Needs a Pulley",
        bar: "Your mum's that fat she needs a pulley—she only gets out of bed for a curry!",
        explanation: "Classic deadpan UK comedy early in Round 1.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Dash a Kebab in His Face",
        bar: "If I see my man on a night out, I'd dash a kebab in his face or something!",
        explanation: "Playful casual threat keeping the crowd laughing.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Apples / I'm In Cider",
        bar: "Why does your girl treat me like apples? You can ask her fam—'cause I'm in cider! Hit her with a Strongbow when I'm inside her!",
        explanation: "BDizzle's sharpest double entendre of the entire battle.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Elephant Hands",
        bar: "Your girl's got elephant hands like the Elephant Man—she would be a good fighter!",
        explanation: "Surreal visual comedy stacking onto his Round 1 barrage.",
      },
      {
        performer: "BDizzle",
        theme: "Round 1 Fiver Plus Another Fiver",
        bar: "She came down, I gave her a tenner—that's your fiver plus another fiver! She fucked my boy and he gave her a fiver!",
        explanation: "Rhythmic crowd-pleasing scheme closing Round 1.",
      },
      {
        performer: "BDizzle",
        theme: "Round 2 Granddad's Very Cold Flat",
        bar: "Your granddad lived in a very cold flat—it's getting old now, so I guess he's gonna die in a very cold flat then!",
        explanation: "Dark, blunt deadpan comedy mid-Round 2.",
      },
      {
        performer: "BDizzle",
        theme: "Round 2 Came on My Bike",
        bar: "I'm a push-bike, gonna burn hot like high—I came on my bike!",
        explanation: "Cheeky high-energy closer.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Syphilis Dog",
        bar: "Six 16s that we can't spit this hard—honestly I'd love to fist your mum 'cause that bitch looks like syphilis dog!",
        explanation: "Aggressive Round 3 opener.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Kangol Beanie & Sports Direct",
        bar: "Why are you wearing that Kangol beanie? Bet that cost £25! Look at them creps—looks like you got them from Sports Direct!",
        explanation: "Classic UK high-street outfit roast.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Hair Transplant",
        bar: "You're a wasteman and your hairline's fake—man had a hair transplant, forgot about the rest of his face!",
        explanation: "His funniest line of Round 3 drawing loud laughs.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Dead for Ten Days",
        bar: "I've seen your mum's face—fam, that's better than dead, she looks like she's been dead for ten days!",
        explanation: "Brutal follow-up riding the beat cleanly.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Leather Skirt & Pink Toupee",
        bar: "Your dad's got a leather skirt and a pink toupee anyway—your whole family's gay!",
        explanation: "Over-the-top grime comedy.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Vandal & Braveheart Name-Drop",
        bar: "You can ask your pal Vandal and Braveheart—with an 8-bar plot handled away!",
        explanation: "Local Midlands scene callback pressing Sykx late.",
      },
      {
        performer: "BDizzle",
        theme: "Round 3 Go Back to Brum Closer",
        bar: "Get out of here you waste—go back to Brum, you waste! Lost your clash, you waste!",
        explanation: "Commanding home-turf closer wrapping up the battle.",
      },
      {
        performer: "Sykx",
        theme: "Round 1 Mum and Dad's Money",
        bar: "Screaming 'my money, my money' with a baseball bat in his hand—we all know that's your mum and dad's money!",
        explanation: "Sharp opening angle attacking BDizzle's credibility.",
      },
      {
        performer: "Sykx",
        theme: "Round 1 Gone Off Porridge",
        bar: "Your face be looking like gone-off porridge—no gal from your ends are trying at all!",
        explanation: "Blunt visual insult opening his away-day assault.",
      },
      {
        performer: "Sykx",
        theme: "Round 1 Fuck Your Hometown Advantage",
        bar: "Fuck your hometown advantage though, ain't it! Clashing ain't about gas—it's about bars!",
        explanation: "Fearlessly confronted the partisan Nottingham room head-on.",
      },
      {
        performer: "Sykx",
        theme: "Round 1 Kenny From South Park",
        bar: "You'll be killed more than Kenny from South Park!",
        explanation: "Clean pop-culture punchline riding the beat.",
      },
      {
        performer: "Sykx",
        theme: "Round 1 Won My Last Three",
        bar: "I've won my last three and I won before—so I guess I won four!",
        explanation: "Confident clash-record flex.",
      },
      {
        performer: "Sykx",
        theme: "Round 1 Ask Your Mum for a Refund",
        bar: "You should ask your mother for a refund!",
        explanation: "Crisp one-liner landing cleanly.",
      },
      {
        performer: "Sykx",
        theme: "Round 2 Head Like a Malteser",
        bar: "My flow's deeper—but your head still looks like a Malteser!",
        explanation: "Playful visual roast opening Round 2.",
      },
      {
        performer: "Sykx",
        theme: "Round 2 My Mum Ain't a Fed",
        bar: "No, my mum ain't a fed—I said that as a joke in school and you still get boxed in the head!",
        explanation: "Prebuttal addressing an old Birmingham rumour head-on.",
      },
      {
        performer: "Sykx",
        theme: "Round 2 Quality Over Quantity",
        bar: "It's quality over quantity though, ain't it!",
        explanation: "Composed recovery line keeping his energy high.",
      },
      {
        performer: "Sykx",
        theme: "Round 2 Fear Is a Choice / Appear to Be Moist",
        bar: "Say fear ain't real, say fear is a choice—in your vids you appear to be hard, but in real life you appear to be moist!",
        explanation: "Sykx's sharpest, most quotable hook of the entire clash.",
      },
      {
        performer: "Sykx",
        theme: "Round 2 Old Guys Say Sykx Is a Menace",
        bar: "Young guys say I'm too big-headed—old guys say Sykx is a menace!",
        explanation: "Strong self-assurance asserting his Birmingham pedigree.",
      },
      {
        performer: "Sykx",
        theme: "Round 2 Real Guys Preach",
        bar: "You can never preach what real guys preach—you can just look like a dickhead like you!",
        explanation: "High-impact crowd-pleasing refrain.",
      },
      {
        performer: "Sykx",
        theme: "Round 3 Cobwebs Out of a Pub",
        bar: "Time of the month your girl don't bleed—she creeps the cobwebs out of a pub!",
        explanation: "Classic gross-out comedy in his closing stretch.",
      },
      {
        performer: "Sykx",
        theme: "Round 3 Arse on the Front",
        bar: "Your mum looks like she's married to a chef—the fat bitch got an arse on the front!",
        explanation: "Sharp visual punchline keeping laughs flowing.",
      },
      {
        performer: "Sykx",
        theme: "Round 3 Real Talk Closer",
        bar: "I'm a little bit of real talk—Sykx 0121!",
        explanation: "Proudly repped Birmingham right through to the close.",
      },
    ],
    oddMoments: [
      "Sykx openly called out the room midway through Round 1: 'Fuck your hometown advantage though, ain't it—clashing ain't about gas, it's about bars!'",
    ],
    coolMoments: [
      "BDizzle's Round 1 'why does your girl treat me like apples? You can ask her fam 'cause I'm in cider!'",
      "Sykx's Round 2 'in your vids you appear to be hard, but in real life you appear to be moist!'",
    ],
    postBattleContext:
      "A gritty Nottingham vs Birmingham Clash Money grime clash featuring Prizefighter 3 finalist Sykx crossing over onto Clash Money's #BARDEGA stage.",
  },

  "unanymous-vs-dialect": {
    winner: "Unanymous",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged BATMAN VS SUPERMAN Concept Clash)",
    host: "Clash Money",
    judgementSummary: {
      verdict: "Unanymous (Superman) edges Dialect (Batman) (LOTA Editorial Verdict)",
      summary:
        "In one of the most creative novelty clashes in UK battle rap history—Clash Money's **BATMAN VS SUPERMAN** concept battle—Unanymous (Superman) narrowly edges Dialect (Batman) on sharper comedic punches, tighter concept flips, and ruthless costume mockery. Dialect went deep into character with menacing Batman grime bars ('Superman's a fiend for the rock / Kryptonite,' 'Christopher Reeve / dish full of grease,' 'League of Shadows,' 'Harley Quinn / Harvey Dent,' 'Lex Luthor / head louse,' 'Nelly / pimp juice,' and 'Bruce Wayne with a screw face / Christian Bale'), while Unanymous completely stole the laughs and edge with 'Ainsley Harriott as Batman,' 'Batman films so depressing an Asian massage parlor couldn't give them a happy ending,' 'last time you pulled a bird you caught the Penguin,' 'connected to IVs / bane of your existence,' 'grab my cape,' 'District 9,' 'bite a bat's head off like Ozzy Osbourne,' and 'X-ray vision sex tapes.'",
    },
    clashSummary:
      "Clash Money swung for the fences with one of the most memorable concept battles in British clash history (uploaded 4 June 2015): **BATMAN VS SUPERMAN**, pitting **Dialect** in full Dark Knight persona against **Unanymous** as the Man of Steel.\n\nDialect opened Round 1 completely locked into Batman lore—casting Superman as 'a fiend for the rock' hooked on green Kryptonite, mocking his muscle suit ('Christopher Reeve if he ate a dish full of grease'), contrasting Gotham business acumen against Clark Kent ('Daily Planet with his shady glasses'), and slicing through DC villains ('League of Shadows,' 'Harley Quinn / Harvey Dent,' 'Lex Luthor / head louse,' and 'Poison Ivy with a dank grade').\n\nUnanymous stepped up as Superman and immediately detonated the funniest moment of the entire concept battle by breaking the fourth wall: 'When you were George Clooney they were pushing it—Ainsley Harriott as Batman?!' From there, Unan delivered an absolute clinic in superhero punchlines: 'why the fuck are Batman films so depressing? An Asian massage parlor couldn't give one of them a happy ending!,' 'the last time you pulled a bird was when you caught the Penguin,' 'Harvey Dent knows you're two-faced,' 'connected to IVs—they're the Bane of your existence,' 'low crime rate in Metropolis—grab my cape!,' 'change your arms like District 9,' 'bite a bat's head off—call me Ozzy Osbourne!,' and 'filming sex tapes in X-ray vision!'\n\nDialect swung back fiercely on the grime-style closer ('Bruce Wayne with a screw face,' 'Christian Bale,' 'Two-Face / loose change,' 'Me and Eastwood got the same revolver'), delivering great energy and vocal authority. With no official judges' decision recorded on this novelty showcase, LOTA awards the editorial verdict to Unanymous for sharper comedic writing, denser DC wordplay, and effortless room control.",
    performanceAnalysis: [
      {
        performer: "Unanymous",
        overview:
          "Playing Superman, Unanymous delivered one of the sharpest concept-clash performances ever filmed in the UK—combining hilarious fourth-wall costume comedy ('Ainsley Harriott as Batman') with dense DC wordplay ('Bane of your existence', 'Penguin', 'happy ending', 'Ozzy Osbourne') to edge Dialect cleanly.",
        lyricalThemes:
          "'Ainsley Harriott as Batman'; 'Asian massage parlor / happy ending'; 'pulled a bird / caught the Penguin'; 'Harvey Dent / two-faced'; 'IVs / Bane of your existence'; 'grab my cape'; 'District 9'; 'Ozzy Osbourne bite a bat's head off'; 'X-ray vision sex tapes.'",
        keyTechnicalHighlights: [
          {
            title: "'Ainsley Harriott' & 'Happy Ending' Punchline Run",
            description:
              "Instantly stole the crowd's laughs with effortless fourth-wall superhero comedy.",
          },
          {
            title: "'Ozzy Osbourne' & 'Bane of Your Existence' Wordplay",
            description:
              "Layered DC lore into clean, memorable double-meaning punches.",
          },
        ],
      },
      {
        performer: "Dialect",
        overview:
          "Embodying Batman, Dialect brought relentless commitment, crisp internal rhymes, and menacing grime-inflected cadence—weaving Kryptonite, Christopher Reeve, Lex Luthor, Poison Ivy, and Christian Bale into a super entertaining character performance.",
        lyricalThemes:
          "'Fiend for the rock / Kryptonite'; 'Christopher Reeve / grease'; 'League of Shadows'; 'Harley Quinn / Harvey Dent'; 'Lex Luthor / head louse'; 'Nelly / pimp juice'; 'Bruce Wayne with a screw face'; 'Christian Bale.'",
        keyTechnicalHighlights: [
          {
            title: "Committed Batman Character Cadence",
            description:
              "Built a cohesive Dark Knight persona packed with crisp multi-syllabic grime flows.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Unanymous",
        theme: "Ainsley Harriott as Batman",
        bar: "When you were George Clooney they were pushing it—are you fucking joking? Ainsley Harriott as Batman?!",
        explanation: "Show-stopping fourth-wall opener that had the entire room howling.",
      },
      {
        performer: "Unanymous",
        theme: "Spandex / Save Face in Glasses",
        bar: "You're a joker if you thought I was gonna come here in spandex—if I wanted to save face in Gotham and remain anonymous, I'd just wear some glasses!",
        explanation: "Clean self-aware Superman jab mocking the Batsuit.",
      },
      {
        performer: "Unanymous",
        theme: "Batman Films / Happy Ending",
        bar: "Why the fuck are Batman films so depressing? An Asian massage parlor couldn't give one of them motherfuckers a happy ending!",
        explanation: "One of the funniest pop-culture punchlines in Clash Money history.",
      },
      {
        performer: "Unanymous",
        theme: "Pulled a Bird / Caught the Penguin",
        bar: "Don't front like man's got the peng thing—because the last time you pulled a bird was when you caught the Penguin!",
        explanation: "Brilliant DC villain double entendre.",
      },
      {
        performer: "Unanymous",
        theme: "Harvey Dent / Two-Faced",
        bar: "You'd be backstabbing all of your true mates—even Harvey Dent knows that you're two-faced!",
        explanation: "Crisp classic comic-book punchline.",
      },
      {
        performer: "Unanymous",
        theme: "IVs / Bane of Your Existence",
        bar: "Got you connected to IVs—they're the Bane of your existence!",
        explanation: "Layered double meaning referencing both Poison Ivy and Bane.",
      },
      {
        performer: "Unanymous",
        theme: "Low Crime Rate / Grab My Cape",
        bar: "There's a really low crime rate in Metropolis—for you to get to Gotham would take some time, so admit you need my help, just grab my cape!",
        explanation: "Playful superhero hierarchy flex.",
      },
      {
        performer: "Unanymous",
        theme: "Glutton for Punishment",
        bar: "Things like the death of your parents keep this hunger locked in your soul—you know beating me is physically impossible!",
        explanation: "Sharp contrast of human Batman vs god-like Superman.",
      },
      {
        performer: "Unanymous",
        theme: "Optic Rays & Ice Breath",
        bar: "Optic rays, some ice breath and this guy's done—you can't even fucking fly bro, where are you gonna get Kryptonite from?!",
        explanation: "Blunt, funny reality check on the matchup.",
      },
      {
        performer: "Unanymous",
        theme: "District 9 / Alien in Your Skies",
        bar: "Even with guns as big as mine you'd have to change your arms like District 9—there's an alien in your skies!",
        explanation: "Clever sci-fi wordplay landing cleanly.",
      },
      {
        performer: "Unanymous",
        theme: "Ozzy Osbourne / Bite a Bat's Head Off",
        bar: "I'll bite a bat's head off—you can call me Ozzy Osbourne!",
        explanation: "Iconic rock-and-roll punchline tailor-made for a Batman opponent.",
      },
      {
        performer: "Unanymous",
        theme: "Catwoman / Thong Tour",
        bar: "Give Catwoman a back whooping—she showed me round the pussy, that's a thong tour!",
        explanation: "Cheeky wordplay keeping momentum roaring.",
      },
      {
        performer: "Unanymous",
        theme: "X-Ray Vision Sex Tapes",
        bar: "We'd be filming sex tapes in X-ray vision—one for the people!",
        explanation: "Playful Superman superpower flip.",
      },
      {
        performer: "Unanymous",
        theme: "Bric-a-Brac / Spin It Back",
        bar: "Fist on smash, break brittle bats like they're bric-a-brac!",
        explanation: "Tight internal-rhyme pocket closing aggressively.",
      },
      {
        performer: "Unanymous",
        theme: "Just Forget Rid of You Closer",
        bar: "You're minuscule—Batman, Superman, just forget rid of you!",
        explanation: "Clean closer sealing his editorial edge.",
      },
      {
        performer: "Dialect",
        theme: "Kryptonite Fiend for the Rock",
        bar: "Believe it or not, Superman's a fiend for the rock—gets extra lean off that shit, especially if it's green and it throbs: it's called Kryptonite!",
        explanation: "Inventive drug double entendre opening his Batman angle.",
      },
      {
        performer: "Dialect",
        theme: "Only Beat Penguins and Scarecrows",
        bar: "Although we're both known in the Justice League—I only beat Penguins and Scarecrows 'cause I'm one sick beast!",
        explanation: "Strong DC roster flex.",
      },
      {
        performer: "Dialect",
        theme: "Christopher Reeve / Dish Full of Grease",
        bar: "Look who's got a trick up his sleeve—it's Christopher Reeve if he ate a dish full of grease!",
        explanation: "Sharp lookalike jab aimed at Superman.",
      },
      {
        performer: "Dialect",
        theme: "Muscle Suit & Punching Above Your Weight",
        bar: "If it wasn't for that muscle suit stomach and waist, I'd be reluctant to say you were punching above your weight!",
        explanation: "Clever double meaning.",
      },
      {
        performer: "Dialect",
        theme: "Limited Company",
        bar: "I run a business, so you know I like to keep limited company!",
        explanation: "Polished billionaire Bruce Wayne wordplay.",
      },
      {
        performer: "Dialect",
        theme: "League of Shadows / Camo",
        bar: "Trained by the League of Shadows—I use the darkness and it feels like camo!",
        explanation: "Crisp Batman imagery riding his pocket cleanly.",
      },
      {
        performer: "Dialect",
        theme: "Harley Quinn / Harvey Dent",
        bar: "If I catch this prick clowning like Harley Quinn, he could get his head split like Harvey did!",
        explanation: "Seamless back-to-back DC villain reference.",
      },
      {
        performer: "Dialect",
        theme: "Lex Luthor / Head Louse",
        bar: "I'll bell my nigga Lex—he's a ruthless monster and always gets to the root of the problem: head louse!",
        explanation: "Playful bald-Lex wordplay.",
      },
      {
        performer: "Dialect",
        theme: "Poison Ivy / Dank Grade",
        bar: "Poison Ivy's the bitch with the dank grade—I speak sweet rounds like a pancake!",
        explanation: "Smooth grime-rooted crossover line.",
      },
      {
        performer: "Dialect",
        theme: "Nelly / Pimp Juice",
        bar: "Fuck Superman, I'm Nelly 'cause your girl want my pimp juice!",
        explanation: "Fun hip-hop punchline mid-verse.",
      },
      {
        performer: "Dialect",
        theme: "Bruce Wayne With a Screw Face",
        bar: "I'm Bruce Wayne with a screw face and a crusade—if I give man a pound you're relying like loose change!",
        explanation: "High-energy grime delivery opening his final burst.",
      },
      {
        performer: "Dialect",
        theme: "Flip Like Two-Face",
        bar: "I'm gonna come and flip like Two-Face—making Bruce Wayne of a new pain!",
        explanation: "Keeps the villain motifs tight.",
      },
      {
        performer: "Dialect",
        theme: "Gotham City I Back My Team",
        bar: "I'm the Bat, my G—Gotham City, I back my team!",
        explanation: "Commanding vocal conviction.",
      },
      {
        performer: "Dialect",
        theme: "George Clooney / Christian Bale",
        bar: "Run up in the gaff like 'where's George Clooney?' — I bet we'll see a Christian Bale!",
        explanation: "Slick double Batman-actor pun.",
      },
      {
        performer: "Dialect",
        theme: "Eastwood Revolver Closer",
        bar: "Me and Eastwood got the same revolver—you're a blatant loner, I'm a blatant soldier!",
        explanation: "Confident closing line wrapping up an iconic concept battle.",
      },
    ],
    oddMoments: [
      "Both MCs leaned wholeheartedly into the **BATMAN VS SUPERMAN** novelty theme—making it one of the UK scene's best concept clashes.",
    ],
    coolMoments: [
      "Unanymous's 'Ainsley Harriott as Batman?!' opener and 'Asian massage parlor couldn't give them a happy ending!'",
      "Unanymous's 'I'll bite a bat's head off—you can call me Ozzy Osbourne!'",
      "Dialect's 'run up in the gaff like where's George Clooney? I bet we'll see a Christian Bale!'",
    ],
    postBattleContext:
      "Remains one of Clash Money's most beloved concept showcases, showcasing both Dialect and Unanymous having pure fun with comic-book wordplay.",
  },

  "blunt-ted-vs-brizzaling": {
    winner: "Brizzaling",
    resultSource: "lota",
    score: "LOTA Editorial Verdict (Unjudged Clash Money Midlands Tour Clash)",
    host: "Clash Money (Midlands Tour)",
    judgementSummary: {
      verdict: "Brizzaling defeats Blunt Ted (LOTA Editorial Verdict — Two Chokes by Ted)",
      summary:
        "On Clash Money's Midlands Tour (following BDizzle vs Frenzy), Brizzaling defeated Blunt Ted comfortably after Ted suffered devastating memory blanks in both Round 2 ('I can't remember a single bar right now man—time!') and Round 3 ('I've lost every single bar that I had!'). Even before the chokes, Brizzaling out-wrote and out-performed Ted across all three rounds—landing 'Skegness ain't abroad,' 'block of hash / choc ice,' 'Storage Hunters,' 'whole rainforest been slapping him around,' 'sugar snap pea vs tin of marrowfat,' 'Making a Murderer,' 'Judge Judy,' 'Father Ted,' 'happy hardcore remix,' and her brutal Round 3 closer ('the only excuse is in the name Blunt Ted—you're not sharp!').",
    },
    clashSummary:
      "Filmed on Clash Money's Midlands Tour straight after BDizzle vs Frenzy (uploaded 20 April 2016), BLUNT TED and BRIZZALING squared off in a three-round acapella clash that turned decisively on preparation and composure.\n\nRound one was lively and competitive. Brizzaling opened tearing into Ted's punctuality, pub habits, and teeth ('celebrated his first birthday in the pub toilet,' 'just last night found out Skegness ain't abroad,' 'did your mum give you a block of hash and tell you it was a choc ice?,' 'buy jewellery from Argos catalogues,' 'two teabags to mush the weed,' and 'laugh off The Goonies'). Blunt Ted landed his lone complete round of the battle—dropping coarse rhyming shock-comedy ('stick my ding-a-ling in Brizzaling,' '99p,' and an 'IV / 99p' wordplay line).\n\nRound two blew the battle wide open. Brizzaling stayed locked in with razor-sharp comedy ('looking like some shit they dragged out an unclaimed garage on Storage Hunters,' 'like the whole rainforest been slapping him around,' 'I'm a sugar snap pea, you're a tin of marrowfat,' 'Steven Avery / Making a Murderer,' 'claim compo on Judge Judy,' and 'Father Ted'). When Blunt Ted stepped up for his second, he blanked completely: 'I'll be honest with you, I can't remember a single bar right now man—time!'\n\nRound three sealed a decisive win for Brizzaling. Calling out Ted's begging on Facebook, his neck tattoo, and his 'pity claps,' she hit hard with 'happy hardcore remix' and exposed a deleted racist profile-picture incident before closing with the coldest line of the clash: 'and the only excuse is in the name Blunt Ted—you're not sharp!' Ted started strong for four lines ('Brizzaling's a ratchet') before choking completely a second time: 'Oh fuck's sake, it's all fucking gone man! I've lost every single bar that I had!' With no official judges' decision recorded, LOTA awards a clear editorial victory to Brizzaling.",
    performanceAnalysis: [
      {
        performer: "Brizzaling",
        overview:
          "Brizzaling turned in her sharpest Clash Money performance—memorised, sharp, and relentlessly funny across all three rounds, mixing classic British pop-culture digs ('Storage Hunters', 'Making a Murderer', 'Judge Judy', 'Father Ted') with a killer name-flip closer.",
        lyricalThemes:
          "'Skegness ain't abroad'; 'block of hash / choc ice'; 'Storage Hunters'; 'whole rainforest slapping him around'; 'sugar snap pea vs tin of marrowfat'; 'Making a Murderer'; 'Judge Judy'; 'Father Ted'; 'happy hardcore remix'; 'not sharp' closer.",
        keyTechnicalHighlights: [
          {
            title: "Three Clean Rounds & 'You're Not Sharp' Closer",
            description:
              "Stayed composed and punchline-focused from first line to last, contrasting Ted's double choke.",
          },
        ],
      },
      {
        performer: "Blunt Ted",
        overview:
          "Despite a lively Round 1, Blunt Ted had an off night—suffering complete memory blanks in both Round 2 and Round 3 that left him unable to deliver his written material.",
        lyricalThemes:
          "'Ding-a-ling in Brizzaling'; '99p' / 'IV'; 'Hockley Hustle / ratchet' before choking twice.",
        keyTechnicalHighlights: [
          {
            title: "Round 1 Energy",
            description:
              "Showed brief vintage Ted energy in his opener before losing both subsequent rounds to memory slips.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Brizzaling",
        theme: "Round 1 Skegness Ain't Abroad",
        bar: "Celebrated his first birthday in the pub toilet—and just last night found out Skegness ain't abroad!",
        explanation: "Classic working-class East Midlands comedy opening Round 1.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Block of Hash / Choc Ice",
        bar: "Them teeth that's clapped—did your mum give you a block of hash and tell you it was a choc ice?!",
        explanation: "Hilarious British visual insult landing cleanly.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Argos Catalogue Jewellery",
        bar: "There's other places to buy jewellery from than the Argos catalogue!",
        explanation: "Simple, cutting lifestyle roast.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Two Teabags to Mush the Weed",
        bar: "Every time I take two teabags in my cup of tea—you're the kind of guy that takes two teabags and mush the weed!",
        explanation: "Sharp domestic contrast keeping laughs steady.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 1 Sloth Off The Goonies",
        bar: "You're the arse crack of a Moonie—you look like Sloth off The Goonies! Your mum brought you home in a carrier bag!",
        explanation: "Punchy closer wrapping up Round 1 strongly.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Storage Hunters",
        bar: "How do you manage to be such a boring munter—looking like some shit they dragged out an unclaimed garage on Storage Hunters?!",
        explanation: "Spot-on daytime TV reference opening Round 2.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Whole Rainforest Slapping Him Around",
        bar: "Fell out that ugly tree and hit every branch on the way down—to be honest it's like the whole rainforest been slapping him around!",
        explanation: "Clever upgrade of a classic battle-rap idiom.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Sugar Snap Pea vs Tin of Marrowfat",
        bar: "I'm a sugar snap pea—you're a tin of marrowfat!",
        explanation: "Tidy, quirky British contrast.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Steven Avery / Making a Murderer",
        bar: "You look like you come from Steven Avery's family—still get sent down because you're Making a Murderer!",
        explanation: "Timely 2016 Netflix documentary punchline.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Claim Compo on Judge Judy",
        bar: "Them bars are so painful I could claim compo on Judge Judy!",
        explanation: "Sharp courtroom-TV jab mid-Round 2.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 2 Father Ted",
        bar: "Your kids don't stand a chance—not with you as a Father Ted!",
        explanation: "Clean name-flip referencing the iconic Irish sitcom.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Begging for Hits & Neck Tattoo",
        bar: "Begging for hits on Facebook—if your bars were as bad as that neck tattoo, the traffic might pick up pace!",
        explanation: "Cutting visual and social-media jab opening Round 3.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Happy Hardcore Remix",
        bar: "Make sure every tab in the building knows you're a happy hardcore remix!",
        explanation: "Playful rave-culture insult keeping energy high.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Deleted Profile Picture",
        bar: "I clocked your profile picture reclaiming a damn racist word that's not yours—you've deleted it, but it's true!",
        explanation: "Personal receipt hitting with genuine sting.",
      },
      {
        performer: "Brizzaling",
        theme: "Round 3 Blunt Ted — You're Not Sharp Closer",
        bar: "And the only excuse is in the name Blunt Ted—you're not sharp!",
        explanation: "Crisp, devastating four-word closer sealing a clean victory.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Ding-a-Ling in Brizzaling",
        bar: "It's got the potential to be a classic—when I say I'll stick my ding-a-ling in Brizzaling!",
        explanation: "Playful opening name-flip.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Jism Ring",
        bar: "Use her face as a jism ring!",
        explanation: "Classic blunt shock-humour.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Rumour on the Block",
        bar: "The rumour on the block was you got fucked by your dad!",
        explanation: "Dark, aggressive escalation.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Pricey 99p",
        bar: "Brizzaling's getting dicey because her pussy's got a pricey—it's about 99p!",
        explanation: "Quick rhyme keeping Round 1 moving.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 IV Wordplay",
        bar: "If she tries to fight me I'll put her on an IV—because for the price of 99p, IV no one likes me!",
        explanation: "Playful attempted wordplay closing Round 1.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 First Choke",
        bar: "I'll be honest with you—I can't remember a single bar right now man. Time!",
        explanation: "Total Round 2 memory blank handing Brizzaling massive control.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Honest Pass",
        bar: "I'm not freestyling—that's a pass out. I can't remember a single bar!",
        explanation: "Refused to pad with weak freestyles after losing his place.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Hockley Hustle Opener",
        bar: "Now at Hockley Hustle I heard somebody say 'Brizzaling's a bad bitch'—but I said 'fuck no, Brizzaling's a ratchet!'",
        explanation: "Brief local Nottingham spark opening Round 3.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Second Choke",
        bar: "Oh fuck's sake, it's all fucking gone man! This is fucking terrible—I've lost every single bar that I had!",
        explanation: "Second consecutive complete choke ending his night.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Crowd Urges Freestyle",
        bar: "Freestyle man, freestyle—it's gone, it's gone!",
        explanation: "Tried briefly to salvage a line before calling time.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Toby's Arms",
        bar: "Do you want me to stab Toby's arms?",
        explanation: "Random desperate freestyle throwaway mid-choke.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Heads Out",
        bar: "Everyone beats with their heads out!",
        explanation: "Closing stumble wrapping up a tough night for Ted.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Sick Battle Setup",
        bar: "So now it's Blunt Ted versus Brizzaling—this could be a sick battle, could be a wicked thing!",
        explanation: "Set the stage early before the chokes derailed him.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Keep Listening",
        bar: "It's got the potential to be a classic, so keep on listening!",
        explanation: "Confident Round 1 crowd address.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 3 Final Sign-Off",
        bar: "Is that it?",
        explanation: "End of a brutally honest off night for Blunt Ted.",
      },
    ],
    oddMoments: [
      "Blunt Ted suffered two complete chokes back-to-back—calling time without spitting a single written bar in Round 2, then losing everything four lines into Round 3.",
    ],
    coolMoments: [
      "Brizzaling's Round 3 closer: 'And the only excuse is in the name Blunt Ted—you're not sharp!'",
      "Brizzaling's Round 2 'like the whole rainforest been slapping him around' and 'Making a Murderer' lines.",
    ],
    postBattleContext:
      "A standout victory for Brizzaling on Clash Money's Midlands Tour, proving why consistency and memorisation decide acapella clashes.",
  },

  "blunt-ted-vs-ollie-walker": {
    winner: "Ollie Walker",
    resultSource: "official",
    score: "3-0 (Unanimous Judges' Decision)",
    host: "Clash Money (Nottingham)",
    judges: ["Judge 1", "Judge 2", "Judge 3"],
    judgementSummary: {
      verdict: "Ollie Walker wins 3-0 (Unanimous Judges' Decision)",
      summary:
        "All three Clash Money judges awarded this hard-hitting clash unanimously to Ollie Walker (3-0). Every judge praised Blunt Ted's powerful Round 1 ('supermarket trolley,' 'Molly / Ollie,' and the shocking 'KKK' closer), noted that both MCs stumbled through a patchy Round 2, and agreed Ollie Walker pulled away decisively with his sharp Round 3 ('IBS / big boy nappy,' 'erectile dysfunction,' 'OAP bus pass,' and 'sports bra rat / round of applause') to seal the official victory.",
    },
    clashSummary:
      "A gritty, no-holds-barred three-round clash on Clash Money (uploaded 16 November 2015) pitted Nottingham vet BLUNT TED against sharp challenger OLLIE WALKER—resulting in a dramatic comeback victory after a scorching Round 1 from Ted.\n\nRound one belonged decisively to Blunt Ted, who came out firing with blistering personal attacks ('your missus is like a supermarket trolley—filled with different varieties of meat!,' 'what rhymes with Ollie? Molly!,' recalling an embarrassing Facebook photo prank, and launching a ferocious Britain First / 'accidentally dropped the N-word at 7:31' / matching swastika tattoos scheme) before closing with a jaw-dropping line: 'since when the fuck did they start letting faggots in the Ku Klux Klan?' Judges later hailed Ted's first round as 'very powerful.'\n\nRound two turned into a scrappy, patchy exchange where both MCs stumbled. Ollie Walker fought back hard ('when I'm 35 I'm gonna have a sick car, house and a wife—you're in a room with us chatting shite!,' 'before you knew how to walk you knew how to grab it, pack it and drag it'), while Blunt Ted came back with 'love child of Sheldon Cooper and Tom Selleck,' 'start smoking on the crack just a little bit less,' 'sucking off Pedro,' and 'Jim Carrey catchphrase,' before losing his place mid-round ('it's gone!').\n\nRound three sealed a unanimous 3-0 comeback win for Ollie Walker. Staying noticeably cleaner and funnier, Ollie tore into Ted's age with ruthless comedy ('you suffer with irritable bowel syndrome—wearing a big boy nappy!,' 'erectile dysfunction—I bet you really miss spunking!,' 'gets gassed over OAP bus passes!,' and 'sports bra rat—whenever this guy wins she runs on the spot to give him a round of applause!'). All three judges agreed: Ted took a powerful opener, Round 2 was messy for both, and Ollie Walker came back like a whip to win Round 3 and take the official 3-0 decision.",
    performanceAnalysis: [
      {
        performer: "Ollie Walker",
        overview:
          "Ollie Walker showed elite resilience—surviving a ferocious Round 1 from Blunt Ted, pushing through a messy Round 2, and coming back with razor-sharp comedic writing in Round 3 ('IBS / big boy nappy', 'OAP bus pass', 'sports bra rat') to sweep all three judges.",
        lyricalThemes:
          "'35 with a house and wife'; 'heroin addict / grab it, pack it, drag it'; 'IBS / big boy nappy'; 'erectile dysfunction'; 'OAP bus pass'; 'sports bra rat / round of applause'; 'need a facelift.'",
        keyTechnicalHighlights: [
          {
            title: "Round 3 Comedic Comeback Clinic",
            description:
              "Every single judge cited his cleaner, funnier Round 3 as the decisive turning point of the battle.",
          },
        ],
      },
      {
        performer: "Blunt Ted",
        overview:
          "Blunt Ted delivered one of his strongest opening rounds ('supermarket trolley', 'Molly / Ollie', 'KKK' closer) and sharp Round 2 pop-culture punches ('Sheldon Cooper and Tom Selleck'), but a Round 2 stumble and flatter finish allowed Ollie Walker to steal the unanimous verdict.",
        lyricalThemes:
          "'Survived getting run over by a lorry'; 'supermarket trolley'; 'Molly / Ollie'; Facebook photo prank; '7:31' slip-up & Britain First / KKK closer; 'Sheldon Cooper and Tom Selleck'; 'smoking crack a little bit less'; 'Jim Carrey.'",
        keyTechnicalHighlights: [
          {
            title: "Powerful Round 1 Haymaker Run",
            description:
              "Praised by the judges as 'very powerful'—combining sharp research with ruthless comedic timing.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Ollie Walker",
        theme: "Round 1 Almost 35",
        bar: "Bro, you're almost 35, what the fuck are you doing with your life? When I'm 35 I'm gonna have a sick car, house and a wife—and you're in a room with us chatting shite!",
        explanation: "Direct, cutting age-gap reality check hitting cleanly.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 1 Not Racist / Black Friend",
        bar: "You're one of them racist guys who says he's not racist because he's got one black friend!",
        explanation: "Immediate rebuttal flipping Ted's Round 1 racism angle right back.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 1 Heroin Habit",
        bar: "Your mum's a heroin addict—before you knew how to walk, you knew how to grab it, pack it and drag it!",
        explanation: "Crisp rhythmic flow escalating Round 1.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 1 Never Been Clean",
        bar: "Since birth you have never been clean—underage teen is his favourite cuisine!",
        explanation: "Dark, punchy rhyme run capping his opener.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 3 Irritable Bowel Syndrome",
        bar: "The reason you stink like shit is 'cause in your old age you developed irritable bowel syndrome—having to wear a big boy nappy!",
        explanation: "Hilarious opening to his decisive Round 3.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 3 Erectile Dysfunction",
        bar: "It's completely normal for a man of your age to get erectile dysfunction—I bet you really miss spunking!",
        explanation: "Deadpan delivery keeping the Nottingham room howling.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 3 OAP Bus Pass",
        bar: "I bet that free bus pass gets you absolutely gassed—no more chasing town to town shotting draws!",
        explanation: "Spot-on old-age comedy continuing his Round 3 sweep.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 3 Nobody Knows Your Name",
        bar: "Everybody knows you're big in the game—oh wait, outside of here nobody knows your fucking name!",
        explanation: "Sharp fake-out dismantling Ted's ego.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 3 Sports Bra Rat / Round of Applause",
        bar: "Whenever she walks her funny lips clap—whenever this guy wins she runs on the spot to give him a round of applause!",
        explanation: "Ollie Walker's funniest punchline of the entire battle.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 3 34 With Kids",
        bar: "You're 34, you've got kids at home and you can't even hold them down!",
        explanation: "Grounded personal blow late in Round 3.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 3 Face Needs a Facelift",
        bar: "You've been smoking crack on a regular basis—your face is fucked, you need a facelift!",
        explanation: "Crisp closing shot wrapping up his 3-0 comeback.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 1 Pointy Hood",
        bar: "In the back of his wardrobe he's got one of them cloaks with a pointy hood—burning cross with his bruddas!",
        explanation: "Quick counter-imagery answering Ted's KKK closer.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 1 Two's Up",
        bar: "Whenever she was blazing it, you asked for two's up!",
        explanation: "Relatable UK weed joke.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 1 Home Truths",
        bar: "Today I don't care if I lose, as long as this dickhead knows a few home truths!",
        explanation: "Composed framing before turning the battle around.",
      },
      {
        performer: "Ollie Walker",
        theme: "Round 1 Waste of Space",
        bar: "Wouldn't say shit to your face? You're a dickhead, waste of space!",
        explanation: "Direct confrontational energy.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Run Over by a Lorry",
        bar: "You're so fucking skinny you look like you survived getting run over by a lorry!",
        explanation: "Instant visual laugh opening Round 1.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Supermarket Trolley",
        bar: "The rumour is your missus is like a supermarket trolley—constantly getting filled by different varieties of meat!",
        explanation: "Classic crisp Blunt Ted double entendre.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Molly Got Ollie Volleyed",
        bar: "There's another thing that rhymes with Ollie: Molly—and Molly's got Ollie's head top volleyed!",
        explanation: "Clean name-flip firing up the room.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Police Informer",
        bar: "Now it's Ollie Walker the police informer—the type of guy to see the feds coming and not warn ya!",
        explanation: "Sharp rhyming escalation mid-Round 1.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 7:31 Battle Clip",
        bar: "Watch his battle back with DYS and skip to 7 minutes 31—you accidentally dropped the N-word!",
        explanation: "Specific timestamp receipt backing up his angle.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Faggots in the KKK Closer",
        bar: "Since when the fuck did they start letting faggots in the Ku Klux Klan?!",
        explanation: "Shocking, room-stopping punchline capping Ted's powerhouse Round 1.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Sheldon Cooper & Tom Selleck",
        bar: "Why the fuck am I battling the love child of Sheldon Cooper and Tom Selleck?!",
        explanation: "Hilarious unlikely lookalike combo opening Round 2.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Smoking Crack a Little Bit Less",
        bar: "I've got another suggestion for you—why don't you start smoking on the crack just a little bit less?!",
        explanation: "Deadpan delivery keeping laughs coming.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Down With the Syndrome",
        bar: "You're a bit old now, think you're down with the kids—really you look down with the syndrome!",
        explanation: "Classic ruthless Ted wordplay.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Call Him The Oracle",
        bar: "You licked Luke's arse so much you asked if you could just call him The Oracle!",
        explanation: "Clever Clash Money insider jab aimed at founder Youthoracle.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Sucking Off Pedro",
        bar: "Last time I was here, from the get-go you might as well have been sucking off Pedro!",
        explanation: "Timely callback to Pedro's Clash Money debut.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Jim Carrey Catchphrase",
        bar: "'Alrighty then'—we all know you stole that from Jim Carrey movies way back when!",
        explanation: "Sharp catchphrase critique right before his Round 2 stumble.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 2 Round 2 Slip",
        bar: "It's gone—it's gone!",
        explanation: "Costly mid-Round 2 slip opening the door for Ollie Walker.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Matching Swastika Tattoos",
        bar: "Catch this guy shopping downtown for matching swastika tattoos for him and his wife!",
        explanation: "Dark visual comedy tying his Round 1 angle together.",
      },
      {
        performer: "Blunt Ted",
        theme: "Round 1 Only Beaten Another Man's Ass",
        bar: "The only thing you've ever beaten was another man's ass!",
        explanation: "Punchy lead-in to his Facebook photo angle.",
      },
    ],
    oddMoments: [
      "Judges unanimously praised Blunt Ted's opening round as 'very powerful'—making Ollie Walker's 3-0 comeback victory even more impressive.",
    ],
    coolMoments: [
      "Blunt Ted's Round 1 'supermarket trolley' and 'Sheldon Cooper and Tom Selleck' lookalike bars.",
      "Ollie Walker's Round 3 'whenever this guy wins she runs on the spot to give him a round of applause!'",
    ],
    postBattleContext:
      "A resilient 3-0 comeback win for Ollie Walker on Clash Money, proving how quickly momentum can swing in a three-round acapella battle.",
  },
  "dialect-vs-raptor-warhurst": {
    winner: "Dialect",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Dialect",
      summary:
        "Unjudged on tape. Based on the available transcript, Dialect takes the edge — his opening energy, wordplay around 'Babylon' and 'Dialect is smoking', and relentless grime cadence give him the clearest memorable moments, though Raptor Warhurst's verses are largely missing or garbled in the source transcript.",
    },
    clashSummary:
      "An unjudged Clash Money #REBELLION grime clash between Leeds veteran Dialect and Raptor Warhurst. Dialect came straight out of the gate with high-energy multis, name-flips, and reload-worthy punches — turning Raptor's accent and 'Babylon' delivery into a recurring motif before ramping into sharp grime cadences and gun/knife imagery ('fuck Valentine's, I want my knife and expose his heart', 'catching bodies like a puppeteer'). The available transcript is heavily auto-caption garbled in places and mainly captures Dialect's verses, leaving Raptor Warhurst's side unverified from text alone.",
    performanceAnalysis: [
      {
        performer: "Dialect",
        overview:
          "Dialect dominates the available transcript with relentless pacing, layered internal rhymes, and confident stage control. Even when he briefly asks to run a bar back, he locks straight back into the beat with Nottingham/Leeds shoutouts and sharp punchlines.",
        lyricalThemes:
          "Babylon/accent flips, veteran grime confidence, Valentine's/knife imagery, and relentless multi-syllabic punchlines.",
        keyTechnicalHighlights: [
          {
            title: "Babylon Wordplay",
            description: "Turns his opponent's delivery into a clean homophone flip ('sounded like you from Babylon when you babbled on').",
          },
          {
            title: "Tire / Energy Double",
            description: "Flips 'tired' into 'getting pumped up like a tire when it's not' mid-flow.",
          },
          {
            title: "Puppeteer & Copperware Run",
            description: "Closes strong with sharp grime similes ('catching bodies like a puppeteer', 'take your top off like copperware').",
          },
        ],
      },
      {
        performer: "Raptor Warhurst",
        overview:
          "The auto-generated transcript does not reliably capture Raptor Warhurst's rounds, cutting between Dialect's repeated hooks and fragmented crowd audio. A full video review would be needed to fairly evaluate Raptor's performance.",
        lyricalThemes: "Source transcript incomplete / garbled for Raptor's verses.",
      },
    ],
    notableBars: [
      {
        performer: "Dialect",
        theme: "Opening Camera Blast",
        bar: "The mighty mind that will stab a mind in a dash in a flash, I'ma blast that camera raw.",
        explanation: "High-energy opening statement setting the tone for the #REBELLION grime clash.",
      },
      {
        performer: "Dialect",
        theme: "Babylon Wordplay",
        bar: "Sounded like you from Babylon when you babbled on — you wasn't going overhead, you wasn't understanding, yo.",
        explanation: "Sharp homophone flip mocking his opponent's delivery and lack of clarity.",
      },
      {
        performer: "Dialect",
        theme: "Best Flows & Name Flip",
        bar: "All of them know you were smokin' when you chose the name — Dialect is smokin' and you need to learn the ropes of the game.",
        explanation: "Classic grime name-flip combining confidence with a veteran check.",
      },
      {
        performer: "Dialect",
        theme: "Tire Energy Flip",
        bar: "Cause you ain't energy, don't think I'm tired when I'm not — I'm just gettin' pumped up, like a tire when it's not.",
        explanation: "Clever double meaning playing off 'tired' and getting pumped up like a tyre.",
      },
      {
        performer: "Dialect",
        theme: "Valentine's Heart Exposure",
        bar: "Fuck Valentine's, I want my knife and expose his heart.",
        explanation: "Cold grime punchline repeated with heavy crowd energy.",
      },
      {
        performer: "Dialect",
        theme: "Coldest Bars / Backseat",
        bar: "I got the coldest bars, I tell you it's grown apart... Cause I ain't here to take a backseat, all the doors are locked.",
        explanation: "Aggressive multi-syllabic scheme locking in his control of the clash.",
      },
      {
        performer: "Dialect",
        theme: "Musketeer Scheme",
        bar: "I push the grouch and steer, bust their sharp with the freeze like a musketeer.",
        explanation: "Part of Dialect's rapid-fire rhyme run heading into the back half of his verse.",
      },
      {
        performer: "Dialect",
        theme: "Puppeteer Punch",
        bar: "I'm open here with lines, catching bodies like a puppeteer.",
        explanation: "Standout grime simile playing on strings, control, and body bags.",
      },
      {
        performer: "Dialect",
        theme: "Copperware Top Off",
        bar: "I fuck you slow in a bottle, take your top off like copperware.",
        explanation: "Punchy closing image in the '-eer / -are' rhyme pocket.",
      },
      {
        performer: "Dialect",
        theme: "Tank Top Closer",
        bar: "I'm a man that's in society — I put a tank top in his hand like no dog.",
        explanation: "Repeated crowd-hype bar near the end of the captured clash audio.",
      },
      {
        performer: "Dialect",
        theme: "Canada / Accent Jab",
        bar: "I'll never go back to Canada... your accent, I put y'all.",
        explanation: "Early jab mocking Raptor's vocal style and presence.",
      },
      {
        performer: "Dialect",
        theme: "Leeds City Rep",
        bar: "I'll hold tight everyone inside Nottingham... Leeds City, go boy, right till you're dead.",
        explanation: "Crowd shoutout before reloading his coldest-bars scheme.",
      },
      {
        performer: "Dialect",
        theme: "Open Arms Flip",
        bar: "For the applause, I'll tear your cloth apart... it's not a cuckoo when I open arms.",
        explanation: "Continuation of the '-ars / -arms' scheme leading into the reload.",
      },
      {
        performer: "Dialect",
        theme: "Bird Brain Jab",
        bar: "Get to the show and I'll catch the best mate — you're a fuckin' bird brain.",
        explanation: "Direct disrespect bar during the mid-verse buildup.",
      },
      {
        performer: "Dialect",
        theme: "Not Even a Mess Up",
        bar: "Let me do it again, man... it's not even a mess up, let me just get in the bar.",
        explanation: "Shows Dialect's composure as he resets cleanly for a full-force delivery.",
      },
      {
        performer: "Dialect",
        theme: "Triangle Scheme",
        bar: "Mess around in triangles like lower fairs.",
        explanation: "Part of his dense multi-syllabic grime flow before the copperware line.",
      },
    ],
    oddMoments: [
      "The source YouTube auto-transcript is heavily garbled in spots and mostly captures Dialect's verses, so Raptor Warhurst's bars could not be reliably transcribed.",
      "Dialect briefly stops to reset a bar mid-verse ('it's not even a mess up, let me just get in the bar') and immediately brings the energy straight back up.",
    ],
    coolMoments: [
      "Dialect's 'Babylon / babbled on' and 'catching bodies like a puppeteer' grime lines.",
      "Dialect repping Leeds City while shouting out the Nottingham crowd at Clash Money #REBELLION.",
    ],
    postBattleContext:
      "A classic unjudged #REBELLION grime clash on Clash Money showcasing Dialect's relentless cadence and stage command.",
  },
  "harry-baker-vs-mrs-green": {
    winner: "Harry Baker",
    resultSource: "official",
    host: "Sebastian",
    judgementSummary: {
      verdict: "Harry Baker",
      summary:
        "Crowd-decided novelty clash hosted by Sebastian in Nottingham (three 90-second rounds). After Round 2 was called unanimous to force a decisive Round 3, Harry Baker won the final cheer-off over Mrs. Green.",
    },
    clashSummary:
      "One of the most memorable novelty clashes in Clash Money history: spoken-word champion Harry Baker making his Clash Money debut against 'grandma rapper' Mrs. Green (Mabel Green) across three 90-second rounds in Nottingham. Mrs. Green leaned into stoner-granny comedy, tooth-based punchlines, and name-dropping legends from Brando to Griselda Blanco and Jimi Hendrix, while Harry Baker brought razor-sharp wordplay, multi-layered punning ('in continents', 'half-arsed writer who is half arthritis', 'Mabel-y'), Little Red Riding Hood storytelling, and a shock Youthoracle angle in Round 3 to seal the crowd vote.",
    performanceAnalysis: [
      {
        performer: "Harry Baker",
        overview:
          "Effortless technical polish and crowd-friendly wit from start to finish. He turned a potentially awkward novelty matchup into a highlight reel of stacked wordplay, clean callbacks, and a surprisingly ruthless Round 3 closer.",
        lyricalThemes:
          "Age/dementia jokes, Green name-flips, arthritis/continence wordplay, Little Red Riding Hood storytelling, and a shock Youthoracle/Luke angle.",
        keyTechnicalHighlights: [
          {
            title: "In Continents Triple",
            description: "Stacks 'battled in continents all over the globe', 'incontinence closer to home', and 'consonants over the phone'.",
          },
          {
            title: "Little Red Riding Hood Angle",
            description: "Uses the 'what big eyes/ears you have' setup to land a lethal lyrical-axe punchline.",
          },
          {
            title: "Arthritis / Joints Double",
            description: "Connects 'half-arsed writer who is half arthritis' straight into 'terrible joints'.",
          },
        ],
      },
      {
        performer: "Mrs. Green",
        overview:
          "Fearless, hilarious, and totally committed to the character — apologising to the kid in the crowd while dropping outrageous grandma bars, tooth insults, and stoner-legend name-drops.",
        lyricalThemes:
          "Stoner grandma bravado, Harry's teeth, baking flips, and celebrity/cartel name-drops.",
        keyTechnicalHighlights: [
          {
            title: "Tooth Scheme",
            description: "Commits to an entire Round 2 run of tooth puns ('the whole tooth and nothing but the tooth', 'floss with rope').",
          },
          {
            title: "Marijuana Name-Drops",
            description: "Rattles off Brando, Rambo, Griselda Blanco, Jimi Hendrix, and Pineapple Express in Round 3.",
          },
        ],
      },
    ],
    notableBars: [
      {
        performer: "Mrs. Green",
        theme: "Poet's Funeral",
        bar: "You're not one of the dead poets, but this will be a poet's funeral.",
        explanation: "Clean opening shot framing the rapper-vs-poet matchup.",
      },
      {
        performer: "Mrs. Green",
        theme: "Spoken Word Flip",
        bar: "Do you know what rhymes with a spoken word? Smokin' herb.",
        explanation: "Simple, crowd-pleasing stoner flip.",
      },
      {
        performer: "Mrs. Green",
        theme: "Mean Bars",
        bar: "This is no slapstick comedy, this is mean bars — it's no Mrs. Brown's Boys, this is Mrs. Green's bars.",
        explanation: "Strong Round 1 closer establishing her persona.",
      },
      {
        performer: "Mrs. Green",
        theme: "The Whole Tooth",
        bar: "I swear to tell the tooth, the whole tooth, and nothing but the tooth... you've got the head of a vulture with the teeth of a beaver.",
        explanation: "Crowd-pleasing opening to her Round 2 tooth scheme.",
      },
      {
        performer: "Mrs. Green",
        theme: "Picket Fence",
        bar: "Your mouth is like a garden with a picket fence — your gob's a joke, do you floss with rope?",
        explanation: "Classic roasting imagery aimed straight at Harry.",
      },
      {
        performer: "Mrs. Green",
        theme: "Only Room for One Baker",
        bar: "I'll make a muffin and a bagel tower — there's only room for one baker round here, I'm baking, you're not going to take my flour.",
        explanation: "Clever name-flip playing on Harry's surname.",
      },
      {
        performer: "Mrs. Green",
        theme: "Pause Like a Cat",
        bar: "You take a longer pause than a cat with big hands.",
        explanation: "Playful pun mocking Harry's comedic timing.",
      },
      {
        performer: "Mrs. Green",
        theme: "Bathroom Sink",
        bar: "Let it sink in like you've had a bathroom installed.",
        explanation: "Dad-joke style punch delivered with pure granny charm.",
      },
      {
        performer: "Mrs. Green",
        theme: "Jimi Hendrix & Cartel Run",
        bar: "Godfather 1, I was on set with Brando... I've even had a cup of tea with Griselda Blanco... I was the one that gave the purple haze to Jimi Hendrix.",
        explanation: "Hilarious escalation of fake stoner-history credentials.",
      },
      {
        performer: "Mrs. Green",
        theme: "White Widow",
        bar: "They call me the white widow, but I've never been married.",
        explanation: "Sharp double meaning tying her age to the cannabis strain.",
      },
      {
        performer: "Mrs. Green",
        theme: "Pineapple Express",
        bar: "I had Pineapple Express when James Franco was a sperm.",
        explanation: "Big shock-laugh line capping off her Round 3 weed scheme.",
      },
      {
        performer: "Mrs. Green",
        theme: "Marijuana Strains",
        bar: "I'm old, but I can cope with all the drama and the pains — the only strains I feel are marijuana strains.",
        explanation: "Slick closing punchline to her final round.",
      },
      {
        performer: "Mrs. Green",
        theme: "Smack Your Head",
        bar: "I'll grab your neck and smack your head between me boobs — if you want.",
        explanation: "Cheeky Round 1 moment after apologising for being crude.",
      },
      {
        performer: "Mrs. Green",
        theme: "Dementia Callback",
        bar: "So, in round one, I forgot to mention I've got dementia.",
        explanation: "Perfect comedic opener to Round 2.",
      },
      {
        performer: "Mrs. Green",
        theme: "Cobweb Threat",
        bar: "Calm down, or I'll lift up one leg and hit you with a cobweb.",
        explanation: "Self-deprecating grandma comedy that cracked up the room.",
      },
      {
        performer: "Harry Baker",
        theme: "Maybelline Opener",
        bar: "Mabel Green — maybe she's born with it, maybe it's Maybelline.",
        explanation: "Instant laugh opener flipping her first name.",
      },
      {
        performer: "Harry Baker",
        theme: "Winter Is Coming",
        bar: "You are more afraid of winter than the whole of Game of Thrones.",
        explanation: "Sharp pop-culture jab about heating bills and old age.",
      },
      {
        performer: "Harry Baker",
        theme: "Gangrene",
        bar: "Just because the doctor diagnosed you with manc feet doesn't automatically mean you're in a gangrene.",
        explanation: "Clever wordplay chaining into his Green name-flip scheme.",
      },
      {
        performer: "Harry Baker",
        theme: "Grandmaster Flash Refrain",
        bar: "You put the grandma in Grandmaster Flash, and you also put the old in I wish somebody told you that you cannot rap.",
        explanation: "Signature multi-round refrain that anchored all three verses.",
      },
      {
        performer: "Harry Baker",
        theme: "Dentures Callback",
        bar: "You forgot to mention you got dementia — I forgot to mention I've got the dentures.",
        explanation: "Quick rebuttal mirroring Mrs. Green's Round 2 opener.",
      },
      {
        performer: "Harry Baker",
        theme: "16s in the 60s",
        bar: "How are you going to claim you spray 16s with the 60s when the truth is you were aged 16 in the 60s?",
        explanation: "Clean age-and-bars flip with tight phrasing.",
      },
      {
        performer: "Harry Baker",
        theme: "Hip-Hop / Hip Pop",
        bar: "You're so old you were long overdue a hip-op — so during this, I'm half expecting that we will hear your hip pop.",
        explanation: "Classic Harry Baker phonetic wordplay.",
      },
      {
        performer: "Harry Baker",
        theme: "Terrible Joints",
        bar: "You are a half-arsed writer who is half arthritis — why do you talk about weed so much? You clearly have terrible joints.",
        explanation: "One of the sharpest double meanings of the entire battle.",
      },
      {
        performer: "Harry Baker",
        theme: "Weed in Your Pants",
        bar: "Why are you rocking around town claiming you got weed in your pants? The truth is you've actually just weed in your pants.",
        explanation: "Effortless homophone punch that brought the house down.",
      },
      {
        performer: "Harry Baker",
        theme: "In Continents Triple",
        bar: "I've battled in continents all over the globe — you battle in continents closer to home... that's as you battle in consonants over the phone.",
        explanation: "Three-way phonetic flip tying touring, incontinence, and Countdown.",
      },
      {
        performer: "Harry Baker",
        theme: "Little Red Riding Hood",
        bar: "Grandma, what big eyes you have — all the better for crying that all your friends are dying, Gran.",
        explanation: "Dark, hilarious fairy-tale setup leading into the lyrical-axe punch.",
      },
      {
        performer: "Harry Baker",
        theme: "Youthoracle / Luke Angle",
        bar: "He reckons he would dent your dentures with his kisses, Mrs. Green... you just wanted to drink from the fountain of youth.",
        explanation: "Wild Round 3 storyline dragging Youthoracle into the battle.",
      },
      {
        performer: "Harry Baker",
        theme: "Mabel Dog",
        bar: "Mabel is a beautiful name — for a dog, like the one that died on Blue Peter.",
        explanation: "British nostalgia roast in Round 1.",
      },
      {
        performer: "Harry Baker",
        theme: "Professor Green",
        bar: "I heard your grandson's a professor now — Professor Green, that's just another rapper selling out.",
        explanation: "Crisp callback in his Green name-flip pocket.",
      },
      {
        performer: "Harry Baker",
        theme: "Final Refrain Twist",
        bar: "You put the old in 'that was bold, I've got to give you daps for that'.",
        explanation: "Wholesome final bar capping off a standout Clash Money classic.",
      },
    ],
    oddMoments: [
      "Mrs. Green notices a little kid in the crowd right before her opening line and keeps apologising throughout the clash for being crude.",
      "Round 2 ends with host Sebastian teasing a 'unanimous' vote only to reveal the crowd wants a decisive Round 3 after the break.",
    ],
    coolMoments: [
      "Harry Baker's 'in continents / incontinence / consonants' triple wordplay.",
      "Mrs. Green thanking Debris and the Mouthy Poets before launching into Round 3.",
    ],
    postBattleContext:
      "A viral Clash Money novelty classic proving Harry Baker's battle-rap writing translated effortlessly onto a Nottingham stage against one of the most entertaining gimmicks in UK battle history.",
  },
  "dirty-wallz-vs-blunt-ted": {
    winner: "Blunt Ted",
    resultSource: "official",
    score: "3-0",
    judgementSummary: {
      verdict: "Blunt Ted 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Blunt Ted. All three judges cited Dirty Wallz choking/flopping in Round 1 — Judge 2 gave Round 2 to Dirty Wallz, but Ted cleanly took Rounds 1 and 3 on consistency and comedy.",
    },
    clashSummary:
      "A Clash Money Trials matchup between Blunt Ted and Dirty Wallz. Dirty Wallz suffered a rough choke in Round 1 that immediately put him on the back foot, though he bounced back with sharp personals in Round 2 (Mixsy jokes, holiday-in-America contrast, and age roasts). Blunt Ted kept the crowd laughing all three rounds with outrageous lookalike comparisons ('Jack Black hooked on crack', 'Roy Chubby Brown without his hat', 'Tintin sniffing ketamine') and brutal weight jokes to secure a comfortable 3-0.",
    performanceAnalysis: [
      {
        performer: "Blunt Ted",
        overview:
          "Relentless comedic timing and zero fear of going over the top. Ted capitalised on Dirty Wallz's Round 1 stumble and cruised through all three rounds with nonstop punchlines.",
        lyricalThemes:
          "Lookalike roasts, weight jokes, food/McDonald's angles, and dark shock comedy.",
        keyTechnicalHighlights: [
          {
            title: "Lookalike Barrage",
            description: "Rapid-fire comparisons including Jack Black on crack, Roy Chubby Brown, Tintin, and Bruce Forsyth.",
          },
          {
            title: "McDonald's in 40 Languages",
            description: "Sharp visual jab tying food obsession to absurd exaggeration.",
          },
        ],
      },
      {
        performer: "Dirty Wallz",
        overview:
          "Hurt badly by a Round 1 choke, which cost him the decision immediately. Showed real writing ability in Round 2 with personal angles and pop-culture references.",
        lyricalThemes:
          "Mixsy/Lila Louise jokes, lifestyle contrast, age roasts, and TV references.",
        keyTechnicalHighlights: [
          {
            title: "Round 2 Bounce-Back",
            description: "Recovered from the choke with sharp Mixsy and lifestyle bars that won Round 2 on Judge 2's card.",
          },
        ],
      },
    ],
    notableBars: [
      { performer: "Blunt Ted", theme: "Jack Black", bar: "Looking like Jack Black hooked on crack.", explanation: "Instant visual laugh." },
      { performer: "Blunt Ted", theme: "Roy Chubby Brown", bar: "Roy Chubby Brown without his hat.", explanation: "Classic UK comedy roast." },
      { performer: "Blunt Ted", theme: "McDonald's", bar: "Knows the McDonald's burger list in 40 languages.", explanation: "Absurd weight/food exaggeration." },
      { performer: "Blunt Ted", theme: "Tintin", bar: "Like Tintin sniffing ketamine.", explanation: "Bizarre lookalike punch." },
      { performer: "Blunt Ted", theme: "30 Dwarfs", bar: "30 dwarfs with dirty balls.", explanation: "Signature crude Blunt Ted imagery." },
      { performer: "Blunt Ted", theme: "Milky Bar Kid", bar: "Milky Bar kid mixed with a fat ginger hamster.", explanation: "Layered roast stacking two visuals." },
      { performer: "Blunt Ted", theme: "Paul Walker", bar: "Paul Walker in his Porsche.", explanation: "Dark shock reference." },
      { performer: "Blunt Ted", theme: "Coventry", bar: "Shot at Coventry.", explanation: "Local Midlands banter." },
      { performer: "Blunt Ted", theme: "Bruce Forsyth", bar: "Looking like Bruce Forsyth.", explanation: "Crowd-pleasing UK TV jab." },
      { performer: "Blunt Ted", theme: "Two Seats", bar: "Takes up two seats on a plane.", explanation: "Direct weight punch." },
      { performer: "Blunt Ted", theme: "Child Protection", bar: "Child protection services on speed dial.", explanation: "Shock-comedy personal." },
      { performer: "Blunt Ted", theme: "Lenny Henry", bar: "Lenny Henry reference.", explanation: "Pop-culture closer." },
      { performer: "Dirty Wallz", theme: "America vs Newport", bar: "Holidaying in America while you're stuck with Burger King and £9.50 to Newport.", explanation: "Sharp lifestyle contrast." },
      { performer: "Dirty Wallz", theme: "Two First Names", bar: "Never trust a guy with two first names.", explanation: "Classic quick jab." },
      { performer: "Dirty Wallz", theme: "Dixie Chick", bar: "34 and only 3 pussies deep like a Dixie Chick.", explanation: "Clever Round 2 pop-culture wordplay." },
      { performer: "Dirty Wallz", theme: "Mixsy Angle", bar: "Lila Louise / Mixsy's bitch.", explanation: "Personal angle targeting league drama." },
      { performer: "Dirty Wallz", theme: "Norman Bates", bar: "Norman Bates psycho comparison.", explanation: "Creepy character reference." },
      { performer: "Dirty Wallz", theme: "Rocky Balboa", bar: "Rocky Balboa jab.", explanation: "Boxing imagery." },
      { performer: "Dirty Wallz", theme: "Baratheon", bar: "Game of Thrones Baratheon reference.", explanation: "Fantasy nod for the nerd crowd." },
      { performer: "Dirty Wallz", theme: "Party Rings", bar: "Biscuit/party rings punchline.", explanation: "Playful insult." },
      { performer: "Dirty Wallz", theme: "Classic FM", bar: "Classic FM love show mixtape for Mixsy.", explanation: "Strong comedic visual." },
      { performer: "Dirty Wallz", theme: "Hank Schrader", bar: "Looking like Hank Schrader.", explanation: "Breaking Bad lookalike hit." },
    ],
    oddMoments: [
      "Dirty Wallz choked badly in Round 1, which all three judges immediately flagged as the deciding factor.",
    ],
    coolMoments: [
      "Dirty Wallz shaking off Round 1 to take Round 2 on Judge 2's card.",
      "Blunt Ted's nonstop lookalike comedy keeping the Trials crowd locked in.",
    ],
    postBattleContext:
      "A clear 3-0 win for Blunt Ted on Clash Money Trials, cementing his reputation as one of the league's most reliable crowd-pleasers.",
  },
  "eljay-vs-kaybe": {
    winner: "Eljay",
    resultSource: "official",
    score: "3-0",
    judgementSummary: {
      verdict: "Eljay 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Eljay. All three judges cited Kaybe choking — Judge 3 scored it Round 1 Eljay, Round 2 Kaybe, Round 3 Eljay.",
    },
    clashSummary:
      "A Clash Money Main card battle where Eljay capitalised on Kaybe's stumbles to earn a clean 3-0 decision. Eljay brought biting personals, wrestling references ('Goldberg power driver', 'Mark Henry'), and sharp accusation angles ('robbed bars from YB'), while Kaybe had bright flashes in Round 2 ('fat skeleton / 60% gelatin / dreadlock platypus', 'no vids / Google your name') before choking away the closing stretch.",
    performanceAnalysis: [
      {
        performer: "Eljay",
        overview:
          "Clean, aggressive, and prepared through all three rounds. Eljay stayed locked in when Kaybe slipped, piling on wrestling flips and grime-adjacent personals.",
        lyricalThemes: "Bar-stealing accusations, wrestling flips, animal insults, and crude shock punchlines.",
        keyTechnicalHighlights: [
          {
            title: "Whoopi / Goldberg Double",
            description: "Chains Whoopi Goldberg straight into a Goldberg power driver reference.",
          },
          {
            title: "Round 1 & 3 Consistency",
            description: "Zero chokes and steady pressure sealed the unanimous 3-0.",
          },
        ],
      },
      {
        performer: "Kaybe",
        overview:
          "Flashed genuinely funny writing in Round 2 — winning that round on Judge 3's card — but repeated chokes made it impossible to get the judges' nod.",
        lyricalThemes: "No-history jabs, weight/skeleton jokes, and bizarre creature imagery.",
        keyTechnicalHighlights: [
          {
            title: "Dreadlock Platypus",
            description: "Memorable Round 2 insult stacking 'fat skeleton', '60% gelatin', and 'dreadlock platypus'.",
          },
        ],
      },
    ],
    notableBars: [
      { performer: "Eljay", theme: "Robbed Bars", bar: "Robbed bars from YB.", explanation: "Direct accusation angle early." },
      { performer: "Eljay", theme: "ARD Split", bar: "ARD split / C.Stick / Taser.", explanation: "Sharp local/scene callout." },
      { performer: "Eljay", theme: "David Cameron", bar: "Fucked that pig like David.", explanation: "Topical UK political shock punch." },
      { performer: "Eljay", theme: "Plank", bar: "Plank comparison.", explanation: "Ed, Edd n Eddy nostalgia jab." },
      { performer: "Eljay", theme: "Day Saver", bar: "Bus pass / day saver jab.", explanation: "Skint roast." },
      { performer: "Eljay", theme: "Chlamydia", bar: "Chlamydia punchline.", explanation: "Blunt crude bar." },
      { performer: "Eljay", theme: "Alpha", bar: "Alpha — bulldog and terrier.", explanation: "Dog-breed comparison." },
      { performer: "Eljay", theme: "Wipes and Baggy", bar: "Wipes and baggy from June.", explanation: "Specific personal detail." },
      { performer: "Eljay", theme: "Goldberg Double", bar: "Whoopi Goldberg / Goldberg power driver.", explanation: "Clean wrestling/pop-culture flip." },
      { performer: "Eljay", theme: "Mark Henry", bar: "Mark Henry size comparison.", explanation: "WWE nod." },
      { performer: "Eljay", theme: "Walrus", bar: "Walrus lookalike jab.", explanation: "Direct body roast." },
      { performer: "Eljay", theme: "Nose in a Brothel", bar: "Your nose works in a brothel.", explanation: "Absurd visual punch." },
      { performer: "Kaybe", theme: "Smurf", bar: "Fatima's son / Smurf.", explanation: "Playful opening roast." },
      { performer: "Kaybe", theme: "No Vids", bar: "No vids — you're a robot.", explanation: "Attacks Eljay's lack of footage." },
      { performer: "Kaybe", theme: "Google Your Name", bar: "Google your name, you don't exist.", explanation: "Clean newcomer dismissal." },
      { performer: "Kaybe", theme: "William Hill", bar: "William Hill betting jab.", explanation: "UK high-street reference." },
      { performer: "Kaybe", theme: "Ariel", bar: "Ariel Disney comparison.", explanation: "Silly visual hit." },
      { performer: "Kaybe", theme: "Gelatin Skeleton", bar: "Fat skeleton, 60% gelatin, dreadlock platypus.", explanation: "His best stacked insult of the night." },
      { performer: "Kaybe", theme: "Venue Food", bar: "Obsessed with the food at the venue.", explanation: "Funny in-room observation." },
      { performer: "Kaybe", theme: "Sushi", bar: "Sushi / raw fish wordplay.", explanation: "Mid-round jab." },
      { performer: "Kaybe", theme: "Ringworms", bar: "Ringworms punchline.", explanation: "Gross-out humour." },
      { performer: "Kaybe", theme: "Fossils", bar: "Excavate them for fossils.", explanation: "Creative exaggeration." },
    ],
    oddMoments: [
      "Kaybe's chokes overshadowed a genuinely funny Round 2 that even swayed Judge 3.",
    ],
    coolMoments: [
      "Eljay's 'Whoopi Goldberg / Goldberg power driver' transition.",
      "Kaybe's '60% gelatin / dreadlock platypus' line.",
    ],
    postBattleContext:
      "A solid 3-0 Clash Money Main win for Eljay built on preparation and composure.",
  },
  "flowen-vs-magic-mic": {
    winner: "Flowen",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Flowen",
      summary:
        "Unjudged grime clash on tape. Flowen takes the LOTA edge with sharper modern wordplay ('#Merky / #Qwerty', Super Saiyan 4/Krillin, 'wasting electric / far from kinetic') and stronger energy across the clash.",
    },
    clashSummary:
      "An unjudged Clash Money grime clash between Flowen and Magic Mic. Flowen stayed sharp and modern with anime, Stormzy, and internet-warrior wordplay ('keyboard warrior #Qwerty', 'Super Saiyan 4 / Krillin'), while Magic Mic came back with Prizefighter name-drops and no-show angles ('only clash you won was a no-show').",
    performanceAnalysis: [
      {
        performer: "Flowen",
        overview:
          "Higher energy and sharper one-liners in the pockets that matter. Connected cleanly with grime-literate references throughout.",
        lyricalThemes: "Anime/DBZ, Stormzy/Twitter flips, age/pension jabs, and drug accusations.",
        keyTechnicalHighlights: [
          {
            title: "#Merky / #Qwerty",
            description: "Slick Stormzy flip mocking Magic Mic as a keyboard warrior.",
          },
          {
            title: "Super Saiyan 4 / Krillin",
            description: "Clean Dragon Ball Z hierarchy line.",
          },
        ],
      },
      {
        performer: "Magic Mic",
        overview:
          "Brought solid grime clash banter and scene-aware angles targeting Flowen's no-show history and Prizefighter peers.",
        lyricalThemes: "Prizefighter references, no-show angles, and physical roasts.",
        keyTechnicalHighlights: [
          {
            title: "No-Show Angle",
            description: "Hit Flowen with 'the only clash you won was a no-show'.",
          },
        ],
      },
    ],
    notableBars: [
      { performer: "Flowen", theme: "Voldemort", bar: "Voldemort reference.", explanation: "Quick dark lookalike jab." },
      { performer: "Flowen", theme: "Mary", bar: "Bleed like Mary.", explanation: "Blunt grime threat." },
      { performer: "Flowen", theme: "DBZ", bar: "Super Saiyan 4 — you're Krillin.", explanation: "Classic anime levels bar." },
      { performer: "Flowen", theme: "#Qwerty", bar: "Stormzy #Merky — keyboard warrior #Qwerty.", explanation: "Cleanest punch of the clash." },
      { performer: "Flowen", theme: "Gassed at 40", bar: "Gassed at 40 / 50.", explanation: "Age/stamina roast." },
      { performer: "Flowen", theme: "Humpty", bar: "Humpty / lumpy.", explanation: "Simple body flip." },
      { performer: "Flowen", theme: "Pension", bar: "Pension joke.", explanation: "Drives home the age angle." },
      { performer: "Flowen", theme: "Cold as Your Girl", bar: "Cold as your girl.", explanation: "Short direct shot." },
      { performer: "Flowen", theme: "Work Ethic", bar: "Same work ethic jab.", explanation: "Scene-level critique." },
      { performer: "Flowen", theme: "Kinetic", bar: "Wasting electric — far from kinetic.", explanation: "Tight internal rhyme pocket." },
      { performer: "Flowen", theme: "Snorting", bar: "Caught snorting a line.", explanation: "Direct personal shot." },
      { performer: "Flowen", theme: "No Pork", bar: "Talk to the pigs / no pork.", explanation: "Classic snitch wordplay." },
      { performer: "Magic Mic", theme: "Spitting Image", bar: "Spitting Image puppet comparison.", explanation: "Retro UK lookalike roast." },
      { performer: "Magic Mic", theme: "Popo Chin", bar: "Popo chin / Vinny.", explanation: "Face roast." },
      { performer: "Magic Mic", theme: "Prizefighter", bar: "Prizefighter like Ace / Dre.", explanation: "Scene crossover name-drop." },
      { performer: "Magic Mic", theme: "Pussy Porridge", bar: "Pussy porridge.", explanation: "Blunt shock bar." },
      { performer: "Magic Mic", theme: "Cricket Bat", bar: "Cricket bat threat.", explanation: "Street imagery." },
      { performer: "Magic Mic", theme: "Yoga", bar: "Yoga / A to Z boulder.", explanation: "Playful rhyme scheme." },
      { performer: "Magic Mic", theme: "No-Show", bar: "No-show like Murksey or Ardot — the only clash you won was a no-show.", explanation: "Magic Mic's best angle of the battle." },
      { performer: "Magic Mic", theme: "Sterling", bar: "Sterling reference.", explanation: "Football nod." },
    ],
    oddMoments: [
      "Unjudged on tape, leaving the outcome to the crowd and archive verdict.",
    ],
    coolMoments: [
      "Flowen's 'Stormzy #Merky / keyboard warrior #Qwerty' punch.",
      "Magic Mic's Prizefighter crossover references.",
    ],
    postBattleContext:
      "A lively early Clash Money grime appearance for Flowen before his wider Prizefighter and Talk Is Cheap runs.",
  },
  "grazza-jm-vs-tubz-richo": {
    winner: "Grazza & JM",
    resultSource: "official",
    judgementSummary: {
      verdict: "Grazza & JM",
      summary:
        "Clear official victory — called on tape as an 'annihilation' ('Tubz's team, you lost! Grazza, JM, simple.'). The spontaneous 2v2 freestyle went decisively to the more experienced pair.",
    },
    clashSummary:
      "A spontaneous 2v2 freestyle battle on Clash Money Trials pairing veteran duo Grazza & JM (who had battled together before) against Tubz & Richo (who had just battled 20–45 minutes earlier). Grazza & JM ran away with it effortlessly, stacking sharp off-the-top roasts ('tub of fuckery', 'lenses so thick he can only read his bars one word at a time', 'rock, paper, scissors with an amputee') while Tubz & Richo had a couple of funny moments ('Cleveland Brown', 'Peter Griffin's chin') before getting clearly outclassed.",
    performanceAnalysis: [
      {
        performer: "Grazza & JM",
        overview:
          "Seamless 2v2 chemistry and instant freestyle instincts. They barely missed a beat, delivering nonstop crowd-pleasing punches on the fly.",
        lyricalThemes: "Appearance roasts, glasses/weight jokes, Harry Potter flips, and Clash Money inside jokes.",
        keyTechnicalHighlights: [
          {
            title: "Thick Lenses",
            description: "Quick freestyle roast: 'lenses so thick he can only read his bars one word at a time'.",
          },
          {
            title: "Amputee Rock Paper Scissors",
            description: "Sharp closer: 'predictable like playing rock, paper, scissors with an amputee'.",
          },
        ],
      },
      {
        performer: "Tubz & Richo",
        overview:
          "Game to step up right after battling earlier in the night, landing a few decent cartoon lookalikes before running out of gas against a seasoned duo.",
        lyricalThemes: "Cartoon lookalikes, Sith/Star Wars nods, and Blunt Ted references.",
        keyTechnicalHighlights: [
          {
            title: "Cartoon Lookalikes",
            description: "Cleveland Brown and Peter Griffin's chin drew solid laughs.",
          },
        ],
      },
    ],
    notableBars: [
      { performer: "Grazza & JM", theme: "Tub of Fuckery", bar: "A tub of fuckery.", explanation: "Instant nickname flip on Tubz." },
      { performer: "Grazza & JM", theme: "Thick Lenses", bar: "Lenses so thick he can only read his bars one word at a time.", explanation: "Top freestyle line of the clash." },
      { performer: "Grazza & JM", theme: "Pinky & the Brain", bar: "Pinky and the Brain duo comparison.", explanation: "Classic 2v2 roast." },
      { performer: "Grazza & JM", theme: "Jawbreaker", bar: "Jawbreaker like Ed, Edd and Eddie.", explanation: "Cartoon reference." },
      { performer: "Grazza & JM", theme: "Fat Joke", bar: "So fat she can gang rape people by herself.", explanation: "Outrageous shock-comedy line." },
      { performer: "Grazza & JM", theme: "Fat in Jeans", bar: "Too much fat in his jeans.", explanation: "Quick follow-up jab." },
      { performer: "Grazza & JM", theme: "Guinness", bar: "Guinness / Irish cream wordplay.", explanation: "Pub-crowd crowdpleaser." },
      { performer: "Grazza & JM", theme: "Clash Money Team", bar: "Passed her down to the Clash Money team / CEO / Kurt.", explanation: "In-house league banter." },
      { performer: "Grazza & JM", theme: "Darth Vader", bar: "Darth Vader tee roast.", explanation: "In-room outfit flip." },
      { performer: "Grazza & JM", theme: "Colgate / Thrush", bar: "Colgate / thrush line.", explanation: "Crude freestyle punch." },
      { performer: "Grazza & JM", theme: "Harry Potter", bar: "Harry Potter shops at Happy Shopper.", explanation: "Clean UK corner-shop flip." },
      { performer: "Grazza & JM", theme: "Parseltongue", bar: "Parseltongue — speaking to snakes.", explanation: "Smart follow-up tying Harry Potter to snakes." },
      { performer: "Grazza & JM", theme: "Amputee Closer", bar: "Predictable like playing rock, paper, scissors with an amputee.", explanation: "Savage closing punchline." },
      { performer: "Tubz & Richo", theme: "Cleveland Brown", bar: "Looking like Cleveland Brown.", explanation: "Solid crowd laugh." },
      { performer: "Tubz & Richo", theme: "Benzi & Blitz", bar: "Benzi didn't want it and neither did Blitz.", explanation: "Local scene callout." },
      { performer: "Tubz & Richo", theme: "Dark Lord", bar: "Dark lord / Sith / November the 5th.", explanation: "Bonfire Night/Star Wars rhyme." },
      { performer: "Tubz & Richo", theme: "Peter Griffin", bar: "Peter Griffin's chin.", explanation: "Quick lookalike jab." },
      { performer: "Tubz & Richo", theme: "First Date", bar: "Haven't let her sober up since the first date.", explanation: "Dark relationship punch." },
      { performer: "Tubz & Richo", theme: "Blunt Ted Spectrum", bar: "Blunt Ted score on the autism spectrum.", explanation: "Classic Clash Money callback." },
      { performer: "Tubz & Richo", theme: "Primark Shoes", bar: "Primark shoes roast.", explanation: "In-room wardrobe hit." },
      { performer: "Tubz & Richo", theme: "Casablanca", bar: "Nazi in Casablanca.", explanation: "Wild off-the-top reference." },
    ],
    oddMoments: [
      "Tubz & Richo stepped into this spontaneous 2v2 freestyle after already battling just 20–45 minutes earlier.",
    ],
    coolMoments: [
      "Grazza & JM's 'Harry Potter shops at Happy Shopper' into Parseltongue.",
      "The host declaring it an outright 'annihilation' immediately after the final round.",
    ],
    postBattleContext:
      "A dominant freestyle showcase for Grazza & JM proving why they were one of Clash Money's toughest 2v2 pairings.",
  },
  "grazza-vs-shaman": {
    winner: "Shaman",
    resultSource: "official",
    judgementSummary: {
      verdict: "Shaman (Split Decision)",
      summary:
        "Three-round themed gimmick clash: Round 1 Compliments, Round 2 Bad Bars (intentionally awful), Round 3 Standard Bars. Judge 1 picked Grazza on professionalism and progression, while Judges 2 and 3 gave it to Shaman for sticking to the themed rounds — especially his Round 2 bad bars — and because Grazza stumbled.",
    },
    clashSummary:
      "One of the most creative formats on Clash Money Trials: Grazza vs Shaman across three themed 90-second rounds — Round 1 Compliments, Round 2 Intentionally Bad Bars, and Round 3 Standard Bars. Shaman nailed the brief brilliantly, giving a heartfelt-yet-funny compliments round (sneaking in Blunt Ted and weight-loss flips) and an outrageously awful Round 2 freestyle ('assault / no sodium chloride', '50kg dumbbell — that's drastic weight loss'). Grazza brought hilarious standout writing — especially his Round 1 Deborah Meaden / amnesia compliments and Round 3 'cheeky nan nose' / 'Katie Price' gun bars — but judges split in Shaman's favour for sticking strictly to the round concepts.",
    performanceAnalysis: [
      {
        performer: "Shaman",
        overview:
          "Mastered the gimmick format. His genuine warmth in Round 1 and hilariously deadpan terrible bars in Round 2 won over two of the three judges.",
        lyricalThemes: "Weight loss, Blunt Ted phone calls, intentionally awful gym/salt puns, and wholesome respect.",
        keyTechnicalHighlights: [
          {
            title: "Drastic Weight Loss Callback",
            description: "Flips Grazza's weight loss in Round 1 and again in Round 2 ('loses the 50kg dumbbell — that's drastic weight loss').",
          },
          {
            title: "Assault / Sodium Chloride",
            description: "Peak 'bad bars' round punchline delivered with a straight face.",
          },
        ],
      },
      {
        performer: "Grazza",
        overview:
          "Arguably the sharper pure writer on the night, landing huge laughs in Rounds 1 and 3, though forgetting lines and drifting slightly from the Round 2 brief cost him the decision.",
        lyricalThemes: "Netflix & chill, Deborah Meaden, fake amnesia, cheeky nan nose, and gun/cleaner wordplay.",
        keyTechnicalHighlights: [
          {
            title: "Amnesia Compliment",
            description: "Flips an opponent's pull-out into 'Shane is so gangster he literally gave his last opponent amnesia'.",
          },
          {
            title: "Mr Muscle / Windex Scheme",
            description: "Dense Round 3 cleaner-bars pocket leading into 'screaming oust when that four breeze by him'.",
          },
        ],
      },
    ],
    notableBars: [
      { performer: "Shaman", theme: "Skipping Stones", bar: "It's like you can skip on water the way you've lost a couple of stones.", explanation: "Wholesome compliment hiding a sharp weight-loss flip." },
      { performer: "Shaman", theme: "Blunt Ted Text", bar: "When I unlock it, it turns out to be Blunt Ted telling me he's got one draw left.", explanation: "Hilarious in-house Clash Money joke in Round 1." },
      { performer: "Shaman", theme: "Leetabix Duck", bar: "It's no wonder Leetabix ducked you because he knew you were too fat to get through the front entrance.", explanation: "Cheeky backhanded compliment followed by 'but you've lost weight so it's all good'." },
      { performer: "Shaman", theme: "Straight Like a Ruler", bar: "You go inside fags like a filter — see me, I'm straight like a ruler.", explanation: "Intentionally awful Round 2 bad bar." },
      { performer: "Shaman", theme: "50kg Dumbbell", bar: "Because he always loses the 50kg dumbbell — that's drastic weight loss.", explanation: "Smart bad-bar callback to Round 1." },
      { performer: "Shaman", theme: "Crisp Like Walkers", bar: "My bars are crisp like Walkers — I lift weights when I conversate because I'm a heavy talker.", explanation: "Perfectly terrible dad-joke delivery." },
      { performer: "Shaman", theme: "Shit Bars Rhyme", bar: "I'm freestyling, but I think shit bars rhymes with shit bars.", explanation: "Meta bad-bar line that got a big pop." },
      { performer: "Shaman", theme: "Flip Scars", bar: "I'm like Scarface when I flip you because I flip scars.", explanation: "Peak Round 2 silliness." },
      { performer: "Shaman", theme: "Sodium Chloride", bar: "I'll punch you in the face — that's assault, no sodium chloride.", explanation: "Crowd-favourite terrible science pun." },
      { performer: "Shaman", theme: "Need More Time", bar: "This round's about to finish, but I think I need more time.", explanation: "Deadpan Round 2 closer." },
      { performer: "Grazza", theme: "Ethnic Diversity", bar: "The four of us could have made a band and called it Ethnic Diversity.", explanation: "Playful opener referencing the cancelled 2v2." },
      { performer: "Grazza", theme: "Deborah Meaden", bar: "To avoid temptation goes and wanks off to pictures of Deborah Meaden.", explanation: "Huge Round 1 laugh twisting the 'nice guy' Netflix-and-chill compliment." },
      { performer: "Grazza", theme: "Gave Him Amnesia", bar: "Shane is so gangster he literally gave his last opponent amnesia.", explanation: "Brilliant compliment-format flip." },
      { performer: "Grazza", theme: "Colouring Book", bar: "I caught you outside with a colouring book teaching Blunt Ted to colour between the lines.", explanation: "Classic Clash Money stray shot at Blunt Ted." },
      { performer: "Grazza", theme: "Quiche & Hashish", bar: "His mum made me some mad quiche and his dad sold me hashish — I'd like to start an application to be your new brown friend.", explanation: "Wholesome, hilarious Round 1 closer." },
      { performer: "Grazza", theme: "Cheeky Nan Nose", bar: "I'll keep her around because that cheeky nan blows, and I ain't got to tell her twice because that cheeky nan knows.", explanation: "Triple homophone setup to open Round 3." },
      { performer: "Grazza", theme: "Katie Price Gun", bar: "He's got a gun so fake he nicknamed it Katie Price.", explanation: "Sharp UK pop-culture gun flip." },
      { performer: "Grazza", theme: "3G Capped", bar: "Your mum caught you watching gay porn on your data plan, so his 3G phone's getting capped.", explanation: "Rewound 'slow it down' punchline." },
      { performer: "Grazza", theme: "Call of Duty", bar: "What do you know about a 4 to 1 kill to death ratio on Call of Duty?", explanation: "Cheeky parody of tough-guy gun bars." },
      { performer: "Grazza", theme: "Mr Muscle / Febreze", bar: "I've pledged that Mr Muscle will cut off your Windex finger — they'll be screaming oust when that four breeze by him.", explanation: "Clever multi-product household-cleaner scheme." },
      { performer: "Grazza", theme: "Phobia of Bedroom Furniture", bar: "It's like I've got a phobia of bedroom furniture the way I'm hoping this isn't a draw.", explanation: "Slick drawer/draw wordplay." },
      { performer: "Grazza", theme: "Beer Garden", bar: "It'll be like I'm taking your food order in the beer garden of your favourite restaurant the way I'm waiting for you outside.", explanation: "Creative twist on a standard 'waiting outside' threat." },
      { performer: "Grazza", theme: "Slip in the D", bar: "Like an Asian student casually telling his parents that he failed his maths exam the way I'm going to slip in the D.", explanation: "Sharp closing punchline to Round 3." },
    ],
    oddMoments: [
      "Themed three-round gimmick: Round 1 Compliments, Round 2 Intentionally Bad Bars, Round 3 Standard Bars.",
      "Judge 2 and Judge 3 split from Judge 1 specifically because Shaman stuck tighter to the 'bad bars' Round 2 brief.",
    ],
    coolMoments: [
      "Grazza's 'Deborah Meaden' and 'gave his last opponent amnesia' Round 1 compliments.",
      "Shaman's deadpan 'assault / no sodium chloride' Round 2 bad bar.",
    ],
    postBattleContext:
      "A fan-favourite Clash Money Trials experiment that showed both Grazza's writing range and Shaman's knack for working a themed format.",
  },
  "mixsy-vs-dirty-wallz": {
    winner: "Mixsy",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Mixsy",
      summary:
        "Unjudged on tape at Clash Money #AprilDuels. Dirty Wallz landed several sharp early jokes ('15 and 50', 'CV reply subject P45'), but stumbled and openly admitted forgetting his bars in Round 3, letting Mixsy close stronger with a grime-edged finish.",
    },
    clashSummary:
      "A Clash Money #AprilDuels main-card clash pitting Coventry's Dirty Wallz against 12-year clashing veteran Mixsy. Dirty Wallz opened with sharp comedy ('looks 15 and 50 at the exact same time', 'sends a CV online, sees a reply subject P45', 'Tywin Lannister'), but ran into memory slips and started freestyling late on. Mixsy stayed steadier across the three rounds, trading ruthless personal roasts, mocking Dirty Wallz's 'Beyoncé diss track', and finishing with aggressive grime-style punchlines.",
    performanceAnalysis: [
      {
        performer: "Mixsy",
        overview:
          "Veteran composure and aggressive closer. Mixsy absorbed Dirty Wallz's best early laughs, turned his Beyoncé diss track and Bowski clash into easy angles, and closed strong with rapid-fire grime flows.",
        lyricalThemes: "Beyoncé diss track, Stephen King lookalike, grime clash cadence, and aggressive personal roasts.",
        keyTechnicalHighlights: [
          { title: "The Shining Flip", description: "Links 'Stephen King writes' straight into 'frozen in the maze like Johnny's heart just stopped'." },
          { title: "Grime Closer", description: "Finishes cleanly with Afghan rifle / cat scan / hangman / Bam Bam scheme." },
        ],
      },
      {
        performer: "Dirty Wallz",
        overview:
          "Very funny early on with memorable one-liners, but choking and admitting he forgot the rest of his rounds handed momentum straight back to Mixsy.",
        lyricalThemes: "Mixsy's age/looks, unemployment jokes, Game of Thrones, and shock comedy.",
        keyTechnicalHighlights: [
          { title: "P45 CV Punch", description: "Cleanest laugh of Round 1: 'sends a CV online, sees a reply subject P45'." },
          { title: "15 and 50", description: "Sharp Benjamin Button opener roasting Mixsy's appearance." },
        ],
      },
    ],
    notableBars: [
      { performer: "Dirty Wallz", theme: "Boogeyman", bar: "When you try and put your kids to bed, they ask for the boogeyman.", explanation: "Quick opening roast on Mixsy's looks." },
      { performer: "Dirty Wallz", theme: "15 and 50", bar: "How you look 15 and 50 at the exact same time?", explanation: "Big early crowd laugh." },
      { performer: "Dirty Wallz", theme: "P45 CV", bar: "He's the only man that sends a CV online and sees a reply subject P45.", explanation: "Sharpest one-liner of Round 1." },
      { performer: "Dirty Wallz", theme: "Bath Salt", bar: "If that's not crack smoke, you must be allergic to every type of bath salt.", explanation: "Clever visual punchline." },
      { performer: "Dirty Wallz", theme: "Tywin Lannister", bar: "You'll get half-man slewed like Tywin Lannister.", explanation: "Game of Thrones reference that landed cleanly." },
      { performer: "Dirty Wallz", theme: "Thin Bleach", bar: "You can't win — you're like thin bleach, I'm like acid.", explanation: "Short, punchy closer before slipping." },
      { performer: "Dirty Wallz", theme: "Youthoracle Callback", bar: "Can you explain that video on YouTube where you get slewed by Youthoracle before Youth had pubes?", explanation: "Classic UK scene history jab." },
      { performer: "Dirty Wallz", theme: "Gravy Dinner", bar: "I'll fart in your face while you're eating your pie dinner — hope the smell infects the food so the gravy turns twice thicker.", explanation: "Crude, hilarious imagery." },
      { performer: "Mixsy", theme: "DJ Booze / CK", bar: "Picture Mixsy trying to slide up with his Umbro tracksuit and Rockport shoes... she'll put scratches to Mix like DJ Booze.", explanation: "Solid rebuttal flipping Dirty Wallz's girl angle." },
      { performer: "Mixsy", theme: "The Shining", bar: "This guy looks like something Stephen King writes... I'll leave you frozen in the maze like Johnny's heart just stopped.", explanation: "Strongest horror reference of the battle." },
      { performer: "Mixsy", theme: "Beyoncé Diss Track", bar: "Who told you it was a good idea to drop a diss track to Beyoncé?", explanation: "True-story angle that cracked up the room." },
      { performer: "Mixsy", theme: "Two Hippos", bar: "You two look like two hippos bitching on stage.", explanation: "Mocking Dirty Wallz's past clash with Bowski." },
      { performer: "Mixsy", theme: "Raspberry Ripple", bar: "I'll bust on her chest and wipe it on her nipple — that shit will look like ice cream, you know that raspberry ripple.", explanation: "Crude visual scheme." },
      { performer: "Mixsy", theme: "Top Cat", bar: "She'll look like Top Cat running away from Officer Dibble.", explanation: "Retro cartoon punchline." },
      { performer: "Mixsy", theme: "Chips and Cod", bar: "After this you said you go for a lap dance — no, you won't, you'll go buy some chips and cod.", explanation: "Clean down-to-earth rebuttal." },
      { performer: "Mixsy", theme: "Cat Scan Closer", bar: "Afghan rifle spitting tongue letting out bullets — right hook reveal your brain like a cat scan.", explanation: "Aggressive grime-styled closing pocket." },
    ],
    oddMoments: [
      "Dirty Wallz openly stops mid-battle saying 'I've actually got bars, you know, I just can't remember any of them'.",
      "Mixsy drops a true-story angle about Dirty Wallz releasing a diss track aimed at Beyoncé.",
    ],
    coolMoments: [
      "Dirty Wallz's 'sends a CV online, sees a reply subject P45' opener.",
      "Mixsy's 'Stephen King / frozen in the maze' scheme.",
    ],
    postBattleContext:
      "An entertaining #AprilDuels clash showcasing Mixsy's veteran poise alongside Dirty Wallz's sharp early comedy.",
  },
  "hulk-vs-soljitsu": {
    winner: "Hulk",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Frenzy", "Judge 3"],
    judgementSummary: {
      verdict: "Hulk 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Hulk. All three judges cited Soljitsu pulling out his phone to read bars and slipping up, with Frenzy giving Round 2 to Soljitsu while Hulk took Rounds 1 and 3 cleanly.",
    },
    clashSummary:
      "A lively Clash Money Main card battle between KOTR co-host Hulk and Soljitsu. Soljitsu brought real grit and funny angles — trapping out of Hulk's mum's house, a 'not pulling out my phone like AD' line right before actually pulling out his phone, and calling out Hulk's Innuendo internet beef. Hulk matched him with sharper punchlines, bigger laughs ('Grace Jones body double', 'water they found on Mars was just his dribble', 'Mammy Two Shoes', 'Dwayne / racism' angle), and better preparation to sweep the judges 3-0.",
    performanceAnalysis: [
      {
        performer: "Hulk",
        overview:
          "Commanding stage presence and nonstop laughs. Even when the crowd got loud in Round 3, Hulk stayed composed and stacked memorable pop-culture and visual punches.",
        lyricalThemes: "Soljitsu's height/frame, Grace Jones lookalike, race/name jokes, and Mammy Two Shoes.",
        keyTechnicalHighlights: [
          { title: "Dwayne Racism Angle", description: "Cleverly flips Soljitsu's real name into a sharp social-commentary comedy scheme in Round 2." },
          { title: "Water on Mars", description: "Quick visual punch: 'you see that water they found on Mars? It was just his dribble'." },
        ],
      },
      {
        performer: "Soljitsu",
        overview:
          "Charismatic and genuinely threatening on stage, winning Round 2 on Frenzy's card, but reading from his phone after joking about AD doing it ruined his judging chances.",
        lyricalThemes: "Hulk's mum trapping, Innuendo beef, and Hulk's KOTR standing.",
        keyTechnicalHighlights: [
          { title: "Mum's Bando", description: "Strong Round 1 storytelling flip putting Hulk's mum in the trap house." },
        ],
      },
    ],
    notableBars: [
      { performer: "Hulk", theme: "Grace Jones", bar: "I will take no dodgy trouble from a Grace Jones body double.", explanation: "Big early crowd laugh." },
      { performer: "Hulk", theme: "Washing Line", bar: "You've got the longest spine of a washing line, and your physique tells me your diet is just skunk and mandy.", explanation: "Sharp Round 1 roast." },
      { performer: "Hulk", theme: "DMC / DMT", bar: "It's only actual bars with DMC shit... and send Soul out of this world like a DMT trip.", explanation: "Crisp multi-syllabic pocket." },
      { performer: "Hulk", theme: "Last of the Summer Wine", bar: "Why you always wearing a hat that looks like it's from Last of the Summer Wine?", explanation: "Classic British TV insult." },
      { performer: "Hulk", theme: "Tesco Bags", bar: "I'm just happy that I'm getting paid for these bags like Tesco.", explanation: "Relatable UK wordplay." },
      { performer: "Hulk", theme: "Choking on AD", bar: "You said you won't pull out your phone even though you was choking like AD — that's because normally you're choking on AD.", explanation: "Quick, savage Round 2 rebuttal." },
      { performer: "Hulk", theme: "Water on Mars", bar: "You see that water they found on Mars? It was just his dribble.", explanation: "Simple, devastating visual punch." },
      { performer: "Hulk", theme: "Mammy Two Shoes", bar: "I'll put the sweeper to this pussy like Mammy Two Shoes.", explanation: "Deep-cut Tom and Jerry reference." },
      { performer: "Hulk", theme: "Roller Banner Camouflage", bar: "The only reason he's standing next to this black roller banner is because he looks like camouflage.", explanation: "Hilarious in-room observation." },
      { performer: "Soljitsu", theme: "Not AD Phone Slip", bar: "I'm going to spit my shit, but I'm not going to pull out my phone because my name ain't AD... I'm pulling out my phone because I don't give a fuck.", explanation: "Unforgettable ironic moment." },
      { performer: "Soljitsu", theme: "Accurately Rated", bar: "Underrated? Nah fam, you're rated exactly accurate — you're sitting at the bottom.", explanation: "Blunt, funny career check." },
      { performer: "Soljitsu", theme: "Mum's Bando", bar: "Your mum's in the bando, breaking zeds into quarters.", explanation: "Strong comedic escalation in Round 1." },
      { performer: "Soljitsu", theme: "Took the Rap", bar: "His mum got caught with all the coke and he took the rap from her.", explanation: "Smart double meaning capping his mum scheme." },
      { performer: "Soljitsu", theme: "Coach to Liverpool", bar: "This silly little mug went from London to Liverpool for Innuendo... you stressing over shit like that is probably why your hair's gone.", explanation: "Hilarious real-life beef angle." },
      { performer: "Soljitsu", theme: "Opal Fruits", bar: "I let my starburst from early, back when there was Opal Fruits.", explanation: "Clean nostalgic wordplay." },
    ],
    oddMoments: [
      "Soljitsu mocked AD for pulling out his phone, then immediately choked and pulled out his own phone.",
    ],
    coolMoments: [
      "Hulk's instant Round 2 rebuttal flipping Soljitsu's AD phone line.",
      "Both judges praising the sheer entertainment value and characters of the matchup.",
    ],
    postBattleContext:
      "A clear 3-0 win for Hulk on Clash Money Main, proving his big-room presence translated straight from KOTR.",
  },
  "jm-vs-cy": {
    winner: "CY",
    resultSource: "official",
    judgementSummary: {
      verdict: "CY",
      summary:
        "Unanimous official judges' win for CY. All three judges noted JM's impressive freestyle skill, but gave the nod to CY for stronger crowd engagement, sharper jokes, and taking Round 3 cleanly.",
    },
    clashSummary:
      "A tense Nottingham-vs-Nottingham Clash Money Trials clash at Hockley Hustle. JM leaned heavily into aggressive personal disdain and rapid-fire freestyling ('Bert / stole the eyebrows off Elmo', 'bury you below Sesame Street'), while CY countered with sharper written structure, cleaner wordplay ('obtuse / triangles / circle full of squares', 'Sensodyne', 'stop and search', 'sound like Daffy Duck'), and superior crowd control to take the unanimous decision.",
    performanceAnalysis: [
      {
        performer: "CY",
        overview:
          "Composed, witty, and clearly more polished with his writtens. His Round 3 breakdown of JM's delivery, mixtape history, and outfit locked up the win.",
        lyricalThemes: "Geometry wordplay, JM's delivery/lisp, mixtape jabs, and Primark/headphones roasts.",
        keyTechnicalHighlights: [
          { title: "Geometry Scheme", description: "Stacks 'obtuse', 'triangles', and 'circle full of squares' cleanly in Round 1." },
          { title: "Subtitles / Daffy Duck", description: "Tears into JM's fast delivery ('your battles need subtitles when people play them')." },
        ],
      },
      {
        performer: "JM",
        overview:
          "Raw passion and fearless freestyling that kept it competitive through two rounds, but rambling tangents and slipping composure in Round 3 cost him the nod.",
        lyricalThemes: "Personal dislike, Sesame Street/eyebrow roasts, and calling out CY's gear.",
        keyTechnicalHighlights: [
          { title: "Elmo Eyebrows", description: "Instant laugh opener claiming CY 'stole the eyebrows off Elmo'." },
        ],
      },
    ],
    notableBars: [
      { performer: "JM", theme: "Elmo Eyebrows", bar: "Bert, we all know you stole the eyebrows off Elmo — wholesale ripped off like Velcro.", explanation: "Best opening visual of Round 1." },
      { performer: "JM", theme: "Sesame Street", bar: "I'll just bury you below Sesame Street.", explanation: "Ties off the Bert & Elmo flip cleanly." },
      { performer: "JM", theme: "Swamp Dons", bar: "Comes from a group called Swamp Dons — looking like they've got some sort of vitamin deficiency.", explanation: "Funny crew roast." },
      { performer: "JM", theme: "Behind Bars", bar: "Always been behind bars — like a caption.", explanation: "Quick freestyle wordplay." },
      { performer: "JM", theme: "Pat Butcher", bar: "Catch you and leave you like Pat Butcher.", explanation: "EastEnders shock reference." },
      { performer: "JM", theme: "Superman", bar: "You stand here like Superman — I'll turn you into Clark Kent.", explanation: "Simple superhero flip." },
      { performer: "JM", theme: "Arsenal", bar: "You got an arsenal of time on the back of your neck.", explanation: "Local football banter." },
      { performer: "CY", theme: "Shapes Scheme", bar: "Because your demeanor is obtuse, so why triangles? Your circle full of squares.", explanation: "Smooth geometry wordplay." },
      { performer: "CY", theme: "Sensodyne", bar: "With all that shit you talk, you need some Sensodyne.", explanation: "Crisp punchline." },
      { performer: "CY", theme: "Stop and Search", bar: "I'll take substance out J like a stop and search.", explanation: "Sharp Round 1 closer." },
      { performer: "CY", theme: "Chicken Pox", bar: "Your bars are childish — chicken pox.", explanation: "Quick punch in Round 2." },
      { performer: "CY", theme: "GCSE", bar: "You're not a test, you're not a GCSE.", explanation: "Clean school-based wordplay." },
      { performer: "CY", theme: "Obi-Wan", bar: "Your style is forced like Obi-Wan.", explanation: "Star Wars flip rebutting JM's slogan." },
      { performer: "CY", theme: "Daffy Duck", bar: "You sound like Daffy Duck if you like crack and stuff.", explanation: "Huge Round 3 laugh." },
      { performer: "CY", theme: "Need Subtitles", bar: "Your battles need subtitles when people play them — you have more stumbles than me versus Shaman.", explanation: "Savage self-aware callback." },
      { performer: "CY", theme: "Primark Headphones", bar: "You wear headphones and a Primark jumper — they cost 30p.", explanation: "Playful closer locking up the crowd." },
    ],
    oddMoments: [
      "Both MCs brought noticeable hometown Nottingham tension into the Hockley Hustle ring.",
    ],
    coolMoments: [
      "CY's self-aware callback referencing his own stumbles against Shaman.",
      "JM's raw freestyle speed earning props from every judge.",
    ],
    postBattleContext:
      "A clean, unanimous Clash Money Trials win for CY fueled by crowd control and a standout Round 3.",
  },
  "jm-vs-blunt-ted": {
    winner: "JM",
    resultSource: "official",
    judgementSummary: {
      verdict: "JM",
      summary:
        "Official judges' decision for JM. Judges noted Blunt Ted clearly took Round 1 with his jokes, while JM edged Rounds 2 and 3 with more creative writing and fewer stumbles.",
    },
    clashSummary:
      "A Clash Money Trials battle pitting two top-eight tournament exits against each other: JM vs Blunt Ted. Blunt Ted came out swinging with his sharpest comedic material yet — 10 ways to kill JM, 'Clash Money was not actually called Ass Money', and Eminem 'Lose It' jokes — easily taking Round 1. JM answered with darker, denser writing and sharp rebuttals ('ambidextrous', 'Ass Money' rebuttal, 'Zaym tagged 63 people') to rally back in Rounds 2 and 3 and take the judges' verdict.",
    performanceAnalysis: [
      {
        performer: "JM",
        overview:
          "Dense, intense, and noticeably more creative in Rounds 2 and 3. He fought through a rough Round 1 to win the judges over on originality and fewer stumbles.",
        lyricalThemes: "Age/parenting angles, ambition, self-belief, and raw intensity.",
        keyTechnicalHighlights: [
          { title: "Ambidextrous Double", description: "Cleverly flips 'write with your left or write with your right — I'm ambidextrous'." },
          { title: "Late-Round Recovery", description: "Steadied himself after Round 1 while Ted stumbled in Round 3." },
        ],
      },
      {
        performer: "Blunt Ted",
        overview:
          "Arguably his funniest Clash Money performance — his '10 different ways to murder' list and 'Ass Money' bar killed the room in Round 1 and 2 — but a Round 3 stumble let JM edge the decision.",
        lyricalThemes: "10 ways to kill JM, prison jokes, speech impediment roasts, and YouTube views.",
        keyTechnicalHighlights: [
          { title: "Ass Money", description: "Instant crowd-erupting joke about JM showing up with lube." },
          { title: "10 Ways to Kill", description: "Relentless rhyming escalation capping off Round 1." },
        ],
      },
    ],
    notableBars: [
      { performer: "JM", theme: "Ambidextrous", bar: "You couldn't write with your left or write with your right — I'm ambidextrous.", explanation: "Smart wordplay early in Round 1." },
      { performer: "JM", theme: "What Comes Natural", bar: "What comes natural cannot be forced.", explanation: "Signature JM motto." },
      { performer: "JM", theme: "Method Dude", bar: "I don't know about Method Man, but you look like a method dude.", explanation: "Quick lookalike jab." },
      { performer: "JM", theme: "Pyramid Scheme", bar: "A pyramid scheme seems to lead to who be backing minors.", explanation: "Layered dark wordplay." },
      { performer: "JM", theme: "Work in Progress", bar: "There's work in progress — some shit may go over your head.", explanation: "Confident Round 2 pocket." },
      { performer: "JM", theme: "Monopoly", bar: "I play like it's Monopoly... teaching about communism and capitalism.", explanation: "Abstract JM angle." },
      { performer: "JM", theme: "Online vs Offline", bar: "Me sucking dick online has got to be better than your missus sucking all hers offline.", explanation: "Fiery Round 3 rebuttal aimed at Zaym." },
      { performer: "Blunt Ted", theme: "Tesco Clothes", bar: "Your flows are dead, bro, Blunt Ted says so — you buy all your clothes out of Tesco.", explanation: "Catchy opening scheme." },
      { performer: "Blunt Ted", theme: "Wearing Time", bar: "I thought you was going to be late, so I came to the battle wearing time.", explanation: "Simple cheeky gag." },
      { performer: "Blunt Ted", theme: "10 Ways to Kill", bar: "So I'll find 10 different ways to murder this guy — stick a hand grenade in each one of your pockets.", explanation: "Classic high-energy Round 1 finisher." },
      { performer: "Blunt Ted", theme: "Cyanide Rhyme", bar: "Or I could spike your wine with cyanide — I don't give a shite which one he tries as long as he dies.", explanation: "Tight internal rhyme pocket." },
      { performer: "Blunt Ted", theme: "Ass Money", bar: "This man did not find it funny when he realized Clash Money was not actually called Ass Money.", explanation: "Biggest laugh of the entire battle." },
      { performer: "Blunt Ted", theme: "Cliffs of Dover", bar: "People can see me winning this battle from afar like the Cliffs of Dover.", explanation: "Clean Round 2 closer." },
      { performer: "Blunt Ted", theme: "Eminem Lose It", bar: "You think the greatest hip hop track ever made was Eminem's Just Lose It.", explanation: "Sharp music-taste roast." },
      { performer: "Blunt Ted", theme: "Tamagotchi", bar: "I should call this bredda Tamagotchi cause the speech impediment means you're nothing but a novelty.", explanation: "Funny Round 3 closer." },
    ],
    oddMoments: [
      "JM crossed the line briefly in Round 3 mentioning Ted's kid, drawing an audible reaction from the room.",
      "Blunt Ted stumbled on his 'musical taste' line in Round 3 right before the judges deliberated.",
    ],
    coolMoments: [
      "Blunt Ted's 'Ass Money' joke bringing the house down.",
      "JM rallying back from losing Round 1 to take the judges' nod.",
    ],
    postBattleContext:
      "A closely fought runner-up battle on Clash Money Trials that earned JM the official win while highlighting Blunt Ted's growing comedic range.",
  },
  "kinell-vs-a-d": {
    winner: "Kinell",
    resultSource: "official",
    score: "3-0",
    judgementSummary: {
      verdict: "Kinell 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Kinell. All three judges gave Kinell every round, citing A.D. pulling out his phone and choking while Kinell stayed fluent, confident, and hilarious from start to finish.",
    },
    clashSummary:
      "A lopsided Clash Money Trials clash where Kinell dominated A.D. 3-0. A.D. opened with potential — even name-dropping hip-hop Garmin and the Great Barrier Reef — before immediately pulling out his phone because he was stoned and couldn't remember his rhymes. Kinell smelled blood and delivered a relentlessly funny, shock-comedy clinic packed with Welsh jokes, 'Coinstar 44p', 'fibreglass cum sock', 'Michael Phelps', and 'the third time this weekend that Wales have qualified'.",
    performanceAnalysis: [
      {
        performer: "Kinell",
        overview:
          "Fluent, razor-sharp, and hysterically crude. Easily one of the funniest three-round Trials performances of the season.",
        lyricalThemes: "Predator/badger jokes, Coinstar/poverty roasts, Wrexham/Wales pride, and shock-comedy personals.",
        keyTechnicalHighlights: [
          { title: "Coinstar 44p", description: "Hilarious twist on the league's name: 'only money you've seen is a 44p receipt from a Coinstar machine'." },
          { title: "Wales Qualified Closer", description: "Clean local/sports closer sealing the 3-0 sweep." },
        ],
      },
      {
        performer: "A.D.",
        overview:
          "Had a few solid lines when he stayed on script ('Great Barrier Reef', 'Michael Phelps', 'Angry Birds sequel'), but pulling out his phone in Round 1 ended any chance of winning.",
        lyricalThemes: "Poverty/education intro, teeth roasts, cannabis/eco-warrior lines, and Welsh sheep jokes.",
        keyTechnicalHighlights: [
          { title: "Michael Phelps", description: "Clean closer in Round 2: 'more gold when I spit than Michael Phelps'." },
        ],
      },
    ],
    notableBars: [
      { performer: "A.D.", theme: "Hip Hop Garmin", bar: "I know this battle's direction — call me hip hop Garmin.", explanation: "Clean early wordplay." },
      { performer: "A.D.", theme: "Great Barrier Reef", bar: "What the fuck's up with them teeth? There's more life forms in the Great Barrier Reef.", explanation: "Funny teeth jab." },
      { performer: "A.D.", theme: "Phone Check", bar: "Let me check my phone because I'm a little bit stoned and I really can't remember my rhymes.", explanation: "Unfortunate Round 1 admission." },
      { performer: "A.D.", theme: "Angry Birds Sequel", bar: "I'm bigger and badder like an Angry Birds sequel.", explanation: "Decent pop-culture punch." },
      { performer: "A.D.", theme: "Michael Phelps", bar: "More gold when I spit than Michael Phelps.", explanation: "His best closer of the battle." },
      { performer: "A.D.", theme: "Wetherspoons", bar: "The only bars you've seen is Wetherspoons.", explanation: "Classic UK pub flip." },
      { performer: "Kinell", theme: "Bestiality Rebuttal", bar: "He says I rape animals — that's bollocks kid, it's not rape, they fucking wanted it.", explanation: "Instant crowd-erupting shock rebuttal." },
      { performer: "Kinell", theme: "Gazza & Alcohol", bar: "The most one-sided battle since Gazza and alcohol.", explanation: "Sharp British sports roast." },
      { performer: "Kinell", theme: "Coinstar 44p", bar: "The only money that you've seen all weekend is a receipt for 44p from a Coinstar machine.", explanation: "Brilliant flip on the Clash Money name." },
      { performer: "Kinell", theme: "Fibreglass", bar: "Your cum sock has the texture of used fibreglass — you have to wear protective goggles.", explanation: "Outrageous shock-comedy escalation." },
      { performer: "Kinell", theme: "WhatsApp Group", bar: "He is a pedophile ring — it's his WhatsApp group.", explanation: "Dark, savage punch." },
      { performer: "Kinell", theme: "DJ Credentials", bar: "While you were playing Nintendo, I was DJing with Pendulum, Utah Saints, Optical, Goldie.", explanation: "Flexing genuine rave/DnB history." },
      { performer: "Kinell", theme: "Mandarin on Ketamine", bar: "My bars are harder than understanding written Mandarin on ketamine.", explanation: "Hilarious surreal simile." },
      { performer: "Kinell", theme: "AD Stands For", bar: "To paraphrase what O'Shea said — the AD in AD stands for 'a dickhead'.", explanation: "Clean closer paying homage to O'Shea." },
      { performer: "Kinell", theme: "Wales Qualified", bar: "It's the third time this weekend that Wales have qualified.", explanation: "Crowd-pleasing final punchline." },
    ],
    oddMoments: [
      "A.D. admitted he was stoned and had to pull out his phone to read his bars in Round 1.",
    ],
    coolMoments: [
      "Kinell's instant 'they fucking wanted it' rebuttal to start Round 1.",
      "Kinell's closing 'O'Shea / Wales qualified' punchline.",
    ],
    postBattleContext:
      "A decisive 3-0 win for Kinell on Clash Money Trials, cementing him as one of the sharpest comedy writers on the roster.",
  },
  "magic-mic-vs-pest": {
    winner: "Pest",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Pest",
      summary:
        "Unjudged on tape. Pest takes a clear LOTA verdict with far sharper pen game ('haircut says This Is England, eyebrows say ISIS', 'J. Cole album, leave with no features', 'Mr Jones / one mic to ether') and cleaner composure throughout.",
    },
    clashSummary:
      "A Clash Money Main card battle between Pest and Magic Mic. Pest brought crisp, modern battle-rap writing — mocking Magic Mic's name, delivery, and look with stacked punches ('Steven Avery', 'J. Cole album / no features', 'Mr Jones / one mic to ether'). Magic Mic fought back with playful comedy and mum jokes ('pest control', 'David Blaine', 'squirrel hunter'), but struggled with rambling freestyle fillers and couldn't match Pest's lyrical sharpness.",
    performanceAnalysis: [
      {
        performer: "Pest",
        overview:
          "Clinical, funny, and noticeably ahead technically. Nearly every pocket ended with a sharp punchline that landed cleanly.",
        lyricalThemes: "Magic Mic's name/look, Steven Avery, hip-hop references (J. Cole / Nas), and bar quality.",
        keyTechnicalHighlights: [
          { title: "This Is England / ISIS", description: "Instant killer opener: 'haircut says This Is England, them eyebrows say ISIS'." },
          { title: "J. Cole / Nas Back-to-Back", description: "Chains 'J. Cole album, leave with no features' straight into 'Mr Jones, so I only need one mic to ether'." },
        ],
      },
      {
        performer: "Magic Mic",
        overview:
          "Game energy and occasional laughs with pest-control puns and YouTube jokes, though his freestyle stretches watered down his momentum.",
        lyricalThemes: "Pest-control wordplay, squirrel-hunter YouTube jokes, and mum insults.",
        keyTechnicalHighlights: [
          { title: "Pest Control / David Blaine", description: "Solid Round 2 stretch leaning into the opponent's name." },
        ],
      },
    ],
    notableBars: [
      { performer: "Pest", theme: "This Is England / ISIS", bar: "Haircut says This Is England, them eyebrows say ISIS.", explanation: "Unforgettable Round 1 opener." },
      { performer: "Pest", theme: "Steven Avery", bar: "We both feel like Steven Avery because you feel you're behind these bars for nothing.", explanation: "Topical Making a Murderer wordplay." },
      { performer: "Pest", theme: "Half Term", bar: "I came to teach a lesson, I plan to half your term because I'm here to take the week off.", explanation: "Crisp double meaning." },
      { performer: "Pest", theme: "Magic Mike Poles", bar: "We'll bring the metal poles and have this bitch strip just for the money.", explanation: "Obvious but effective name-flip." },
      { performer: "Pest", theme: "Track List", bar: "Everybody's got a price — your name's next to a number like a track list.", explanation: "Clean simile." },
      { performer: "Pest", theme: "Magic Gets AIDS", bar: "We already seen Magic get AIDS.", explanation: "Dark Magic Johnson flip." },
      { performer: "Pest", theme: "J. Cole Album", bar: "You face me like a J. Cole album — leave with no features.", explanation: "One of the sharpest hip-hop flips on the card." },
      { performer: "Pest", theme: "Mr Jones / Ether", bar: "I'm Mr Jones, so I only need one mic to ether.", explanation: "Seamless Nas double-reference." },
      { performer: "Pest", theme: "Crayon", bar: "He sounds like he writes his shit in crayon.", explanation: "Blunt, funny dismissal." },
      { performer: "Pest", theme: "Abuse Music", bar: "If you loved music, why does every song sound like you're trying to abuse it?", explanation: "Big crowd laugh in Round 3." },
      { performer: "Magic Mic", theme: "Ears for Thumbs", bar: "You've got ears for thumbs and thumbs for ears like they've been conceived by incest.", explanation: "Goofy opening roast." },
      { performer: "Magic Mic", theme: "Floss / Colgate", bar: "You'll end up leaving this clash looking like Colgate toothpaste.", explanation: "Playful visual line." },
      { performer: "Magic Mic", theme: "Squirrel Hunter", bar: "When I search for you on YouTube, you come up with a load of foreign shit and squirrel hunters.", explanation: "Funny YouTube search angle." },
      { performer: "Magic Mic", theme: "Pest Control / Blaine", bar: "Watch your spirit rise from your body like David Blaine... call me pest control.", explanation: "His best Round 2 sequence." },
      { performer: "Magic Mic", theme: "Off Your Meds", bar: "You look like you're having withdrawal symptoms off your meds — waving arms and wobbly heads.", explanation: "Solid Round 3 observation." },
      { performer: "Magic Mic", theme: "Spliff Without Filling", bar: "It's like smoking a spliff without the filling and firing a bulletless pistol.", explanation: "Decent internal rhyme." },
    ],
    oddMoments: [
      "Unjudged on tape, though Pest's technical edge stood out clearly.",
    ],
    coolMoments: [
      "Pest's back-to-back J. Cole and Nas ('Mr Jones / one mic to ether') lines.",
      "Pest's Round 1 'This Is England / ISIS' opener.",
    ],
    postBattleContext:
      "Another strong showing for Pest on Clash Money, backing up his earlier win over Blunt Ted with crisp pen game.",
  },
  "ddot-vs-maice": {
    winner: "Maice",
    resultSource: "official",
    score: "4-1",
    judges: ["Leetabix", "J-Mack", "Judge 3", "DJ Lil Dread", "Judge 5"],
    judgementSummary: {
      verdict: "Maice 4-1",
      summary:
        "Official 4-1 judges' decision for Maice (Leetabix 2-1 Maice, J-Mack 2-1 Maice, Judge 3 D-Dot, DJ Lil Dread 2-1 Maice, Judge 5 Maice). Judges praised D-Dot's energy and bars, but docked him for repeating bars twice without a reload.",
    },
    clashSummary:
      "A high-energy Clash Money Main grime clash pitting D-Dot's stage presence and punchlines against Maice's raw, gully grime delivery. D-Dot came out firing with reloads and sharp jabs ('not worth my saliva', 'Gaza', 'Rice and peas / fish, cheese and chips'), while Maice countered with brutal street imagery, lookalike roasts ('Sloth from The Goonies', 'Ian Huntley'), and relentless crowd-moving flows ('signing on', 'take your nan Nando's', 'lockdown like HMP'). Judges rewarded Maice 4-1, noting D-Dot repeated bars without a reload.",
    performanceAnalysis: [
      {
        performer: "Maice",
        overview:
          "Raw, gully, and relentless. Connected with the Clash Money crowd instantly and avoided repeating bars carelessly, which proved decisive on four of the five cards.",
        lyricalThemes: "Dole/signing-on flips, Sloth/Goonies roasts, Dennis Nilsen horror imagery, and Nando's nan jokes.",
        keyTechnicalHighlights: [
          { title: "Pen / Signing On", description: "Sharp double meaning: 'I draw for the pen and I'm on — you draw for the pen and you're signing on'." },
          { title: "Nan Nando's", description: "Crowd-pleasing Round 3 scheme taking his opponent's nan to Nando's." },
        ],
      },
      {
        performer: "D-Dot",
        overview:
          "Exciting stage presence and real grime energy — won Judge 3's card — but repeating bars twice without a reload hurt him heavily with the rest of the panel.",
        lyricalThemes: "First-clash nerves, gym/boxing imagery, and street credibility.",
        keyTechnicalHighlights: [
          { title: "Fish, Cheese & Chips", description: "Playful jab mocking Maice's tastes ('he don't know about rice and peas')." },
          { title: "Mineral / Speedboat", description: "Smooth rapid-fire grime pocket in Round 1." },
        ],
      },
    ],
    notableBars: [
      { performer: "D-Dot", theme: "Not Worth My Saliva", bar: "Maice, you're not worth my saliva.", explanation: "Direct grime opener." },
      { performer: "D-Dot", theme: "Mineral", bar: "Chances of you winning this are minimal — get broken down like a mineral.", explanation: "Clean Round 1 rhyme pocket." },
      { performer: "D-Dot", theme: "Speedboat / Sub Zero", bar: "Riding my wave like a speedboat... cold, sub-zero.", explanation: "High-energy grime delivery." },
      { performer: "D-Dot", theme: "Mike / Rocky", bar: "I am Mike with a heart like Rocky.", explanation: "Classic boxing combo." },
      { performer: "D-Dot", theme: "Gaza", bar: "Turn LC into wars on Gaza.", explanation: "Heavy Round 2 statement." },
      { performer: "D-Dot", theme: "Fish, Cheese & Chips", bar: "He don't know about rice and peas, he only eats fish, cheese and chips.", explanation: "Funny cultural roast." },
      { performer: "D-Dot", theme: "Uber Time", bar: "I don't wanna see her again when it's Uber time.", explanation: "Modern grime punchline." },
      { performer: "Maice", theme: "Signing On", bar: "I draw for the pen and I'm on — you draw for the pen and you're signing on.", explanation: "Standout wordplay that moved the room." },
      { performer: "Maice", theme: "Ian Huntley / Sloth", bar: "Oh my, it's Ian Huntley... hey you guys, it's Sloth from The Goonies.", explanation: "Brutal back-to-back lookalike roasts." },
      { performer: "Maice", theme: "Bottle of Milk", bar: "Seen him on YouTube looking all shook — so here's my bottle of milk for this pussy.", explanation: "Classic grime disrespect line." },
      { performer: "Maice", theme: "Dennis Nilsen", bar: "Let me get on my Nilsen tip — I'll be flushing his parts all over the bits.", explanation: "Dark UK horror-grime imagery." },
      { performer: "Maice", theme: "Father's Day", bar: "Mom beat your brother, so you have to get your brother a Father's Day card.", explanation: "Wild crowd-reaction line." },
      { performer: "Maice", theme: "Nan Nando's", bar: "I'm gonna take your nan Nando's — all of her side dishes are my spices.", explanation: "Big Round 3 laugh." },
      { performer: "Maice", theme: "HMP Lockdown", bar: "I came with the bars on lock, I'm a criminal — lockdown like HMP.", explanation: "Clean multi-syllabic closing pocket." },
      { performer: "Maice", theme: "Multi-Syllables", bar: "You said I got basic bars, but the single syllables kill it in a dance.", explanation: "Smart self-aware grime defence." },
    ],
    oddMoments: [
      "Multiple judges docked D-Dot specifically for repeating bars twice without a reload.",
      "Both MCs had a brief stumble in Round 3 during an intense back-and-forth.",
    ],
    coolMoments: [
      "Maice's 'I draw for the pen and I'm on / you draw for the pen and you're signing on' flip.",
      "Clash Money beatboxer Leetabix and DJ Lil Dread breaking down the 2-1 rounds post-clash.",
    ],
    postBattleContext:
      "A gritty 4-1 victory for Maice showcasing authentic gully grime energy on Clash Money.",
  },
  "plain-and-simple-vs-spitz-semis": {
    winner: "Plain and Simple",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Plain and Simple",
      summary:
        "Unjudged freestyle battle opening Clash Money Wolves in Wolverhampton. Plain and Simple edged it off the top with sharper flips ('Spitz Semis because you can't spit a full round of bars', 'Clarkson's BBC ID card', '10 years and we still don't know who you are').",
    },
    clashSummary:
      "The opening freestyle battle of Clash Money Wolves in Wolverhampton, pitting Plain and Simple against Nottingham's Spitz Semis. Both went strictly off the top with plenty of laughs, wrestling references, and playful roasting. Plain and Simple stood out with cleaner spontaneous flips — turning his opponent's name into a round-length joke, dropping a topical Jeremy Clarkson BBC ID card punch, and capping it off with a Malaysian flight line.",
    performanceAnalysis: [
      {
        performer: "Plain and Simple",
        overview:
          "Witty, self-aware, and effortlessly funny off the top. His name-flips and pop-culture timing kept the Wolverhampton crowd laughing throughout.",
        lyricalThemes: "Spitz Semis name-flip, Jeremy Clarkson, wrestling callouts, and Malaysian flight jokes.",
        keyTechnicalHighlights: [
          { title: "Full Round Flip", description: "Instant laugh opener: 'Spitz Semis because you can't spit a full round of bars'." },
          { title: "Clarkson BBC ID Card", description: "Topical British pop-culture freestyle punchline." },
        ],
      },
      {
        performer: "Spitz Semis",
        overview:
          "Game energy stepping straight into a freestyle opener despite hating freestyle battles. Landed fun anime/wrestling nods ('Goku / Frieza', 'Krusty the Clown', 'Stone Cold').",
        lyricalThemes: "Dragon Ball Z, wrestling references, Cash Money/Lil Wayne flips, and 10-year veteran claims.",
        keyTechnicalHighlights: [
          { title: "Smoking a Clown", description: "Solid freestyle line: 'setting fire to Krusty from The Simpsons, how I'm smoking a clown'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Spitz Semis", theme: "Goku & Frieza", bar: "I'm sure you cried at Dragon Ball Z when Goku got beat by Frieza.", explanation: "Playful anime freestyle jab." },
      { performer: "Spitz Semis", theme: "Krusty the Clown", bar: "This is like setting fire to Krusty from The Simpsons, how I'm smoking a clown.", explanation: "His best off-the-top punch in Round 1." },
      { performer: "Spitz Semis", theme: "Plain & Simple Flip", bar: "There's nothing plain about you, but you are very simple.", explanation: "Simple, effective name-flip." },
      { performer: "Spitz Semis", theme: "Stone Cold", bar: "I'm Stone Cold — kick him in the nuts like Steve Austin.", explanation: "Crowd-pleasing wrestling nod." },
      { performer: "Spitz Semis", theme: "Dumbo / Vinnie Jones", bar: "Them ears are definitely from Dumbo... slide tackle, Jones and Vinnie.", explanation: "Rapid-fire Round 3 freestyle run." },
      { performer: "Spitz Semis", theme: "Street Fighter", bar: "Street Fighter, Ryu, Ken — you might get that raging demon.", explanation: "Fun gaming reference." },
      { performer: "Plain and Simple", theme: "Spitz Semis Name-Flip", bar: "It's Spitz Semis because you can't spit a full round of bars.", explanation: "Cleanest opening flip of the battle." },
      { performer: "Plain and Simple", theme: "Top Off Your Pen", bar: "You're only off the top of the head because you couldn't figure out how to get the top off your pen.", explanation: "Sharp follow-up jab." },
      { performer: "Plain and Simple", theme: "Clarkson's ID Card", bar: "At this rap shit, you're as inactive as Clarkson's BBC ID card.", explanation: "Topical British freestyle punch." },
      { performer: "Plain and Simple", theme: "10 Years Vet", bar: "10 years, and we still don't know who the fuck you are.", explanation: "Devastating rebuttal to Spitz's vet boast." },
      { performer: "Plain and Simple", theme: "Wrestler Fetish", bar: "Why do you have to keep mentioning wrestlers? Got some fetish for wrestling with men?", explanation: "Smart spontaneous rebuttal." },
      { performer: "Plain and Simple", theme: "Malaysian Flight", bar: "You'll never see a plane disappear like a Malaysian flight.", explanation: "Cheeky self-aware closer." },
    ],
    oddMoments: [
      "Both MCs lost track of the 60-second time limit mid-battle, with Plain and Simple openly stopping at 1:50 to call his own time.",
    ],
    coolMoments: [
      "Plain and Simple opening with 'Spitz Semis because you can't spit a full round of bars'.",
      "A lighthearted, crowd-warming opener for Clash Money Wolves.",
    ],
    postBattleContext:
      "A fun unjudged freestyle curtain-raiser in Wolverhampton highlighting Plain and Simple's quick wit.",
  },
  "mixsy-vs-seany-b": {
    winner: "Mixsy",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Mixsy",
      summary:
        "Unjudged on tape. Mixsy takes the LOTA edge with higher comedic density and sharper punches across all three rounds ('Wallace and Gromit', 'Mayweather / Pacquiao', 'Blue's Clues', 'Stigmata', 'Horlicks').",
    },
    clashSummary:
      "A spirited Clash Money Nottingham acapella clash pitting veteran Mixsy against debuting Seany B. Seany B brought honest critiques of Mixsy's style — calling out his reliance on mum jokes and hitting him with solid 'Ron Weasley' and 'Fraggle Rock' roasts. Mixsy answered with relentless comedic momentum, stacking creative angles, 'Titanic' exaggerations, a 'Stigmata' pen scheme, and a sharp closing 'ginger joke' line to take the LOTA verdict.",
    performanceAnalysis: [
      {
        performer: "Mixsy",
        overview:
          "Consistent, loud, and built for the Clash Money room. Mixed crude humour with clever wordplay like 'Stigmata' and 'Blue's Clues'.",
        lyricalThemes: "Seany B's loss to a female battler, Norwich/farmer jokes, Stigmata wordplay, and Horlicks/ginger closers.",
        keyTechnicalHighlights: [
          { title: "Stigmata Scheme", description: "Connects 'thorn in the head', 'cross', and 'nail it down like Stigmata'." },
          { title: "Charisma of Horlicks", description: "Clean closing jab capping off Round 3." },
        ],
      },
      {
        performer: "Seany B",
        overview:
          "Composed Clash Money debut with a smart Round 2 critique of Mixsy's mum-joke formula and solid delivery.",
        lyricalThemes: "Ginger/Fraggle Rock roasts, Mixsy's finances, and critiquing mum-joke laziness.",
        keyTechnicalHighlights: [
          { title: "Shadow Boxing", description: "Sharp critique: 'your punches are thrown at someone you can't see'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Mixsy", theme: "Aquaman", bar: "Leave her wetter than Aquaman if he acquired an equestrian.", explanation: "Creative wild exaggeration." },
      { performer: "Mixsy", theme: "Swallow the Titanic", bar: "The hole in the middle could swallow the Titanic.", explanation: "Over-the-top punchline." },
      { performer: "Mixsy", theme: "Wallace & Gromit", bar: "Because you look like Wallace and you sound like Gromit.", explanation: "Instant crowd laugh." },
      { performer: "Mixsy", theme: "Mayweather / Pacquiao", bar: "He'll swing, but 90% miss like Pacquiao's fist.", explanation: "Topical boxing punch." },
      { performer: "Mixsy", theme: "Priest Doubts Religion", bar: "The kind of monstrosity that would make a priest doubt his religion.", explanation: "Hilarious Round 2 escalation." },
      { performer: "Mixsy", theme: "Blue's Clues", bar: "Those you can't find — this ain't fucking Blue's Clues.", explanation: "Clean Round 2 closer." },
      { performer: "Mixsy", theme: "Stigmata", bar: "Thorn in the head, cross... I'm penning till I've got holes in my hands and I'm going to nail it down like Stigmata.", explanation: "His best wordplay scheme of the battle." },
      { performer: "Mixsy", theme: "Horlicks Closer", bar: "They've got the charisma of Horlicks... stop being such a ginger joke.", explanation: "Memorable closer sealing the clash." },
      { performer: "Seany B", theme: "Camera Bodies", bar: "I'll capture more bodies than a camera did.", explanation: "Sharp opening punch." },
      { performer: "Seany B", theme: "£2.50 Travel", bar: "Probably lives down the road from the venue, still pestering for £2.50 travel costs.", explanation: "Funny skint roast." },
      { performer: "Seany B", theme: "Fraggle Rock", bar: "You ginger-haired muppet, someone give this Fraggle Rock time.", explanation: "Classic UK insult." },
      { performer: "Seany B", theme: "Shadow Boxing", bar: "You're just shadow boxing — your punches are thrown at someone you can't see.", explanation: "Smartest angle of Seany B's night." },
      { performer: "Seany B", theme: "Ron Weasley", bar: "Tell Ron Weasley if he wants beef, he can't see me.", explanation: "Playful Harry Potter jab." },
      { performer: "Seany B", theme: "Dappy's Hat", bar: "Lips so big it looks like the flaps on Dappy's hat.", explanation: "Strong visual laugh." },
    ],
    oddMoments: [
      "Unjudged on tape after a full three-round acapella exchange.",
    ],
    coolMoments: [
      "Mixsy's 'thorn in the head / Stigmata' scheme.",
      "Seany B's sharp Round 2 breakdown of Mixsy's mum-joke formula.",
    ],
    postBattleContext:
      "A classic entertaining Mixsy outing on Clash Money against a sharp, game debutant in Seany B.",
  },
  "mixsy-vs-ty-healy": {
    winner: "Ty Healy",
    resultSource: "official",
    judgementSummary: {
      verdict: "Ty Healy",
      summary:
        "Unanimous official judges' decision for Ty Healy. All three judges called it one of the best battles of the day, praising both MCs' freestyles while giving Ty Healy the nod for a huge Round 3.",
    },
    clashSummary:
      "Widely hailed by the judges as one of the best battles of the day, Mixsy vs Ty Healy delivered three electric rounds of wordplay, singing, and wild freestyle flips. Ty Healy dazzled with sound-engineer schemes, '95% of your half-million views are watching you lose', a hilarious Drake 'Girls Love Beyoncé' singing parody, and sharp trainer roasts. Mixsy came back swinging with 'green rat / Ratty' rebuttals, Breaking Bad window-fitter jokes, and Thai/tycoon wordplay, before Ty Healy sealed the unanimous verdict in Round 3.",
    performanceAnalysis: [
      {
        performer: "Ty Healy",
        overview:
          "Polished, charismatic, and razor-sharp. His Round 3 Drake cover mocking Mixsy's YouTube video was the defining moment of the battle.",
        lyricalThemes: "Audio engineering flips, 500k views vs losses, Drake singing parody, and trainer roasts.",
        keyTechnicalHighlights: [
          { title: "Drake Parody", description: "Hilarious singing flip mocking Mixsy's 'Girls Love Beyoncé' cover." },
          { title: "Papa Doc's Revenge", description: "Smart 8 Mile reversal: 'this is Papa Doc's revenge'." },
        ],
      },
      {
        performer: "Mixsy",
        overview:
          "Competitive throughout with sharp rebuttals and creative wordplay ('Thai food / typhoon / tycoon', 'Madonna kissed Drake'), earning huge props from the judges and Ty Healy himself.",
        lyricalThemes: "Ratty DJ rebuttal, Breaking Bad window-fitter roast, and Thai name-flips.",
        keyTechnicalHighlights: [
          { title: "Ty Name-Flip Run", description: "Stacks 'tycoon', 'body bag by high noon', 'Thai food', and 'tropical typhoon'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ty Healy", theme: "Wayne Rooney", bar: "She looks like the wife of Shrek — better yet, she's Wayne Roulette.", explanation: "Quick opening laugh." },
      { performer: "Ty Healy", theme: "Sound Engineer", bar: "About to fuck Mix up like a sound engineer — studio engineered master track vs phone recording rough draft.", explanation: "Sharp audio metaphor." },
      { performer: "Ty Healy", theme: "Half a Million Clicks", bar: "What's the point in having nearly half a million clicks when 95% of that shit's watching you lose?", explanation: "Devastating career angle." },
      { performer: "Ty Healy", theme: "Papa Doc's Revenge", bar: "Clash Money get ready — this is Papa Doc's revenge.", explanation: "Great 8 Mile callback." },
      { performer: "Ty Healy", theme: "Redneck Origin", bar: "Sipping lemonade while slaves got sunburned to death — that's where they came up with the term redneck.", explanation: "Smart Round 3 angle." },
      { performer: "Ty Healy", theme: "Drake Cover Parody", bar: "I searched you on YouTube, the comments say they all think you're lame... you can't fuck with me, but your wife will.", explanation: "Show-stealing singing moment." },
      { performer: "Ty Healy", theme: "10p Mix-Up", bar: "Putting Mixsy in a bag like 10p mix-up — so like Dizzee Rascal, you need to fix up.", explanation: "Clean UK closing punchline." },
      { performer: "Mixsy", theme: "Paul Walker", bar: "I got lines so fast and furious I could kill him while we're filming like Paul Walker.", explanation: "Shocking Round 1 opener." },
      { performer: "Mixsy", theme: "Breaking Bad", bar: "Not like Heisenberg rating cash — more like a window fitter waiting to take in glass.", explanation: "Smart Breaking Bad wordplay." },
      { performer: "Mixsy", theme: "Madonna Kissed Drake", bar: "I'll leave you with a face of when Madonna kissed Drake.", explanation: "Topical pop-culture roast." },
      { performer: "Mixsy", theme: "Thai Flip Run", bar: "I'm a tycoon — leave Ty in a body bag by high noon, leave Ty in a box, wait, that's Thai food.", explanation: "His best wordplay pocket of the battle." },
      { performer: "Mixsy", theme: "Drop Dead Fred", bar: "Stamp on your head and leave it looking like the fridge did to Drop Dead Fred.", explanation: "Classic movie visual." },
    ],
    oddMoments: [
      "Mixsy pulled out his phone pretending to text JM outside while actually sneaking a look at his bars.",
      "Ty Healy turned his Round 3 into a full crowd-pleasing Drake singing parody.",
    ],
    coolMoments: [
      "Ty Healy praising Mixsy post-battle: 'crazy battle, my man is a problem still'.",
      "Judges unanimously calling it one of the best battles of the day.",
    ],
    postBattleContext:
      "A unanimous highlight-reel win for Ty Healy that cemented his reputation on Clash Money.",
  },
  "motormouf-vs-kane-ashmore": {
    winner: "Motormouf",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Motormouf",
      summary:
        "Unjudged on tape (#SST9). Motormouf takes the LOTA edge with sharper punchlines ('hip-hop hippie against the gyro gypsy', 'Wyclef buying a round', 'your era is unknown') in a hilarious mate-vs-mate clash.",
    },
    clashSummary:
      "A hilarious friend-vs-friend battle at Clash Money #SST9 pitting beatboxer/rapper Motormouf against longtime collaborator Kane Ashmore. Both leaned into genuine real-life history — arguing over who booked whom to support Beardyman, Dead Prez, and Dr. Syntax — while firing witty jabs. Motormouf edged it with cleaner punchlines ('hip-hop hippie against the gyro gypsy', 'your era is unknown', 'driving seat in Madonna'), though both made it one of the most charming clashes on the card.",
    performanceAnalysis: [
      {
        performer: "Motormouf",
        overview:
          "Razor-sharp humour and effortless charm, effortlessly balancing genuine friendship with biting musical roasts.",
        lyricalThemes: "Gypsy/hippie contrast, Wyclef tramp joke, shared gig history, and Kane's band.",
        keyTechnicalHighlights: [
          { title: "Your Era Is Unknown", description: "Clever jab aimed straight at Kane's boss's rhythm-guitar band." },
          { title: "Wyclef Round", description: "Turns Kane's Facebook pre-clash diss back on him effortlessly." },
        ],
      },
      {
        performer: "Kane Ashmore",
        overview:
          "Brilliant storytelling and awkward true-life anecdotes (Motormouf calling Redman 'Reggie' and Beardyman 'Beardy') — only slightly held back by peeking at his phone in Round 3.",
        lyricalThemes: "Skinny/illusionist jokes, Redman/Beardyman anecdotes, and Gypsy Grime rebuttal.",
        keyTechnicalHighlights: [
          { title: "Redman 'Reggie' Story", description: "Hilarious true story roasting Motormouf's backstage awkwardness." },
        ],
      },
    ],
    notableBars: [
      { performer: "Motormouf", theme: "Hip-Hop Hippie", bar: "The hip-hop hippie against the gyro gypsy.", explanation: "Cleanest opening framing line." },
      { performer: "Motormouf", theme: "Sideshow Bob", bar: "You make me want to hit you with a rake like Sideshow Bob.", explanation: "Great Simpsons visual." },
      { performer: "Motormouf", theme: "Wyclef Round", bar: "I could go to the pub with Wyclef and even he could get at least one round in.", explanation: "Sharp flip on Kane's Facebook trash talk." },
      { performer: "Motormouf", theme: "Samuel L. Jackson", bar: "I will strike down upon thee with great vengeance and furious anger, L. Jackson style.", explanation: "Fun Pulp Fiction delivery." },
      { performer: "Motormouf", theme: "Your Era Is Unknown", bar: "No one cares about you or your band because your era is unknown.", explanation: "Biggest in-room laugh of the battle." },
      { performer: "Motormouf", theme: "Madonna's Driving Seat", bar: "You smell like the driving seat in Madonna.", explanation: "Hilarious Round 3 opener." },
      { performer: "Motormouf", theme: "AA Group Breath", bar: "He could inspire an AA group with his breath.", explanation: "Sharp, witty insult." },
      { performer: "Kane Ashmore", theme: "Illusionist", bar: "If you turn to the side, the crowd will shout 'where did Motormouf go?' — become an illusionist.", explanation: "Funny skinny joke." },
      { performer: "Kane Ashmore", theme: "Redman 'Reggie'", bar: "Watch this guy shout 'yes yes Reggie' to Redman after the show like they've got some personal relationship.", explanation: "True-story gold." },
      { performer: "Kane Ashmore", theme: "Tie-Dye & Dreadlocks", bar: "If he was white, he'd have a tie-dye shirt and dreads — vegan breath and mashed-up crisps.", explanation: "Spot-on roast." },
      { performer: "Kane Ashmore", theme: "Shaved Rear End", bar: "Find a dog as ugly as Alex, shave its rear end, and teach it to walk backwards.", explanation: "Classic pub comedy line." },
      { performer: "Kane Ashmore", theme: "Gypsy Grime Rebuttal", bar: "His most popular track was a track that I brought him through on called Gypsy Grime.", explanation: "Smart rebuttal defending his genre." },
    ],
    oddMoments: [
      "Motormouf joked that his boss is the rhythm guitarist in Kane's band and he'd be fired once the video dropped.",
      "Kane Ashmore checked his phone for the first line of Round 3.",
    ],
    coolMoments: [
      "Warm, hilarious chemistry between two genuine collaborators who supported Beardyman, Dead Prez, and Dr. Syntax.",
    ],
    postBattleContext:
      "A lighthearted, clever #SST9 classic showcasing Motormouf's wit before his main-stage Clash Money run.",
  },
  "motormouf-vs-ronnie": {
    winner: "Motormouf",
    resultSource: "official",
    judgementSummary: {
      verdict: "Motormouf",
      summary:
        "Unanimous official judges' win for Motormouf. Judges noted both slipped up, but praised Motormouf's creativity, crowd control, and turning his Round 3 freestyle into a live beatbox/crowd jam.",
    },
    clashSummary:
      "A clash of generations on Clash Money Main pitting experienced Nottingham beatboxer Motormouf against rising teenager Ronnie. Ronnie brought rapid-fire energy, bold age-gap jokes, and solid flips ('run your gums', 'raincoat and umbrella' for his lisp, 'angry emoji'), while Motormouf leaned into veteran swagger — juggling a live jazz band and loop-pedal set later that night — before turning his improvised Round 3 into a crowd-interactive jam to lock up the unanimous decision.",
    performanceAnalysis: [
      {
        performer: "Motormouf",
        overview:
          "Creative, relaxed, and totally in command of the room. Even after admitting he forgot lines and didn't write a Round 3, his crowd-interaction jam won every judge over.",
        lyricalThemes: "Age gap, jazz/loop-pedal lifestyle, Maze Pub tryouts, and Ronnie's fast delivery.",
        keyTechnicalHighlights: [
          { title: "Live Crowd Jam", description: "Turned an unwritten Round 3 into an entertaining interactive performance." },
        ],
      },
      {
        performer: "Ronnie",
        overview:
          "Fearless, energetic youngster with strong punchline instincts, though judges noted his delivery was slightly too fast to catch every bar.",
        lyricalThemes: "Motormouf's lisp, Kane Ashmore jokes, and veteran age roasts.",
        keyTechnicalHighlights: [
          { title: "Run Your Gums", description: "Clever name-flip opening Round 1." },
          { title: "Umbrella / Weather", description: "Playful lisp joke: 'you ask for the news and only receive the weather'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ronnie", theme: "Run Your Gums", bar: "I know why they call you Motormouf — cause all you do is run your gums.", explanation: "Clean Round 1 name-flip." },
      { performer: "Ronnie", theme: "Umbrella / Weather", bar: "You ask for the news and only receive the weather — talking to him you need a raincoat and an umbrella.", explanation: "Funny lisp imagery." },
      { performer: "Ronnie", theme: "Kane Ashmore Angle", bar: "You're obsessed with Ashmore — Kane wrote your bars in terms of sexual favours.", explanation: "Callback to Motormouf's prior clash." },
      { performer: "Ronnie", theme: "25 Years Younger", bar: "You're clashing a kid about 25 years younger than you.", explanation: "Direct age-gap roast." },
      { performer: "Ronnie", theme: "Angry Emoji", bar: "Her clit looks like a fucking angry emoji.", explanation: "Wild modern visual punch." },
      { performer: "Ronnie", theme: "Trap Queen", bar: "Your daddy's fat as fuck — on a weekend he's a trap queen.", explanation: "Quick Round 3 laugh." },
      { performer: "Motormouf", theme: "Jazz Band & Loop Pedal", bar: "After this I've got to fly to the Jam Cafe and play with a jazz band, then do a loop-pedal set.", explanation: "Effortless lifestyle flex." },
      { performer: "Motormouf", theme: "Panda Pop", bar: "You're not even old enough to drink — go buy a Panda Pop.", explanation: "Cheeky UK childhood drink jab." },
      { performer: "Motormouf", theme: "Maze Pub", bar: "I work at the Maze Pub — every time they do tryouts for the youngers it makes me want to strangle each contestant.", explanation: "Grumpy-vet comedy." },
      { performer: "Motormouf", theme: "GCSEs", bar: "You're 15, 16 — go back and do your fucking GCSEs.", explanation: "Blunt age dismissal." },
      { performer: "Motormouf", theme: "Black Money", bar: "You're wearing Black Money — is that supposed to be some flip side of Clash Money?", explanation: "In-room outfit roast." },
    ],
    oddMoments: [
      "Motormouf openly admitted he didn't write a Round 3 and improvised a crowd-participation jam instead.",
      "One judge nearly edged it to Ronnie purely because Motormouf roasted the tryouts so harshly.",
    ],
    coolMoments: [
      "Motormouf's creative crowd-led Round 3 closing out the unanimous win.",
      "Ronnie showing fearless energy against a much older veteran.",
    ],
    postBattleContext:
      "A unanimous Clash Money Main victory for Motormouf driven by showmanship and creativity.",
  },
  "simplicity-vs-real-menace": {
    winner: "Real Menace",
    resultSource: "official",
    judgementSummary: {
      verdict: "Real Menace",
      summary:
        "Unanimous official judges' decision for Real Menace in a £400 wager battle (£200 each). Judges praised Simplicity's artistry, punchlines, and heart, but gave it to Real Menace for being more direct and staying locked in on dissing his opponent.",
    },
    clashSummary:
      "A high-stakes £400 wager clash (£200 each) on Clash Money Main pitting Don't Flop veteran Real Menace against lyrical newcomer Simplicity. Simplicity brought deep personal storytelling, clever basketball/Star Wars/Dogma references ('Obi-Wan Kabaldi', 'Kevin Garnett'), and real emotion about losing a homie in Round 3. Real Menace countered with direct, surgical battle-rap angles — mocking Simplicity's rabbit-ears air quotes, 'midnight music', Leeds loss, and group-chat leaks — to take the judges' nod and respect the wager.",
    performanceAnalysis: [
      {
        performer: "Real Menace",
        overview:
          "Direct, sharp, and built for the Clash Money judging criteria. Focused relentlessly on breaking Simplicity down rather than drifting into self-reflection.",
        lyricalThemes: "Rabbit/air-quote angles, Leeds same-day loss, £200 wager pressure, and group-message leaks.",
        keyTechnicalHighlights: [
          { title: "Minute Silence", description: "Cold Round 2 punchline: 'a gun so quiet, the clip is long enough to give him that minute silence'." },
          { title: "Directness", description: "Judges unanimously credited his focus on actually dissing his opponent." },
        ],
      },
      {
        performer: "Simplicity",
        overview:
          "Genuinely talented writer and artist — judges noted the crowd slept on several of his punchlines — though his Round 3 shifted into personal storytelling instead of direct attacks.",
        lyricalThemes: "Star Wars flips, basketball metaphors, real-life grief, and hip-hop purity.",
        keyTechnicalHighlights: [
          { title: "Obi-Wan Kabaldi", description: "Fun opening Star Wars roast in Round 1." },
          { title: "Jericho Gun Bar", description: "Cleverly breaks down '9-4-1' straight into a Jericho handgun bar." },
        ],
      },
    ],
    notableBars: [
      { performer: "Real Menace", theme: "Rabbit Ears", bar: "You dress like a rabbit, but your mom fucks like one — it's funny how these air quotes look like rabbit ears.", explanation: "Clever visual tie-in targeting Simplicity's mannerisms." },
      { performer: "Real Menace", theme: "Sleeping on It", bar: "Your label name Midnight Music is quite stupid... not getting a single listen from me, I'm too busy sleeping on it.", explanation: "Crisp Round 1 closer." },
      { performer: "Real Menace", theme: "Dice / Same Day", bar: "Dice has lost two battles in a row and you're losing twice in the same day.", explanation: "Sharp angle referencing Simplicity's earlier Leeds clash." },
      { performer: "Real Menace", theme: "Alanis Morissette", bar: "Your soul lifted like Dr. X to help this one connect with God like Alanis Morissette.", explanation: "Smart Dogma movie setup." },
      { performer: "Real Menace", theme: "Minute Silence", bar: "I've got a gun so quiet, the clip is long enough to give him that minute silence.", explanation: "One of the coldest lines of the entire battle." },
      { performer: "Real Menace", theme: "Lineup Leak", bar: "Announced a lineup in a group message saying keep this private — within five minutes guess who's posted it on his wall?", explanation: "Specific real-life exposure angle." },
      { performer: "Simplicity", theme: "Obi-Wan Kabaldi", bar: "Look everybody, it's Obi-Wan Kabaldi... looks like the force is really with you.", explanation: "Playful Star Wars opening scheme." },
      { performer: "Simplicity", theme: "Sneeze Guard", bar: "Your mouth is twice the size of your nose — I guess that's his sneeze guard.", explanation: "Funny visual roast." },
      { performer: "Simplicity", theme: "Straight Jokes", bar: "You're so straight that you make a ruler look wavy.", explanation: "Refreshing flip on standard gay-joke tropes." },
      { performer: "Simplicity", theme: "941 / Jericho", bar: "I got these rhyming nines out of split fours and only leave one in line — that's 941, playing with my Jericho.", explanation: "Slick gun-model breakdown." },
      { performer: "Simplicity", theme: "Secondhand Lunches", bar: "Your mistake in this game is you treat your opponents like secondhand lunches.", explanation: "Sharp battle-rap critique." },
      { performer: "Simplicity", theme: "The House Always Wins", bar: "I put up 200 and bet against myself... this is Clash Money and sir, the house always wins.", explanation: "Clever meta flip on the £400 wager." },
    ],
    oddMoments: [
      "A genuine £400 wager (£200 each) was on the line, and Simplicity revealed he had bet against himself.",
    ],
    coolMoments: [
      "Multiple judges praising Simplicity's artistry even while awarding the win to Real Menace.",
      "Real Menace's 'gun so quiet / minute silence' bar.",
    ],
    postBattleContext:
      "A high-stakes Clash Money Main clash highlighting Real Menace's surgical directness and Simplicity's lyrical depth.",
  },
  "p-solja-vs-pegasus": {
    winner: "P-Solja",
    resultSource: "lota",
    judgementSummary: {
      verdict: "P-Solja",
      summary:
        "Unjudged bashment clash on tape at #AprilDuels. P-Solja takes the LOTA edge with sharper crowd-pleasing flips ('triangle / rectangle', 'Ebola', 'M. Bison', 'nine lives') and higher stage energy throughout.",
    },
    clashSummary:
      "A rare and high-energy Bashment Clash at Clash Money #AprilDuels pitting Derby's P-Solja against Nottingham veteran Pegasus over Kurtz's rhythms. Both leaned into patois-heavy soundclash banter, gun talk, and crowd-moving wheel-ups. Pegasus opened strong with 'paper soldier' flips and dramatic 'mind control / devil' tunes, while P-Solja fired back with infectious energy, nonstop punchlines ('Ebola', 'M. Bison', 'Gremlins / after midnight', 'nine lives'), and classic bashment showmanship.",
    performanceAnalysis: [
      {
        performer: "P-Solja",
        overview:
          "Dynamic, fearless, and built for the soundclash format. Kept the energy sky-high through every rhythm change and landed sharper punchlines.",
        lyricalThemes: "Ebola/disease flips, M. Bison/Tyson, red-pants roasting, and Gremlins/nine-lives closers.",
        keyTechnicalHighlights: [
          { title: "Gremlins / Nine Lives", description: "Clever closing sequence telling Pegasus not to eat after midnight or touch water." },
        ],
      },
      {
        performer: "Pegasus",
        overview:
          "Authentic soundclash veteran presence — dressed in funeral attire and pulling real pull-ups with his 'mind control' and 'Usain Bolt' verses.",
        lyricalThemes: "Paper-soldier flips, funeral attire, mind control, and gun-shot imagery.",
        keyTechnicalHighlights: [
          { title: "Thousand Volt / Usain Bolt", description: "Crowd-moving soundclash pocket that earned a clean wheel-up." },
        ],
      },
    ],
    notableBars: [
      { performer: "Pegasus", theme: "Paper Soldier", bar: "When I say paper, I don't mean money — I mean a piece of paper you can rip up.", explanation: "Sharp opening flip on P-Solja's name." },
      { performer: "Pegasus", theme: "Murder Plus Tax", bar: "Me a go murder you tonight plus tax.", explanation: "Cheeky soundclash bravado." },
      { performer: "Pegasus", theme: "Mind Control", bar: "Overcome this mind control — they use the butterfly effect and gone with your soul.", explanation: "Signature hook that got a big pull-up." },
      { performer: "Pegasus", theme: "Devil Tune", bar: "You a devil, you not honorable — why you have to worship the devil?", explanation: "Classic Jamaican clash-style chant." },
      { performer: "Pegasus", theme: "Thousand Volt", bar: "Gunshot lick more than a thousand volt — make him run faster than Usain Bolt.", explanation: "High-energy soundclash wheel-up." },
      { performer: "P-Solja", theme: "Triangle Flip", bar: "Your mouth shape up like triangle... I like hexagons and rectangle.", explanation: "Playful crowd-pleasing chant." },
      { performer: "P-Solja", theme: "Red Pants", bar: "Him a rock red pant — say him on the period.", explanation: "Quick in-room wardrobe roast." },
      { performer: "P-Solja", theme: "Ebola", bar: "It's P-Solja the heat holder — me a go infect Pegasus like Ebola.", explanation: "Simple, crowd-moving punch." },
      { performer: "P-Solja", theme: "Tyson / M. Bison", bar: "I'm Tyson so we can start fighting — boss me like M. Bison.", explanation: "Clean Street Fighter/boxing flip." },
      { performer: "P-Solja", theme: "MP5", bar: "Loaded MP5 with telescope on top.", explanation: "Classic heavy soundclash imagery." },
      { performer: "P-Solja", theme: "Gremlins", bar: "Batty guy, don't eat after midnight — don't make water touch you cause you will multiply.", explanation: "Clever Gremlins closing reference." },
      { performer: "P-Solja", theme: "Nine Lives", bar: "Pussycat, you use most of your life — you come here now, me come take nine.", explanation: "Sharp final soundclash closer." },
    ],
    oddMoments: [
      "A unique Bashment Clash twist on Clash Money #AprilDuels with full soundclash rhythms and pull-ups.",
    ],
    coolMoments: [
      "Pegasus arriving dressed all in black saying he came for a funeral.",
      "P-Solja flipping Gremlins rules straight into his 'nine lives' closer.",
    ],
    postBattleContext:
      "One of the most unique genre crossovers in Clash Money history, showcasing bashment soundclash energy live in Nottingham.",
  },
  "quaid-vs-big-biz": {
    winner: "Quaid",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Quaid",
      summary:
        "Unjudged grime clash on tape. Quaid takes the LOTA edge with sharper energy, crowd control, and memorable punches ('Mr. Popo', 'Rick Rossin', 'birthday bars', 'LOTM6').",
    },
    clashSummary:
      "A fiery Clash Money Main grime clash between Quaid and Big Biz. Quaid leaned into relentless 140 cadence, crowd-hyping hooks ('birthday bars', 'Rick Rossin'), and cheeky references ('Mr. Popo', 'Lord of the Mics 6'). Big Biz kept it gritty with street bars and freestyles, though auto-caption gaps leave some pockets rough on text.",
    performanceAnalysis: [
      {
        performer: "Quaid",
        overview:
          "Energetic, charismatic, and totally comfortable driving a grime room. His repeated hooks and pop-culture flips carried the biggest crowd reactions.",
        lyricalThemes: "Birthday bars, DBZ/Mr. Popo, Rick Rossin, and LOTM6 banter.",
        keyTechnicalHighlights: [
          { title: "Rick Rossin", description: "Infectious cadence run tying MDMA straight into Rick Ross ad-libs." },
          { title: "Mr. Popo", description: "Playful Dragon Ball Z punchline." },
        ],
      },
      {
        performer: "Big Biz",
        overview:
          "Raw street delivery and gritty freestyle energy, though he stumbled briefly and admitted forgetting lyrics mid-round.",
        lyricalThemes: "Street threats, gang loyalty, and Planet of the Apes jabs.",
        keyTechnicalHighlights: [
          { title: "Street Energy", description: "Stayed aggressive even while freestyling off the top." },
        ],
      },
    ],
    notableBars: [
      { performer: "Quaid", theme: "Freedom of Speech", bar: "Boy you better know that man I got freedom of speech — don't care what you say, scream fuck the police.", explanation: "Classic high-energy grime opener." },
      { performer: "Quaid", theme: "Birthday Bars", bar: "Birthday bars — shut up, I bought a new hat on your birthday dog.", explanation: "Crowd-chanted hook." },
      { performer: "Quaid", theme: "Goku / Mr. Popo", bar: "Man feeling like Goku — this guy so black I mistake him for Mr. Popo.", explanation: "DBZ grime punchline." },
      { performer: "Quaid", theme: "Boom Finger", bar: "Bang bang, got my finger — put you in an ice finger.", explanation: "Playful grime ad-lib pocket." },
      { performer: "Quaid", theme: "Rick Rossin", bar: "When you pull her hair, she was like 'huh', she was Rick Rossin.", explanation: "Catchy, crowd-moving closer." },
      { performer: "Quaid", theme: "LOTM6 Closer", bar: "I can't believe Jammer got Yannick Bolasie on Lord of the Mics 6... who are you?", explanation: "Cheeky UK grime scene closer." },
      { performer: "Big Biz", theme: "Born in a Bog", bar: "You was born in a bog — you nearly got flushed.", explanation: "Blunt opening roast." },
      { performer: "Big Biz", theme: "Planet of the Apes", bar: "Don't make me bang him in the face when this guy looks like Planet of the Apes.", explanation: "Aggressive freestyle jab." },
      { performer: "Big Biz", theme: "Eyes Open", bar: "You gotta get your ears peeled and your eyes open — nowadays you don't really know who's real.", explanation: "Gritty street-wise closer." },
      { performer: "Big Biz", theme: "10 Years", bar: "I've been spitting bars for ten years, I don't give a fuck about it.", explanation: "Veteran grime flex." },
    ],
    oddMoments: [
      "Big Biz openly admitted he forgot his lyrics mid-round and went straight into freestyle mode.",
    ],
    coolMoments: [
      "Quaid's 'Rick Rossin' cadence run and Lord of the Mics 6 closer.",
    ],
    postBattleContext:
      "A lively grime outing for Quaid on Clash Money Main showing off his crowd-commanding style.",
  },
  "quaid-vs-shaman": {
    winner: "Quaid",
    resultSource: "official",
    judgementSummary: {
      verdict: "Quaid (Crowd Vote)",
      summary:
        "Crowd-decided Clash Money Merry Clashmas battle. After cheers for both MCs, the host called it clearly for Quaid ('without saying, on this one Quaid got that').",
    },
    clashSummary:
      "A festive Merry Clashmas clash on Clash Money Main pitting Nottingham vet Quaid against Shaman. Shaman came armed with clever wordplay ('Optimus', '180 bullseye', 'Helm's Deep', 'box/present Christmas bars', '10-second Snapchat recording') and sharp performance critiques. Quaid matched him with blistering aggression, huge laughs ('Mandark with a hat on', 'spasticated T-Rex', 'Babestation', 'toes look like curly fries'), and hometown crowd support to take the clear cheer-off victory.",
    performanceAnalysis: [
      {
        performer: "Quaid",
        overview:
          "Relentless, crude, and effortlessly funny in front of his home Nottingham crowd. Every round landed multiple big laughs.",
        lyricalThemes: "Mandark/guitar roasts, Babestation jokes, £100 bet angle, and curly-fries closer.",
        keyTechnicalHighlights: [
          { title: "Spasticated T-Rex", description: "Spot-on imitation roasting how Shaman holds the mic." },
          { title: "Curly Fries", description: "Hilarious Round 3 closer mocking Shaman's toes." },
        ],
      },
      {
        performer: "Shaman",
        overview:
          "Strong writing and genuinely clever wordplay throughout, including a slick Christmas-themed 'box/present' double meaning.",
        lyricalThemes: "Darts/180 wordplay, Snapchat recording limit, Lord of the Rings, and Christmas puns.",
        keyTechnicalHighlights: [
          { title: "Box / Present", description: "Crisp festive double: 'you could put me in a box, but even still my soul's force will be present'." },
          { title: "Snapchat 10 Seconds", description: "Smart punch mocking Quaid's breath control." },
        ],
      },
    ],
    notableBars: [
      { performer: "Shaman", theme: "Darts 180", bar: "Spin man 180, bullseye to the face just so I don't have to hear him talk more.", explanation: "Clean Round 1 scheme." },
      { performer: "Shaman", theme: "Saudi Scout", bar: "Bringing talent to Man City like I'm a Saudi scout.", explanation: "Smooth football simile." },
      { performer: "Shaman", theme: "Spitfire Inhaler", bar: "You could use an inhaler — in your Spitfire vid it sounded like you had one lung.", explanation: "Sharp delivery critique." },
      { performer: "Shaman", theme: "Snapchat", bar: "You can only record for 10 seconds at a time in the studio like a picture on Snapchat.", explanation: "Modern, funny punchline." },
      { performer: "Shaman", theme: "Box / Present", bar: "You could put me in a box, but even still my soul's force will be present.", explanation: "Smart Merry Clashmas wordplay." },
      { performer: "Shaman", theme: "Helm's Deep", bar: "Your mum's flaps are so big it's like trying to get through the gates of Helm's Deep.", explanation: "Fun geek-culture imagery." },
      { performer: "Quaid", theme: "Mandark", bar: "He looks like Mandark with a hat on — I'll smash your guitar over your head like Jeff Jarrett.", explanation: "Killer back-to-back nostalgia punches." },
      { performer: "Quaid", theme: "Shay-boy", bar: "Shaman? More like Shay-boy.", explanation: "Simple, catchy name-flip." },
      { performer: "Quaid", theme: "Babestation", bar: "You look like you're on Babestation every Monday night with some baby wipes.", explanation: "Big crowd laugh." },
      { performer: "Quaid", theme: "T-Rex Mic Hold", bar: "When you rap holding the mic like this, you look like a spasticated T-Rex.", explanation: "Show-stealing visual imitation." },
      { performer: "Quaid", theme: "Black Friday", bar: "She made that much pee, she had her own Black Friday.", explanation: "Clever seasonal flip." },
      { performer: "Quaid", theme: "Curly Fries", bar: "Can't take off his creps on the beach because his toes look like curly fries.", explanation: "Hilarious Round 3 closer." },
    ],
    oddMoments: [
      "Quaid called out Shaman for betting him £100 on the clash and then ducking out of paying.",
    ],
    coolMoments: [
      "Shaman dropping 'box / present' Christmas wordplay at Merry Clashmas.",
      "Quaid's T-Rex mic-holding impression popping the Nottingham room.",
    ],
    postBattleContext:
      "A clear crowd-vote victory for Quaid at Clash Money Merry Clashmas.",
  },
  "reelapse-vs-plain-and-simple": {
    winner: "Plain and Simple",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Plain and Simple",
      summary:
        "Unjudged on tape. Plain and Simple takes a decisive LOTA verdict with far sharper written multis, punchlines ('Keith Lemon and Lenny', '4 funerals to beat the depression', 'BB/BC/DP/BT' scheme), and cleaner structure.",
    },
    clashSummary:
      "A Clash Money Main clash in Wolverhampton between Plain and Simple and local favourite Reelapse. Reelapse leaned into drunk freestyle energy, crowd charm, and casual street threats, even joking about getting paid just to show up and wing it. Plain and Simple came fully loaded with sharp multis, brutal dark humour ('council flat key card', 'Keith Lemon and Lenny from Of Mice and Men', '4 funerals to beat the depression', 'tug of war'), and relentless structure to dominate on the pen.",
    performanceAnalysis: [
      {
        performer: "Plain and Simple",
        overview:
          "Far more prepared and technically sharp. Packed every round with dense multis, creative similes, and razor-sharp dark comedy.",
        lyricalThemes: "IQ/Lenny comparisons, BlackBerry phone scheme, 16-battle fatigue, and depression/funeral humour.",
        keyTechnicalHighlights: [
          { title: "Phone Acronym Scheme", description: "Hilarious multi run: 'BB', 'BC', 'DP', 'BT', 'TB'." },
          { title: "Four Funerals", description: "Savage punch: 'your music is so depressing I went to four funerals that week just to beat the depression'." },
        ],
      },
      {
        performer: "Reelapse",
        overview:
          "Openly drunk and freestyling most of his rounds, earning laughs on charm and swagger ('Simply range from Tesco') but falling well short on content.",
        lyricalThemes: "Getting paid for free, Winston Green, Benefit Street, and Pedro callouts.",
        keyTechnicalHighlights: [
          { title: "Simply Range", description: "Quick closing flip: 'you look like Simply range from Tesco, eating al fresco'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Plain and Simple", theme: "Keith Lemon & Lenny", bar: "You sound like a cross between Keith Lemon and Lenny from Of Mice and Men.", explanation: "Brilliant, specific voice roast." },
      { performer: "Plain and Simple", theme: "Speed-Bag", bar: "These hands hit that beanbag head like a speed-bag, prick.", explanation: "Tight internal rhyme pocket." },
      { performer: "Plain and Simple", theme: "AA Meeting", bar: "Drink-drive an alcoholic to an AA meeting in a car full of wine.", explanation: "Classic dark comedy." },
      { performer: "Plain and Simple", theme: "BB / BC / DP / BT", bar: "Still have a BB and send BCs and update his DP weekly... ring her on his BT... TB.", explanation: "Clever multi-acronym scheme." },
      { performer: "Plain and Simple", theme: "Porridge in a Mucus Cup", bar: "Living in a womb that looks like porridge in a mucus cup.", explanation: "Disgusting, unforgettable imagery." },
      { performer: "Plain and Simple", theme: "Car Crash", bar: "You sound like your mum was pregnant in a car crash with you.", explanation: "Brutal blunt punch." },
      { performer: "Plain and Simple", theme: "Four Funerals", bar: "I went to four funerals that week just to beat the depression.", explanation: "Funniest line of the entire battle." },
      { performer: "Plain and Simple", theme: "Charity Case", bar: "You might have got paid cause you're a fucking charity case.", explanation: "Clean rebuttal to Reelapse's money flex." },
      { performer: "Reelapse", theme: "Pringles", bar: "Once I pop, I don't stop — Pringles.", explanation: "Lighthearted freestyle line." },
      { performer: "Reelapse", theme: "Paid to Freestyle", bar: "I just proved I'm REE and I made some P — you got booked for free.", explanation: "Cheeky Round 1 closer." },
      { performer: "Reelapse", theme: "White Dee", bar: "White Dee off Benefit Street is this man's queen.", explanation: "Topical UK TV roast." },
      { performer: "Reelapse", theme: "Simply Range", bar: "You look like Simply range from Tesco, eating al fresco.", explanation: "Smartest wordplay of Reelapse's night." },
    ],
    oddMoments: [
      "Reelapse openly admitted mid-round that he was drunk and freestyling for fun.",
    ],
    coolMoments: [
      "Plain and Simple's 'went to four funerals that week just to beat the depression' punch.",
    ],
    postBattleContext:
      "A clear written victory for Plain and Simple showing the gulf between prepared multis and off-the-cuff drunken freestyles.",
  },
  "ronnie-vs-jm": {
    winner: "JM",
    resultSource: "official",
    judgementSummary: {
      verdict: "JM",
      summary:
        "Unanimous official judges' decision for JM. Judges praised Ronnie's energy and fight, but gave it to JM for confidence, preparation, attitude, and heavy punchlines — notably his 'Eazy-E's phantom' and Barnsley sisters lines.",
    },
    clashSummary:
      "A fierce Clash Money Merry Clashmas clash pitting intense veteran JM against fearless 16-year-old Ronnie. Ronnie came prepared with sharp comedy, Facebook-quote roasts, 'wrote this in a test', and bold age/friendzone angles. JM matched him with dark, relentless intensity — dropping his signature 'dinnertime, cannibal style' refrain, brutal Barnsley sisters angles, and a crowd-shaking 'Eazy-E's phantom' line — to lock up the unanimous win.",
    performanceAnalysis: [
      {
        performer: "JM",
        overview:
          "Commanding, dark, and unapologetically intense. Judges specifically singled out his confidence, punchlines, and wild 'deep fuckery' writing.",
        lyricalThemes: "Barnsley jokes, cannibal/dinnertime refrain, Japanese writing/kamikaze, and Eazy-E's phantom.",
        keyTechnicalHighlights: [
          { title: "Dinnertime Refrain", description: "Signature cannibal-style refrain tying his rounds together cleanly." },
          { title: "Eazy-E's Phantom", description: "Dark, memorable line repeatedly cited by the judges post-battle." },
        ],
      },
      {
        performer: "Ronnie",
        overview:
          "Fearless 16-year-old performance with great jokes and real confidence — kept it entertaining from start to finish.",
        lyricalThemes: "JM's Facebook quotes, prison jokes, friendzone angles, and school/test boasts.",
        keyTechnicalHighlights: [
          { title: "Wrote This in a Test", description: "Cheeky Round 2 boast highlighting the massive age gap." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ronnie", theme: "Facebook Quotes", bar: "All there is is quote, quote, quote, status, selfie.", explanation: "Funny social-media roast." },
      { performer: "Ronnie", theme: "Fishmonger", bar: "Why does your mum sell her body while your dad's a fishmonger?", explanation: "Classic cheeky joke." },
      { performer: "Ronnie", theme: "Friendzone", bar: "Big up that girl who for years had you in the friendzone — waits hours for a reply, gets back 'yes bro'.", explanation: "Hilarious relatable roast." },
      { performer: "Ronnie", theme: "Wrote in a Test", bar: "You're getting bodied by me, and I wrote this in a test.", explanation: "Peak teenage bravado." },
      { performer: "Ronnie", theme: "Bear vs Tadpole", bar: "I'm a bear and you're a tadpole.", explanation: "Simple visual contrast." },
      { performer: "Ronnie", theme: "Backup Dancer", bar: "How does it feel knowing that you're a backup dancer to Ty?", explanation: "Sharp Round 3 jab." },
      { performer: "JM", theme: "Barnsley Love", bar: "Where he's from, parents give permission to touch — because in Barnsley that shit is just love.", explanation: "Brutal crowd-shock line cited by the judges." },
      { performer: "JM", theme: "Paul Walker's Bonnet", bar: "Nick's dad's up his ass like Paul Walker's bonnet.", explanation: "Shock-value simile." },
      { performer: "JM", theme: "Dinnertime Refrain", bar: "It's dinner time, cannibal style... he is getting consumed, chewed, and spat out.", explanation: "Signature multi-round closer." },
      { performer: "JM", theme: "Japanese Writing", bar: "Folk have got me backwards like Japanese writing — kamikaze misfiring.", explanation: "Creative multi-syllabic pocket." },
      { performer: "JM", theme: "Fish in Deep End", bar: "Always seems to be the school of fish that can't swim in the deep end.", explanation: "Sharp platform critique." },
      { performer: "JM", theme: "Eazy-E's Phantom", bar: "Your soul gets black-fucked back — Eazy-E's phantom.", explanation: "The single most-cited line in the post-battle judging." },
    ],
    oddMoments: [
      "Both judges specifically singled out JM's 'Eazy-E's phantom' and Barnsley lines as the deciding shock moments.",
    ],
    coolMoments: [
      "16-year-old Ronnie standing toe-to-toe with one of Clash Money's most intense writers.",
    ],
    postBattleContext:
      "A clear unanimous win for JM at Merry Clashmas adding another gritty three-round performance to his Clash Money run.",
  },
  "shaman-vs-james-fields": {
    winner: "Shaman",
    resultSource: "lota",
    score: "Split (1-1 on tape)",
    judgementSummary: {
      verdict: "Split Decision (Shaman Edge)",
      summary:
        "Two judges' verdicts are captured on tape: Judge 1 picked Shaman on consistency and punchlines, while Judge 2 gave James Fields a 2-1 edge (though still raving about Shaman's McDonald's gag). With no tiebreaker on tape, Shaman edges the LOTA nod for his standout comedy and cleaner flow.",
    },
    clashSummary:
      "A fun Clash Money Trials clash pairing Nottingham's Shaman against spoken-word poet James Fields. James Fields packed every round with relentless pop-culture, superhero, and movie name-drops ('Kung Fu Panda', 'Django Unchained', 'Dexter Morgan', 'Shang Tsung', 'kill you with a haiku'). Shaman brought sharper comedic hooks and punchlines — peaking with a crowd-favourite McDonald's / salmonella bit that even Judge 2 couldn't stop praising.",
    performanceAnalysis: [
      {
        performer: "Shaman",
        overview:
          "Consistent, funny, and natural in the Clash Money format. His McDonald's / jet-propeller bowels scheme was the single most memorable moment of the battle.",
        lyricalThemes: "Poet vs rapper jokes, McDonald's/salmonella comedy, football references, and Double L callbacks.",
        keyTechnicalHighlights: [
          { title: "McDonald's / Salmonella", description: "Hilarious Round 3 gag that both judges singled out immediately." },
          { title: "Achilles Heel", description: "Smooth multi-wordplay: 'hospitalized, but your Achilles won't heal'." },
        ],
      },
      {
        performer: "James Fields",
        overview:
          "Ambitious, rapid-fire nerd-culture references and a killer closing poetry motif ('metaphor or a simile... kill you with a haiku').",
        lyricalThemes: "DC/Marvel/gaming/movie references, poetry vs rap, and haiku closers.",
        keyTechnicalHighlights: [
          { title: "Haiku Closer", description: "Perfect ending to a poet-vs-rapper battle: 'go run to your mother before I kill you with a haiku'." },
        ],
      },
    ],
    notableBars: [
      { performer: "James Fields", theme: "Poets Kill Rappers", bar: "Guns don't kill people, rappers do — so who kills rappers? Poets do.", explanation: "Clean Round 1 framing line." },
      { performer: "James Fields", theme: "Kung Fu Panda", bar: "Call me the Kung Fu Panda — bust you up and let the Furious Five grab you.", explanation: "Playful self-aware weight joke." },
      { performer: "James Fields", theme: "Dexter / Sorting Hat", bar: "Dexter Morgan, see the chaos post-mortem — throw him in the Harry Potter hat and make it sort him.", explanation: "Tight nerd-culture multi." },
      { performer: "James Fields", theme: "Tetris", bar: "My words about to play with his block like Tetris.", explanation: "Classic gaming punchline." },
      { performer: "James Fields", theme: "Lord of the Ring", bar: "I'll give him a judo Frodo and make him call me the Lord of the Ring.", explanation: "Fun fantasy wordplay." },
      { performer: "James Fields", theme: "Haiku Closer", bar: "Go run to your mother before I kill you with a haiku.", explanation: "Memorable closer embracing his poet identity." },
      { performer: "Shaman", theme: "Roses Are Red", bar: "Roses are red, violets are blue — I'm battling a poet, don't know what I'm supposed to do.", explanation: "Cheeky opening poem." },
      { performer: "Shaman", theme: "King of These Fields", bar: "You could say he's the duke, but I'm the king of these fields.", explanation: "Smooth name-flip." },
      { performer: "Shaman", theme: "Achilles Heel", bar: "You'll get hospitalized, but your Achilles won't heal.", explanation: "Clean double meaning." },
      { performer: "Shaman", theme: "FIFA / Keeper", bar: "Your mum's a right keeper — even she could beat me on FIFA.", explanation: "Playful football twist." },
      { performer: "Shaman", theme: "McDonald's / Salmonella", bar: "This is Clash Money, not King of the Ronalds... serve you undercooked chicken, give you salmonella like your bowels are powered by a jet propeller.", explanation: "The standout gag praised by both judges." },
      { performer: "Shaman", theme: "Landon Donovan", bar: "I'm the best in the galaxy like Landon Donovan.", explanation: "Slick football/LA Galaxy reference." },
    ],
    oddMoments: [
      "Only two judges' verdicts appear on tape (one for Shaman, one 2-1 for James Fields), leaving no tiebreaker.",
    ],
    coolMoments: [
      "Shaman's McDonald's / salmonella bit drawing laughs from everyone including the judge who voted against him.",
      "James Fields closing out with 'kill you with a haiku'.",
    ],
    postBattleContext:
      "A tight, entertaining Trials battle showcasing Shaman's growing comedic timing.",
  },
  "tubz-vs-richo": {
    winner: "Tubz",
    resultSource: "official",
    judgementSummary: {
      verdict: "Tubz",
      summary:
        "Unanimous official judges' win for Tubz. Every judge praised Tubz's preparation, schemes, delivery, and ability to freestyle under pressure while Richo relied on off-the-top lines after his phone died.",
    },
    clashSummary:
      "A chaotic, hilarious Clash Money Trials clash between two 16-year-old up-and-comers, Tubz and Richo. Richo revealed his phone died with two written rounds on it and freestyled most of the battle, landing a few funny jabs ('Jason Voorhees', 'hippos clashed a rodent'). Tubz stayed remarkably composed — bringing structured schemes (GCSEs/1D, Amber Leaf/Golden Virginia, a full Simpsons family scheme) plus quick freestyle comebacks — to sweep the judges unanimously.",
    performanceAnalysis: [
      {
        performer: "Tubz",
        overview:
          "Showed poise beyond his years — prepared writtens, real schemes, and sharp off-the-top reactions to take every judge's card easily.",
        lyricalThemes: "GCSEs/Premier League, Amber Leaf rolling tobacco, Simpsons family scheme, and Gail Platt roasts.",
        keyTechnicalHighlights: [
          { title: "Simpsons Family Scheme", description: "Links Marge, Lisa, Maggie, Skinner, Itchy & Scratchy, Lenny, and Milhouse cleanly." },
          { title: "Composure Under Chaos", description: "Handled Richo's interruptions smoothly with instant freestyle comebacks." },
        ],
      },
      {
        performer: "Richo",
        overview:
          "Showed heart stepping up after his phone died with his writtens on it, earning laughs and praise from judges for trying to keep the room engaged.",
        lyricalThemes: "Jason Voorhees, Blunt Ted jokes, and off-the-top freestyles.",
        keyTechnicalHighlights: [
          { title: "Hippo & Rodent", description: "Good-humoured closing line capping a chaotic three-rounder." },
        ],
      },
    ],
    notableBars: [
      { performer: "Tubz", theme: "Marco Polo", bar: "Reach up there, shout Marco — one of Richo's boys, yeah they're gonna shout Polo.", explanation: "Clean opening gag." },
      { performer: "Tubz", theme: "Jason Derulo", bar: "Fuck Jason Derulo, I never ride solo.", explanation: "Playful pop-music flip." },
      { performer: "Tubz", theme: "Reebok & Kickers", bar: "You still wear Reebok and you still rocking Kickers — yeah, I'm fat, I know I don't have the nicest of figures.", explanation: "Funny self-aware Round 1 rhyme." },
      { performer: "Tubz", theme: "GCSEs / 1D", bar: "I got F's and E's and a G and a D... I buzz out and make a team split up like 1D.", explanation: "Funny self-deprecating wordplay." },
      { performer: "Tubz", theme: "Amber Leaf / Premier League", bar: "Roll you and sweep you like Amber Leaf... straight to the top of the Premier League.", explanation: "Clean Round 1 pocket." },
      { performer: "Tubz", theme: "150 Views", bar: "You choked on a video of one toke of the blues — and it's only got 150 views.", explanation: "Sharp factual jab." },
      { performer: "Tubz", theme: "Plane Crash", bar: "When you went on the plane and back, I'm surprised you didn't think you'd make the plane crash.", explanation: "Quick Round 2 fat-joke flip." },
      { performer: "Tubz", theme: "Simpsons Scheme", bar: "Take Marge back to my Homer, thought her name was Lisa, really got Maggie... been to Milhouse.", explanation: "His best themed stretch of the battle." },
      { performer: "Tubz", theme: "Itchy & Scratchy", bar: "Her show was always down there on an Itchy and Scratchy one.", explanation: "Clever continuation of the Simpsons scheme." },
      { performer: "Tubz", theme: "Gail Platt", bar: "His dad looks like Gail Platt.", explanation: "Classic UK soap lookalike laugh." },
      { performer: "Tubz", theme: "Smart Price", bar: "Found out your dad eats Smart Price shit — that's why this guy's skinny.", explanation: "Funny budget-shop roast." },
      { performer: "Tubz", theme: "Four-Leaf Clover", bar: "My life is getting lucky cause I'm starting writing all bars — looking like a four-leaf clover.", explanation: "Clean Round 2 freestyle line." },
      { performer: "Tubz", theme: "Eminem 8 Mile", bar: "Wait — hold up one trial, I'm gonna spin you like Eminem done to his crew in 8 Mile.", explanation: "Solid Round 3 hip-hop nod." },
      { performer: "Tubz", theme: "Grandad's Ashes", bar: "I'll smoke your grandad's ashes like I'm blazing the heat.", explanation: "Shock-comedy line." },
      { performer: "Tubz", theme: "Blunt Ted Callback", bar: "Loves to touch 60-year-olds' clits like Reverend Blunt Ted.", explanation: "Classic Clash Money in-joke." },
      { performer: "Richo", theme: "Jason Voorhees", bar: "Go on a Voorhees flex like Jason when he took Manhattan.", explanation: "Solid Round 1 horror nod." },
      { performer: "Richo", theme: "Snakes & Ladders", bar: "I'm gonna drop this fat bastard — no snakes and ladders.", explanation: "Playful board-game flip." },
      { performer: "Richo", theme: "AK vs Gat", bar: "I spray heat like an AK — you spray heat like a gat.", explanation: "Simple Round 1 contrast." },
      { performer: "Richo", theme: "Blunt Ted / Ash", bar: "I'm gonna merc you like Blunt Ted done to Ash.", explanation: "Local Clash Money reference." },
      { performer: "Richo", theme: "Phone Died", bar: "My phone had two extra rounds on it — it died, so I thought I'd come here with freestyled bars.", explanation: "Honest admission explaining his style shift." },
      { performer: "Richo", theme: "Only 16", bar: "I'm only 16, but I look 18 — you look like a pedophile still in his teens.", explanation: "Bold freestyle comeback." },
      { performer: "Richo", theme: "Missing Hairline", bar: "Your hairline's missing like Malaysian Airlines.", explanation: "Topical freestyle roast." },
      { performer: "Richo", theme: "Hippo & Rodent", bar: "It's the first time on earth that a hippo clashed a rodent.", explanation: "Good-humoured closing line capping a chaotic three-rounder." },
      { performer: "Richo", theme: "Flash Gordon Shoes", bar: "Your bars make me want to snooze — this guy took Flash Gordon shoes.", explanation: "Playful closing jab." },
    ],
    oddMoments: [
      "Richo's phone died with two written rounds on it, forcing him to freestyle most of the clash.",
      "Both MCs got a big laugh trading playful jabs while the host reminded the crowd they were only 16.",
    ],
    coolMoments: [
      "Tubz's full Simpsons family scheme holding up amid constant banter.",
    ],
    postBattleContext:
      "A unanimous Trials win for Tubz showcasing real poise and comedic writing at just 16.",
  },
  "simplicity-vs-kinell": {
    winner: "Kinell",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Kinell",
      summary:
        "Unjudged on tape. Kinell takes a clear LOTA verdict with razor-sharp comedy, relentless structure, and memorable angles ('£6.99 Bandcamp / Ikea sample packs', 'Africa is more than one country', 'chilli chorizo con carne'), while Simplicity choked away Round 2.",
    },
    clashSummary:
      "A Clash Money Merry Clashmas matchup pitting North Wales's Kinell against spoken-word battler Simplicity. Simplicity opened with funny Otto/Exploded Halle Berry jokes and signed off a good Round 1, but hit a brutal choke in Round 2 that derailed his momentum. Kinell stayed surgical all three rounds — clowning Simplicity's emo Facebook posts, breaking down his Bandcamp mixtape as 'Ikea' sample-pack laziness, and even ending with a chilli chorizo con carne recipe roast.",
    performanceAnalysis: [
      {
        performer: "Kinell",
        overview:
          "Witty, ruthless, and polished from start to finish. Turned mundane details (Bandcamp pricing, sample packs, a spaghetti song) into killer comedy angles.",
        lyricalThemes: "Emo Facebook updates, Mike Skinner lookalikes, £6.99 Bandcamp / Ikea sample packs, and chilli chorizo con carne.",
        keyTechnicalHighlights: [
          { title: "Sample Packs = Ikea", description: "Brilliant hip-hop critique contrasting crate-digging legends with prefabricated sample packs." },
          { title: "Chilli Chorizo Closer", description: "Hilarious Round 3 closer flexing cooking skills over Simplicity's spaghetti song." },
        ],
      },
      {
        performer: "Simplicity",
        overview:
          "Funny Round 1 opener ('Exploded Halle Berry', '10 Jamaicans slapboxing in an elevator'), but a costly Round 2 memory lapse left him exposed.",
        lyricalThemes: "Alopecia/hippie looks, Otto from The Simpsons, and crude mum jokes.",
        keyTechnicalHighlights: [
          { title: "Orange Knock-Knock", description: "Cheeky Round 1 closer turning a classic knock-knock joke into a crude punch." },
        ],
      },
    ],
    notableBars: [
      { performer: "Simplicity", theme: "Otto / Simpsons", bar: "You remind me of Otto from The Simpsons — not on LSD.", explanation: "Funny Round 1 lookalike jab." },
      { performer: "Simplicity", theme: "Exploded Halle Berry", bar: "Her whole name on the block is Exploded Halle Berry.", explanation: "Wild imagery drawing a quick laugh." },
      { performer: "Simplicity", theme: "Drop You in Denial", bar: "Take you to Egypt to drop you in denial.", explanation: "Clean classic homophone flip." },
      { performer: "Simplicity", theme: "Knock Knock Orange", bar: "Knock knock, who's there? Orange... orange you pissed that your mum's taking it in the ass?", explanation: "Cheeky Round 1 closer." },
      { performer: "Kinell", theme: "You Okay Hun?", bar: "After this it'll be straight online begging her 'you okay, hun?'", explanation: "Dead-on British Facebook humour." },
      { performer: "Kinell", theme: "Echidna & Mike Skinner", bar: "You look like an echidna had a kid with Mike Skinner.", explanation: "Bizarre, hilarious visual roast." },
      { performer: "Kinell", theme: "Africa / LL Cool J", bar: "He only found out that Africa was more than one country last month.", explanation: "Devastating Round 2 angle." },
      { performer: "Kinell", theme: "Sample Packs = Ikea", bar: "These prefabricated samples — that's not a craft or an art form, that's Ikea.", explanation: "One of the sharpest hip-hop critiques in Clash Money." },
      { performer: "Kinell", theme: "£6.99 Plus VAT", bar: "Most digimixtapes are free — well for £6.99 plus VAT, maybe you should.", explanation: "Clean payoff dismantling Simplicity's Bandcamp pricing." },
      { performer: "Kinell", theme: "Chilli Chorizo", bar: "Fuck your spaghetti song, I am better at cooking — I serve the finest chilli chorizo con carne.", explanation: "Instant classic Round 3 closer." },
    ],
    oddMoments: [
      "The crowd opened by singing Happy Birthday to Nancy on camera before the battle began.",
      "Simplicity lost his Round 2 completely and admitted 'I can remember, it's there, but it's not quite there'.",
    ],
    coolMoments: [
      "Kinell's 'crate-digging vs Ikea sample packs' hip-hop breakdown.",
    ],
    postBattleContext:
      "Another standout comedic display from Kinell confirming him as one of Clash Money's most entertaining writers.",
  },
  "simplicity-vs-leetabix": {
    winner: "Simplicity",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Judge 2", "Judge 3"],
    judgementSummary: {
      verdict: "Simplicity 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Simplicity. All three judges praised Simplicity for zero chokes, consistent bars, and catering directly to the Nottingham audience.",
    },
    clashSummary:
      "A clean, bounce-back 3-0 win for Simplicity on Clash Money Trials against Nottingham beatboxer/battler Leetabix. Simplicity came super sharp with zero chokes — flipping Leetabix's BMX, tattoos, Reds day job, and past beatbox loss to Motormouf ('pen game versus phone game', 'I want a sandwich so go make that shit now'). Leetabix landed a couple of decent name-flips ('Paul into simple', 'Thumb Wolf for loose change'), but couldn't match Simplicity's volume and consistency.",
    performanceAnalysis: [
      {
        performer: "Simplicity",
        overview:
          "Locked in, energetic, and zero chokes across all three rounds. Easily his most crowd-pleasing Clash Money performance.",
        lyricalThemes: "Weetabix/Leetabix flips, BMX/skate tricks, Michael Rappaport lookalike, and Reds restaurant work.",
        keyTechnicalHighlights: [
          { title: "Pen vs Phone Game", description: "Sharp contrast: 'this is pen game versus phone game and I'm here to show you the difference'." },
          { title: "Skateboarding Pocket", description: "Smoothly flips 'grind / pegs / pop shove-it / kickflip / tre-flip'." },
        ],
      },
      {
        performer: "Leetabix",
        overview:
          "Had a few witty personal angles ('wardrobe studio', 'Thumb Wolf for loose change'), but shorter rounds and less density made it an easy 3-0.",
        lyricalThemes: "Wardrobe studio, stolen bars accusations, and Simplicity's 'Paul' name-flip.",
        keyTechnicalHighlights: [
          { title: "Thumb Wolf", description: "Clever Closer: 'I'm Clash Money, you're more like Thumb Wolf for loose change'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Simplicity", theme: "Four Bowls of Weetabix", bar: "You said something about Cookie Crisp, while this morning I had four bowls of Weetabix.", explanation: "Quick opening name-flip." },
      { performer: "Simplicity", theme: "Mint Ice Cream", bar: "Her hair is so green it looks like mint ice cream — isn't she sponsored by Ben and Jerry's?", explanation: "Playful visual roast." },
      { performer: "Simplicity", theme: "BMX / Skate Scheme", bar: "How you want to grind when there ain't no pegs on your BMX? Try and kickflip on me, I'll tre-flip it back into your cranial.", explanation: "Tight action-sports wordplay." },
      { performer: "Simplicity", theme: "Michael Rappaport", bar: "You look like a smelly greb version of Michael Rappaport.", explanation: "Sharp lookalike hit." },
      { performer: "Simplicity", theme: "Pen vs Phone", bar: "This is pen game versus phone game and I'm here to show you the difference.", explanation: "Clean battle-rap positioning line." },
      { performer: "Simplicity", theme: "Reds Sandwich", bar: "I want a sandwich, so go make that shit now — not fucking later.", explanation: "Crowd-pleasing day-job jab." },
      { performer: "Leetabix", theme: "Wardrobe Studio", bar: "You ain't got a studio — you spit bars into a wardrobe.", explanation: "Simple, funny home-studio roast." },
      { performer: "Leetabix", theme: "Paul / Simple", bar: "You put the word Paul into simple — I control your shit like a cymbal.", explanation: "Clever Round 1 wordplay." },
      { performer: "Leetabix", theme: "Thumb Wolf", bar: "I'm Clash Money — you're more like Thumb Wolf for loose change.", explanation: "Best punchline of Leetabix's night." },
      { performer: "Leetabix", theme: "Leprechaun Callback", bar: "When I was talking about leprechauns you had a semi on... do you wear a femidom?", explanation: "Cheeky Round 3 closer." },
    ],
    oddMoments: [
      "Simplicity playfully admitted 'I've lost twice now, so it's my chance to come through' right before securing his 3-0.",
    ],
    coolMoments: [
      "All three judges praising Simplicity's big step up in crowd engagement.",
    ],
    postBattleContext:
      "A clean 3-0 Trials victory giving Simplicity well-earned momentum on Clash Money.",
  },
  "spitz-semis-vs-oii-oii": {
    winner: "Oii Oii",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Oii Oii",
      summary:
        "Unjudged on tape. Oii Oii takes a clear LOTA edge with cleaner written structure, sharper schemes ('Van Gogh / weather', 'overdrawn battle rap account', 'Jamaican bobsled / Friends' scheme), and zero chokes while Spitz Semis slipped in Round 3.",
    },
    clashSummary:
      "A spirited Clash Money Main battle pitting Nottingham veteran Spitz Semis against Newcastle newcomer Oii Oii. Spitz Semis brought heavy local roasts ('Ant and Dec', 'Newcastle world's first dog show', 'Ashley Young') and sharp wordplay, but stumbled in Round 3. Oii Oii looked remarkably polished for a newer battler — delivering clean metaphors, a slick banking/overdrawn scheme, and a hilarious Round 3 Closer ('Sanka from Cool Runnings', 'Ross Geller spray tan', 'fat Monica') to edge it cleanly.",
    performanceAnalysis: [
      {
        performer: "Oii Oii",
        overview:
          "Calm, structured, and noticeably cleaner on the pen. Every round built smoothly toward crisp punchlines.",
        lyricalThemes: "Veteran longevity vs lack of growth, Van Gogh art/weather contrast, overdrawn battle-rap account, and Friends/Cool Runnings jokes.",
        keyTechnicalHighlights: [
          { title: "Overdrawn Account", description: "Slick Round 3 metaphor: 'your battle rap account overdrawn, add another L debt onto your card'." },
          { title: "Friends / Cool Runnings", description: "Fun closing stack hitting Ross Geller's spray tan and fat Monica." },
        ],
      },
      {
        performer: "Spitz Semis",
        overview:
          "Solid Newcastle-targeted comedy ('Ant & Dec', 'first dog show', 'Ashley Young'), though a Round 3 slip cost him late momentum.",
        lyricalThemes: "Newcastle jokes, ginger hair roasts, and Chronicle/no-show banter.",
        keyTechnicalHighlights: [
          { title: "Ant & Dec", description: "Instant laugh opener: 'Newcastle's two best MCs are Ant and Dec'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Spitz Semis", theme: "Orange Is the New Black", bar: "He's bound to get beat with bars like slavery since orange is the new black.", explanation: "Quick opening ginger flip." },
      { performer: "Spitz Semis", theme: "Ant & Dec", bar: "Newcastle will never get my respect when your two best MCs are Ant and Dec.", explanation: "Biggest laugh of Round 1." },
      { performer: "Spitz Semis", theme: "First Dog Show", bar: "Newcastle hosted the world's first dog show — not surprising if you've seen the women there.", explanation: "Classic UK city roast." },
      { performer: "Spitz Semis", theme: "Ashley Young", bar: "Don't let a bird shit in your mouth like Ashley Young.", explanation: "Topical Premier League laugh." },
      { performer: "Spitz Semis", theme: "Mega Man / Rock Man", bar: "Like Mega Man in the Japanese version — keep talking shit, you're about to get Rock Man.", explanation: "Smart gaming reference." },
      { performer: "Oii Oii", theme: "20 Bag Progression", bar: "Progression in 10 years is as much of a piss-take as buying a 20 bag and still having to dry it out.", explanation: "Relatable UK weed punchline." },
      { performer: "Oii Oii", theme: "Van Gogh", bar: "Mine's a Van Gogh masterpiece hanging up in the most prestigious galleries.", explanation: "Clean Round 2 art contrast." },
      { performer: "Oii Oii", theme: "Muhammad Ali Pint", bar: "You're sloppy in bars like Muhammad Ali drinking a pint.", explanation: "Sharp closing simile." },
      { performer: "Oii Oii", theme: "Overdrawn Account", bar: "Your battle rap account is overdrawn — you're gonna get another L debt added on to your card.", explanation: "Crisp Round 3 banking metaphor." },
      { performer: "Oii Oii", theme: "Ross Geller / Fat Monica", bar: "She's got that Ross Geller spray tan and she was the size of Monica when she was fat on Friends.", explanation: "Great closing sitcom stack." },
    ],
    oddMoments: [
      "Spitz Semis lost his place late in Round 3 and switched to freestyling.",
    ],
    coolMoments: [
      "Oii Oii's poised, veteran-level writing on the Clash Money stage.",
    ],
    postBattleContext:
      "A sharp, memorable outing for Newcastle's Oii Oii on Clash Money Main.",
  },
  "spitz-semis-vs-skrribbz": {
    winner: "Skrribbz",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Skrribbz",
      summary:
        "Unjudged on tape at Clash Money Wolves. Skrribbz takes a clear LOTA edge with sharper angles ('Darren Beard / alopecia', 'IT consultant', 'zombie for her son', 'Wayne Rooney's kitchen'), culminating in a brilliant local football closer ('Michael Jacobs').",
    },
    clashSummary:
      "A heavyweight Clash Money Wolves bout pitting Nottingham's Spitz Semis against Derby's Skrribbz. Both traded sharp multi-round schemes — Spitz with 'Ride With Me' solo mixtape jokes, 'Mighty Ducks / D'Artagnan', and 'Kylie Jenner lip challenge'. Skrribbz countered with killer personals, relentless 'Darren Beard' wordplay, '30+ and your mum's still considering termination', and an unforgettable football closer wearing a Derby shirt at Wolves ('I'm Michael Jacobs').",
    performanceAnalysis: [
      {
        performer: "Skrribbz",
        overview:
          "Commanding, witty, and laser-focused. His Round 2 & 3 schemes landed the cleanest laughs and biggest shocks of the battle.",
        lyricalThemes: "Darren Beard/alopecia, Google/IT consultant, Jump Off losses, and Derby-at-Wolves football banter.",
        keyTechnicalHighlights: [
          { title: "Zombie for Her Son", description: "Hilarious Round 2 line mocking Spitz's repeated comebacks from Jump Off losses." },
          { title: "Michael Jacobs Closer", description: "Slick football-shirt closer tailored specifically for the Wolverhampton crowd." },
        ],
      },
      {
        performer: "Spitz Semis",
        overview:
          "Sharp, prepared, and aggressive throughout with great pop-culture flips ('Joe Rogan', 'Ride With Me', 'Point Break', 'Kylie Jenner').",
        lyricalThemes: "Ride With Me mixtape, Newquay/surfing jokes, and Joe Pesci/Home Alone.",
        keyTechnicalHighlights: [
          { title: "Ride With Me Cover", description: "Funny breakdown mocking Skrribbz standing alone on his mixtape cover." },
        ],
      },
    ],
    notableBars: [
      { performer: "Spitz Semis", theme: "Ride With Me", bar: "It's called Ride With Me — he's just there standing on his own, advertising for a mate to drive with.", explanation: "Smart album-cover angle." },
      { performer: "Spitz Semis", theme: "Rocky Road", bar: "If I spot this prick walking a rocky road, I'm sure he'll get creamed.", explanation: "Clean dessert wordplay." },
      { performer: "Spitz Semis", theme: "Private School", bar: "This lesson here, no expense spared like private school.", explanation: "Crisp punchline." },
      { performer: "Spitz Semis", theme: "Joe Pesci", bar: "I'm like Joe Pesci in Casino or Goodfellas — you're like him in Home Alone and Lethal Weapon.", explanation: "Brilliant movie contrast." },
      { performer: "Spitz Semis", theme: "Point Break", bar: "I call you Bill and Ted because you resemble Keanu Reeves in Point Break.", explanation: "Sharp surfer-town flip." },
      { performer: "Skrribbz", theme: "Alopecia", bar: "Darren Beard catches a fade like alopecia.", explanation: "Cleanest Round 1 name-flip." },
      { performer: "Skrribbz", theme: "Zombie for Her Son", bar: "Came back from the dead so many times, his mum thought she had a zombie for her son.", explanation: "Savage Jump Off history roast." },
      { performer: "Skrribbz", theme: "Kylie Jenner Lips", bar: "You look like you did the Kylie Jenner lip challenge and your lips stayed that way.", explanation: "Topical, hilarious visual." },
      { performer: "Skrribbz", theme: "Wayne Rooney's Kitchen", bar: "What I'm cooking is knockout like Wayne Rooney's kitchen.", explanation: "Great British pop-culture punch." },
      { performer: "Skrribbz", theme: "Michael Jacobs", bar: "I'm in a Derby shirt winging it at Wolves now — I'm Michael Jacobs.", explanation: "Brilliant Midlands football closer." },
    ],
    oddMoments: [
      "Skrribbz turned his Derby-vs-Wolves football jersey into the punchline of the night.",
    ],
    coolMoments: [
      "Spitz's 'Joe Pesci in Goodfellas vs Home Alone' movie contrast.",
      "Skrribbz closing out with 'Michael Jacobs' in a Derby shirt inside Wolves.",
    ],
    postBattleContext:
      "One of the most entertaining written bouts on the Clash Money Wolves card.",
  },
  "spitz-semis-vs-willzy": {
    winner: "Willzy",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Willzy",
      summary:
        "Unjudged on tape at Bar Buffet. Willzy takes the LOTA edge with sharper opening angles ('tuxedo blazers / next to tie', 'Andy Murray reaching semis', 'battle your own guys for 100 views') and a clever Round 2 freestyle rebuttal mocking Spitz's Nando's/Big Mac bars.",
    },
    clashSummary:
      "A main-event Clash Money Bar Buffet clash pitting Nottingham vet Spitz Semis against London's Willzy. Willzy came out blazing with layered name-flips ('Andy Murray — always reaching the semis', 'split semis / clip semis'), a cutting real-talk angle ('how can we trust you to keep it 100 when you battle your own guys for 100 views?'), and a cheeky Round 2 freestyle rebutting Spitz's past bars. Spitz responded with solid schemes ('Mario Brother', 'Lucy Beale', 'Darren Bent / Derren Brown', 'Storage Hunters auctioneer'), making it a super entertaining back-and-forth.",
    performanceAnalysis: [
      {
        performer: "Willzy",
        overview:
          "Razor-sharp, confident, and charismatic. His 'semis' flips and Round 2 freestyle dissection of Spitz's old quotables hit hard.",
        lyricalThemes: "Andy Murray/semis wordplay, Raheem Sterling transfer fee, 100 views critique, and Chinese shop flip.",
        keyTechnicalHighlights: [
          { title: "Andy Murray Semis", description: "Clever double meaning: 'you Andy Murray, you never win — always reaching the semis'." },
          { title: "100 Views Closer", description: "Sharp Round 1 closer dismantling Spitz's hometown battles." },
        ],
      },
      {
        performer: "Spitz Semis",
        overview:
          "High work rate with solid pop-culture and name-flip schemes ('Darren Bent / Derren Brown', 'Storage Hunters auctioneer').",
        lyricalThemes: "EastEnders/Lucy Beale, Mario Brothers, Darren name-flips, and lisp/brain-power jokes.",
        keyTechnicalHighlights: [
          { title: "Darren Name-Flip Run", description: "Stacks 'Darren's scent', 'Darren's tent', 'Darren Bent', 'Darren frown', and 'Derren Brown'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Willzy", theme: "Next to Tie", bar: "Tuxedo blazers that will leave him next to tie.", explanation: "Slick opening suit/die double." },
      { performer: "Willzy", theme: "Andy Murray Semis", bar: "You Andy Murray, you never win — we're tired of you reaching the semis.", explanation: "Instant classic name-flip." },
      { performer: "Willzy", theme: "100 Views", bar: "How can we trust you to keep 100 when you battle your own guys for 100 views?", explanation: "Devastating Round 1 closer." },
      { performer: "Willzy", theme: "Nando's Rebuttal", bar: "You said 'I get more chicken than Nando's' — I was waiting for you to slow it down.", explanation: "Hilarious Round 2 freestyle roast." },
      { performer: "Willzy", theme: "Serving Coke", bar: "So we've got something in common because we're both getting P's serving them Coke.", explanation: "Smart venue-based double meaning." },
      { performer: "Spitz Semis", theme: "Mario Brother", bar: "Your girl want to go down on pipe like Mario Brother.", explanation: "Playful gaming wordplay." },
      { performer: "Spitz Semis", theme: "Styles P Without P", bar: "How come you look like Styles P without P? Coolio without cool? Ja Rule without jewel?", explanation: "Funny rapid-fire lookalike run." },
      { performer: "Spitz Semis", theme: "Darren Name-Flip", bar: "You always aim and miss — rename yourself to Darren Bent... disappear like Derren Brown.", explanation: "His best wordplay sequence of the night." },
      { performer: "Spitz Semis", theme: "Storage Hunters", bar: "When Willzy spits fast, you sound like the Storage Hunters auctioneer.", explanation: "Spot-on delivery roast." },
      { performer: "Spitz Semis", theme: "Top Gear on Dave", bar: "Honestly, like Top Gear, I'm on Dave fam.", explanation: "Cheeky British TV flip." },
    ],
    oddMoments: [
      "Willzy improvised his entire Round 2 to mock Spitz's previous battle bars against Skrribbz.",
    ],
    coolMoments: [
      "Willzy's 'Andy Murray reaching semis' flip.",
      "Spitz's creative 'Darren Bent / Derren Brown' scheme.",
    ],
    postBattleContext:
      "A high-level Clash Money Bar Buffet main event showcasing sharp name-flips and genuine energy from both coasts.",
  },
  "sprungy-vs-kinell": {
    winner: "Kinell",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Kinell",
      summary:
        "Unjudged on tape. Kinell takes a decisive LOTA verdict with nonstop elite comedy ('Exploded Halle Berry', 'Action Bronson with back problems', 'Anfield Hitler / Scouse Tory', 'carnivorous dinosaur' closer).",
    },
    clashSummary:
      "An absolute comedy clinic on Clash Money Main pitting North Wales's Kinell against Liverpool veteran Sprungy. Sprungy opened with sharp Scouse banter, 'Paul Bearer / undertaker', and a great 'Build-A-Bear / bear hands' joke, though he slipped slightly on his delivery. Kinell was untouchable — dropping 'Action Bronson with back problems', a viral 'Anfield Hitler / Scouse Tory' Round 3 angle tearing into Sprungy's allegedly cut racist verse, and a clean dinosaur closer.",
    performanceAnalysis: [
      {
        performer: "Kinell",
        overview:
          "At his absolute sharpest. Balanced crude shock comedy with surgical research and biting political humour in Round 3.",
        lyricalThemes: "Action Bronson lookalikes, O'Shea's carer's allowance, Anfield Hitler / Scouse Tory, and dinosaur closer.",
        keyTechnicalHighlights: [
          { title: "Anfield Hitler / Scouse Tory", description: "Masterful Round 3 angle mocking Sprungy's allegedly censored verse." },
          { title: "Carnivorous Dinosaur", description: "Clever closing contrast: 'you're a herbivore and I'm the carnivorous kind'." },
        ],
      },
      {
        performer: "Sprungy",
        overview:
          "Funny, fearless Scouse presence who got great laughs early with 'Paul Bearer / Undertaker' and his 'bear paws' wordplay.",
        lyricalThemes: "Welsh sheep/David Cameron jokes, Paul Bearer, Build-A-Bear, and Everton banter.",
        keyTechnicalHighlights: [
          { title: "Build-A-Bear / Paws", description: "Clever meta 'pause' joke: 'bears have paws, not hands'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Sprungy", theme: "Paul Bearer", bar: "You call me Paul Bearer, but after this you'll need a fucking undertaker.", explanation: "Classic quick WWE rebuttal." },
      { performer: "Sprungy", theme: "Bear Paws", bar: "Some stuffed bear's hands — pause, not a homo pause, because bears have paws, not hands.", explanation: "Witty meta-wordplay." },
      { performer: "Sprungy", theme: "Master Splinter", bar: "You're a big rat like Master Splinter.", explanation: "Simple TMNT jab." },
      { performer: "Sprungy", theme: "David Cameron Pigs", bar: "Most Welsh people shag sheep, but you're like David Cameron — you'd rather have sex with pigs.", explanation: "Sharp topical political shot." },
      { performer: "Kinell", theme: "Exploded Halle Berry", bar: "Her whole name on the block is Exploded Halle Berry.", explanation: "Recycled-classic imagery that still killed." },
      { performer: "Kinell", theme: "O'Shea's Carer", bar: "He's only battling solo now because the Tories cut off O'Shea's carer's allowance.", explanation: "Huge crowd laugh." },
      { performer: "Kinell", theme: "Action Bronson", bar: "Your mum looks like Action Bronson with back problems.", explanation: "Unforgettable visual roast." },
      { performer: "Kinell", theme: "Postage Time", bar: "Sprungy once sent a dick pic to his entire address book — cost him loads in postage.", explanation: "Brilliant delayed punchline." },
      { performer: "Kinell", theme: "Anfield Hitler", bar: "Anfield Hitler over here was still gutted white because the screen went black... a Scouse Tory.", explanation: "Show-stopping Round 3 angle." },
      { performer: "Kinell", theme: "Herbivore vs Carnivore", bar: "Except you're a herbivore and I'm the carnivorous kind — because I've got bars that pack bite.", explanation: "Clean closing punchline." },
    ],
    oddMoments: [
      "Kinell's Round 3 exposed an allegedly removed racist verse from Sprungy's past battle archive.",
    ],
    coolMoments: [
      "Sprungy's self-aware 'bear paws' pause joke.",
      "Kinell calling Sprungy 'Anfield Hitler' and a 'Scouse Tory'.",
    ],
    postBattleContext:
      "Widely regarded as one of Kinell's funniest Clash Money performances.",
  },
  "tez-vs-benz": {
    winner: "Tez",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Judge 2", "Judge 3"],
    judgementSummary: {
      verdict: "Tez 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Tez. Judges praised Benz for flashing a couple of good punchlines early, but Tez completed all three rounds with far more confidence and consistency while Benz choked away Rounds 2 and 3.",
    },
    clashSummary:
      "The opening Clash Money Trials battle of the day pairing Tez (hungry after losing his first three clashes) against Benz. Benz showed brief promise with a sharp 'Katie Price / bakery' line before choking badly and freezing out of Rounds 2 and 3. Tez finally broke his losing streak in emphatic style — staying fluent, aggressive, and confident ('boner in English class', 'Son of Sam / Eminem's biggest fan', 'more dicks inside her than a gay bar') to sweep the panel 3-0.",
    performanceAnalysis: [
      {
        performer: "Tez",
        overview:
          "Hungry, confident, and clearly put the work in. After starting 0-3, he delivered three complete rounds to earn his breakthrough win.",
        lyricalThemes: "Benz no-showing past gigs, phone-reading accusations, Eminem/Stan wordplay, and gay-bar closer.",
        keyTechnicalHighlights: [
          { title: "English Class Boner", description: "Hilarious simile: 'hold this rap shit down like getting a boner in English class'." },
          { title: "Gay Bar Closer", description: "Clean crowd-pleasing closer tying into a past Blunt Ted callback." },
        ],
      },
      {
        performer: "Benz",
        overview:
          "Flashed decent punchline potential early ('Katie Price / bakery'), but heavy nerves and chokes cut both Rounds 2 and 3 short.",
        lyricalThemes: "Tez's 0-3 start, Tubz friendship, and Long Eaton jokes.",
        keyTechnicalHighlights: [
          { title: "Katie Price Bakery", description: "His best line of the night: 'both looking bare caked like they jumped out the bakery'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Benz", theme: "KSK Brotherhood", bar: "Got his dick so far up his boy Tubz's arse that they've got an extreme KSK brotherly love.", explanation: "Funny in-house scene jab." },
      { performer: "Benz", theme: "Cruella / Hugh Hefner", bar: "Here for my spot dog like my name is Cruella — in the house with them jammies like Hugh Hefner.", explanation: "Solid Round 1 pocket." },
      { performer: "Benz", theme: "Katie Price Bakery", bar: "Both looking bare caked like they've jumped out of the bakery.", explanation: "His biggest pop of the clash." },
      { performer: "Tez", theme: "Gran Excuse", bar: "You said it was because of your gran, then Paul inboxed your mom.", explanation: "Funny real-life exposure angle." },
      { performer: "Tez", theme: "English Class Boner", bar: "I hold this rap shit down like getting a boner in English class.", explanation: "Big crowd laugh in Round 2." },
      { performer: "Tez", theme: "Son of Sam / Stan", bar: "Attitude crazier than Son of Sam — pop you in your head and leave you like Eminem's biggest fan.", explanation: "Clean hip-hop double reference." },
      { performer: "Tez", theme: "Blue Genie", bar: "Only way you win is if you had a lantern and a blue genie.", explanation: "Simple, punchy Round 3 line." },
      { performer: "Tez", theme: "Gay Bar Closer", bar: "She told me she's had more dicks inside of her than a gay bar.", explanation: "Clean final punchline sealing the 3-0." },
    ],
    oddMoments: [
      "Tez finally broke his 0-3 losing streak on Clash Money with a dominant 3-0 sweep.",
      "Benz froze in both Rounds 2 and 3, leaving the judges praising his early flashes but unable to vote for him.",
    ],
    coolMoments: [
      "Tez's hungry, confident performance earning unanimous praise from the judges.",
    ],
    postBattleContext:
      "A milestone first Clash Money win for Tez via a clean 3-0 decision.",
  },
  "zen-p-solja-vs-unanymous-tron": {
    winner: "Zen & P-Solja",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Zen & P-Solja",
      summary:
        "Unjudged spontaneous 2v2 freestyle clash at Clash Money #AprilDuels. Zen & P-Solja take the LOTA edge with sharper crowd-pleasing flips ('Topshop crop top', 'E. Honda', 'Samwise Gamgee / Frodo', 'lemon zoo', 'Barney Rubble') while Unanymous & Tron got looser as the battle went on.",
    },
    clashSummary:
      "An unplanned, chaotic 2v2 freestyle showcase at Clash Money #AprilDuels pairing Don't Flop stars Unanymous & Tron against Zen & P-Solja. Unanymous opened strong with Big H and Tekken/Eddie Gordo jokes, but Zen & P-Solja matched every shot with hilarious spontaneous flips — roasting Unanymous's salmon shirt and plimsolls, dropping E. Honda and Mortal Kombat nods, and keeping the Nottingham crowd roaring.",
    performanceAnalysis: [
      {
        performer: "Zen & P-Solja",
        overview:
          "Fearless freestyle chemistry and sharper in-room jokes. Every time Unanymous & Tron handed them an outfit or gimmick angle, they flipped it immediately.",
        lyricalThemes: "Plimsolls/salmon shirts, Topshop crop top, E. Honda/Mortal Kombat, and dragon/nose banter.",
        keyTechnicalHighlights: [
          { title: "Crop Top Flip", description: "Instant comeback: 'he said he wanted to get a crop top — you definitely have the boobs to fill it'." },
          { title: "Lemon Zoo", description: "Playful wordplay flipping lemon haze straight into fruit." },
        ],
      },
      {
        performer: "Unanymous & Tron",
        overview:
          "Energetic and game for an unplanned 2v2, landing early laughs with Morse code, Red Dwarf, and Tekken references before getting drunker and looser.",
        lyricalThemes: "Big H callouts, Eddie Gordo/Mortal Kombat, Topshop/plimsolls, and self-deprecating foot-fetish jokes.",
        keyTechnicalHighlights: [
          { title: "Gun So Big", description: "Classic absurd gun-bar parody: 'a gun so big the infinite universe is still catching up'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Unanymous & Tron", theme: "Gun Bar Parody", bar: "I've got a gun so big the infinite universe is still catching up.", explanation: "Hilarious self-aware battle-rap parody." },
      { performer: "Unanymous & Tron", theme: "Eddie Gordo", bar: "You look like Eddie Gordo if he was more road.", explanation: "Fun Tekken lookalike flip." },
      { performer: "Unanymous & Tron", theme: "Topshop Crop Top", bar: "I'm gonna take you on a trip to Topshop — I want a crop top.", explanation: "Cheeky setup that set off back-and-forth banter." },
      { performer: "Unanymous & Tron", theme: "Velcro Stilettos", bar: "I do got a foot fetish — your mom wears stilettos with velcro.", explanation: "Funny spontaneous rebuttal." },
      { performer: "Zen & P-Solja", theme: "Crop Top Rebuttal", bar: "You definitely have the boobs to fill it.", explanation: "Instant crowd laugh." },
      { performer: "Zen & P-Solja", theme: "Samwise & Frodo", bar: "You kind of have the beard of Samwise Gamgee and you have Frodo's teeth.", explanation: "Sharp Lord of the Rings roast." },
      { performer: "Zen & P-Solja", theme: "Sub-Zero", bar: "Both of your sex lives are colder than Sub-Zero.", explanation: "Clean Mortal Kombat flip." },
      { performer: "Zen & P-Solja", theme: "Two Human Beings", bar: "You're so fat in a sumo ring I could split you in half and you'd be the equivalent of two human beings.", explanation: "Huge freestyle laugh." },
      { performer: "Zen & P-Solja", theme: "Lemon Zoo", bar: "I gave him a lemon zoo — that's the closest he's ever come to fruit in his life.", explanation: "Playful closing jab." },
      { performer: "Zen & P-Solja", theme: "Flintstones", bar: "You shouldn't fling stones or you can find yourself in some Barney Rubble.", explanation: "Classic UK rhyming-slang freestyle." },
    ],
    oddMoments: [
      "This 2v2 freestyle clash wasn't even planned on the #AprilDuels flyer — it happened spontaneously on the night.",
    ],
    coolMoments: [
      "Unanymous jokingly dissing his own partner's album mid-round to pop the crowd.",
    ],
    postBattleContext:
      "A wild, unforgettable bonus freestyle 2v2 from Clash Money #AprilDuels.",
  },
  "two-can-vs-spitz-semis": {
    winner: "Two-Can",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Two-Can",
      summary:
        "Unjudged on tape at Clash Money #REBELLION. Two-Can takes a decisive LOTA verdict with one of the most iconic, hilarious breakdowns in Clash Money history ('clickety-clickety jazz hands', 'Piffy Cola', 'washed up / coastline', 'anime / Pokemon on Netflix', 'ex-girlfriend motivational pics').",
    },
    clashSummary:
      "One of the most memorable clashes on the #REBELLION card: lyrical newcomer Two-Can dismantling Nottingham veteran Spitz Semis's old aliases, anime obsession, and post-breakup Facebook posts. Spitz brought sharp bars and aggressive energy ('Messi / cuticles', 'Graham Norton', 'Smeagol the Troll', 'NG1'), but Two-Can completely stole the show with razor-sharp angles, surgical structure, and an all-time Round 3 exposing Spitz's anime and ex-girlfriend posts.",
    performanceAnalysis: [
      {
        performer: "Two-Can",
        overview:
          "Masterclass in comedic angle-writing. Every single round had a clear, devastating concept that stuck in the crowd's head.",
        lyricalThemes: "Piffy Cola alias flip, jazz hands vs gun bars, washed-up coastline scheme, anime obsession, and ex-girlfriend posts.",
        keyTechnicalHighlights: [
          { title: "Jazz Hands Flip", description: "Iconic contrast: 'he's all about clickety-clickety bang bang — I'm all about clickety-clickety jazz hands'." },
          { title: "Anime Round 3", description: "Hilarious, relentless breakdown turning Pokemon on Netflix and Studio Ghibli into pure gold." },
        ],
      },
      {
        performer: "Spitz Semis",
        overview:
          "Game, aggressive, and packed with classic battle-rap punches ('Space Jam', 'Graham Norton', 'Smeagol', 'Taylor Swift'), keeping it competitive through two rounds.",
        lyricalThemes: "Two-Can's bisexuality, Bill Murray/Space Jam, Taylor Swift, and Nottingham home-turf lines.",
        keyTechnicalHighlights: [
          { title: "Mum Phone Call", description: "Funny Round 3 skit ending with 'Dialect's battle is going to be way better anyway'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Spitz Semis", theme: "Breaking Bad / Saul", bar: "I won't white break bad on his jaw — when you pop me the predicament, I may have to call Saul.", explanation: "Smooth Breaking Bad opening wordplay." },
      { performer: "Spitz Semis", theme: "Jackie Chan's Dojo", bar: "Get kicked out like the wooden man in Jackie Chan's dojo.", explanation: "Fun martial-arts punchline." },
      { performer: "Spitz Semis", theme: "Messi Free Kick", bar: "Three shots, knock his body out of the box with a free kick from Messi's race.", explanation: "Sharp football scheme." },
      { performer: "Spitz Semis", theme: "Betty Boop", bar: "Your sis look like Betty Boop with a big dick in her poop chute.", explanation: "Cheeky cartoon rhyme pocket." },
      { performer: "Spitz Semis", theme: "Terry Crews", bar: "I'll turn you to a vegetable when weapons droop — it's like torture with Norbert and Terry Crews.", explanation: "Unexpected pop-culture reference." },
      { performer: "Spitz Semis", theme: "Graham Norton", bar: "You'd like to take a portion from Graham Norton.", explanation: "Quick playful wordplay." },
      { performer: "Spitz Semis", theme: "Space Jam", bar: "You're just playing yourself like Bill Murray in Space Jam and Zombieland.", explanation: "Clean 90s movie nod." },
      { performer: "Spitz Semis", theme: "1980s Arnold", bar: "Hell should be delivered when his erection gets bigger thinking of 1980s Arnold Schwarzenegger.", explanation: "Funny Round 2 roast." },
      { performer: "Spitz Semis", theme: "Smeagol the Troll", bar: "You look like Smeagol the Troll if you lived on the dole.", explanation: "Brutal visual roast." },
      { performer: "Spitz Semis", theme: "Benson & Hedges", bar: "I'll put this fag in a box — Benson and Hedges.", explanation: "Sharp British wordplay." },
      { performer: "Spitz Semis", theme: "Taylor Swift", bar: "Then all you do is shake it off like Taylor Swift.", explanation: "Catchy pop-culture punchline." },
      { performer: "Spitz Semis", theme: "Chinese Chip Shop", bar: "I'm about to batter this pussy like a Chinese chip shop.", explanation: "Crowd-pleasing UK punchline." },
      { performer: "Spitz Semis", theme: "Mum Phone Call Skit", bar: "I said Two-Can — she replied 'two cans of what?'... Dialect's battle is going to be way better anyway.", explanation: "Funny Round 3 comedy skit." },
      { performer: "Two-Can", theme: "Jazz Hands", bar: "He's all about that clickety-clickety bang bang — and I'm all about that clickety-clickety jazz hands.", explanation: "All-time Clash Money quotable." },
      { performer: "Two-Can", theme: "Dwayne Johnson", bar: "You're the Rock to Dwayne Johnson paving his old image over — still the same guy in the poster.", explanation: "Smart breakdown of Spitz's alias change." },
      { performer: "Two-Can", theme: "Piffy Cola", bar: "Does Piffy Cola sound like a rap name, or P Money endorsing a soft drink?", explanation: "Surgical roast of Spitz's alternate alias." },
      { performer: "Two-Can", theme: "Cock Joke Name", bar: "Spit Semis just projects erectile dysfunction... your name is literally a cock joke.", explanation: "Simple, devastating Round 1 closer." },
      { performer: "Two-Can", theme: "Make You Cry", bar: "Don't say you'll punch me in my face — if I took you back to my place tonight I would fucking make you cry.", explanation: "Sharp personal rebuttal flipping the gay-bar angle." },
      { performer: "Two-Can", theme: "Fossil Dinosaur", bar: "You're a fossil from a time before that I don't recognise at all.", explanation: "Clever Jump Off '07 critique." },
      { performer: "Two-Can", theme: "Jesus Comeback", bar: "Jesus coming back after three days was debated — trying to come back after 10 years is taking the piss.", explanation: "Brilliant veteran-comeback angle." },
      { performer: "Two-Can", theme: "15 Minutes Sober", bar: "Most get drunk on power in their fifteen minutes — you spent yours sober.", explanation: "Cold closing line to Round 2." },
      { performer: "Two-Can", theme: "So Washed Up", bar: "You're so washed up, members keep trying to grab you and lead you back to the ocean.", explanation: "Clever extended metaphor opening Round 3." },
      { performer: "Two-Can", theme: "Sailor Gangster Face", bar: "You're such a fiend for anime, I'm surprised you haven't changed your name to Sailor Gangster Face.", explanation: "Peak comedic writing." },
      { performer: "Two-Can", theme: "Pokemon on Netflix", bar: "When they added Pokemon on Netflix, you fucking wanked for days.", explanation: "Biggest laugh of Round 3." },
      { performer: "Two-Can", theme: "Tentacle Porn", bar: "You watch documentaries about octopus and think that shit is tentacle porn.", explanation: "Outrageous escalation in his anime round." },
      { performer: "Two-Can", theme: "Spoiler Alert", bar: "Posting motivational pics about your ex... spoiler alert, it wasn't you who ended it.", explanation: "Devastating final punchline." },
    ],
    oddMoments: [
      "Two-Can openly mocked himself mid-Round 2 asking 'why is this my shakiest round out of all three?' before dropping an all-time Round 3.",
    ],
    coolMoments: [
      "Two-Can's 'clickety-clickety jazz hands' and complete Round 3 anime/ex-girlfriend dismantling.",
    ],
    postBattleContext:
      "A breakout Clash Money classic for Two-Can that cemented his reputation as a sharp, fearless comedy writer.",
  },
  "ty-healy-vs-mac-sherry": {
    winner: "Ty Healy",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Ty Healy",
      summary:
        "Unjudged on tape at Clash Money Wolves. Ty Healy takes a clear LOTA verdict after turning an entertaining clash into a devastating Round 3 dismantling centered on Mac Sherry's tribute song for Tom.",
    },
    clashSummary:
      "A Clash Money Wolves co-main event pitting Nottingham vet Ty Healy against Mac Sherry. Mac Sherry delivered strong dark writing ('haunted house', 'Jack the Ripper', 'Maddie McCann') and funny bucket-hat / 'Heelys' flips. Ty Healy matched him laugh-for-laugh early ('Smells Like Teen Spirit', 'chip on your shoulder', 'forced multis family reenactment') before dropping one of the coldest Round 3 angles in Clash Money history — dissecting Mac Sherry's tribute song for his late friend Tom.",
    performanceAnalysis: [
      {
        performer: "Ty Healy",
        overview:
          "Charismatic, devastating, and razor-sharp. His Round 3 breakdown ('Jam Master Jay / Tom on a cloud') completely shifted the room's energy.",
        lyricalThemes: "Kurt Cobain/Nirvana, crying jokes, forced-multi family reenactment, and Tom's tribute song.",
        keyTechnicalHighlights: [
          { title: "Nirvana Double", description: "Links 'blow out my brain like Kurt Cobain' straight into 'smell like teen spirit'." },
          { title: "Tribute Song Angle", description: "Brutal Round 3 imagining Jam Master Jay playing the tribute song for Tom in heaven." },
        ],
      },
      {
        performer: "Mac Sherry",
        overview:
          "Solid punchlines and committed horrorcore energy in Round 2, though admitting he barely prepped in Round 1 left him slightly behind.",
        lyricalThemes: "Ty's name/Heelys, bucket hats, Theo texts, and dark horrorcore multis.",
        keyTechnicalHighlights: [
          { title: "Haunted House Multis", description: "Smooth horrorcore opening pocket in Round 2." },
        ],
      },
    ],
    notableBars: [
      { performer: "Mac Sherry", theme: "No Ticket", bar: "Thank you so much, mate, honestly — for being the reason I didn't have to pay for a ticket.", explanation: "Funny Round 1 opener shrugging off the matchup." },
      { performer: "Mac Sherry", theme: "Thursday Night", bar: "I literally started writing this shit on Thursday night.", explanation: "Blunt admission of light prep." },
      { performer: "Mac Sherry", theme: "Heelys", bar: "Look guys, my heels have wheels — see Ty in the street as he literally rolls with his boys.", explanation: "Clean Round 2 name-flip." },
      { performer: "Mac Sherry", theme: "Bucket Hat", bar: "My fucking nan wears that shit when she goes to the beach.", explanation: "Playful wardrobe jab." },
      { performer: "Mac Sherry", theme: "Theo Line", bar: "If your little brother Theo texts you in this battle, tell him I personally said he is a cunt.", explanation: "Hilarious callback to Ty's prior battle." },
      { performer: "Mac Sherry", theme: "Haunted House", bar: "I'm more warped than a haunted house of creaking floorboards.", explanation: "Strong dark Round 2 opener." },
      { performer: "Mac Sherry", theme: "Margaret Thatcher", bar: "Grave digging carcass snatcher — piss on your corpse and slow dance with Margaret Thatcher.", explanation: "Wild horrorcore imagery." },
      { performer: "Mac Sherry", theme: "Toothpick vs Giant Sword", bar: "Your bars are a toothpick of mine, of course — like a giant sword.", explanation: "Sharp multi-syllabic pocket." },
      { performer: "Mac Sherry", theme: "Maddie McCann", bar: "Looked over the seat — I just confused Maddie McCann.", explanation: "Shock-comedy line." },
      { performer: "Mac Sherry", theme: "Pete Cashmore", bar: "Your mother might beat that whore — pull her out the ring, referee has to count down Pete Cashmore.", explanation: "Playful host-name closer." },
      { performer: "Ty Healy", theme: "Ninja Turtles", bar: "Don't you think his Air Force Ones are like fucked up Ninja Turtles?", explanation: "Fast opening trainer roast." },
      { performer: "Ty Healy", theme: "Smells Like Teen Spirit", bar: "Looks like a confused college student who's been drinking — that's Nirvana again, you smell like teen spirit.", explanation: "Slick back-to-back Nirvana pun." },
      { performer: "Ty Healy", theme: "1.5 Eyebrow", bar: "You've got like 1.5 of an eyebrow.", explanation: "Short visual laugh." },
      { performer: "Ty Healy", theme: "Chip on Your Shoulder", bar: "Boil on the back of your neck looks like a cookie — I guess you've got a chip on your shoulder.", explanation: "Clever visual punchline." },
      { performer: "Ty Healy", theme: "D12 Photoshop", bar: "The real reason I didn't accept your friend request is because he photoshopped himself in a picture of D12.", explanation: "Hilarious Round 2 reveal." },
      { performer: "Ty Healy", theme: "Minute Rice", bar: "Since he tried to go against the grain, I'll cook you early like minute rice.", explanation: "Crisp wordplay." },
      { performer: "Ty Healy", theme: "Forced Multis Skit", bar: "You do force multis so often, even your family gets involved.", explanation: "Hilarious Round 2 reenactment skit." },
      { performer: "Ty Healy", theme: "Sherry Brandy", bar: "Is your favourite drink Sherry Shandy or Sherry Brandy? Because the shape of the bottle comes in handy.", explanation: "Cheeky name-flip." },
      { performer: "Ty Healy", theme: "Jam Master Jay / Tom", bar: "If every tribute song got sent to heaven and Jam Master Jay was the DJ — Tom would be like 'fucking hell, Mac Sherry's back again'.", explanation: "One of the coldest Round 3 angles in Clash Money history." },
      { performer: "Ty Healy", theme: "Blue Lighting", bar: "You notice how the room got dimmed? You're a mysterious guy... this shit just looked dirt.", explanation: "Sharp freestyle closer closing out Wolves." },
    ],
    oddMoments: [
      "P-Solja literally walked away mid-Round 3 because Ty Healy's tribute-song angle was so devastating.",
    ],
    coolMoments: [
      "Ty Healy turning a partially freestyled Round 3 into a legendary Clash Money moment.",
    ],
    postBattleContext:
      "A signature Clash Money Wolves performance that cemented Ty Healy as the league's top threat.",
  },
  "ty-healy-vs-spitz-semis": {
    winner: "Ty Healy",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Ty Healy",
      summary:
        "Unjudged on tape at #AprilDuels. Ty Healy takes a clear LOTA edge with sharper angles ('Craig David / Bo' Selecta', 'Susan Boyle / X Factor', 'Darren Bay', 'Annie's Burger Shack / Five Guys') and a killer Round 3 closer mocking Spitz's trainers from Ty's own shop.",
    },
    clashSummary:
      "An electric #AprilDuels derby between Nottingham's first battle rapper Spitz Semis and hometown rising star Ty Healy. Spitz brought sharp schemes ('Anakin / Yoda', 'DC / Marvel', 'Turok', 'CCJ'), while Ty Healy counterpunched relentlessly — roasting Spitz's anime habits, pretending to text his little brother Theo, comparing his comeback to a dead wrestling return, and closing with an all-time retail-job closer about selling Spitz the deadest trainers in stock.",
    performanceAnalysis: [
      {
        performer: "Ty Healy",
        overview:
          "Razor-sharp, charismatic, and effortless. His card-trick opener, Theo running gag, and trainer-shop closer all popped the Nottingham room.",
        lyricalThemes: "2007/James Bond relevance, anime/Tekken, Susan Boyle, Darren Bay, and trainer-shop closer.",
        keyTechnicalHighlights: [
          { title: "Five Guys / Annie's", description: "Clever Nottingham food double: 'beef is stacked like Annie's Burger Shack — instead of one you're taking on Five Guys'." },
          { title: "Deadest Trainers Closer", description: "Unforgettable real-life closer: 'he came to my shop to buy the deadest trainers we stock'." },
        ],
      },
      {
        performer: "Spitz Semis",
        overview:
          "Respectable veteran showing with dense nerd-culture schemes ('Star Wars', 'Ben & Jerry's', 'DC vs Marvel', 'Thai food').",
        lyricalThemes: "Ty dye flips, Star Wars, Thai food, DC/Marvel, and veteran Jump Off roots.",
        keyTechnicalHighlights: [
          { title: "DC / Marvel Scheme", description: "Tight Round 2 run linking Flash, Batman, Darkseid, Doomsday, and Iron Man." },
        ],
      },
    ],
    notableBars: [
      { performer: "Spitz Semis", theme: "Ty Die", bar: "Take this prick to the top of a cliff and watch Ty die.", explanation: "Clean opening name-flip." },
      { performer: "Spitz Semis", theme: "Linkin Park", bar: "He dressed like he's part of Linkin Park, yet twice as dark as Kevin Hart.", explanation: "Funny Round 1 roast." },
      { performer: "Spitz Semis", theme: "9 to 5", bar: "Stretch wide like working hours — that pussy open from nine to five.", explanation: "Cheeky punchline." },
      { performer: "Spitz Semis", theme: "Bo' Selecta", bar: "I might look like Craig David — but you're the one with the jaw from Bo' Selecta.", explanation: "Instant rebuttal line." },
      { performer: "Spitz Semis", theme: "Thai Food", bar: "Put his noodle up in a box — that's Thai food.", explanation: "Catchy name-flip." },
      { performer: "Spitz Semis", theme: "Les Twins", bar: "Smacking without warning, having seen double — that's the Les Twins performance.", explanation: "Sharp dance/visual simile." },
      { performer: "Spitz Semis", theme: "CCJ", bar: "Seeing as you flop money, it's going to stay with you like a CCJ.", explanation: "Clever finance/league wordplay." },
      { performer: "Spitz Semis", theme: "DC / Marvel", bar: "They marvel at the bars I spread — that Iron Man will blaze into ashes, I earn man.", explanation: "Smooth superhero scheme." },
      { performer: "Spitz Semis", theme: "Bring It On", bar: "This is supposed to be a battle rap, not another male version of Bring It On.", explanation: "Funny crowd-singing jab." },
      { performer: "Ty Healy", theme: "2007 Legend", bar: "Supposedly a legend like James Bond — take that back to 2007.", explanation: "Sharp relevance check." },
      { performer: "Ty Healy", theme: "Backstroke", bar: "How does it feel to be in rap over 15 years, still wet behind the ears like swimming backstroke?", explanation: "Clever Round 1 simile." },
      { performer: "Ty Healy", theme: "Susan Boyle", bar: "I'm talking Susan Boyle... you was the best rapper, now you're an X Factor.", explanation: "Clever reality-TV wordplay." },
      { performer: "Ty Healy", theme: "Shadow Mixed Race", bar: "Such a pale face that if you went on holiday, your shadow would look mixed race.", explanation: "Hilarious Round 2 laugh." },
      { performer: "Ty Healy", theme: "Darren Bay", bar: "His real name is Darren Bay — that last name is relevant because you've been cutting away at bed for years.", explanation: "Cheeky name-flip." },
      { performer: "Ty Healy", theme: "Russian Nesting Doll", bar: "I don't know why you're so full of yourself like Russian nesting dolls.", explanation: "Slick simile." },
      { performer: "Ty Healy", theme: "Jeremy Clarkson / Top Gear", bar: "Will somebody please tell Jeremy Clarkson to stay off the top gear?", explanation: "Topical British pun." },
      { performer: "Ty Healy", theme: "Counted Out at 10", bar: "Just like wrestling — if you step out of the ring for 10, you get counted out.", explanation: "Clean comeback critique." },
      { performer: "Ty Healy", theme: "Five Guys", bar: "This beef is stacked like Annie's Burger Shack — instead of one you're taking on Five Guys.", explanation: "Brilliant Nottingham food flip." },
      { performer: "Ty Healy", theme: "Deadest Trainers Closer", bar: "He came into the shop that I work at to buy the deadest trainers we stock — he's wearing them right now.", explanation: "Show-stopping final punchline." },
    ],
    oddMoments: [
      "Ty Healy brought playing cards as visual aids for Round 1 and dropped them mid-scheme.",
    ],
    coolMoments: [
      "Ty Healy closing Round 3 by roasting the exact trainers Spitz bought from his own shop.",
    ],
    postBattleContext:
      "A standout #AprilDuels clash between two eras of Nottingham battle rap.",
  },
  "ty-healy-vs-unanymous": {
    winner: "Ty Healy",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Ty Healy",
      summary:
        "Unjudged no-time-limit freestyle battle. Ty Healy takes a clear LOTA verdict, out-freestyling a visibly drunk Unanymous with cleaner punches ('Flora Butter', 'Noah's Ark', 'Alton Towers', 'gay teeth', 'double L bra size').",
    },
    clashSummary:
      "A wild, no-time-limit main event pitting hometown vet Ty Healy against Don't Flop mainstay Unanymous. Both went strictly off the top for long, rambly stretches. Unanymous had plenty of laughs ('Ric Flair', 'Rikishi', 'Baraka with blades'), but admitted mid-Round 2 he was wasted — opening the door for Ty Healy to dominate Round 3 with crisp improvised punches ('Flora Butter', 'Alton Towers', 'double L bra size', 'gay teeth').",
    performanceAnalysis: [
      {
        performer: "Ty Healy",
        overview:
          "Remarkably sharp off the top even late into a marathon freestyle. Landed cleaner setups and controlled the crowd better.",
        lyricalThemes: "Unanymous's trainers/weight, Flora Butter, Noah's Ark, Alton Towers, and gay teeth.",
        keyTechnicalHighlights: [
          { title: "Flora / Roast / Bingo", description: "Hilarious improvised Round 3 run stacking butter, Sunday roast, and bingo wings." },
        ],
      },
      {
        performer: "Unanymous",
        overview:
          "Game, chaotic, and funny in bursts ('Eddie Gordo', 'Ric Flair', 'Rikishi'), though heavy drinking slowed him down in Rounds 2–3.",
        lyricalThemes: "Tekken/UFC, Rick Ross lookalike, mum jokes, and Plymouth banter.",
        keyTechnicalHighlights: [
          { title: "Rikishi / 2D to 3D", description: "Self-aware absurd laugh: 'even if she was 2D, she'd be 3D'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Unanymous", theme: "Quantum Physics", bar: "It's Tommy Joe, Tommy Willis — I'm a master at quantum physics.", explanation: "Playful early freestyle boast." },
      { performer: "Unanymous", theme: "Rick Ross CO", bar: "Your beard so short, you look like Rick Ross when he was a correctional officer.", explanation: "Funny spontaneous visual." },
      { performer: "Unanymous", theme: "New Jet Li", bar: "I'm a fat cunt, but I know martial arts — I'm the new Jet Li.", explanation: "Classic self-aware freestyle line." },
      { performer: "Unanymous", theme: "Ric Flair", bar: "I'm Ric Flair — whoo! Put you in the figure four, G.", explanation: "Classic high-energy freestyle line." },
      { performer: "Unanymous", theme: "Shuffle T", bar: "I'll come through and start spitting posh raps like Shuffle T.", explanation: "Fun Don't Flop nod." },
      { performer: "Unanymous", theme: "High Knee / Tai Chi", bar: "You might need an IV after you fight me — throw a high knee like I practice Tai Chi.", explanation: "Clean spontaneous name-flip." },
      { performer: "Unanymous", theme: "Catfish Sandwich", bar: "She made me a vagina-flavoured sandwich — tasted like catfish.", explanation: "Wild Round 2 shock joke." },
      { performer: "Unanymous", theme: "2D to 3D", bar: "She look like Rikishi — even if she was 2D, she'd be 3D.", explanation: "Quick crowd laugh." },
      { performer: "Unanymous", theme: "Scorpion / Baraka", bar: "I'm Baraka with blades... Scorpion, might tell him get over here.", explanation: "Solid Mortal Kombat pocket." },
      { performer: "Ty Healy", theme: "Family Plot", bar: "How about we take this guy to the grave and we'll call it the family plot?", explanation: "Sharp Round 1 closer referencing JM." },
      { performer: "Ty Healy", theme: "Stepping Stones", bar: "Leave the head alone because the head will float — that's what I'll use as stepping stones.", explanation: "Gritty improvised visual." },
      { performer: "Ty Healy", theme: "Dumpy Buddha", bar: "She told a guy called Unanymous and thought 'well, he looks like a dumpy Buddha'.", explanation: "Funny early crowd pop." },
      { performer: "Ty Healy", theme: "Nike Tick", bar: "Shut up before I punch you in the eye — you're gonna get the tick of approval like Nike.", explanation: "Clever spontaneous wordplay." },
      { performer: "Ty Healy", theme: "Virgin Internet", bar: "What's the similarity between your girl and your internet service? Virgin.", explanation: "Fast crowd-pleasing freestyle shot." },
      { performer: "Ty Healy", theme: "KitKat Chunky", bar: "If you were any KitKat, you'd be a Chunky.", explanation: "Simple, punchy laugh." },
      { performer: "Ty Healy", theme: "Destiny's Child", bar: "He said something about Destiny's Child — after tonight, he ain't gonna be no survivor.", explanation: "Smart spontaneous rebuttal." },
      { performer: "Ty Healy", theme: "Flora Butter", bar: "She's like Flora Butter because everybody can smother... his mum's always good for a roast.", explanation: "Top improvised sequence of Round 3." },
      { performer: "Ty Healy", theme: "Double L Bra Size", bar: "Have you ever heard that grime guy you booked for Wolves? Like his bra size, double L.", explanation: "Hilarious local callback." },
      { performer: "Ty Healy", theme: "Gay Teeth", bar: "Unlike his teeth, it's not straight — his teeth are so not straight, they're gay.", explanation: "Silly line that cracked up the whole room." },
    ],
    oddMoments: [
      "No time limits were used, and Unanymous openly admitted mid-battle: 'man's way too lit, man's wasted'.",
    ],
    coolMoments: [
      "Ty Healy out-freestyling a Don't Flop headliner in front of his hometown Nottingham crowd.",
    ],
    postBattleContext:
      "A chaotic, crowd-pleasing freestyle main event that boosted Ty Healy's Clash Money stock.",
  },
  "youthoracle-vs-ty-healy": {
    winner: "Youthoracle",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Youthoracle",
      summary:
        "Unjudged CEO-vs-veteran clash on Clash Money Main. In a razor-close heavyweight matchup, Youthoracle takes the narrow LOTA edge with cleaner written polish ('USC on footwear', 'Cedric Diggory', 'Chef from South Park', 'Public Enemy / Flavor Flav', 'time limits / Interstellar', 'coconut bounty').",
    },
    clashSummary:
      "A flagship Clash Money Main clash pitting league CEO Youthoracle (formerly Vandal) against Clash Money's busiest veteran Ty Healy. Ty brought raw passion and bold business critiques — calling out Youthoracle's late uploads, unpaid gigs, Tit-ed copyright risks, and drug taking — while Youthoracle fired back with surgical comedic polish, mocking Ty's USC footwear job, his over-time rambling, his 'Green Rat' mixtape, and dropping a devastating Round 3 coconut/Boba Fett closer.",
    performanceAnalysis: [
      {
        performer: "Youthoracle",
        overview:
          "Polished, witty, and effortlessly in command of his own league's stage. Nearly every angle landed with clean punchline payoff.",
        lyricalThemes: "USC footwear job, unpaid Clash Money jokes, Chef from South Park, time-limit Interstellar roast, and Mark Henry/coconut closer.",
        keyTechnicalHighlights: [
          { title: "UFC / USC Flip", description: "Hilarious double meaning: 'he don't work at UFC, he works at USC on footwear'." },
          { title: "Interstellar Time Limits", description: "Sharp critique of Ty's notorious overtime rounds." },
        ],
      },
      {
        performer: "Ty Healy",
        overview:
          "Fiery, fearless, and personal — going straight at the CEO's business practices, late uploads, and former alias Vandal with zero filter.",
        lyricalThemes: "CEO business critiques, Tit-ed copyright scheme, Vandal/P. Diddy name change, and Jason Voorhees Round 3.",
        keyTechnicalHighlights: [
          { title: "Stone Cold vs Vince", description: "Clean framing: 'this is Stone Cold vs Vince McMahon, two middle fingers up to the boss'." },
          { title: "PowerPoint / Excel", description: "Smart business double: 'without me Clash Money wouldn't excel — word'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ty Healy", theme: "Opera Singer", bar: "Your career was like an opera singer — the crowd cheered when you left on a high note.", explanation: "Crisp Round 1 opener." },
      { performer: "Ty Healy", theme: "Adam Deacon", bar: "I feel like I'm speaking to a broke Adam Deacon — so then who's on the phone, Tyrone?", explanation: "Classic UK film reference." },
      { performer: "Ty Healy", theme: "Stone Cold vs Vince", bar: "This is Stone Cold vs Vince McMahon cause I'm putting two middle fingers up to the boss.", explanation: "Killer framing line." },
      { performer: "Ty Healy", theme: "P. Diddy / Puff", bar: "Just because you changed your name like P. Diddy, to me you're always gonna be known as Puff.", explanation: "Clean alias flip targeting Vandal." },
      { performer: "Ty Healy", theme: "Tit-Ed Copyright", bar: "They would sue you to the point you wouldn't be able to draw a pimple on a nipple.", explanation: "Sharp business critique of Youthoracle's side project." },
      { performer: "Ty Healy", theme: "Dust Cap", bar: "If you got the staff to give you the win, I'm gonna change my name to dust cap because Youth robbed me.", explanation: "Funny Round 2 freestyle line." },
      { performer: "Ty Healy", theme: "Bunsen Burner", bar: "Go back to the lab to make fire like Bunsen burners in a science class.", explanation: "Smooth freestyle pocket." },
      { performer: "Ty Healy", theme: "Job Centre Rent", bar: "You've been unemployed for so long, when you go to the job centre, you pay rent though.", explanation: "Big crowd laugh." },
      { performer: "Ty Healy", theme: "Footloose", bar: "Chopped his leg off, but I still kept a foot loose like Kevin Bacon.", explanation: "Clever horror-movie pun." },
      { performer: "Ty Healy", theme: "PowerPoint / Excel", bar: "I'm gonna give you the PowerPoint you heard — without me it wouldn't excel, word.", explanation: "Slick Microsoft Office triple." },
      { performer: "Youthoracle", theme: "Diabetes Flip", bar: "Ty Healy's got that extra thirst like diabetes.", explanation: "Quick playful name-flip." },
      { performer: "Youthoracle", theme: "UFC / USC", bar: "He don't work at UFC — he works at USC on footwear.", explanation: "Big crowd laugh." },
      { performer: "Youthoracle", theme: "Cedric Diggory", bar: "Take him out of the maze — Cedric Diggory.", explanation: "Clean Harry Potter Round 1 closer." },
      { performer: "Youthoracle", theme: "Chef from South Park", bar: "Ty's like Chef cause he holds wisdom — 'hello children'.", explanation: "Spot-on lookalike gag." },
      { performer: "Youthoracle", theme: "Liam Neeson / The Grey", bar: "You went to Wolves and got murked like Liam Neeson in The Grey.", explanation: "Sharp Round 2 callback." },
      { performer: "Youthoracle", theme: "Flavor Flav", bar: "Everyone thought jumping up on stage was brave — I just thought you gave a sexual favour to Flavor Flav.", explanation: "Hilarious Public Enemy angle." },
      { performer: "Youthoracle", theme: "Interstellar", bar: "This guy inhabits the stage and don't leave — time's irrelevant like Interstellar.", explanation: "Smart overtime critique." },
      { performer: "Youthoracle", theme: "Boba Fett", bar: "Call me Boba Fett because I'm a bounty hunter... coconut bounty.", explanation: "Sharp Round 3 wordplay closer." },
      { performer: "Youthoracle", theme: "Bow Tie Closer", bar: "You think we'll come out neck and neck, but it's no bow tie — we won't tie.", explanation: "Clean final punchline." },
    ],
    oddMoments: [
      "Ty Healy openly broke down the CEO's business practices, late uploads, and Tit-ed copyright risks directly to his face.",
    ],
    coolMoments: [
      "A genuinely high-level CEO vs flagship-veteran showdown between two friends.",
    ],
    postBattleContext:
      "A marquee Clash Money Main event defining the league's peak 2015 era.",
  },
  "zaim-vs-darius-mcfarlane": {
    winner: "Zaim",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Zaim",
      summary:
        "Unjudged on tape at #SST9. Zaim takes the LOTA edge with a sharp, tightly packed performance full of WWE ('Brock Lesnar / Roman Reigns / Seth Rollins'), Zayn Malik, and Inception wordplay.",
    },
    clashSummary:
      "A Clash Money #SST9 matchup pitting Zaim against spoken-word newcomer Darius McFarlane. Zaim delivered a fun, high-density written set packed with wrestling references, Inception dream-layer flips, and Chris Brown / Crunchie jokes, while Darius fought back with solid spoken-word/Undertaker bars in a short clash.",
    performanceAnalysis: [
      {
        performer: "Zaim",
        overview:
          "Polished, playful, and packed with pop-culture schemes. Balanced wrestling references with clever Inception metaphors smoothly.",
        lyricalThemes: "WWE roster flips, Zayn Malik/One Direction, Inception dream layers, and Chris Brown/Crunchie jokes.",
        keyTechnicalHighlights: [
          { title: "Zayn Malik", description: "Clean crew jab: 'you're like Zayn Malik with no One Direction'." },
          { title: "Inception Scheme", description: "Cleverly flips dream levels to mock Darius's chances of winning." },
        ],
      },
      {
        performer: "Darius McFarlane",
        overview:
          "Brief but composed spoken-word debutant response using Undertaker and grading flips.",
        lyricalThemes: "Undertaker/table wordplay and school grading.",
        keyTechnicalHighlights: [
          { title: "Undertaker / Table", description: "Clean rebuttal to Zaim's wrestling scheme." },
        ],
      },
    ],
    notableBars: [
      { performer: "Zaim", theme: "Extra Hand", bar: "You beating me, you're gonna need an extra hand for that — like you were handicapped.", explanation: "Clean Round 1 opener." },
      { performer: "Zaim", theme: "TLC Match", bar: "I can turn this place into a tables, chairs, and ladders match.", explanation: "High-energy WWE framing." },
      { performer: "Zaim", theme: "Brock Lesnar / Roman", bar: "Call me Brock Lesnar because I'll bring the pain — throw punches like I'm Roman Reigns.", explanation: "Fun WWE opening pocket." },
      { performer: "Zaim", theme: "Seth Rollins / Ryback", bar: "I'm like Ryback because when I kill a rapper I'm telling Luke to feed me more... never stomped on by Seth Rollins.", explanation: "Tight back-to-back wrestling references." },
      { performer: "Zaim", theme: "Primark", bar: "He's Primark — I'm the prime to kick out.", explanation: "Quick clothing-store jab." },
      { performer: "Zaim", theme: "Zayn Malik", bar: "You've got a crew hat and where's your crew? You're like Zayn Malik with no One Direction.", explanation: "Crisp pop-culture punch." },
      { performer: "Zaim", theme: "Televise It", bar: "Check in the folder, then try and see that you can televise it — brother, YouTube don't want you.", explanation: "Playful spoken-word roast." },
      { performer: "Zaim", theme: "Inception", bar: "Go through levels of a dream — top level is you beating me, below that is myself spanking you.", explanation: "Smart movie metaphor." },
      { performer: "Zaim", theme: "Terrible Chris Brown", bar: "With the way you dress and that hair colour, he looks like a terrible version of Chris Brown.", explanation: "Funny visual roast." },
      { performer: "Zaim", theme: "Milky Bar / Spectacle", bar: "You wear spectacles, but you're not much of a spectacle... reside inside the Milky Bar.", explanation: "Wordplay pocket in Round 2." },
      { performer: "Zaim", theme: "Recycling Ad", bar: "You're just that guy who advertises recycling on TV — realising you recycle yourself.", explanation: "Clever meta line." },
      { performer: "Zaim", theme: "Crunchie Hair", bar: "With that hair colour, you look like a Crunchie when you take a bite.", explanation: "Funny visual roast." },
      { performer: "Zaim", theme: "Shaman Guitar", bar: "If you do win, I'll get my boy Shaman to beat you — nah, that'd be a waste of a guitar.", explanation: "In-house Clash Money callback." },
      { performer: "Zaim", theme: "Scissor Kick", bar: "Come out of nowhere with a knock-you-out and finish you with a scissor kick.", explanation: "Clean closing WWE nod." },
      { performer: "Darius McFarlane", theme: "Silent in Round 1", bar: "When he was silent in the first round, he kind of sort of knew it in a battle.", explanation: "Direct callback pointing out Zaim's early stumble." },
      { performer: "Darius McFarlane", theme: "Semi-Final Flyer", bar: "The only one I could find with his name in it... then I saw him on that flyer so obviously he got to a semi-final.", explanation: "Dry, understated research jab." },
      { performer: "Darius McFarlane", theme: "Undertaker", bar: "You mentioned about wrestling — that's boring, because I'm the Undertaker.", explanation: "Neat wrestling rebuttal." },
      { performer: "Darius McFarlane", theme: "Spoken Word on the Table", bar: "Like the spoken word on the table — like the underline on your death words on the table.", explanation: "Playful wordplay flipping the table motif." },
      { performer: "Darius McFarlane", theme: "Dead Marks / F", bar: "I'll mark your work and give you dead marks — you're just an F, while I get A-stars.", explanation: "Crisp school-grading punchline." },
      { performer: "Darius McFarlane", theme: "Can Spit and Write", bar: "Not all the time, but brother I can spit and write — and I mentioned that second round so don't try that though.", explanation: "Confident closing note from his captured verse." },
    ],
    oddMoments: [
      "The transcript cuts off after a very short closing verse from Darius McFarlane.",
    ],
    coolMoments: [
      "Zaim's unapologetically fun WWE scheme and Inception callback.",
    ],
    postBattleContext:
      "A solid #SST9 showcase as Zaim built momentum toward his Trial Tournament run.",
  },
  "zaim-vs-jm": {
    winner: "Zaim",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Zaim",
      summary:
        "Unjudged on tape. Zaim takes a clear LOTA verdict with cleaner structure, sharp personals ('barman's got bars', 'Ty doesn't even like your page'), and strong boxing/pop-culture flips ('Mayweather / Apollo Creed', 'Half-Life sequel', 'Dwarven mountains').",
    },
    clashSummary:
      "A heated Clash Money Main clash pitting Zaim against intense freestyler JM. JM leaned into physical roasts ('Mr. Potato Head', 'Slim Rikishi', 'Dave Chappelle' energy) and long improvised stretches, while Zaim dismantled him systematically — exposing JM's overtime habits, pointing out that his own cousin Ty Healy hadn't liked his artist page, and dropping killer schemes ('Kingpin', 'Apollo Creed', 'Half-Life sequel', 'Dwarven mountains').",
    performanceAnalysis: [
      {
        performer: "Zaim",
        overview:
          "Calm, surgical, and completely prepared. Every round built cleanly with sharp angles and zero wasted words.",
        lyricalThemes: "Barman/Kingpin, Ty Healy page exposure, boxing/Apollo Creed, Half-Life, and Dragons.",
        keyTechnicalHighlights: [
          { title: "Ty's Page Like", description: "Devastating real-life angle: 'his own cousin Ty Healy doesn't even like his page'." },
          { title: "Half-Life Sequel", description: "Smart gaming punch: 'there won't be a sequel like Half-Life'." },
        ],
      },
      {
        performer: "JM",
        overview:
          "Game freestyle energy and funny visual jabs ('Mr. Potato Head', 'Snorlax'), though going overtime again gave Zaim easy ammo.",
        lyricalThemes: "Weight/Mr. Potato Head jokes, Snorlax, and freestyle bravado.",
        keyTechnicalHighlights: [
          { title: "Slim Rikishi", description: "Solid quick wrestling flip." },
        ],
      },
    ],
    notableBars: [
      { performer: "Zaim", theme: "Time Limits", bar: "Your last battle was like 30 minutes long and you spat for like 29.", explanation: "Funny Round 1 critique of JM's overtime rounds." },
      { performer: "Zaim", theme: "Verbalist", bar: "He went on Facebook and said 'I'm not a rapper, I'm a verbalist' — just shows how much of a nerd he is.", explanation: "Clean social-media roast." },
      { performer: "Zaim", theme: "Barman's Got Bars", bar: "So the barman's got bars — big boys taking over like Vincent D'Onofrio playing the Kingpin.", explanation: "Clean Daredevil/workplace punch." },
      { performer: "Zaim", theme: "Medusa's Head", bar: "I thought this would be Clash of the Titans, but I'm holding on Medusa's head while I cover my eyelids.", explanation: "Strong mythological Round 1 image." },
      { performer: "Zaim", theme: "Jean-Claude Van Damme", bar: "You might come heavy off the top like Rob Van Dam, but this is a bloodsport and I'm Jean-Claude Van Damme.", explanation: "Smooth double-Van-Damme flip." },
      { performer: "Zaim", theme: "Ty Doesn't Like Your Page", bar: "His own cousin Ty Healy doesn't even like his page.", explanation: "Huge crowd reaction personal angle." },
      { performer: "Zaim", theme: "Ambidextrous", bar: "I'm the puppeteer when I hit the string like a plectrum does — hit you just as hard with my left like I'm ambidextrous.", explanation: "Callback to JM's own slogan." },
      { performer: "Zaim", theme: "Apollo Creed", bar: "I came to kill a nigga with a punch as I land like that Russian did to Apollo Creed.", explanation: "Clean boxing scheme closer." },
      { performer: "Zaim", theme: "Delia Smith", bar: "You just talk a whole load of shit like Delia Smith at halftime.", explanation: "Classic British football laugh." },
      { performer: "Zaim", theme: "Half-Life Sequel", bar: "When the judges review after I beat you, there won't be a sequel like Half-Life.", explanation: "Classic gaming punchline." },
      { performer: "Zaim", theme: "Phone Out Closer", bar: "Even he will tell you this is how you battle without pulling your phone out.", explanation: "Crisp Round 3 closer." },
      { performer: "JM", theme: "Mr. Potato Head", bar: "Fuck Mr. Potato Head — looking like Flubber's face is stretched.", explanation: "Blunt visual opener." },
      { performer: "JM", theme: "Slim Rikishi", bar: "Slim Rikishi, I'm a major threat — stink face.", explanation: "Fun WWE reference." },
      { performer: "JM", theme: "Snorlax", bar: "Snorlax on board tracks — just turned 22, still getting smothered by Mother Goose.", explanation: "Playful freestyle punch." },
      { performer: "JM", theme: "Thames / Trent", bar: "You get picked up in the Thames, but you slip into Trent Bridge.", explanation: "Neat local geography flip." },
      { performer: "JM", theme: "Backstabbing Stomach", bar: "If I start digging and his backpack is in front of his stomach — is that still a backstabbing?", explanation: "Goofy freestyle fat joke." },
      { performer: "JM", theme: "Humanaphobe Pikachu", bar: "From our humanaphobe looking Pikachu.", explanation: "Wild off-the-top visual." },
      { performer: "JM", theme: "Thyme Seasoning", bar: "I'll say time like Mary, and thyme like I'm doing some seasoning for overtime.", explanation: "Clever closing wordplay." },
    ],
    oddMoments: [
      "Zaim's real-life reveal that JM's own cousin Ty Healy hadn't liked his artist page popped the room.",
    ],
    coolMoments: [
      "Zaim's Daredevil Kingpin and Half-Life sequel references.",
    ],
    postBattleContext:
      "A decisive written win for Zaim establishing him as a favourite in the Trial Tournament.",
  },
  "zaim-vs-ronnie": {
    winner: "Zaim",
    resultSource: "official",
    score: "2-1",
    judges: ["Double L", "Judge 2", "Conker B"],
    judgementSummary: {
      verdict: "Zaim 2-1",
      summary:
        "Official 2-1 split decision for Zaim in the Trial Tournament Semi-Final (Double L: Zaim; Judge 2: Ronnie; Conker B: 2-1 Zaim, giving R1 to Ronnie and R2–3 to Zaim). Judges praised Ronnie's entertainment value while awarding Zaim the win for variety and a killer Round 3.",
    },
    clashSummary:
      "A tense Trial Tournament Semi-Final pitting tournament favourite Zaim against fearless 15-year-old Ronnie. Ronnie brought relentless mum jokes and shock comedy to take Round 1 on Conker B's card, while Zaim rallied hard in Rounds 2 and 3 — turning Ronnie into 'Future C' (a carbon copy of Lunar C), dropping 'Jason Bourne', 'Mexico drug lord', and 'steam train' bars to edge the 2-1 split decision and reach the Final.",
    performanceAnalysis: [
      {
        performer: "Zaim",
        overview:
          "More polished and well-rounded. After a slightly slow start, he shifted gears in Rounds 2–3 and broke Ronnie down cleanly.",
        lyricalThemes: "Lunar C clone angle, Jason Bourne, Harrison Ford/storytelling, and Barnsley schoolboy jabs.",
        keyTechnicalHighlights: [
          { title: "Future C / Lunar C", description: "Dead-on Round 3 breakdown mocking Ronnie's carbon-copy style." },
          { title: "Metronome / Drug Lord", description: "Heavy closing multi-syllabic pocket." },
        ],
      },
      {
        performer: "Ronnie",
        overview:
          "Hilarious and fearless at 15 — won Judge 2 outright and Round 1 on Conker B's card before repeating similar mum-joke themes late.",
        lyricalThemes: "Zaim's weight/age, mum jokes, Blunt Ted strays, and Barnsley pride.",
        keyTechnicalHighlights: [
          { title: "Zipper Bust", description: "Quick fat joke: 'I'll bag him up — in fact I can't cause the zipper'd bust'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Zaim", theme: "Piss Tribute", bar: "Do you remember when you accidentally pissed your pants? I accidentally wet myself today as tribute.", explanation: "Funny self-deprecating Round 1 opener." },
      { performer: "Zaim", theme: "School Holiday", bar: "The only reason your dad brings you to these events is so he doesn't have to take you on a normal school holiday.", explanation: "Playful age-gap jab." },
      { performer: "Zaim", theme: "Achilles & Paris", bar: "Murdering you in front of your family like Achilles did to Paris.", explanation: "Sharp Trojan-war analogy." },
      { performer: "Zaim", theme: "Ray Liotta", bar: "I'm out here with some Goodfellas — you can call me Ray Liotta.", explanation: "Clean movie reference." },
      { performer: "Zaim", theme: "Child Abuse Rebuttal", bar: "If you did shag my mum, I'm sure she'd get done for child abuse.", explanation: "Instant Round 2 flip." },
      { performer: "Zaim", theme: "Oven Chip", bar: "Honestly, she resembles an oven chip — only reason I fucked her was for material.", explanation: "Funny storytelling punch." },
      { performer: "Zaim", theme: "Richard Branson", bar: "I can get darker than Marilyn Manson — make this virgin take flight like I'm Richard Branson.", explanation: "Crisp Virgin-airlines double." },
      { performer: "Zaim", theme: "Future C", bar: "It's Zaim versus Future C — a carbon copy of Lunar C... still searching for his identity like Jason Bourne.", explanation: "Killer Round 3 angle." },
      { performer: "Zaim", theme: "Drug Lord Escape", bar: "No way you're escaping this sentence like a drug lord managed in Mexico.", explanation: "Sharp El Chapo reference." },
      { performer: "Zaim", theme: "Steam Train", bar: "Fuck off back to Barnsley — I'm a steam train with Notts in my back.", explanation: "Crowd-pleasing hometown closer." },
      { performer: "Ronnie", theme: "Four-Eyed Asian", bar: "The level of my bars is forever raising — I can't believe I've got to battle this four-eyed Asian.", explanation: "Cheeky Round 1 opener." },
      { performer: "Ronnie", theme: "Town Bike", bar: "Your mom's known as the town bike — her flaps wide.", explanation: "Blunt classic comedy." },
      { performer: "Ronnie", theme: "Whitney Houston", bar: "I know your bird's got a drug addiction like Marilyn Monroe... bad on drugs like Whitney Houston.", explanation: "High-energy Round 1 rhyme pocket." },
      { performer: "Ronnie", theme: "Two Wins Going for Treble", bar: "I've got two wins now, I'm going for the treble.", explanation: "Confident Round 2 boast." },
      { performer: "Ronnie", theme: "Drainpipe Polo", bar: "Like trying to fit a drainpipe through a Polo.", explanation: "Hilarious simile." },
      { performer: "Ronnie", theme: "Zipper Bust", bar: "I'll bag him up — in fact I can't cause the zipper'd bust.", explanation: "Fast crowd laugh." },
      { performer: "Ronnie", theme: "Two Seats on a Bus", bar: "You pay a double price cause that arse takes two seats on a bus.", explanation: "Simple, punchy fat joke." },
      { performer: "Ronnie", theme: "Krept & Konan", bar: "Me versus him is like Benz and Tubz versus Krept and Konan.", explanation: "Funny UK-scene comparison." },
      { performer: "Ronnie", theme: "Miniature ISIS", bar: "Roaming up in his own little gang called the Miniature ISIS.", explanation: "Wild Round 3 shock line." },
    ],
    oddMoments: [
      "Conker B noted Ronnie's three rounds felt slightly 'copy and pasted', while Zaim switched gears to win Rounds 2 and 3.",
    ],
    coolMoments: [
      "15-year-old Ronnie earning one judge's vote in a fierce Trial Tournament Semi-Final.",
    ],
    postBattleContext:
      "Sent Zaim straight into the Trial Tournament Final against Tricksta (Trickyy).",
  },
  "zaim-vs-trickyy": {
    winner: "Zaim",
    resultSource: "official",
    score: "2-1",
    judges: ["Judge 1", "Judge 2", "Judge 3"],
    judgementSummary: {
      verdict: "Zaim 2-1 (Trial Tournament Final)",
      summary:
        "Official 2-1 split decision for Zaim to win the Clash Money Trial Tournament Final (earning a title shot against Ty Healy). Judges 1 and 2 gave it to Zaim for deeper punches, cleaner lyrics, and avoiding chokes, while Judge 3 picked Tricksta on comedy.",
    },
    clashSummary:
      "The grand final of the Clash Money Trial Tournament — started back in April — pitting Nottingham's Zaim against Tricksta (Trickyy) for a shot at the Clash Money Championship. Tricksta brought huge laughs ('Mr. Potato Head', 'Ramadan', 'explosive vest', 'pint-pulling fucktard'), but stumbled late in Round 3. Zaim stayed razor-sharp from start to finish — dropping a 'Germany 7-1 Brazil' simile, a Stormzy 'Not That Deep' remix, a Black Hippy / TDE scheme, and dismantling the entire Clash Money private chat — to capture the tournament crown 2-1.",
    performanceAnalysis: [
      {
        performer: "Zaim",
        overview:
          "Championship-level composure. Combined sharp structure, heavy punchlines, and zero chokes to claim the tournament trophy.",
        lyricalThemes: "9-to-5 Blunt Ted, Stormzy remix, Germany 7-1 Brazil, Clash Money chat callouts, and TDE/Black Hippy scheme.",
        keyTechnicalHighlights: [
          { title: "Germany 7-1 Brazil", description: "Instant pop: 'no matter how many times you hit a bar or strike late, there's no way you're pulling this back'." },
          { title: "Black Hippy / TDE Scheme", description: "Smoothly names Jay Rock, Ab-Soul, Kendrick Lamar, ScHoolboy Q, and Black Hippy." },
        ],
      },
      {
        performer: "Trickyy",
        overview:
          "Hilarious and crowd-pleasing through two rounds — winning Judge 3's card purely on laughs — before choking in Round 3.",
        lyricalThemes: "Fat/Ramadan roasts, Benefit Street, bartender jokes, and explosive-vest shock comedy.",
        keyTechnicalHighlights: [
          { title: "Grenade / Pint Out", description: "Cheeky Round 2 punchline: 'about to blow like a grenade with a pint out'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Zaim", theme: "Food Chain", bar: "You lost to Blunt Ted, Blunt Ted lost to JM, and JM lost to me — that means you're at the bottom of the food chain.", explanation: "Clean tournament-logic opener." },
      { performer: "Zaim", theme: "Poundland Membership", bar: "You've got a Poundland membership so you can afford your ketamine.", explanation: "Big early crowd laugh." },
      { performer: "Zaim", theme: "J.J. Okocha", bar: "Make more heads spin than J.J. Okocha.", explanation: "Smooth football nod." },
      { performer: "Zaim", theme: "Niki Lauda", bar: "These guys came to see me winning for you to crash and burn like Niki Lauda.", explanation: "Sharp F1 Round 1 closer." },
      { performer: "Zaim", theme: "Stormzy Remix", bar: "I did a little remix of Stormzy 'Not That Deep'... I'm in too deep.", explanation: "Creative crowd-pleasing angle." },
      { performer: "Zaim", theme: "White Boy / Black Lip", bar: "They'll start calling you a wigger when I leave white boy with a black lip.", explanation: "Hard-hitting punchline." },
      { performer: "Zaim", theme: "Paint on a Canvas", bar: "You barely scratch the surface while I paint pictures on a canvas.", explanation: "Clean writer contrast." },
      { performer: "Zaim", theme: "Germany 7-1 Brazil", bar: "This battle's like when Germany beat Brazil 7-1 last year — no way you're pulling this back.", explanation: "Elite football simile." },
      { performer: "Zaim", theme: "Andy Roddick / James Harden", bar: "Making a racket like Andy Roddick... shooting nothing but net like James Harden.", explanation: "Sharp sports double." },
      { performer: "Zaim", theme: "Black Hippy / TDE", bar: "Jay tried to rock... Ab-Soul... Kendrick Lamar, good kid in a mad city... ScHoolboy Q... Black Hippy.", explanation: "Cleanest rap-scheme run of the final." },
      { performer: "Trickyy", theme: "Ramadan", bar: "He even eats on Ramadan when he's supposed to be fasting, man.", explanation: "Fast opening laugh." },
      { performer: "Trickyy", theme: "Pulling Pints", bar: "Get your ass back where you should be — behind the bar, pulling pints.", explanation: "Solid bartender roast." },
      { performer: "Trickyy", theme: "Chicken & Chips", bar: "You need to chill back on the chicken and chips, so you're always gonna have bigger tits than your missus.", explanation: "Blunt comedy roast." },
      { performer: "Trickyy", theme: "Benefit Street Minaj", bar: "She turned up looking like Benefit Street's version of Nicki Minaj.", explanation: "Big crowd laugh." },
      { performer: "Trickyy", theme: "Explosive Vest", bar: "When he entered the building, did anybody check his chest? Could be strapped with an explosive vest.", explanation: "Dark shock-comedy angle." },
      { performer: "Trickyy", theme: "Pint-Pulling", bar: "You ain't a battle rapper, you're a pint-pulling fucktard.", explanation: "Punchy crowd line." },
      { performer: "Trickyy", theme: "Grenade Pin", bar: "About to blow like a grenade with a pin out.", explanation: "High-energy Round 2 closer." },
      { performer: "Trickyy", theme: "Quantity Over Quality", bar: "I think it should be me versus Ronnie honestly — Youth must be looking for quantity over quality.", explanation: "Sharp Round 3 jab before stumbling." },
    ],
    oddMoments: [
      "Tricksta choked late in Round 3, which Judge 2 directly cited as the deciding factor for Zaim.",
    ],
    coolMoments: [
      "Zaim winning the Clash Money Trial Tournament Final to earn a title shot against Ty Healy.",
    ],
    postBattleContext:
      "The crowning moment of the Clash Money Trial Tournament, booking Zaim vs Ty Healy for the title.",
  },
  "gremlin-vs-zed": {
    winner: "Gremlin",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Gremlin",
      summary:
        "Unjudged grime clash on tape. Gremlin takes the LOTA edge with cleaner grime flows, sharper delivery, and more memorable bars ('Dracula', 'burnt like cheese in the blunt', 'Jeremy Kyle', 'White Dee from Benefit Street').",
    },
    clashSummary:
      "A high-energy Clash Money Main grime clash between Gremlin and Zed. Both kept the pace rapid with classic Nottingham/140 reloads and aggressive street threats. Zed came hard with knife imagery and crowd hype, while Gremlin stayed cleaner on the mic and landed funnier punchlines ('Jeremy Kyle', 'White Dee from Benefit Street', 'cheese in the blunt') to edge the LOTA verdict.",
    performanceAnalysis: [
      {
        performer: "Gremlin",
        overview:
          "Consistent grime cadence and sharper punchlines across the clash, connecting smoothly with crowd-friendly references.",
        lyricalThemes: "Dracula/dark flows, Benefit Street, Jeremy Kyle, and street credibility.",
        keyTechnicalHighlights: [
          { title: "Cheese in the Blunt", description: "Relatable grime punch: 'you're gonna get burnt like cheese in the blunt'." },
        ],
      },
      {
        performer: "Zed",
        overview:
          "Aggressive and energetic with strong reload-style delivery, leaning heavily on shock bars and mum jokes.",
        lyricalThemes: "Knife imagery, family roasts, and high-octane 140 cadence.",
        keyTechnicalHighlights: [
          { title: "Knife / Death Threat", description: "Relentless high-energy opening reload verse." },
        ],
      },
    ],
    notableBars: [
      { performer: "Zed", theme: "Dangerous Threat", bar: "Told you before I'm a dangerous threat — now you wanna clash and you're facing your death.", explanation: "High-energy opening reload bar." },
      { performer: "Zed", theme: "Knife Through Your Eye", bar: "When you're trying to hide with your life's knife through your eye — if you wanna fight, then you're dying.", explanation: "Sharp grime reload pocket." },
      { performer: "Zed", theme: "Donkey Teeth", bar: "It's peak when your mom's got wonky knees and some donkey teeth.", explanation: "Blunt grime roast." },
      { performer: "Zed", theme: "Double D Tits", bar: "Your dad's got double D tits — don't try to hype on the beat, stop thinking you're sick.", explanation: "Quick crowd-pleasing bar." },
      { performer: "Zed", theme: "Bloods & Crips", bar: "Gonna be beef like the Bloods and the Crips — watch how I rip this shit into bits.", explanation: "Classic aggressive cadence." },
      { performer: "Zed", theme: "Superman Punch", bar: "Superman punch full of water with a flag.", explanation: "Fast mid-round pocket." },
      { performer: "Zed", theme: "Marmite / Megatron", bar: "Move fat like Megatron... beat me in a clash and I've never done.", explanation: "Aggressive grime energy." },
      { performer: "Zed", theme: "Gremlin Wannabe", bar: "Zed, just a Gremlin wannabe — and your mom's pum pum looked like Dobby.", explanation: "Fun name-flip shot." },
      { performer: "Gremlin", theme: "Hammer to Your Wrist", bar: "You can get that hammer to your wrist — straight back into his lip.", explanation: "Heavy opening grime delivery." },
      { performer: "Gremlin", theme: "Dracula", bar: "Naturally sick from the dark side like Dracula.", explanation: "Clean Round 1 delivery." },
      { performer: "Gremlin", theme: "Cheese in the Blunt", bar: "Now you're gonna get burnt like cheese in the blunt.", explanation: "Sharp crowd-pleasing grime line." },
      { performer: "Gremlin", theme: "Trained Vets", bar: "It's full of trained vets and you're never gonna slew this man — blow like bazookas.", explanation: "Commanding Round 2 cadence." },
      { performer: "Gremlin", theme: "Jeremy Kyle", bar: "Seen your magic somewhere — wait, it was on Jeremy Kyle.", explanation: "Classic UK TV roast." },
      { performer: "Gremlin", theme: "White Dee", bar: "You're looking like Dee from Benefit Street — twat, no teeth, pudding grass, no weed.", explanation: "Cleanest punchline run of the battle." },
      { performer: "Gremlin", theme: "Nike & Gucci", bar: "Your mum wears Nike and Gucci and grows some crops — your dad wears Uggs and leggings with sandals and socks.", explanation: "Hilarious Round 3 family roast." },
      { performer: "Gremlin", theme: "Skinny Like a Twig", bar: "Your skinny fam, you look like a twig — you can't try hype on the beat with me when I'm spitting this 360.", explanation: "Confident closing bar." },
    ],
    oddMoments: [
      "Unjudged on tape with heavy auto-caption gaps across both MCs' fast grime pockets.",
    ],
    coolMoments: [
      "Gremlin's 'Dee from Benefit Street' punchline run closing out the clash.",
    ],
    postBattleContext:
      "A lively grime outing on Clash Money Main showcasing Gremlin's punchy 140 style.",
  },
  "blunt-ted-vs-metaphor": {
    winner: "Blunt Ted",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Judge 2", "Judge 3"],
    judgementSummary: {
      verdict: "Blunt Ted 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Blunt Ted. All three judges noted Ted kept getting stronger on short notice while Metaphor choked through all three rounds.",
    },
    clashSummary:
      "A heated, personal Clash Money Trials rematch at Hockley Hustle where Blunt Ted swept Metaphor 3-0. Metaphor had genuine frustration — choking in all three rounds and blaming coming straight from work as a security officer — though he landed a few funny lines ('118 on speed dial', '34-year-old 8 Mile dream'). Blunt Ted was ruthless from start to finish, exposing Metaphor's Tesco security job, dropping his signature 'Metaphor / met a four' flip, and closing with a devastating Round 3 about the bailiffs, his late parents, and a 'penguin without the makeup' closer.",
    performanceAnalysis: [
      {
        performer: "Blunt Ted",
        overview:
          "Relentless, prepared, and lethal on short notice. Every round stacked crowd-pleasing roasts and sharp personal angles.",
        lyricalThemes: "Metaphor name-flip ('met a four'), Tesco security guard, bailiffs/£7.50 statement, and penguin nose closer.",
        keyTechnicalHighlights: [
          { title: "Met a Four", description: "Clever Round 1 wordplay dismantling his opponent's stage name." },
          { title: "Bailiffs / £7.50", description: "Hilarious Round 3 escalation turning debt collectors into a punchline." },
        ],
      },
      {
        performer: "Metaphor",
        overview:
          "Choked badly across all three rounds, openly admitting he came straight from work and couldn't recall his writtens.",
        lyricalThemes: "118 speed dial, Blunt Ted's KOTR appearance, 34-year-old 8 Mile dream, and being a working dad.",
        keyTechnicalHighlights: [
          { title: "Security Officer Correction", description: "Instant deadpan laugh: 'I'm not a security guard, I'm a security officer, you tosser'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Metaphor", theme: "Deep Throat Metaphor", bar: "I choked worse than an amateur porn star giving deep throats to two blokes — just using a metaphor.", explanation: "Self-deprecating Round 1 opener." },
      { performer: "Metaphor", theme: "118 Speed Dial", bar: "You're so dumb, you've got 1-1-8 on speed dial.", explanation: "Quick freestyle laugh." },
      { performer: "Metaphor", theme: "Sunglasses Inside", bar: "Wearing sunglasses inside makes you look a proper twat.", explanation: "Direct personal jab." },
      { performer: "Metaphor", theme: "8 Mile at 34", bar: "Mate, you're 33 and you only just started to live out your 8 Mile dream — alright, you're 34.", explanation: "Funny Round 2 age roast." },
      { performer: "Metaphor", theme: "Security Officer", bar: "For a start I'm not a security guard — I'm a security officer, you tosser.", explanation: "Deadpan crowd-pleasing rebuttal." },
      { performer: "Metaphor", theme: "Proper Dad", bar: "I haven't got the time because I'm looking after my kid — because I'm a proper dad.", explanation: "Honest Round 3 angle." },
      { performer: "Blunt Ted", theme: "KOTR vs McDonald's", bar: "I still got offered a battle at Ronald's, whilst you was trying to find change just to pay for your McDonald's.", explanation: "Clever double meaning on KOTR." },
      { performer: "Blunt Ted", theme: "Met a Four", bar: "If I was to rate your whore, I'd say that you'd met a four.", explanation: "Sharpest name-flip of the battle." },
      { performer: "Blunt Ted", theme: "Tesco Security", bar: "This piece of shit's a Tesco security guard — lurking down the aisles.", explanation: "Brutal Round 2 exposure angle." },
      { performer: "Blunt Ted", theme: "Media Business", bar: "It's your media business that never made a pound.", explanation: "Clean Round 2 closer." },
      { performer: "Blunt Ted", theme: "Bailiffs / £7.50", bar: "Tried to offer your missus as payment — only took £7.50 off the statement, works out at £3.75 per head.", explanation: "Hilarious Round 3 math punch." },
      { performer: "Blunt Ted", theme: "Slide Under a Door", bar: "So skinny you could lay on the ground and slide right under my door whilst laying on a dwarf.", explanation: "Wild callback to his Tricksta clash." },
      { performer: "Blunt Ted", theme: "Mind Vandal", bar: "When it comes to battling bro, I'm a mind vandal — you just gave me another angle.", explanation: "Savage rebuttal to Metaphor's inbox plea." },
      { performer: "Blunt Ted", theme: "Revision / Interrogation", bar: "I treat my revision like an interrogation.", explanation: "Clean Round 3 pen boast." },
      { performer: "Blunt Ted", theme: "Penguin Nose Closer", bar: "You look like a penguin without the makeup — your nose is so big you could fit a roller skate up.", explanation: "Crowd-pleasing visual closer." },
    ],
    oddMoments: [
      "Metaphor choked in all three rounds, openly blaming coming straight from his security shift.",
    ],
    coolMoments: [
      "Blunt Ted pulling off a dominant 3-0 on short notice, with judges praising his rapid improvement.",
    ],
    postBattleContext:
      "A clear 3-0 win for Blunt Ted cementing his growing confidence on Clash Money Trials.",
  },
  "anti-social-vs-benji-smedz": {
    winner: "Benji Smedz",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Judge 2", "Judge 3"],
    judgementSummary: {
      verdict: "Benji Smedz 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Benji Smedz. Judges credited Benji's consistency and complete rounds, while Anti Social admitted he drank too much waiting to go on and stumbled in Rounds 2 and 3.",
    },
    clashSummary:
      "A clash of styles on Clash Money Trials pitting Nottingham's Benji Smedz against Derby's Anti Social. Anti Social actually delivered some of the cleverest writing of the night — 'Cadbury's packaging plant / whisper', 'drop decibels', 'Guy Pearce in Memento' — but heavy drinking caused stumbles across Rounds 2 and 3. Benji Smedz kept it steady, funny, and consistent all three rounds ('Dappy's trampy older brother', 'Jeremy Kyle / grandma twist', 'kitchen porter / cob van on the A52') to sweep the judges 3-0.",
    performanceAnalysis: [
      {
        performer: "Benji Smedz",
        overview:
          "Consistent, crowd-friendly, and totally in control. Every round landed clean laughs and sharp Derby-vs-Nottingham banter.",
        lyricalThemes: "Dappy lookalike, Jeremy Kyle skit, uni degree jabs, and kitchen-porter cob van angle.",
        keyTechnicalHighlights: [
          { title: "Jeremy Kyle Twist", description: "Funny Round 1 narrative ending with 'out walks your grandma'." },
          { title: "Cob Van on A52", description: "Hilarious Round 3 career-projection roast." },
        ],
      },
      {
        performer: "Anti Social",
        overview:
          "Super creative pen game — arguably the best pure punches of the battle — but drinking too much before going on hurt his execution badly.",
        lyricalThemes: "Benji Smeds name-flip, album-coaster roast, volume/whisper scheme, and Guy Pearce in Memento.",
        keyTechnicalHighlights: [
          { title: "Cadbury's / Whisper Scheme", description: "Brilliant Round 2 pocket linking Cadbury's, instrumental album, and dropping decibels." },
          { title: "Memento Closer", description: "Sharp final bar: 'inked your own body like Guy Pearce in Memento'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Benji Smedz", theme: "Dappy's Brother", bar: "Look who turned up, looking like Dappy's trampy older brother.", explanation: "Fast opening visual laugh." },
      { performer: "Benji Smedz", theme: "CV Personal Interests", bar: "His personal interests are getting up at 12, watching daytime TV, and smoking a load of weed.", explanation: "Relatable Round 1 roast." },
      { performer: "Benji Smedz", theme: "Jeremy Kyle Skit", bar: "Please mum, tell me, are you really my mum? She says no — out walks your grandma.", explanation: "Crowd-pleasing Round 1 closer." },
      { performer: "Benji Smedz", theme: "Auntie C", bar: "Head fucked up — we're going to call him Auntie C now.", explanation: "Neat name-flip." },
      { performer: "Benji Smedz", theme: "Degree & Rent", bar: "Went and did a course that makes no sense — get a degree, can't even pay the rent.", explanation: "Sharp uni-student jab." },
      { performer: "Benji Smedz", theme: "Kitchen Porter", bar: "Head chef at 36 — guarantee the only place he'll get is a cob van on the A52.", explanation: "Hilarious Midlands career roast." },
      { performer: "Benji Smedz", theme: "Guy in a Mask", bar: "Award for worst battle I've ever seen — Anti Social versus some prick in a mask.", explanation: "Blunt Round 3 angle." },
      { performer: "Benji Smedz", theme: "Rhyme Draft", bar: "Look into this mind, I've got rhymes on draft — ideas on tap, my hype's on smash.", explanation: "Confident closing pocket." },
      { performer: "Anti Social", theme: "Mutton Dressed as Lamb", bar: "Closest I've come to shagging a sheep is your mum — realised she was mutton dressed as lamb.", explanation: "Instant Derby-rebuttal laugh." },
      { performer: "Anti Social", theme: "Co-Writer Credit", bar: "Benji Smeds — you owe your parents co-writer credit for your rap alias.", explanation: "Clean Round 1 name-flip." },
      { performer: "Anti Social", theme: "CD Coaster", bar: "Dopest thing on your album was my weed when I used it for rolling up a zoot.", explanation: "Sharp CD roast." },
      { performer: "Anti Social", theme: "Initials BS", bar: "It's all bullshit — now wouldn't your initials be BS?", explanation: "Smooth Round 1 closer." },
      { performer: "Anti Social", theme: "Cadbury's Whisper", bar: "Like you work at a Cadbury's packaging plant — the way you rap in a whisper.", explanation: "Cleverest punch of the entire battle." },
      { performer: "Anti Social", theme: "Drop Decibels", bar: "So quiet on a beat your mixtape plays like an instrumental album — you don't drop bars, you drop decibels.", explanation: "Elite continuation of the volume scheme." },
      { performer: "Anti Social", theme: "Bender / Futurama", bar: "Robotic delivery like Bender putting a shift in at Planet Express.", explanation: "Fun pop-culture simile." },
      { performer: "Anti Social", theme: "Memento Closer", bar: "We can all see that you've inked your own body like Guy Pearce in Memento.", explanation: "Slick Round 3 closing punchline." },
    ],
    oddMoments: [
      "Anti Social openly admitted mid-Round 2: 'the battle was too late, I've drank too much'.",
    ],
    coolMoments: [
      "Anti Social's Cadbury's / drop decibels / instrumental album scheme.",
      "Benji Smedz securing a clean 3-0 sweep with steady consistency.",
    ],
    postBattleContext:
      "A clean 3-0 Trials win for Benji Smedz proving reliability beats drunken brilliance on the Clash Money stage.",
  },
  "benji-smedz-vs-kwame-romd": {
    winner: "Benji Smedz",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Benji Smedz",
      summary:
        "Unjudged on tape at the Clash Money launch event (#REBELLION) — announced as an internet vote. Benji Smedz takes a clear LOTA verdict with sharper written angles ('YMCA personal trainer', 'plastic forks', 'Great Depression', 'donkey style from a nun').",
    },
    clashSummary:
      "A hybrid grime/acapella clash from the Clash Money launch event (#REBELLION) pitting Nottingham's Benji Smedz against Kwame (ROMD). After an energetic early grime exchange over beats, Benji Smedz pulled clear in the acapella portion with sharp Facebook-researched comedy ('YMCA fitness instructor', '£9.50 between three mates for a ten draw', 'drawer full of plastic forks', 'donkey style from a nun'). Kwame fought back with freestyle heart and energy ('shine bright like wedding rings', 'snapped like toothpicks'), keeping it lively to the end.",
    performanceAnalysis: [
      {
        performer: "Benji Smedz",
        overview:
          "Far more prepared on the written portion, turning Facebook research and skint jokes into nonstop crowd laughs.",
        lyricalThemes: "YMCA trainer, £9.50 ten draw, plastic forks, Great Depression, and donkey style from a nun.",
        keyTechnicalHighlights: [
          { title: "Plastic Forks / Depression", description: "Hilarious poverty exaggeration scheme in Round 2." },
          { title: "Donkey Style from a Nun", description: "Cheeky closer sealing the written round." },
        ],
      },
      {
        performer: "Kwame ROMD",
        overview:
          "Respectable freestyle energy and grime vibe, openly admitting he wasn't feeling the first beat but bouncing back with heart.",
        lyricalThemes: "Grime freestyling, wedding rings, toothpicks, and Sherwood/Nottingham pride.",
        keyTechnicalHighlights: [
          { title: "Sweet 16", description: "Playful grime flip mid-freestyle." },
        ],
      },
    ],
    notableBars: [
      { performer: "Benji Smedz", theme: "Mass Destruction", bar: "Someone claimed he's got rhymes of mass destruction — I'll smash him then lock him in my dungeon.", explanation: "Clean flip on ROMD's acronym." },
      { performer: "Benji Smedz", theme: "YMCA Instructor", bar: "Did a bit of research on Facebook — saw he was a personal fitness instructor with the YMCA.", explanation: "Funny early research angle." },
      { performer: "Benji Smedz", theme: "£9.50 Ten Draw", bar: "Me and two of my mates have only got £9.50 between us and we need to get a ten draw.", explanation: "Relatable UK stoner joke." },
      { performer: "Benji Smedz", theme: "Plastic Forks", bar: "Goes from his kitchen drawer, but it's full of plastic forks.", explanation: "Simple, funny broke roast." },
      { performer: "Benji Smedz", theme: "Great Depression", bar: "You are worse off now than people were in 1939 in the Great Depression.", explanation: "Escalation of his broke scheme." },
      { performer: "Benji Smedz", theme: "Plan B Actor", bar: "You need to go to Plan B — quit the music and go do some acting.", explanation: "Clean UK music nod." },
      { performer: "Benji Smedz", theme: "Sherwood", bar: "Acts like he's from the hood, but he knocks about in Sherwood.", explanation: "Local Nottingham banter." },
      { performer: "Benji Smedz", theme: "Donkey Style from a Nun", bar: "You winning this battle — you've got more chance of getting donkey style from a nun.", explanation: "Classic crowd-pleasing closer." },
      { performer: "Kwame ROMD", theme: "Not Feeling the Beat", bar: "The beat — I'm not really feeling the beat, being totally honest, but fuck it, we'll run it.", explanation: "Honest early grime moment." },
      { performer: "Kwame ROMD", theme: "Crack Pipe", bar: "You looking so slim, like you're on that crack pipe.", explanation: "Quick freestyle shot." },
      { performer: "Kwame ROMD", theme: "Wedding Rings", bar: "Me on the stage right now, I'm the best thing — I shine bright like wedding rings.", explanation: "Smooth freestyle line." },
      { performer: "Kwame ROMD", theme: "Snapped Like Toothpicks", bar: "You get snapped like toothpicks.", explanation: "Simple direct threat." },
      { performer: "Kwame ROMD", theme: "Sweet 16", bar: "If I say one-six, that's a sweet 16.", explanation: "Playful grime punchline." },
      { performer: "Kwame ROMD", theme: "Stallion", bar: "Right now I'm like Clash Money — I'm like a horse, I'm a stallion.", explanation: "Energetic closing freestyle." },
    ],
    oddMoments: [
      "Hosted as an internet-vote battle rather than judged live on the day at #REBELLION.",
    ],
    coolMoments: [
      "Benji Smedz turning Facebook research into a polished, hilarious acapella verse.",
    ],
    postBattleContext:
      "An early Clash Money launch-event showcase putting Benji Smedz firmly on the Trials map.",
  },
  "benz-vs-deco": {
    winner: "Deco",
    resultSource: "official",
    judgementSummary: {
      verdict: "Deco",
      summary:
        "Unanimous official judges' win for Deco. All three judges noted both MCs relied on reading from their phones, but Deco had the only phone-free round, stayed on time, and brought better flows and slightly sharper bars.",
    },
    clashSummary:
      "A rough-around-the-edges Clash Money Trials grime clash pitting Nottingham's Deco against Derby's Benz. Both MCs leaned on their phones heavily — earning gentle lectures from the judges afterward — though Benz landed a few funny early jabs ('nose blocks sunlight', 'shaking like a phone on vibrate', '50 rascals') and Deco won cleanly with stronger grime flow, better timing, and the only phone-free round.",
    performanceAnalysis: [
      {
        performer: "Deco",
        overview:
          "Stronger grime cadence and timing across the clash. Delivered the only phone-free round, which immediately sealed the decision.",
        lyricalThemes: "Grime delivery, B-E-M-Z deathbed scheme, and X-Men wordplay.",
        keyTechnicalHighlights: [
          { title: "Phone-Free Round", description: "Judges explicitly credited Deco for having the only round off the phone." },
        ],
      },
      {
        performer: "Benz",
        overview:
          "Funny jokes early ('nose blocks sunlight', 'two watches'), openly admitting grime isn't his style.",
        lyricalThemes: "Deco's nose, nerves vs Tricksta, and chocolate-bar crime jokes.",
        keyTechnicalHighlights: [
          { title: "Phone on Vibrate", description: "Quick laugh mocking Deco's nerves in his previous clash." },
        ],
      },
    ],
    notableBars: [
      { performer: "Benz", theme: "Block Out Sunlight", bar: "When you're in your mum's car, you have to look right just to block out the sunlight.", explanation: "Funny opening nose roast." },
      { performer: "Benz", theme: "Phone on Vibrate", bar: "When he clashed Tricksta, he was shaking like when a phone's on vibrate.", explanation: "Sharp callback." },
      { performer: "Benz", theme: "Two Watches", bar: "Even if I had two watches on my left and right, I still wouldn't have time for the pussy.", explanation: "Classic simple punchline." },
      { performer: "Benz", theme: "Local Shop Crime", bar: "The only crime you'll do is steal a chocolate bar from your local shop.", explanation: "Playful street-cred jab." },
      { performer: "Benz", theme: "Calvin Klein", bar: "I'll put you in boxes — nothing like Calvin Klein.", explanation: "Decent quick wordplay." },
      { performer: "Benz", theme: "Capsized", bar: "In the clash you'll be rolled over like you've been capsized.", explanation: "Solid Round 3 line." },
      { performer: "Deco", theme: "Intercept", bar: "Spit with the highest intellect — your bro got bars, intercept.", explanation: "Fast grime cadence pocket." },
      { performer: "Deco", theme: "Speech Impediment", bar: "Yeah I've got a speech impediment, but I've got bars over the river.", explanation: "Confident self-aware line." },
      { performer: "Deco", theme: "B-E-M-Z Deathbed", bar: "B-E-M-Z, made to the bed, you for your deathbed.", explanation: "Spell-out grime opener." },
      { performer: "Deco", theme: "X-Men", bar: "You're the death of the X-Men in the next bed.", explanation: "Grime wordplay pocket." },
      { performer: "Deco", theme: "One Minute Left", bar: "Always bringing flows cleanly to beat the time limit.", explanation: "Helped seal the judges' nod." },
    ],
    oddMoments: [
      "All three judges called out both MCs for reading lyrics off their phones during the clash.",
    ],
    coolMoments: [
      "Deco earning the unanimous nod for better grime flow and the only phone-free round.",
    ],
    postBattleContext:
      "A scrappy early Clash Money Trials win for Deco built on flow and timing.",
  },
  "benz-vs-tubz": {
    winner: "Tubz",
    resultSource: "official",
    judgementSummary: {
      verdict: "Tubz",
      summary:
        "Official judges' decision for Tubz. Judges called the clash pretty even through two rounds — praising Benz's 'Skype / lift a Mac' line — before unanimously giving Tubz the win on a standout Round 3.",
    },
    clashSummary:
      "A lively opening Clash Money Trials clash between two 15-year-olds: Derby's Benz and Sheffield/Nottingham rival Tubz. Benz came out firing with quick fat jokes ('Peter Griffin wannabe', 'Emile Heskey', 'Mr. Cheese'), while Tubz stayed sharp, playful, and closed strong in Round 3 ('fake Armani', 'bingo nan', 'Gangnam Style / JD') to take the official win.",
    performanceAnalysis: [
      {
        performer: "Tubz",
        overview:
          "Showed impressive composure at 15 — landing a memorable 'lift a Mac' punch and closing with the best round of the battle in Round 3.",
        lyricalThemes: "Snake/hisses riddle, Skype/lift a Mac, fake Armani, and bingo nan.",
        keyTechnicalHighlights: [
          { title: "Lift a Mac", description: "Judges singled out his Skype line as one of the best punches of the clash." },
          { title: "Round 3 Closer", description: "All judges agreed Tubz's Round 3 cleanly sealed the victory." },
        ],
      },
      {
        performer: "Benz",
        overview:
          "Energetic, witty 15-year-old debutant with fun visual roasts ('Peter Griffin', 'Emile Heskey', 'Mr. Cheese').",
        lyricalThemes: "Tubz's weight/glasses, McDonald's £1 menu, and Sloth from The Goonies.",
        keyTechnicalHighlights: [
          { title: "Mr. Cheese", description: "Playful Round 1 roast mocking recycled tunes." },
        ],
      },
    ],
    notableBars: [
      { performer: "Benz", theme: "Peter Griffin / Heskey", bar: "Who's this Peter Griffin wannabe — his mom looks like Emile Heskey.", explanation: "Funny dual lookalike opener." },
      { performer: "Benz", theme: "Specsavers", bar: "Before you went to Specsavers, did they tell you you got balls growing on your chin?", explanation: "Classic Peter Griffin callback." },
      { performer: "Benz", theme: "Mr. Cheese", bar: "This guy's name should be Mr. Cheese — doing the same tunes for two weeks, still not moulded yet.", explanation: "Clever Round 1 wordplay." },
      { performer: "Benz", theme: "Poor Bastards Menu", bar: "Looking through the poor bastards menu like 'where's the £1 burgers at?'", explanation: "Sharp McDonald's roast." },
      { performer: "Benz", theme: "Mercedes Benz", bar: "I'm gonna body Benz, but it ain't like no Mercedes car.", explanation: "Playful name-flip." },
      { performer: "Benz", theme: "Sloth from Goonies", bar: "Looks like Sloth from The Goonies.", explanation: "Classic visual jab." },
      { performer: "Tubz", theme: "Dog Throwing Frisbee", bar: "Thinking he could spin me — you have more chance than a dog throwing a frisbee.", explanation: "Cute Round 2 simile." },
      { performer: "Tubz", theme: "Ping-Pong", bar: "In this clash it's gonna be insults back and forth like ping-pong.", explanation: "Simple, catchy flow line." },
      { performer: "Tubz", theme: "Lift a Mac", bar: "When you're on Skype to your girlfriend — that's the only time you lift a Mac.", explanation: "Standout line praised directly by the judges." },
      { performer: "Tubz", theme: "Fake Armani", bar: "Look at the t-shirt — fake Armani, you weren't even nothing.", explanation: "In-room outfit roast." },
      { performer: "Tubz", theme: "Bingo Nan", bar: "Your nan gets bullied at bingo — when she wins, I'll just slap that tramp.", explanation: "Big Round 3 laugh." },
      { performer: "Tubz", theme: "Pen to the Pad", bar: "Put the pen to the pad, then you're gonna get fucked, my dude.", explanation: "Clean closer sealing the judges' nod." },
    ],
    oddMoments: [
      "Both competitors were just 15 years old, opening the entire Trials card with fearless energy.",
    ],
    coolMoments: [
      "Judges specifically praising Tubz's 'Skype / lift a Mac' double meaning.",
    ],
    postBattleContext:
      "An impressive early Trials win for Tubz in a fun 15-vs-15 opener.",
  },
  "blunt-ted-vs-grazza": {
    winner: "Grazza",
    resultSource: "official",
    judgementSummary: {
      verdict: "Grazza",
      summary:
        "Official unanimous judges' win for Grazza on consistency — even though judges hailed it as the best battle of the day and praised Blunt Ted as a super sharp writer, Ted drank too much waiting to go on and choked in Round 2.",
    },
    clashSummary:
      "Widely praised on tape as the best battle of the day, Blunt Ted vs Grazza delivered nonstop comedy, brutal angles, and memorable moments. Blunt Ted tore into Grazza's online Reverend certificate, Sports Direct gear, and a hilarious Facebook story about a black bloke wanting to play ping pong — before losing his Round 2 completely after waiting two hours and drinking too much. Grazza kept it sharp and consistent across all three rounds ('gangbanged by Crayola', 'goggles inside out', 'The Walking Dead / Terminus', 'Lil Wayne's record label') to take the win.",
    performanceAnalysis: [
      {
        performer: "Grazza",
        overview:
          "Consistent, razor-sharp, and creative across all three rounds. His Walking Dead scheme and 'Lil Wayne's record label' closer sealed the verdict.",
        lyricalThemes: "Reverend certificate, wonky eyes, The Walking Dead, Hot Fuzz, and Lil Wayne/Cash Money.",
        keyTechnicalHighlights: [
          { title: "Walking Dead / Terminus", description: "Slick multi-character scheme linking Rick Grimes, Daryl Dixon, and Terminus." },
          { title: "Lil Wayne's Record Label", description: "Killer closer: 'you just took an L from Clash Money like Lil Wayne's record label'." },
        ],
      },
      {
        performer: "Blunt Ted",
        overview:
          "Electric comedic writing — one judge literally called him 'the nicer rapper' — only undone by drinking too much during the two-hour wait before going on.",
        lyricalThemes: "Sports Direct, online Reverend certificate, Facebook ping-pong story, and Coolio joke.",
        keyTechnicalHighlights: [
          { title: "Ping-Pong Facebook Expose", description: "Hilarious real-life angle flipping Grazza's own Facebook post." },
          { title: "Coolio Closer", description: "Deadpan Round 3 laugh: 'told me his favourite artist was Coolio'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Blunt Ted", theme: "Sports Direct", bar: "You and Polish people are the only reason keeping Sports Direct in business.", explanation: "Huge early crowd laugh." },
      { performer: "Blunt Ted", theme: "Jeremy Clarkson", bar: "You look like you get dressed in the dark — fucking looks like Jeremy Clarkson.", explanation: "Classic UK comedy roast." },
      { performer: "Blunt Ted", theme: "Online Reverend", bar: "Put a status up saying he'd just become a reverend... 'plus now I can finally marry my sister'.", explanation: "Sharp Facebook research angle." },
      { performer: "Blunt Ted", theme: "Unwanted Babies", bar: "Like unwanted babies on church steps — because you're getting dropped here.", explanation: "Clean Round 1 closer." },
      { performer: "Blunt Ted", theme: "Ping-Pong Story", bar: "I went to London and seen this black bloke and started shaking... man just wanted a game of ping-pong.", explanation: "Unforgettable Facebook exposure angle." },
      { performer: "Blunt Ted", theme: "Coolio Closer", bar: "Told me he was into real old-school hip-hop — his favourite artist was Coolio.", explanation: "Hilarious deadpan closer." },
      { performer: "Grazza", theme: "Crayola Makeup", bar: "Wore so much makeup she looked like she'd been gangbanged by Crayola.", explanation: "Instant classic visual laugh." },
      { performer: "Grazza", theme: "Goggles Inside Out", bar: "When you go swimming you have to wear your goggles inside out.", explanation: "Brilliant wonky-eyes joke." },
      { performer: "Grazza", theme: "Eyes Going to the Shop", bar: "One eye's going to the shop, the other's coming back with a chain.", explanation: "Crowd-favourite follow-up." },
      { performer: "Grazza", theme: "Walking Dead / Terminus", bar: "Rick Grimes with a magnum, Daryl Dixon these sick rhymes... led you to the slaughter like Terminus.", explanation: "Tightest scheme of the clash." },
      { performer: "Grazza", theme: "Hot Fuzz", bar: "You look like the guy from Hot Fuzz that says 'yarp' a lot.", explanation: "Spot-on movie lookalike." },
      { performer: "Grazza", theme: "K-Swiss", bar: "Watch him change patterns like a pair of K-Swiss.", explanation: "Clever trainer flip." },
      { performer: "Grazza", theme: "Cash Money Closer", bar: "You just took an L from Clash Money like Lil Wayne's record label.", explanation: "Elite closing wordplay." },
    ],
    oddMoments: [
      "Blunt Ted revealed he waited two hours to go on and drank too much, causing his Round 2 choke.",
    ],
    coolMoments: [
      "Judges openly calling Blunt Ted vs Grazza the best battle of the day.",
      "Grazza's 'took an L from Clash Money like Lil Wayne's record label' closer.",
    ],
    postBattleContext:
      "A classic early Clash Money Trials standout that put both Grazza and Blunt Ted squarely on the fans' radar.",
  },
  "brodes-vs-ronnie": {
    winner: "Brodes",
    resultSource: "official",
    judgementSummary: {
      verdict: "Brodes",
      summary:
        "Unanimous official judges' win for Brodes in an unplanned freestyle battle after both MCs' original opponents ducked out. Judges praised both for stepping up on the spot, calling Brodes' Round 3 'pissy pants / Ribena' angle the hilarious deciding factor.",
    },
    clashSummary:
      "One of the most famous unplanned freestyle clashes in Clash Money Trials history. With both Brodes' and Ronnie's scheduled opponents no-showing on the day, the two stepped up strictly off the top. Ronnie came out swinging with rapid-fire mum jokes and cheeky insults, while Brodes countered with sharp in-room roasts ('Sergio Tacchini', 'Tommy Cooper', 'take off your hat like JK in Esco/Discarda') before sealing a legendary Round 3 victory roasting the wet/Ribena stain on Ronnie's joggers.",
    performanceAnalysis: [
      {
        performer: "Brodes",
        overview:
          "Fearless freestyle instincts and razor-sharp in-room observation. Spotting the Ribena stain on Ronnie's joggers created an instant all-time Clash Money moment.",
        lyricalThemes: "Sergio Tacchini/Benefit Street, mullet jokes, Lord of the Mics callback, and the infamous Ribena/piss-stain joggers.",
        keyTechnicalHighlights: [
          { title: "Pissy Pants / Ribena Angle", description: "Turned an accidental Ribena spill into an unforgettable Round 3 win." },
          { title: "LOTM Callback", description: "Quick freestyle nod: 'leave it like JK in Discarda — take off your hat, fam'." },
        ],
      },
      {
        performer: "Ronnie",
        overview:
          "Game, energetic, and funny stepping in on zero notice against a tougher older freestyler. Took the Ribena jokes in good stride.",
        lyricalThemes: "Mum jokes, Brodes' clothes/afro, and Leeds-accent banter.",
        keyTechnicalHighlights: [
          { title: "Cry Gravy", description: "Cheeky Round 1 freestyle rhyme: 'crazy how that fat slag can cry gravy'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ronnie", theme: "Cry Gravy", bar: "It's quite crazy how that fat slag can cry gravy.", explanation: "Funny spontaneous Round 1 laugh." },
      { performer: "Ronnie", theme: "Snap Like a Cig", bar: "You're as hard as a twig — easily bend and just snap like a cig.", explanation: "Quick freestyle roast." },
      { performer: "Ronnie", theme: "Vitali Klitschko", bar: "She whited them fist blowers, cut it like Vitali Klitschko.", explanation: "Playful boxing freestyle line." },
      { performer: "Ronnie", theme: "Afro & Size 10s", bar: "You're dead, you've got an Afro, you've got size ten feet.", explanation: "Simple in-room jab." },
      { performer: "Ronnie", theme: "Extra Chromosome", bar: "Just know that you're very lucky to have that extra chromosome.", explanation: "Blunt freestyle shot." },
      { performer: "Ronnie", theme: "Superdry / Youth's T-Shirt", bar: "You don't look like a roadman with that Superdry thing — head's in space like Youth's t-shirt.", explanation: "Smart in-room crowd observation." },
      { performer: "Ronnie", theme: "Leeds Accent", bar: "You can't come around here with that Leeds accent, bruv.", explanation: "Local Midlands banter." },
      { performer: "Ronnie", theme: "Yellowish Streaks", bar: "She's ginger-haired — she's got yellowish streaks.", explanation: "Cheeky Round 3 line." },
      { performer: "Brodes", theme: "Sergio Tacchini", bar: "I've never heard of Sergio Tacchini — look fresh off Benefit Street.", explanation: "Sharp opening wardrobe roast." },
      { performer: "Brodes", theme: "Tommy Cooper", bar: "Dying on stage but still getting laughs like Tommy Cooper.", explanation: "Classic British comedy flip." },
      { performer: "Brodes", theme: "LOTM Callback", bar: "Take off your hat now cause it's dead — leave it like JK in Discarda.", explanation: "Deep-cut Lord of the Mics reference." },
      { performer: "Brodes", theme: "Primark Two for One", bar: "T-shirt coming out the jumper like a dress — Asda Price, two for one, Primark, round one done.", explanation: "Crisp Round 1 closer." },
      { performer: "Brodes", theme: "Aquafresh", bar: "You can buy your tea for two above Aquafresh — I can smell your dead breath.", explanation: "Funny spontaneous rebuttal." },
      { performer: "Brodes", theme: "Ribena Joggers", bar: "Look at your joggers, you've got a piss stain — you tried to blame it on the Ribena.", explanation: "The iconic turning point of the battle." },
      { performer: "Brodes", theme: "Pissy Pants Slewed", bar: "You came to the clash and got your pissy pants slewed.", explanation: "The exact line the judges cited when awarding Brodes the win." },
      { performer: "Brodes", theme: "Mullet Closer", bar: "Get that Sergio Tacchini gone — and get them piss-stained trousers away from me, Don.", explanation: "Clean Round 3 freestyle closer." },
    ],
    oddMoments: [
      "Both MCs' original opponents no-showed on the day, turning this into a spontaneous freestyle showdown.",
      "The judges clarified post-battle that Ronnie's stain was actually Ribena — inspiring the running joke later referenced in Ronnie's battle against JM.",
    ],
    coolMoments: [
      "Brodes turning a random Ribena spill into one of Clash Money's most quotable freestyle wins.",
    ],
    postBattleContext:
      "Created lasting Clash Money lore — the 'Ribena / pissy pants' moment was referenced repeatedly in Ronnie's later battles.",
  },
  "brizzaling-vs-joshua-judson": {
    winner: "Brizzaling",
    resultSource: "official",
    score: "Split (1-1-1 on tape)",
    judgementSummary: {
      verdict: "Split Decision (Brizzaling Edge)",
      summary:
        "A super close spoken-word-tinged Clash Money #SST9 clash. Judge 1 picked Joshua Judson, Judge 2 couldn't separate them ('way too even'), and Judge 3 gave it to Brizzaling ('Bridie all the way — her delivery was sick'). Both read from phones by mutual agreement.",
    },
    clashSummary:
      "A clever, friendly Nottingham Clash Money Trials battle at #SST9 pitting spoken-word poet/LeftLion writer Brizzaling (Bridie Squires) against promoter Joshua Judson. Both agreed to read from their phones and delivered witty, sharp material — Josh teasing Bridie's constant rhyming and LeftLion reviews, Bridie firing back with sharp poet-style punches ('shut you down like a Tory would a hospital', 'penguin from Batman', 'UON shut the creative writing course down').",
    performanceAnalysis: [
      {
        performer: "Brizzaling",
        overview:
          "Fearless delivery and razor-sharp comedic punches. Judge 3 specifically singled out her delivery as the edge in a razor-close battle.",
        lyricalThemes: "Josh's glasses/hat, creative writing course, Cutlass Choice tobacco, and Tory/hospital politics.",
        keyTechnicalHighlights: [
          { title: "Tory / Hospital Closer", description: "Crowd-pleasing punchline: 'shut you down like a Tory would a hospital'." },
          { title: "Penguin from Batman", description: "Quick funny rebuttal shrugging off Josh's snapback threat." },
        ],
      },
      {
        performer: "Joshua Judson",
        overview:
          "Witty, structured, and packed with genuine real-life history — breaking down Bridie's name, open-mic hosting, and LeftLion reviews cleanly.",
        lyricalThemes: "Phone reading truce, Bridie Squires name breakdown, LeftLion reviews, and kryptonite/Superman.",
        keyTechnicalHighlights: [
          { title: "LeftLion / Left Lying", description: "Clever double closing his review angle." },
          { title: "Squires Name Breakdown", description: "Smart medieval/Irish name flip turning her surname into 'squires for Josh'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Joshua Judson", theme: "Phone Truce", bar: "I'm glad you agreed to read from our phones — memorising bars about you just isn't worth the brain space.", explanation: "Cheeky opening line setting the tone." },
      { performer: "Joshua Judson", theme: "Poems Are Mine", bar: "By the time I've changed the themes, structure, and lines — it could be argued the final poem is mine.", explanation: "Playful editing jab." },
      { performer: "Joshua Judson", theme: "Not Rhyming", bar: "The thought of not rhyming makes you jerk and twitch.", explanation: "Sharp poet-style critique." },
      { performer: "Joshua Judson", theme: "Squires for Josh", bar: "A squire is what a knight would have got — when I let you host my open mic, Bridie squires for Josh.", explanation: "Clever surname breakdown." },
      { performer: "Joshua Judson", theme: "Writing Reviews", bar: "Turns out that Bridie actually means someone who likes writing reviews — even now she's probably thinking of a review.", explanation: "Hilarious LeftLion angle." },
      { performer: "Joshua Judson", theme: "Kryptonite / Vegetable", bar: "You're no Superman... there's nothing left to drain, duck — there's no power left.", explanation: "Fun comic-book payoff." },
      { performer: "Joshua Judson", theme: "Left Lying", bar: "You've used all your truth in your review — so now you're left lying.", explanation: "Slick closer flipping LeftLion." },
      { performer: "Brizzaling", theme: "Glasses / Small Fry", bar: "Listen four eyes, I'll smack that hat off your head cause you're a small fry.", explanation: "Feisty Round 1 opener." },
      { performer: "Brizzaling", theme: "Decadent Verse", bar: "Your words need a nurse — I've ordered the hearse already, ducky, I'll be the undertaker.", explanation: "Punchy poetic delivery." },
      { performer: "Brizzaling", theme: "UON Creative Writing", bar: "You're the reason UON shut the creative writing course down.", explanation: "Clean local Nottingham uni roast." },
      { performer: "Brizzaling", theme: "Penguin from Batman", bar: "You said you'd slap off my snapback — really threatening from the Penguin from Batman.", explanation: "Big crowd laugh." },
      { performer: "Brizzaling", theme: "Cutlass Choice", bar: "You said I smoked wrong, mate — this is Cutlass Choice.", explanation: "Relatable rolling-tobacco rebuttal praised by Judge 1." },
      { performer: "Brizzaling", theme: "Tory Hospital", bar: "I will shut you down like a Tory would a hospital.", explanation: "Sharpest political punch of the battle." },
      { performer: "Brizzaling", theme: "Snake Charmer", bar: "You're a snake, but that's okay cause I'm a charmer — I'll steal your girl right from your arm.", explanation: "Confident closing note." },
    ],
    oddMoments: [
      "Both MCs mutually agreed ahead of time to read from their phones.",
      "Judge 2 refused to pick a winner, saying the battle was 'way too even'.",
    ],
    coolMoments: [
      "Brizzaling's 'shut you down like a Tory would a hospital' line.",
      "Joshua Judson's 'LeftLion / left lying' wordplay.",
    ],
    postBattleContext:
      "A charming, razor-close #SST9 Trials clash showcasing Nottingham's spoken-word crossover scene.",
  },
  "g-man-vs-benz": {
    winner: "G-Man",
    resultSource: "official",
    judgementSummary: {
      verdict: "G-Man",
      summary:
        "Unanimous official judges' win for G-Man. Judges noted chokes on both sides, but gave it clearly to G-Man for better delivery, confidence, and getting his bars out cleaner than Benz.",
    },
    clashSummary:
      "A scrappy Clash Money Trials battle pitting Nottingham's G-Man against Derby's Benz. Both stumbled in spots, with Benz landing a fun Shrek-family scheme and a sharp 'Bangkok' pun while G-Man stayed more confident and landed cleaner punches ('no phones / Tubz & Deco', 'use Tubz to call a taxi home', 'Asda rollback hairline') to take the unanimous judges' nod.",
    performanceAnalysis: [
      {
        performer: "G-Man",
        overview:
          "More confident and cleaner delivery across the clash — directly cited by all three judges as the difference maker.",
        lyricalThemes: "Phone-reading crew jabs (Tubz & Deco), Bugs Bunny lookalike, and McFly/rollback hairline.",
        keyTechnicalHighlights: [
          { title: "Phone / Taxi Flip", description: "Clever jab: 'I'll allow you to pull out your phone — use it to call a taxi home'." },
        ],
      },
      {
        performer: "Benz",
        overview:
          "Showed cheeky comedy early ('Shrek family', 'Bangkok'), but heavy nerves and chokes slowed him down.",
        lyricalThemes: "Shrek characters, Thailand/Bangkok, and Tesco/Asda rollback hairline.",
        keyTechnicalHighlights: [
          { title: "Shrek Family Scheme", description: "Fun opening run comparing G-Man's family to Puss in Boots, Donkey, and the Three Little Pigs." },
        ],
      },
    ],
    notableBars: [
      { performer: "G-Man", theme: "Tumbler", bar: "He said I'm going to get spun — nah fam, you're going to get spun like a tumbler.", explanation: "Quick opening flip." },
      { performer: "G-Man", theme: "No Phones Crew", bar: "It's all about no phones — your phone crew includes Tubz, you, and Deco.", explanation: "Sharp Clash Money scene jab." },
      { performer: "G-Man", theme: "Taxi Home", bar: "I'll allow you to pull out your phone — use it so you can call a taxi home.", explanation: "Clean Round 1 punch." },
      { performer: "G-Man", theme: "Bugs Bunny", bar: "This geezer looks a bit like Bugs Bunny.", explanation: "Playful visual roast." },
      { performer: "G-Man", theme: "Sand & Crabs", bar: "When he takes his girl to the beach, she puts sand in her fanny to make the crabs feel at home.", explanation: "Classic crude comedy line." },
      { performer: "G-Man", theme: "Miley Cyrus", bar: "This guy's girl looks like Miley Cyrus — got a slim ass, still got a virus.", explanation: "Simple quick jab." },
      { performer: "G-Man", theme: "Smart Price", bar: "If you want to fuck his hoe, she pays ten pound like Smart Price.", explanation: "Cheeky Round 3 line." },
      { performer: "G-Man", theme: "Wank Over McFly", bar: "When you're home alone, you cry and wank over McFly.", explanation: "Funny British pop-band jab." },
      { performer: "Benz", theme: "Shrek Characters", bar: "He's Puss in Boots, his girl's Donkey, and the kids are the Three Little Pigs.", explanation: "His best opening comedy stretch." },
      { performer: "Benz", theme: "Bangkok", bar: "Your favourite holiday destination is Thailand — because G-Man likes to bang cock.", explanation: "Classic simple pun." },
      { performer: "Benz", theme: "Shemale / Clothes", bar: "When his girl's at work, he dresses in her bras and thongs.", explanation: "Cheeky Round 1 shot." },
      { performer: "Benz", theme: "Rollback Hairline", bar: "Take off your cap — your hairline rolls back like Asda prices.", explanation: "Sharp closing jab (after mixing up Tesco/Asda/Morrisons)." },
    ],
    oddMoments: [
      "Benz fumbled the supermarket name mid-punchline ('Tesco... Asda... Morrisons rollback!').",
      "The judges jokingly referred to G-Man as 'the dog guy' after forgetting his name.",
    ],
    coolMoments: [
      "G-Man's 'use your phone to call a taxi home' line.",
    ],
    postBattleContext:
      "A unanimous early Clash Money Trials win for G-Man built on confidence and delivery.",
  },
  "blitz-vs-grim": {
    winner: "Grim",
    resultSource: "official",
    judgementSummary: {
      verdict: "Grim",
      summary:
        "Unanimous official judges' win for Grim. All three judges noted Blitz had solid flows, but praised Grim's delivery and flows as clearly superior ('the flows are mad').",
    },
    clashSummary:
      "A lively Clash Money Trials battle pitting Leicester's Grim against Nottingham's Blitz (Dog Squad). Blitz delivered respectable bars and a clever 'Hook / Peter Pan' closer, but stumbled early and leaned on generic threats. Grim dominated on flow, cadence, and sharp local angles ('Cassius Clay / Muhammad Ali', 'Phoenix Nights', 'Maccies / Nando's date') to earn a clean unanimous win.",
    performanceAnalysis: [
      {
        performer: "Grim",
        overview:
          "Silky cadence and effortless energy. Every judge immediately highlighted his flows as the clear deciding factor.",
        lyricalThemes: "Cassius Clay/boxing, Bolton/Phoenix Nights, and Maccies/Nando's first date.",
        keyTechnicalHighlights: [
          { title: "Maccies / Nando's Date", description: "Funny Round 3 storytelling punchline about a bad first date." },
          { title: "Flows", description: "Unanimously praised by all judges for superior rhythm and delivery." },
        ],
      },
      {
        performer: "Blitz",
        overview:
          "Good grime-leaning flows and solid punches late ('Genesis', 'Peter Pan / Hook'), just slightly less sharp than Grim.",
        lyricalThemes: "Five years in music, Genesis flow, and Peter Pan/Hook wordplay.",
        keyTechnicalHighlights: [
          { title: "Peter Pan Hook", description: "Clean closing line: 'mean with a hook like the enemy of Peter Pan'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Grim", theme: "Matchsticks", bar: "Get yourself some protein and get rid of those matchsticks.", explanation: "Playful Round 1 opener." },
      { performer: "Grim", theme: "Cassius Clay", bar: "Travelling all this way to get shown up on stage by Cassius Clay.", explanation: "Clean boxing confidence line." },
      { performer: "Grim", theme: "Borrowed Money", bar: "Borrowed money off your mum for the rave — when she asked for it back, you'd already blazed.", explanation: "Relatable stoner joke." },
      { performer: "Grim", theme: "Phoenix Nights", bar: "How can you say you're cold when you're from Bolton like Phoenix Nights?", explanation: "Sharp British TV roast." },
      { performer: "Grim", theme: "Stack Bars Like Baggies", bar: "I stack my bars like baggies from tens.", explanation: "Slick street simile." },
      { performer: "Grim", theme: "Maccies / Nando's Date", bar: "Took her Maccies on your first date — Nando's rice on the side of her plate.", explanation: "Funny Round 3 date roast." },
      { performer: "Blitz", theme: "Invisible", bar: "When the clash comes out, something will fade to gone — invisible.", explanation: "Smooth Round 1 pocket." },
      { performer: "Blitz", theme: "Genesis", bar: "My flow's gospel like Genesis — you'll be my next nemesis.", explanation: "Clean multi-syllabic line." },
      { performer: "Blitz", theme: "Only on Tuesdays", bar: "Might give you a bit of a hurt — but that's only on Tuesdays.", explanation: "Cheeky self-aware moment." },
      { performer: "Blitz", theme: "Tits Bigger Than Grim", bar: "Only thing grim about him is his tits are bigger than his missus.", explanation: "Simple Round 3 name-flip." },
      { performer: "Blitz", theme: "Peter Pan Hook", bar: "Mean with a hook like the enemy of Peter Pan.", explanation: "His best punchline of the battle." },
    ],
    oddMoments: [
      "Blitz briefly paused mid-Round 1 to reset his opening flow.",
    ],
    coolMoments: [
      "Every judge calling Grim's flows 'mad' post-battle.",
      "Blitz closing out strong with his Peter Pan / Captain Hook wordplay.",
    ],
    postBattleContext:
      "A crisp unanimous Trials win for Leicester's Grim.",
  },
  "jm-vs-benji-smedz": {
    winner: "JM",
    resultSource: "lota",
    judgementSummary: {
      verdict: "JM",
      summary:
        "Unjudged spontaneous freestyle battle after both MCs' original opponents no-showed. Benji Smedz openly conceded at the end ('you might have won this battle, bro'), and JM's sharper spontaneous punches and crowd control gave him the clear edge.",
    },
    clashSummary:
      "A spontaneous Clash Money Trials freestyle clash born out of no-shows, pairing Nottingham's JM against Benji Smedz. Both stepped up with zero prep and brought genuine energy — even pausing mid-battle when someone in the crowd fell over! JM dominated off the top with relentless intensity, 'PG Tips / Tetley' wordplay, and wild freestyle flips, earning props and a gracious concession from Benji Smedz at the finish.",
    performanceAnalysis: [
      {
        performer: "JM",
        overview:
          "Commanding freestyle instincts and huge stage energy. Turned a short-notice fill-in into a highlight reel of off-the-top punches.",
        lyricalThemes: "No-show opponents, posh vs Nottingham banter, PG Tips / Tetley, and Primark pride.",
        keyTechnicalHighlights: [
          { title: "PG Tips / Tetley", description: "Hilarious spontaneous flip on 'Benji Smeds, Smedley'." },
          { title: "Primark Pride", description: "Sharp rebuttal flipping Benji's Ralph Lauren flex back on him." },
        ],
      },
      {
        performer: "Benji Smedz",
        overview:
          "Genuinely game stepping up on two minutes' notice — gracious throughout, landing funny 'JM = joker man' and 'Ralph Lauren vs Primark' shots.",
        lyricalThemes: "Joker man flip, sunglasses inside, Ralph Lauren vs Primark, and honest props.",
        keyTechnicalHighlights: [
          { title: "Two Minutes' Notice", description: "Impressive composure for an unprepped spontaneous freestyle." },
        ],
      },
    ],
    notableBars: [
      { performer: "JM", theme: "No-Show Roll Call", bar: "Firstly, I'm supposed to battle CY — can anyone see CY? I was supposed to battle K-Error — he ain't here either.", explanation: "Funny opener setting up the fill-in battle." },
      { performer: "JM", theme: "Family Trick", bar: "With a green top on like Celtics, but for your Scotland — can't help it.", explanation: "Smooth freestyle pocket." },
      { performer: "JM", theme: "Posh No-Brains", bar: "With all that posh background, you didn't go to a good college to get some good knowledge.", explanation: "Clean Round 2 rebuttal." },
      { performer: "JM", theme: "PG Tips / Tetley", bar: "Benji Smeds, Smedley — leave it there, PG Tips, Tetley.", explanation: "Hilarious spontaneous crowd-pleaser." },
      { performer: "JM", theme: "Adopt / Godson", bar: "My son, fuck him like I'm Godson — Nas is my favourite rapper, after him it's just me.", explanation: "Confident freestyle flex." },
      { performer: "JM", theme: "Ralph Lauren Rebuttal", bar: "This is a Primark top — I'm glad I clocked it, and I work it thoroughly.", explanation: "Cool Round 3 rebuttal." },
      { performer: "JM", theme: "Second Best Proud", bar: "Say you was the second best in a two-man battle and say it proud.", explanation: "Sharp closing jab." },
      { performer: "Benji Smedz", theme: "Sunglasses Inside", bar: "About as stupid as some of these people wearing sunglasses inside.", explanation: "Cheeky Round 1 crowd joke." },
      { performer: "Benji Smedz", theme: "JM = Joker Man", bar: "Certify myself — JM, that stands for joker man.", explanation: "Clean spontaneous acronym flip." },
      { performer: "Benji Smedz", theme: "Two Minutes' Notice", bar: "I took this battle two minutes ago from Euphorical — I can freestyle all day.", explanation: "Honest crowd-warming line." },
      { performer: "Benji Smedz", theme: "Ralph Lauren vs Primark", bar: "I wear Ralph Lauren — this looks like it's from Primark.", explanation: "Simple wardrobe contrast." },
      { performer: "Benji Smedz", theme: "Concession Closer", bar: "I took this shit short notice — you might have won this battle, bro, next time I'll come with writtens.", explanation: "Classy closing line ending the clash." },
    ],
    oddMoments: [
      "Someone in the crowd literally fell over mid-Round 2, forcing a brief pause before they laughed it off and kept going.",
      "Both MCs stepped up on two minutes' notice after their original opponents ducked out.",
    ],
    coolMoments: [
      "JM's 'PG Tips / Tetley' spontaneous flip getting a huge reaction.",
      "Genuine mutual respect between both MCs after an all-freestyle battle.",
    ],
    postBattleContext:
      "An entertaining spontaneous fill-in that showed JM's natural off-the-top ability on Clash Money Trials.",
  },
  "jm-vs-grazza": {
    winner: "JM",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Judge 2", "Judge 3"],
    judgementSummary: {
      verdict: "JM 3-0",
      summary:
        "Unanimous 3-0 official judges' win for JM. All three judges noted Grazza had sick lines, but gave JM every round cleanly for bringing all three styles and consistent hot lines.",
    },
    clashSummary:
      "A heated Facebook grudge match on Clash Money Trials between Grazza and JM. Grazza came loaded with sharp, hilarious written punchlines ('Iggy Azalea in need of an inhaler', 'Jonathan Ross turned roadman', 'jet fuel can't melt steel beams', 'Cheerios mixtape', 'eBay DMs', 'Heelys / loop swoop and pull'). JM answered with ruthless energy, raw freestyles, and relentless intensity ('Family Guy homeless edition', 'blind date', 'R. Kelly', 'BET / BBC', 'bus station') to earn a clean 3-0 sweep from the judges.",
    performanceAnalysis: [
      {
        performer: "JM",
        overview:
          "Unstoppable energy and fearless versatility — judges specifically praised him for bringing all three styles consistently to sweep the cards 3-0.",
        lyricalThemes: "Cousin Ty Healy exposure, Family Guy lookalike, R. Kelly/Hennessy, BET/BBC, and bus-station closer.",
        keyTechnicalHighlights: [
          { title: "All Three Styles", description: "Judges credited his blend of intensity, freestyling, and punchlines." },
          { title: "R. Kelly / Hennessy", description: "Sharp Round 3 pocket closing on crowd energy." },
        ],
      },
      {
        performer: "Grazza",
        overview:
          "Packed with some of the funniest written lines on the card — judges praised him heavily even in defeat.",
        lyricalThemes: "JM's speech impediment (Iggy/Jonathan Ross), conspiracy theories, Cheerios mixtape, and Ty Healy's Heelys.",
        keyTechnicalHighlights: [
          { title: "Jonathan Ross Roadman", description: "Instant classic roast mocking JM's delivery." },
          { title: "Cheerios Mixtape", description: "Hilarious Round 2 imagery about hiding CDs inside cereal boxes." },
        ],
      },
    ],
    notableBars: [
      { performer: "Grazza", theme: "Iggy Azalea", bar: "You rap like Iggy Azalea in need of an inhaler.", explanation: "Sharp opening delivery roast." },
      { performer: "Grazza", theme: "Jonathan Ross Roadman", bar: "Your speech impediment makes you sound like Jonathan Ross turned roadman.", explanation: "Biggest laugh of Round 1." },
      { performer: "Grazza", theme: "Jet Fuel", bar: "Don't tell anyone I said anything — but 9/11 was a setup by Bush, jet fuel can't melt steel beams.", explanation: "Hilarious conspiracy-theorist parody." },
      { performer: "Grazza", theme: "Kylie Jenner Lips", bar: "You look like you sucked on that shot glass way too hard.", explanation: "Topical visual punch." },
      { performer: "Grazza", theme: "Cheerios Mixtape", bar: "Hiding his mixtape in packets of pasta and boxes of Cheerios.", explanation: "Classic funny exaggeration." },
      { performer: "Grazza", theme: "Conservative Party", bar: "In your last battle no one backed you, yet you still won — you're the Conservative Party.", explanation: "Smart political callback." },
      { performer: "Grazza", theme: "eBay DMs", bar: "So overprotective she had to slide into my DMs on eBay.", explanation: "Fresh social-media joke." },
      { performer: "Grazza", theme: "Loop Swoop & Pull", bar: "Lean back on Ty Healy to gain momentum... loop, swoop, and pull, that's how you tie Heelys.", explanation: "Clever Big Daddy / name-flip closer." },
      { performer: "JM", theme: "Train vs Coach", bar: "He said he caught the train — you caught the coach cause you're broke.", explanation: "Quick Round 1 rebuttal." },
      { performer: "JM", theme: "No Promotion", bar: "It comes natural to me — it's like lotion.", explanation: "Smooth freestyle line." },
      { performer: "JM", theme: "Jamie Oliver Bars", bar: "I was wearing glasses with Jamie Oliver bars — really in pen behind bars.", explanation: "Playful Round 2 wordplay." },
      { performer: "JM", theme: "Family Guy Homeless", bar: "Looking like Family Guy, homeless edition.", explanation: "Blunt Round 3 laugh." },
      { performer: "JM", theme: "R. Kelly / Hennessy", bar: "I take more shots than Hennessy and take a piss all over you like your name is R. Kelly.", explanation: "High-energy closing pocket." },
      { performer: "JM", theme: "BET / BBC", bar: "I use BET because you like the black jokes — Black Entertainment Television.", explanation: "Smart rebuttal flipping Grazza's race jokes." },
      { performer: "JM", theme: "Dehydration / Patient", bar: "You thought you had the patience — now you're just another patient.", explanation: "Clean closer sealing the 3-0." },
    ],
    oddMoments: [
      "Born out of heated Facebook group arguments between Grazza and JM.",
    ],
    coolMoments: [
      "Grazza's 'Jonathan Ross turned roadman' and 'Cheerios mixtape' lines earning huge props even in a 3-0 loss.",
    ],
    postBattleContext:
      "A statement 3-0 win for JM on Clash Money Trials.",
  },
  "shaman-vs-see-why": {
    winner: "CY",
    resultSource: "lota",
    judgementSummary: {
      verdict: "CY",
      summary:
        "Unjudged on tape. CY takes the LOTA verdict with cleaner consistency and sharper punches ('puppet on strings / fretting', 'bars on loan, no bursary', 'free haircut'), while Shaman stumbled in Rounds 1 and 3 despite landing a great 'Swamp Dons / Shrek' angle.",
    },
    clashSummary:
      "A Clash Money Trials battle pitting Nottingham's Shaman against CY (Cyril Cyrus). Shaman brought clever angles — math flips on CY's name, a hilarious Round 2 roasting 'Swamp Dons' as a Shrek tribute group, and 'busking' flips — but choked in both Round 1 and Round 3. CY stayed steadier and sharper, landing guitar puns, bursary wordplay, a Killers/Garden of Eden pocket, and a clean Round 3 closer mocking Shaman's 'freestyle / free haircut'.",
    performanceAnalysis: [
      {
        performer: "CY",
        overview:
          "Consistent, sharp, and composed across all three rounds. Exploited Shaman's guitar gimmick and stumbles cleanly.",
        lyricalThemes: "Guitar/fretting puns, student/bursary wordplay, Garden of Eden/Killers nods, and freestyle haircut flip.",
        keyTechnicalHighlights: [
          { title: "Guitar / Fretting Scheme", description: "Clever opening sequence: 'puppet on strings, out of tune, leave you fretting'." },
          { title: "Freestyle / Free Haircut", description: "Funny Round 3 closer: 'you think a freestyle is a free haircut — something you need'." },
        ],
      },
      {
        performer: "Shaman",
        overview:
          "Super creative angles — especially his Round 2 Shrek / Swamp Dons roast — but Round 1 and 3 memory lapses held him back.",
        lyricalThemes: "C & Y math equation, Billy Ray/Miley Cyrus, Swamp Dons / Shrek tribute group, and busking.",
        keyTechnicalHighlights: [
          { title: "Swamp Dons = Shrek", description: "Instant crowd laugh roasting CY's crew as a Shrek tribute group." },
        ],
      },
    ],
    notableBars: [
      { performer: "Shaman", theme: "Sea Life", bar: "I'm gonna drown him in the ocean — you can call that sea life.", explanation: "Quick opening name-flip." },
      { performer: "Shaman", theme: "Subtract C from Y", bar: "Let's apply and subtract C from Y so you won't be able to see Y.", explanation: "Clever math equation flip." },
      { performer: "Shaman", theme: "Billy Ray & Miley", bar: "When Billy Ray Cyrus and Miley Cyrus had inbred sex, you came out.", explanation: "Cheeky Round 2 opener." },
      { performer: "Shaman", theme: "Swamp Dons / Shrek", bar: "Your rap crew is called Swamp Dons — what is it, some sort of Shrek tribute group?", explanation: "Funniest angle of the battle." },
      { performer: "Shaman", theme: "Lord Farquaad", bar: "Acting like Shrek, but really sounding like Lord Farquaad.", explanation: "Great continuation of his Shrek scheme." },
      { performer: "Shaman", theme: "One Session of Busking", bar: "I'd make more money than all of your music in one session of busking.", explanation: "Sharp guitar-pride line." },
      { performer: "Shaman", theme: "Moist / Rusting", bar: "Your alter ego is so moist, very soon you're gonna start rusting.", explanation: "Playful jab." },
      { performer: "CY", theme: "Puppet / Fretting", bar: "You're a puppet on strings and clearly out of tune — ring your neck, leave you fretting.", explanation: "Clean guitar wordplay." },
      { performer: "CY", theme: "Poison Pen / Hazmat", bar: "My poison pen comes equipped with a hazmat.", explanation: "Crisp Round 1 punchline." },
      { performer: "CY", theme: "Bars on Loan", bar: "You get your bars on loan — no bursary.", explanation: "Smart student-themed wordplay." },
      { performer: "CY", theme: "Garden of Eden", bar: "I'm more crafted than a snake in the Garden of Eden — part waves like Moses.", explanation: "Strong Round 2 biblical pocket." },
      { performer: "CY", theme: "Yorkshire Tea / Typhoo", bar: "You look like a cross between Yorkshire Tea and Typhoo.", explanation: "Cheeky freestyle tea jab." },
      { performer: "CY", theme: "Cassius Clay", bar: "You better come like Cassius Clay — only way you'll be landing a straight.", explanation: "Clean Round 3 boxing line." },
      { performer: "CY", theme: "Free Haircut", bar: "You think a freestyle is a free haircut — and that's something you need.", explanation: "Crowd-pleasing closer." },
    ],
    oddMoments: [
      "Shaman completely lost his Round 3 mid-way and had to cut it short.",
    ],
    coolMoments: [
      "Shaman's 'Swamp Dons = Shrek tribute group' angle.",
      "CY's 'free haircut' closer and 'bars on loan, no bursary' flip.",
    ],
    postBattleContext:
      "A solid Trials victory for CY showcasing his poise and clean wordplay.",
  },
  "ollie-walker-vs-dys": {
    winner: "Ollie Walker",
    resultSource: "official",
    judgementSummary: {
      verdict: "Ollie Walker",
      summary:
        "Official judges' decision for Ollie Walker. Judges credited both MCs for going in, but gave Ollie Walker the clear edge for being more direct across the whole clash and landing the better two-bar closer at the end.",
    },
    clashSummary:
      "A competitive Clash Money Trials battle pitting Ollie Walker against newcomer DYS (Dice). DYS opened with dense lyrical writing ('Formula One', '100,000 locusts', 'traffic warden's gear'), while Ollie stayed razor-direct with sharper battle-rap aggression, ruthless mum/family roasts, a '2D/3D' opener, and a killer Judge Dredd closer — even capping the battle with a sharp extra two-bar exchange to seal the judges' nod.",
    performanceAnalysis: [
      {
        performer: "Ollie Walker",
        overview:
          "Direct, confident, and aggressive. Judges specifically praised his focus on attacking his opponent directly throughout.",
        lyricalThemes: "2D/3D contrast, uneditable picture, Judge Dredd, and Walker/stalker closing rebuttal.",
        keyTechnicalHighlights: [
          { title: "Uneditable Picture", description: "Clever Round 1 wordplay: 'people tried to crop me, but I'm an uneditable picture'." },
          { title: "Two-Bar Closer", description: "Out-punched DYS in the post-round two-bar exchange to lock up the win." },
        ],
      },
      {
        performer: "DYS",
        overview:
          "Dense, creative vocabulary ('locusts', 'conflagrating', 'cankles/angle') showing strong poetic instincts, though slightly less direct than Ollie.",
        lyricalThemes: "Rango callout, 100,000 locusts, rooftop philosophy, and acid/flaccid wordplay.",
        keyTechnicalHighlights: [
          { title: "100,000 Locusts", description: "Vivid Round 2 imagery: 'a hundred thousand locusts making salad from your carriages'." },
        ],
      },
    ],
    notableBars: [
      { performer: "DYS", theme: "Formula One", bar: "Battle-rap virgin, but still disposing content to his class like Formula One.", explanation: "Confident debut opener." },
      { performer: "DYS", theme: "Arctic Tundra", bar: "My words are cold like that Arctic tundra — try body me, Walker, I'll put you under.", explanation: "Smooth Round 1 closer." },
      { performer: "DYS", theme: "Traffic Warden", bar: "I get more respect in traffic warden's gear.", explanation: "Funny Round 2 jab." },
      { performer: "DYS", theme: "100,000 Locusts", bar: "A hundred thousand locusts making salad from your carriages.", explanation: "Vivid multi-syllabic image." },
      { performer: "DYS", theme: "Conflagrating", bar: "Conflagrating everything within — I feel like zeal, conspire to respire.", explanation: "Dense poetic Round 3 pocket." },
      { performer: "DYS", theme: "Cankles / Mirror", bar: "To see her fanny, she's got to get you to hold a mirror at some next angle.", explanation: "Cheeky closer before the extra bars." },
      { performer: "Ollie Walker", theme: "2D / 3D", bar: "You've seen 2D, I've seen 3D — that's what makes me better than you, G.", explanation: "Crisp Round 1 opener." },
      { performer: "Ollie Walker", theme: "Uneditable Picture", bar: "People in the past tried to crop me — I'm an uneditable picture.", explanation: "Smart photo-editing wordplay." },
      { performer: "Ollie Walker", theme: "Sheep / Poacher", bar: "You're just a sheep, you follow the herd — I'm a poacher.", explanation: "Clean closer." },
      { performer: "Ollie Walker", theme: "Tits Like a Scarf", bar: "Wears her tits like a scarf — one flap hanging out.", explanation: "Blunt comedy visual." },
      { performer: "Ollie Walker", theme: "Judge Dredd", bar: "Kill bad man like Judge Dredd, cause I am the law.", explanation: "Punchy comic-book line." },
      { performer: "Ollie Walker", theme: "Walker / Slaughter", bar: "My name is Walker, rhymes with slaughter, also rhymes with stalker — so lock up your daughter.", explanation: "Decisive extra two-bar closer cited by judges." },
    ],
    oddMoments: [
      "Both MCs traded an extra two-bar mini-exchange after time was called, which helped seal Ollie Walker's win.",
    ],
    coolMoments: [
      "Ollie Walker's 'uneditable picture' and 'Walker / slaughter / stalker' closer.",
    ],
    postBattleContext:
      "A solid Clash Money Trials win for Ollie Walker driven by directness and poise.",
  },
  "real-menace-vs-dystopia": {
    winner: "Real Menace",
    resultSource: "official",
    judgementSummary: {
      verdict: "Real Menace",
      summary:
        "Official judges' decision for Real Menace in a razor-close clash. Both judges praised how sick the battle was and gave Real Menace the slight edge on having a couple more big-boy punchlines.",
    },
    clashSummary:
      "One of the sharpest technical clashes on Clash Money Trials, pitting veteran Real Menace against Dystopia (Dice). Dystopia came with creative, razor-sharp writing ('road version of Elmo', 'Super Smash Bros', 'The Apprentice / Alan Sugar', 'Deal or No Deal banker'). Real Menace countered with lethal wordplay and direct angles — mocking Dystopia's loss to Ollie Walker, his Monopoly/dice bars, and closing with an unforgettable chess/dyslexia scheme ('D-Y-S — the first three letters of dyslexia') to edge the win.",
    performanceAnalysis: [
      {
        performer: "Real Menace",
        overview:
          "Surgical, composed, and packed with big-boy punchlines. His extended 'dice' and 'D-Y-S / dyslexia' closer sealed a super tight battle.",
        lyricalThemes: "Ollie Walker phone-loss callback, Monopoly/dice wordplay, D&D, Tunisia beach, and dyslexia closer.",
        keyTechnicalHighlights: [
          { title: "D-Y-S / Dyslexia", description: "Elite closer flipping his opponent's stage name into a spelling roast." },
          { title: "Dice Scheme", description: "Stacks loaded dice, Dungeons & Dragons, snake eyes, and 'battle rap's a chess match'." },
        ],
      },
      {
        performer: "Dystopia",
        overview:
          "Super sharp, creative, and confident — came inches away from pulling off the upset with memorable wordplay.",
        lyricalThemes: "Elmo/Wingdings, Super Smash Bros, The Apprentice/Alan Sugar, and Deal or No Deal.",
        keyTechnicalHighlights: [
          { title: "Super Smash Bros", description: "Clever Mario wordplay: 'unsure of your sexuality because you think it's super to smash bros'." },
          { title: "Deal or No Deal", description: "Slick closer flipping Menace's name into a banker rejection." },
        ],
      },
    ],
    notableBars: [
      { performer: "Dystopia", theme: "Wingdings Font", bar: "Looking like a road version of Elmo — sound like you're spitting in the Wingdings font.", explanation: "Hilarious modern opening jab." },
      { performer: "Dystopia", theme: "Super Smash Bros", bar: "Menace aka Mario — apparently unsure of your sexuality because you think it's super to smash bros.", explanation: "Elite gaming double meaning." },
      { performer: "Dystopia", theme: "Hairline Running", bar: "Clearly your hairline don't want to be here — running up your head from your face in fear.", explanation: "Sharp visual roast." },
      { performer: "Dystopia", theme: "The Apprentice", bar: "If this is the boardroom then you are The Apprentice — Alan Sugar explaining your CV is not mementos.", explanation: "Clever UK TV wordplay." },
      { performer: "Dystopia", theme: "Allotment Radishes", bar: "In 50 years I'll be on a yacht while you're in the allotment tending to your radishes.", explanation: "Funny British contrast." },
      { performer: "Dystopia", theme: "Deal or No Deal", bar: "I'm the banker, this is Deal or No Deal — calling to inform you that I'm rejecting your offer.", explanation: "Crisp Round 3 closer." },
      { performer: "Real Menace", theme: "Hot Tub with Your Dad", bar: "Pictures on Facebook out with your mates getting trashed in a hot tub with your dad.", explanation: "Funny research jab." },
      { performer: "Real Menace", theme: "Ollie Phone Loss", bar: "You were killed by Ollie Walker while he was reading off his phone.", explanation: "Savage callback." },
      { performer: "Real Menace", theme: "Monopoly / Loaded Dice", bar: "Cheating at Monopoly will be the only time that dice loaded.", explanation: "Clever gun/dice flip." },
      { performer: "Real Menace", theme: "Dungeons & Dragons", bar: "This ain't Dungeons and Dragons — I'm not playing with dice.", explanation: "Clean Round 3 opener." },
      { performer: "Real Menace", theme: "Snake Eyes", bar: "You hang with fake guys, backstabbers — having them snake eyes.", explanation: "Smart continuation of the dice scheme." },
      { performer: "Real Menace", theme: "D-Y-S / Dyslexia", bar: "Your name is a reference to the condition affecting you — D-Y-S, the first three letters of dyslexia.", explanation: "Devastating final punchline." },
    ],
    oddMoments: [
      "Both judges praised how close the clash was before slightly edging it to Real Menace.",
    ],
    coolMoments: [
      "Dystopia's 'Super Smash Bros' line meeting Real Menace's 'D-Y-S / dyslexia' closer.",
    ],
    postBattleContext:
      "A high-craft Clash Money Trials battle widely regarded as one of the tightest on the card.",
  },
  "ronnie-vs-benz": {
    winner: "Ronnie",
    resultSource: "official",
    judgementSummary: {
      verdict: "Ronnie",
      summary:
        "Official decision for Ronnie in an unplanned freestyle battle after his scheduled opponent no-showed. Cameraman Sam and judges praised Ronnie's mum jokes and crowd control to take the clear win.",
    },
    clashSummary:
      "An unplanned Clash Money Trials freestyle clash between two young regulars: Ronnie and Benz (filling in after Ronnie's original opponent didn't turn up). Benz brought cheeky lines ('Dairy Milk vs coffee revel', '2010 version of Lunar C', 'Speedos under your trackies'), while Ronnie leaned into crowd-pleasing mum jokes, Sheffield/Barnsley M1 banter, and Floyd Mayweather/Manny Pacquiao boxing flips to take the win.",
    performanceAnalysis: [
      {
        performer: "Ronnie",
        overview:
          "Natural freestyle charm and confident mum-joke delivery that won over the room and Cameraman Sam cleanly.",
        lyricalThemes: "M1/Barnsley-Sheffield banter, Walkers plain crisps, Rajon Rondo, and Mayweather/Pacquiao.",
        keyTechnicalHighlights: [
          { title: "Mayweather / Pacquiao", description: "Fun boxing combo: 'pull back then attack like Floyd Mayweather... bitching out like Manny Pacquiao'." },
        ],
      },
      {
        performer: "Benz",
        overview:
          "Respectable fill-in energy landing playful early shots ('Dairy Milk vs coffee revel', '2010 Lunar C', 'pissy pants').",
        lyricalThemes: "Pissy pants callback, Dairy Milk/revels, Lunar C comparison, and Speedos.",
        keyTechnicalHighlights: [
          { title: "2010 Lunar C", description: "Early callout later echoed in Zaim's semi-final against Ronnie." },
        ],
      },
    ],
    notableBars: [
      { performer: "Benz", theme: "Pissy Pants", bar: "Went home in his Primark two-for-five-pound boxers — mum could smell the pissy pants.", explanation: "Callback to Ronnie's Brodes battle." },
      { performer: "Benz", theme: "Dairy Milk vs Revel", bar: "I'm a Dairy Milk chocolate bar — you're a coffee revel.", explanation: "Funny British sweet metaphor." },
      { performer: "Benz", theme: "2010 Lunar C", bar: "Ronnie, you sound like a 2010 version of Lunar C.", explanation: "Sharp early style critique." },
      { performer: "Benz", theme: "Speedos", bar: "Don't come round here wearing your Speedos under your trackies.", explanation: "Cheeky Round 1 closer." },
      { performer: "Ronnie", theme: "10 Minutes on M1", bar: "Talking about Barnsley when it's ten minutes away — you live in Sheffield, ten minutes on the M1.", explanation: "Funny geography rebuttal." },
      { performer: "Ronnie", theme: "Walkers Plain", bar: "Your bars are dead like Walkers crisps — the plain ones no one eats.", explanation: "Relatable crisp roast." },
      { performer: "Ronnie", theme: "Rondo / Celtics", bar: "You ain't no baller like Rondo that plays for the Celtics.", explanation: "Playful NBA freestyle line." },
      { performer: "Ronnie", theme: "Mayweather / Pacquiao", bar: "Pull back then attack like Floyd Mayweather — start bitching out like Manny Pacquiao.", explanation: "Clean Round 3 boxing flip." },
    ],
    oddMoments: [
      "Ronnie's original opponent no-showed, turning this into a pure off-the-top freestyle showdown.",
    ],
    coolMoments: [
      "Cameraman Sam jumping in post-battle to call the verdict for Ronnie.",
    ],
    postBattleContext:
      "A lighthearted Trials freestyle win for Ronnie between his bigger tournament clashes.",
  },
  "sebastion-king-vs-raisa-mcleary-francis": {
    winner: "Sebastion King",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Sebastion King",
      summary:
        "Unjudged on tape at #SST9. In a short, playful Clash Money Trials exchange, Sebastion King takes the LOTA edge with crisper rhymes and cleverer closers ('vibranium / titanium / cranium', 'downpoursy / down poorly', 'Bridie Squires / lyrical pyre').",
    },
    clashSummary:
      "A short, charming Trials clash from Clash Money #SST9 pitting host/wordsmith Sebastion King against Raisa Mcleary Francis. Raisa landed a funny 'Jack Sparrow / Jack Frost / 70% suncream' jab about Sebastion's pale look, while Sebastion answered with tight, witty multi-syllabic punches ('vibranium / titanium / cranium', 'downpoursy / down poorly') and a clever local nod to Bridie Squires.",
    performanceAnalysis: [
      {
        performer: "Sebastion King",
        overview:
          "Compact, witty, and razor-sharp. Every pocket ended with a neat pun or multi-syllabic payoff.",
        lyricalThemes: "Marvel/metal multis, weather forecasting, and Bridie Squires callback.",
        keyTechnicalHighlights: [
          { title: "Downpoursy / Down Poorly", description: "Clever weather-forecast double meaning." },
          { title: "Bridie Squires Closer", description: "Neat #SST9 in-house callback: 'call me Bridie Squires because you've been burnt out by the lyrical pyre'." },
        ],
      },
      {
        performer: "Raisa Mcleary Francis",
        overview:
          "Short, playful verse leaning into cheeky age and complexion banter.",
        lyricalThemes: "Jack Sparrow / Jack Frost and sunstroke jokes.",
        keyTechnicalHighlights: [
          { title: "70% Suncream", description: "Cute comedic closer poking fun at Sebastion's summer look." },
        ],
      },
    ],
    notableBars: [
      { performer: "Sebastion King", theme: "Solid as a Noose", bar: "I stand by my words, solid as a noose — seen how you rap, it's all wonky and loose.", explanation: "Clean opening rhyme." },
      { performer: "Sebastion King", theme: "Seat of Rejection", bar: "You best get out of here in your seat of rejection.", explanation: "Playful Round 1 closer." },
      { performer: "Sebastion King", theme: "Vibranium / Cranium", bar: "Beat you with bars harder than vibranium, stab you with a blade sharper than titanium, blow your mind — protect your cranium.", explanation: "Tightest multi-syllabic pocket of the clash." },
      { performer: "Sebastion King", theme: "Downpoursy", bar: "When I make it rain, I make it downpoursy — kind of like your raps, which goes down poorly.", explanation: "Smart weather-forecast pun." },
      { performer: "Sebastion King", theme: "Bridie Squires", bar: "Just call me Bridie Squires because you've been burnt out by the lyrical pyre.", explanation: "Clever #SST9 event callback." },
      { performer: "Raisa Mcleary Francis", theme: "Warm Milk", bar: "Your brains must be warm, like gone-off milk.", explanation: "Goofy playful insult." },
      { performer: "Raisa Mcleary Francis", theme: "Jack Frost / Suncream", bar: "You're like Jack Frost trying to survive the summer nights — 70% suncream, darling.", explanation: "Funniest moment of Raisa's verse." },
    ],
    oddMoments: [
      "A very brief #SST9 Trials showcase with no on-tape judges' decision.",
    ],
    coolMoments: [
      "Sebastion King shouting out Bridie Squires in his closing rhyme.",
    ],
    postBattleContext:
      "A lighthearted, clever #SST9 Trials showcase from Clash Money host Sebastion King.",
  },
  "tubz-vs-ronnie": {
    winner: "Ronnie",
    resultSource: "official",
    judgementSummary: {
      verdict: "Ronnie",
      summary:
        "Unanimous official judges' win for Ronnie. Judges called it an easy win for Ronnie, praising his preparation and cleverer bars while Tubz leaned too heavily on freestyling.",
    },
    clashSummary:
      "A fun Clash Money Trials grudge match between two young regulars: Ronnie (joking 'winner wins the Haribos') and Sheffield's Tubz. Tubz brought playful energy and callbacks to Ronnie's Ribena/pissy-pants incident, but relied heavily on freestyle fillers. Ronnie came prepared with sharp comedy ('chubby Harry Potter', 'Jay from The Inbetweeners', 'Mad Tony / Joseph Kony', 'bulimic chocolate cake') to sweep the judges easily.",
    performanceAnalysis: [
      {
        performer: "Ronnie",
        overview:
          "Far more prepared and clever across all three rounds, flipping his own past Ribena incident into an opening laugh before dominating Tubz.",
        lyricalThemes: "Ribena accident flip, Harry Potter, Inbetweeners/Jay, Tesco food jokes, and Mad Tony/Joseph Kony.",
        keyTechnicalHighlights: [
          { title: "Jay / Inbetweeners", description: "Hilarious Round 2 opening roast tailored straight to Tubz." },
          { title: "Main Man's Son", description: "Clean Round 1 closer joking Tubz looks like Euphorical's son." },
        ],
      },
      {
        performer: "Tubz",
        overview:
          "Energetic and confident off the top, landing a few funny local jabs ('Donington Market', 'Big Narstie', 'Henry Lloyd'), though relying too much on freestyles.",
        lyricalThemes: "Ribena callbacks, Donington Market fake Adidas, Burger King flipping, and Henry Lloyd.",
        keyTechnicalHighlights: [
          { title: "Cha-Cha Slide", description: "Classic cheekily recycled line: 'do the cha-cha slide on your grandad's grave'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ronnie", theme: "Chubby Harry Potter", bar: "Who the fuck said a chubby Harry Potter could start rapping?", explanation: "Instant early crowd laugh." },
      { performer: "Ronnie", theme: "Trapping Cig", bar: "He sold a cig and told his boys he's been on the road trapping.", explanation: "Funny street-cred roast." },
      { performer: "Ronnie", theme: "Main Man's Son", bar: "How the fuck can I win when I'm battling the main man's son?", explanation: "Clean Round 1 closer." },
      { performer: "Ronnie", theme: "Jay from Inbetweeners", bar: "He's like Jay from The Inbetweeners — uses ham for masturbating and turkey for food.", explanation: "Big Round 2 laugh." },
      { performer: "Ronnie", theme: "Tesco Crisp Chicken", bar: "Rings his mum like 'go to Tesco, I want some crisp chicken and bread rolls'.", explanation: "Relatable British comedy." },
      { performer: "Ronnie", theme: "Banned from Chip Shop", bar: "She's so fat she got banned from the chip shop.", explanation: "Blunt, simple laugh." },
      { performer: "Tubz", theme: "Cha-Cha Slide", bar: "Do the cha-cha slide on your grandad's grave.", explanation: "Cheeky crowd-pleaser." },
      { performer: "Tubz", theme: "Big Narstie", bar: "Your nan looks like Big Narstie.", explanation: "Fun UK grime lookalike jab." },
      { performer: "Tubz", theme: "Burger King", bar: "I will serve and flip like my burgers at Burger King.", explanation: "Self-aware fast-food flip." },
      { performer: "Tubz", theme: "Donington Market", bar: "Your fake Adidas that you got from Donington Market.", explanation: "Local Midlands banter." },
      { performer: "Tubz", theme: "Abibas", bar: "Henry Lloyd — some Turkish making fake Adidas, smells Abibas.", explanation: "Playful Round 3 freestyle." },
    ],
    oddMoments: [
      "Ronnie opened the battle joking that 'the winner wins the Haribos'.",
    ],
    coolMoments: [
      "Ronnie turning his infamous Ribena/pissy-pants moment into an easy opening laugh.",
    ],
    postBattleContext:
      "A clean unanimous Trials victory for Ronnie on the road to the tournament semi-final.",
  },
  "shaman-vs-tez": {
    winner: "Shaman",
    resultSource: "official",
    score: "2-1",
    judgementSummary: {
      verdict: "Shaman 2-1",
      summary:
        "Unanimous official judges' win for Shaman (2-1). Judges credited Tez for stepping up massively from his previous battle, while giving Shaman the nod for cleaner metaphors, punchlines, and comedy.",
    },
    clashSummary:
      "A Clash Money Trials battle pitting Nottingham's Shaman against Tez. Tez showed real improvement since his last outing, landing a couple of solid jabs ('Justin Bieber / off-beat', 'Jabba the Hutt / Biggie Smalls'). Shaman controlled the room with sharper comedy and creative metaphors — 'Kurdish version of a Middle Eastern Santa', 'overweight luggage fine', 'Peter Griffin beating the chicken' — to claim the 2-1 verdict.",
    performanceAnalysis: [
      {
        performer: "Shaman",
        overview:
          "Funny, confident, and creative with sharper metaphors and punchlines across all three rounds.",
        lyricalThemes: "Weight/luggage jokes, Middle Eastern Santa, Peter Griffin, and Zaim callback.",
        keyTechnicalHighlights: [
          { title: "Overweight Luggage Fine", description: "Hilarious Round 1 closer: 'put you in a suitcase and got an overweight luggage fine'." },
          { title: "Peter Griffin", description: "Clean Family Guy flip: 'feeling like Peter Griffin because I'm about to beat this chicken'." },
        ],
      },
      {
        performer: "Tez",
        overview:
          "Noticeable step up in confidence and writing, though judges noted he rushed his delivery slightly and stumbled.",
        lyricalThemes: "Off-beat critiques, Jabba the Hutt/Biggie Smalls, and Forest Road banter.",
        keyTechnicalHighlights: [
          { title: "Biggie / Jabba", description: "Funny visual roast: 'birth child of Biggie Smalls and Jabba the Hutt'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Shaman", theme: "Propane", bar: "Come here to end your game and spit flame like I drizzled my bars with propane.", explanation: "Clean Round 1 opener." },
      { performer: "Shaman", theme: "Eaten Both Personas", bar: "For your other two personas, it seems as though you've eaten them both.", explanation: "Sharp fat-joke setup." },
      { performer: "Shaman", theme: "Middle Eastern Santa", bar: "You look like a Kurdish version of a Middle Eastern Santa.", explanation: "Big early crowd laugh." },
      { performer: "Shaman", theme: "Overweight Luggage Fine", bar: "Put you in a suitcase and got an overweight luggage fine.", explanation: "Strong Round 1 closer." },
      { performer: "Shaman", theme: "Peter Griffin", bar: "Today I'm feeling like Peter Griffin because I'm about to beat this chicken.", explanation: "Clever Family Guy punchline." },
      { performer: "Shaman", theme: "Fake Adam Deacon", bar: "Now I've got to get back to you, boy — fake ass Adam Deacon.", explanation: "Punchy UK film jab." },
      { performer: "Tez", theme: "Justin Bieber Off-Beat", bar: "Your rapping is so off-beat you make Justin Bieber seem like a real OG.", explanation: "Sharp Round 1 jab." },
      { performer: "Tez", theme: "Biggie & Jabba", bar: "Looks like the birth child of Biggie Smalls and Jabba the Hutt.", explanation: "Funny visual roast." },
      { performer: "Tez", theme: "Cherry Pop", bar: "I made a cherry pop — so you know I had to go.", explanation: "Quick cheeky line." },
      { performer: "Tez", theme: "Blue Genie", bar: "You winning this? Nah, anyways if you had a lantern and a blue genie.", explanation: "Tez's signature Trials closer." },
    ],
    oddMoments: [
      "Judges specifically noted how much Tez had improved since his previous clash.",
    ],
    coolMoments: [
      "Shaman's 'overweight luggage fine' and 'Peter Griffin beating the chicken' lines.",
    ],
    postBattleContext:
      "A clean 2-1 Trials victory for Shaman while marking visible progress for Tez.",
  },
  "simplicity-vs-finchie": {
    winner: "Simplicity",
    resultSource: "official",
    judgementSummary: {
      verdict: "Simplicity",
      summary:
        "Unanimous official judges' win for Simplicity — despite wearing a full bunny suit! Judges praised Finchie's performance, but gave it to Simplicity for sharper comedy and winning presence.",
    },
    clashSummary:
      "One of the most visually iconic Clash Money Trials battles: Simplicity showing up in a full bunny suit against Finchie. Finchie came aggressive and polished — flipping the bunny suit, handing Simplicity a Finchie t-shirt mid-round, and landing a sharp 'SN1 / Giggs' pocket. Simplicity leaned right into the comedy with effortless charm — dropping 'Bro Sama Bin Laden', 'Michael Cera / Peter Pan', 'Mickey Mouse clock', and 'real hair' — to steal the unanimous win.",
    performanceAnalysis: [
      {
        performer: "Simplicity",
        overview:
          "Fearless showmanship in a full bunny suit, balancing philosophical spoken-word moments with hilarious punchlines.",
        lyricalThemes: "Crocodile Dundee, Bro-name flips, Michael Cera/Peter Pan, and Mickey Mouse clock.",
        keyTechnicalHighlights: [
          { title: "Nine on Mickey Mouse Clock", description: "Clever gun-bar rebuttal: 'the only nine you got is on a Mickey Mouse clock'." },
          { title: "Bro Name-Flip Run", description: "Playful run: 'Brose Canseco, Bro Sama Bin Laden, Barack Brobama'." },
        ],
      },
      {
        performer: "Finchie",
        overview:
          "Polished, confident, and creative — even pulling off a memorable prop moment handing Simplicity a Finchie t-shirt.",
        lyricalThemes: "Bunny suit roast, Finchie t-shirt prop, Giggs/SN1 wordplay, and boxing schemes.",
        keyTechnicalHighlights: [
          { title: "T-Shirt Prop", description: "Funny in-room moment handing Simplicity a free Finchie tee." },
          { title: "Box Around a Box", description: "Tight rapid-fire boxing scheme opening Round 2." },
        ],
      },
    ],
    notableBars: [
      { performer: "Finchie", theme: "Rabbit & Carrots", bar: "My man came as a rabbit — I hope he's got carrots.", explanation: "Instant opener targeting the bunny suit." },
      { performer: "Finchie", theme: "Michael Cera", bar: "You look like Michael Cera with long hair — somehow whiter and fairer.", explanation: "Spot-on movie lookalike." },
      { performer: "Finchie", theme: "Peter Pan / Tiger Lily", bar: "You live in Neverland, Lost Boy — put a knife in his mouth and call him Tiger Lily.", explanation: "Clean Round 1 scheme." },
      { performer: "Finchie", theme: "Finchie T-Shirt Prop", bar: "I'm fully self-supported and this guy looks broke — here's a Finchie t-shirt, take that home.", explanation: "Memorable prop moment." },
      { performer: "Finchie", theme: "Giggs / SN1", bar: "Forget to holler, man, until the gigs are featuring me.", explanation: "Smart UK rap nod." },
      { performer: "Finchie", theme: "Boston Bomb", bar: "Are you from Maryland? I'm from Notts, I shut shit down like a Boston bomb.", explanation: "Edgy geographical punch." },
      { performer: "Simplicity", theme: "Crocodile Dundee", bar: "You look like Crocodile Dundee with a stick.", explanation: "Funny profile-pic roast." },
      { performer: "Simplicity", theme: "Bro Name-Flips", bar: "Brose Canseco, Bro Sama Bin Laden, Barack Brobama.", explanation: "Goofy crowd-pleasing wordplay." },
      { performer: "Simplicity", theme: "Nine Albums Deep", bar: "I'm nine albums deep — I'm catching up to Elvis.", explanation: "Playful indie-artist flex." },
      { performer: "Simplicity", theme: "Ugly Tree", bar: "Fell out of the ugly tree taking all the ugly bananas and ugly apples on the way down.", explanation: "Classic absurd roast." },
      { performer: "Simplicity", theme: "Mickey Mouse Clock", bar: "The only nine that you got, my friend, is on a Mickey Mouse clock.", explanation: "Crisp gun-bar shutdown." },
      { performer: "Simplicity", theme: "Really Good Lawyer", bar: "One single phone call could destroy your life — I'm just telling you now, bro, I have a really good lawyer.", explanation: "Hilarious fake-out punchline." },
    ],
    oddMoments: [
      "Simplicity battled all three rounds in a full bunny suit — and still won unanimously.",
      "Finchie gifted Simplicity a Finchie t-shirt right in the middle of his verse.",
    ],
    coolMoments: [
      "Simplicity's 'Mickey Mouse clock' gun-bar rebuttal and 'really good lawyer' fake-out.",
    ],
    postBattleContext:
      "A cult-favourite Clash Money Trials battle remembered forever for the bunny suit.",
  },
  "simplicity-vs-ollie-walker": {
    winner: "Ollie Walker",
    resultSource: "official",
    score: "2-1",
    judgementSummary: {
      verdict: "Ollie Walker 2-1",
      summary:
        "Official judges' decision for Ollie Walker (2-1). Carlos scored Round 1 a tie and Rounds 2–3 to Ollie; Judge 2 gave R1 to Ollie, R2 to Simplicity, and R3 to Ollie; Judge 3 gave it 2-1 Ollie for being more direct while praising Simplicity's bangers.",
    },
    clashSummary:
      "A razor-close Clash Money Trials battle at Bar Buffet pitting Ollie Walker against Simplicity. Simplicity brought clever depth ('Gandalf and Mr. Clean', 'Picasso / Hemingway / Socrates / Kurt Cobain', 'Lunar C remix'). Ollie matched him with sharper, more direct battle-rap punches ('Bilbo Baggins', 'Alton Towers height restrictions', 'knocked off the top like a wicket in cricket') to edge a competitive 2-1 decision.",
    performanceAnalysis: [
      {
        performer: "Ollie Walker",
        overview:
          "Direct, focused, and punchy — judges consistently gave him the edge for staying locked in on roasting his opponent rather than drifting into filler.",
        lyricalThemes: "Height jokes (Bilbo Baggins / Alton Towers), Youthoracle comparisons, and cricket/wicket wordplay.",
        keyTechnicalHighlights: [
          { title: "Alton Towers", description: "Hilarious height jab: 'blatantly never been Alton Towers because of the height restrictions'." },
          { title: "Wicket in Cricket", description: "Clean Round 3 rhyme pocket." },
        ],
      },
      {
        performer: "Simplicity",
        overview:
          "Creative, smart, and full of standout bangers ('Gandalf & Mr. Clean', 'Kurt Cobain's tears'), just slightly less direct in spots.",
        lyricalThemes: "Mixsy style-stealing, Gandalf/Mr. Clean lookalike, Da Vinci/Picasso, and originality.",
        keyTechnicalHighlights: [
          { title: "Gandalf & Mr. Clean", description: "Hilarious dad-roast visual in Round 2." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ollie Walker", theme: "Bilbo Baggins", bar: "Catch him hopping around like a one-legged Bilbo Baggins.", explanation: "Funny Round 1 height roast." },
      { performer: "Ollie Walker", theme: "Alton Towers", bar: "Blatantly never been Alton Towers because of the height restrictions.", explanation: "Big crowd laugh." },
      { performer: "Ollie Walker", theme: "Nipple Height", bar: "When you walk up to talk to man, you're actually talking at their nipple.", explanation: "Clean Round 2 escalation." },
      { performer: "Ollie Walker", theme: "Wicket in Cricket", bar: "This knob needs to be knocked off the top like a wicket in cricket.", explanation: "Tight Round 3 punchline." },
      { performer: "Ollie Walker", theme: "Legally a Midget", bar: "Four and a half foot small — doesn't that legally make you a midget?", explanation: "Blunt direct attack." },
      { performer: "Simplicity", theme: "Spelled LOL Wrong", bar: "On Messenger you couldn't even spell LOL — you spelled it LUL.", explanation: "Funny social-media roast." },
      { performer: "Simplicity", theme: "Gandalf & Mr. Clean", bar: "You look like the love child of Gandalf and Mr. Clean.", explanation: "Best laugh of Simplicity's night." },
      { performer: "Simplicity", theme: "Rhyme Finder", bar: "I think somebody found RhymeZone and his thumbs went delirious.", explanation: "Sharp battle-rap critique." },
      { performer: "Simplicity", theme: "Da Vinci / Socrates", bar: "I want Picasso's brain, Hemingway's ideas, Socrates' intelligence, and Kurt Cobain's tears.", explanation: "Ambitious Round 3 lyrical flex." },
      { performer: "Simplicity", theme: "Toe-Knee Deep", bar: "Remix that Lunar C — stepping in this ring, you might as well be toe-knee deep.", explanation: "Clever Tony D callback." },
    ],
    oddMoments: [
      "Simplicity playfully shouted out his bunny suit win over Finchie while joking he was now wearing a tiger suit.",
    ],
    coolMoments: [
      "A super tight 2-1 battle where judges praised both MCs' strengths.",
    ],
    postBattleContext:
      "Another hard-fought Trials win for Ollie Walker proving the value of directness.",
  },
  "thin-lee-vs-tez": {
    winner: "Tez",
    resultSource: "official",
    score: "2-1",
    judgementSummary: {
      verdict: "Tez 2-1",
      summary:
        "Official 2-1 split decision for Tez. Judge 1 gave Round 3 to Tez and Rounds 1–2 to Thin Lee, while Judges 2 and 3 voted for Tez overall despite brief stumbles on both sides.",
    },
    clashSummary:
      "A competitive early Clash Money Trials matchup between Thin Lee and Tez. Thin Lee opened strong with sharp, cold writing ('least favourite twin', 'Mowgli with tits', 'seabed / no support') and took the first two rounds on Judge 1's card. Tez answered with big pops — 'Oscar Pistorius', 'Rick Ross with his belly out', 'Joey Essex in a spelling bee', 'Etch A Sketch', 'Mike Tyson S-sounds' — rallying to win Round 3 and take the 2-1 split decision.",
    performanceAnalysis: [
      {
        performer: "Tez",
        overview:
          "Showed grit and big-punchline energy, rallying strongly in Round 3 to clinch two of the three judges' votes.",
        lyricalThemes: "Oscar Pistorius, Rick Ross, Etch A Sketch, Mike Tyson lisp, and Joey Essex.",
        keyTechnicalHighlights: [
          { title: "Joey Essex Spelling Bee", description: "Hilarious Round 3 jab: 'have him sweating more than Joey Essex in a spelling bee'." },
          { title: "Etch A Sketch", description: "Clean disappearance simile in Round 3." },
        ],
      },
      {
        performer: "Thin Lee",
        overview:
          "Sharp early writing and clever one-liners ('Mowgli with tits', 'no one supports you, not even the seabed'), narrowly losing a split decision.",
        lyricalThemes: "Scripting 64s vs 10s, Drake accent, Tony D/Nicki Minaj, and seabed wordplay.",
        keyTechnicalHighlights: [
          { title: "Seabed Support", description: "Clever double: 'if he drowns he'll get left underwater because no one supports you, not even the seabed'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Thin Lee", theme: "64s vs 10s", bar: "While I'm scripting 64s, you're scribbling 10.", explanation: "Clean Round 1 opener." },
      { performer: "Thin Lee", theme: "Least Favourite Twin", bar: "In the future I'll be treated like a king, and you'll be put aside like the least favourite twin.", explanation: "Smart Round 1 contrast." },
      { performer: "Thin Lee", theme: "Mowgli with Tits", bar: "You look like Mowgli with tits.", explanation: "Blunt Round 1 laugh." },
      { performer: "Thin Lee", theme: "Turned Off My PC", bar: "Searched up his name and then turned off my PC.", explanation: "Clean punchline." },
      { performer: "Thin Lee", theme: "Seabed Support", bar: "If he drowns he'll get left underwater because no one supports you — not even the seabed.", explanation: "His cleverest line of the clash." },
      { performer: "Tez", theme: "Oscar Pistorius", bar: "You ain't got a leg to stand on in this battle like your name was Oscar Pistorius.", explanation: "Topical Round 1 punch." },
      { performer: "Tez", theme: "Rick Ross Belly", bar: "You disgust me like Rick Ross with his fat belly out and his shirt off.", explanation: "Funny visual roast." },
      { performer: "Tez", theme: "Etch A Sketch", bar: "I make people disappear like fucking Etch A Sketch.", explanation: "Crisp Round 3 line." },
      { performer: "Tez", theme: "Mike Tyson S-Sounds", bar: "Leave you with a speech impediment like Tyson with his S-sounds.", explanation: "Sharp delivery threat." },
      { performer: "Tez", theme: "Joey Essex", bar: "Have him sweating more than Joey Essex in a spelling bee.", explanation: "Huge UK TV laugh." },
    ],
    oddMoments: [
      "Judge 1 scored it 2-1 Thin Lee, while Judges 2 and 3 swung it to Tez.",
    ],
    coolMoments: [
      "Thin Lee's 'not even the seabed supports you' meeting Tez's 'Joey Essex in a spelling bee'.",
    ],
    postBattleContext:
      "A hard-fought split-decision victory for Tez on Clash Money Trials.",
  },
  "tron-vs-shaman": {
    winner: "Tron",
    resultSource: "official",
    judgementSummary: {
      verdict: "Tron",
      summary:
        "Unanimous official judges' win for Tron. Judges acknowledged Shaman had strong direct lines early, but gave Tron every vote for consistency, overheads, and Shaman choking/pulling out his phone in Round 3.",
    },
    clashSummary:
      "A lively Clash Money Trials battle pitting Tron against Nottingham's Shaman. Shaman came out hot with sharp references — 'salmon t-shirt / plimsolls', 'Unanymous crop top from Topshop', 'CGI in the Tron movie' — before completely losing Round 3 and reading off his phone. Tron stayed poised, sharp, and consistent across all three rounds ('dissolve like chloride', 'BAFTA for being nice to him', 'Louis Theroux') to lock up the unanimous win.",
    performanceAnalysis: [
      {
        performer: "Tron",
        overview:
          "Consistent, sharp, and composed. Judges explicitly praised his overheads and polished delivery throughout.",
        lyricalThemes: "Chloride/electron science flips, X Factor/BAFTA jokes, and Louis Theroux lookalike.",
        keyTechnicalHighlights: [
          { title: "Nominate Me for a BAFTA", description: "Hilarious Round 2 line: 'if you see me being nice to him, nominate me for a BAFTA'." },
          { title: "Louis Theroux", description: "Sharp Round 3 lookalike jab." },
        ],
      },
      {
        performer: "Shaman",
        overview:
          "Strong, funny Round 1 ('Topshop crop top', 'CGI in Tron'), but a Round 3 phone choke sealed his defeat.",
        lyricalThemes: "No socks/plimsolls, Unanymous crop top, Tron CGI, and boom-bap fat joke.",
        keyTechnicalHighlights: [
          { title: "Tron CGI", description: "Clean name-flip: 'you're faker than the CGI in the Tron movie'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Shaman", theme: "Topshop Crop Top", bar: "Only reason Clash Money booked you again is to see if you bought Unanymous that crop top from Topshop.", explanation: "Hilarious callback to the #AprilDuels 2v2." },
      { performer: "Shaman", theme: "Tron CGI", bar: "Bro, you're faker than the CGI in the Tron movie.", explanation: "Clean Round 1 name-flip." },
      { performer: "Shaman", theme: "Horse Race", bar: "Every dog has its day, but this is a horse race.", explanation: "Smooth Round 2 setup." },
      { performer: "Shaman", theme: "Boom Bap Bass", bar: "Your mum is so fat that when she falls over, she transmits more bass than boom bap.", explanation: "Funny Round 2 laugh." },
      { performer: "Shaman", theme: "Grandma's Ashes", bar: "I smoke blue cheese to OG kush — your grandma's ashes were lush.", explanation: "Cheeky Round 3 shock line." },
      { performer: "Tron", theme: "Electron / Chloride", bar: "What do you gain to electron? You will dissolve like chloride.", explanation: "Smart science wordplay." },
      { performer: "Tron", theme: "Rambo", bar: "I'll start to understand Rambo — another man who can't rap but wanna rap battle.", explanation: "Sharp self-aware jab." },
      { performer: "Tron", theme: "BAFTA", bar: "If you see me being nice to him, you better nominate me for a BAFTA.", explanation: "Best punchline of Round 2." },
      { performer: "Tron", theme: "Louis Theroux", bar: "You look like Two-Can's new man — or Louis Theroux if he was into screwing dudes.", explanation: "Big Round 3 laugh." },
      { performer: "Tron", theme: "White T-Shirt Evidence", bar: "I'm glad I didn't wear a white t-shirt — so much blood they wouldn't have to search.", explanation: "Clean Round 3 closer." },
    ],
    oddMoments: [
      "Shaman choked badly in Round 3 and ended up reading straight off his phone.",
    ],
    coolMoments: [
      "Tron's 'nominate me for a BAFTA' line and Shaman's #AprilDuels 'Topshop crop top' callback.",
    ],
    postBattleContext:
      "A clean unanimous Trials victory for Tron built on consistency and poise.",
  },
  "tubz-vs-rm": {
    winner: "Tubz",
    resultSource: "official",
    judgementSummary: {
      verdict: "Tubz",
      summary:
        "Unanimous official judges' win for Tubz in a grime/on-beat Trials clash. All judges credited Tubz for better flow, cleaner rhythm, and staying on beat while RM pulled out his phone.",
    },
    clashSummary:
      "A lively on-beat Clash Money Trials clash pitting Sheffield/Derby's Tubz against RM. Both brought energetic grime pockets and playful roasting, with RM going hard in Round 1 ('Viking', 'sister looks like a mister'). Tubz steadily took over with cleaner rhythm, sharper on-beat phrasing, and funny jabs ('Costco chocolate samples', 'send you off to Glasgow', 'give him 20p') to lock up the unanimous win.",
    performanceAnalysis: [
      {
        performer: "Tubz",
        overview:
          "Superior rhythm and flow control on beat across all three rounds — unanimously cited by every judge.",
        lyricalThemes: "Nuclear bomb, Costco free samples, bin bag to Glasgow, and 20p roast.",
        keyTechnicalHighlights: [
          { title: "On-Beat Control", description: "Stayed tight on every beat switch to win the judges cleanly." },
        ],
      },
      {
        performer: "RM",
        overview:
          "High energy and solid aggression early, though pulling out his phone and slipping off-beat hurt his judging.",
        lyricalThemes: "Viking energy, grime bravado, and family roasts.",
        keyTechnicalHighlights: [
          { title: "Sister / Mister", description: "Classic quick grime-clash jab." },
        ],
      },
    ],
    notableBars: [
      { performer: "RM", theme: "Viking", bar: "Strapped up for the war like a Viking — body rapping like slight of the knife.", explanation: "Aggressive opening grime pocket." },
      { performer: "RM", theme: "Sister / Mister", bar: "Your big sister looks like a mister — big moustache and the bitch is a minger.", explanation: "Quick crowd laugh." },
      { performer: "RM", theme: "At the Top", bar: "I'm at the top, so I'm gonna de-rank him.", explanation: "Confident Round 1 bar." },
      { performer: "Tubz", theme: "Nuclear Bomb", bar: "Exposed and seen like a nuclear bomb.", explanation: "Clean Round 1 flow." },
      { performer: "Tubz", theme: "Costco Samples", bar: "Go to Costco and have free chocolate samples.", explanation: "Playful fat-joke flip." },
      { performer: "Tubz", theme: "Bin Bag to Glasgow", bar: "Bin bag you and send you off to Glasgow.", explanation: "Funny Round 3 threat." },
      { performer: "Tubz", theme: "Give Him 20p", bar: "Catch RM on the block — give him 20p, he will suck your cock.", explanation: "Cheeky Round 3 closer." },
    ],
    oddMoments: [
      "RM pulled out his phone mid-battle, which judges noted while praising Tubz's on-beat control.",
    ],
    coolMoments: [
      "Tubz locking cleanly into every beat switch to earn the unanimous win.",
    ],
    postBattleContext:
      "A solid on-beat Trials victory for Tubz demonstrating his grime cadence.",
  },
  "youthful-hope-vs-poet": {
    winner: "Poet",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Judge 2", "Carlos"],
    judgementSummary: {
      verdict: "Poet 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Poet in a last-minute battle after Youthful Hope's original opponent dropped out. Carlos and the panel gave it clearly to Poet for coming prepared to freestyle straight through all three rounds.",
    },
    clashSummary:
      "A spontaneous Clash Money Trials battle put together on the spot when Youthful Hope's scheduled opponent dropped out and Poet stepped up from the crowd. Poet brought fearless off-the-top grime/freestyle energy across all three rounds, while Youthful Hope landed a few clever written-style lines ('Top Cat', 'Nicolas Cage / Face Off', 'wedding ring') after recently coming out of hospital — ultimately losing 3-0 to Poet's nonstop freestyle drive.",
    performanceAnalysis: [
      {
        performer: "Poet",
        overview:
          "Fearless, nonstop energy stepping straight out of the crowd. Kept rhyming aggressively through all three rounds to take the unanimous 3-0.",
        lyricalThemes: "Cash Money jokes, Joker/Batman, Gohan/Goku, and Wu-Tang references.",
        keyTechnicalHighlights: [
          { title: "Last-Minute Step-Up", description: "Judges explicitly rewarded him for carrying all three rounds completely off the top." },
        ],
      },
      {
        performer: "Youthful Hope",
        overview:
          "Showed real resilience battling fresh out of hospital with sharp wordplay ('Face Off / Nicolas Cage', 'Candyman', 'real lies').",
        lyricalThemes: "Maddie McCann, Face Off, Candyman, and real-eyes/real-lies.",
        keyTechnicalHighlights: [
          { title: "Nicolas Cage / Face Off", description: "Clean horror-movie visual in Round 1." },
        ],
      },
    ],
    notableBars: [
      { performer: "Poet", theme: "Joker / Batman", bar: "Why so serious? I'm the Joker — rob him, then I Batman.", explanation: "Quick playful freestyle pocket." },
      { performer: "Poet", theme: "Gohan not Goku", bar: "This guy said he's going hard — I call him Gohan, not Goku.", explanation: "Clean DBZ hierarchy flip." },
      { performer: "Poet", theme: "Fake Chain", bar: "Probably a fake watch — it's not a watch, that's a bracelet.", explanation: "Funny in-room callout." },
      { performer: "Poet", theme: "Wu-Tang / Flu", bar: "Like the Wu-Tang, sick like the flu — leave you in a coffin.", explanation: "Classic freestyle flow." },
      { performer: "Youthful Hope", theme: "Nicolas Cage", bar: "Peel it back to take your face off like Nicolas Cage.", explanation: "Sharp Round 1 movie flip." },
      { performer: "Youthful Hope", theme: "Candyman", bar: "You won't be able to sleep at night like you said Candyman five times.", explanation: "Fun horror reference." },
      { performer: "Youthful Hope", theme: "Lighter for Spoon", bar: "Only fire you've got is the lighter you use to heat up your spoon.", explanation: "Clean Round 2 punchline." },
      { performer: "Youthful Hope", theme: "Real Lies", bar: "I've got real eyes, so I can realise when you're telling real lies.", explanation: "Classic wordplay line." },
    ],
    oddMoments: [
      "Put together completely on the spot when Poet stepped up from the crowd to replace a no-show.",
    ],
    coolMoments: [
      "Both MCs earning props from Carlos for keeping the Trials card moving on zero notice.",
    ],
    postBattleContext:
      "A memorable last-minute 3-0 win for Poet on Clash Money Trials.",
  },
  "youthful-hope-vs-tubz": {
    winner: "Tubz",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Tubz",
      summary:
        "Unjudged on tape. Tubz takes a clear LOTA verdict after Youthful Hope choked right out of the gate in Round 1 and called time early, while Tubz controlled the room with sharper freestyle punches.",
    },
    clashSummary:
      "The opening Clash Money Trials 3.0 battle pitting Youthful Hope against Tubz. Youthful Hope opened with a rough choke — prompting Tubz's instant 'minute of silence' line — before bouncing back with solid Round 2–3 rhymes ('RhymeZone', 'psychotherapy'). Tubz dominated the laughs throughout with 'homeless Cain Dingle', 'no nostrils sleeping bags', and playful freestyle comebacks.",
    performanceAnalysis: [
      {
        performer: "Tubz",
        overview:
          "Quick-witted and comfortable in the room. Turned Youthful Hope's opening stumble into an immediate crowd pop and kept firing.",
        lyricalThemes: "Minute of silence, Cain Dingle, nostrils sleeping bags, and ultrasound dad jokes.",
        keyTechnicalHighlights: [
          { title: "Minute of Silence", description: "Instant rebuttal to Youthful Hope's opening choke." },
        ],
      },
      {
        performer: "Youthful Hope",
        overview:
          "Recovered nicely after a brutal Round 1 choke, landing a funny self-aware psychotherapy/RhymeZone stretch in Round 2.",
        lyricalThemes: "Gravity polarity, psychotherapy, RhymeZone.com, and lisp jokes.",
        keyTechnicalHighlights: [
          { title: "RhymeZone", description: "Sharp jab: 'we can blatantly see you used RhymeZone.com'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Tubz", theme: "Minute of Silence", bar: "Has someone died in the place? My man gave a minute of silence with a brave silent face.", explanation: "Devastating Round 1 rebuttal." },
      { performer: "Tubz", theme: "Cain Dingle", bar: "Why do you look like a homeless version of Cain Dingle?", explanation: "Classic UK soap roast." },
      { performer: "Tubz", theme: "Nostril Sleeping Bags", bar: "Your nostrils are so big, when you look down you use them as sleeping bags for your shoes.", explanation: "Big crowd laugh." },
      { performer: "Tubz", theme: "Not a Ramp, a Crane", bar: "Your mom don't need a ramp — she needs a crane.", explanation: "Blunt fat joke." },
      { performer: "Youthful Hope", theme: "Psychotherapy", bar: "Try digging up my height or the fact I go to psychotherapy.", explanation: "Funny self-aware Round 2 angle." },
      { performer: "Youthful Hope", theme: "RhymeZone", bar: "We can blatantly see you used RhymeZone.com.", explanation: "Clean battle-rap critique." },
      { performer: "Youthful Hope", theme: "First Girl You Kissed", bar: "I got a blowjob off the first girl you kissed — right before you kissed her.", explanation: "Cheeky Round 2 closer." },
    ],
    oddMoments: [
      "Youthful Hope froze completely in Round 1, setting up Tubz's 'minute of silence' opener.",
    ],
    coolMoments: [
      "Tubz capitalising instantly on the opening stumble to win over the Trials 3.0 room.",
    ],
    postBattleContext:
      "A solid Trials 3.0 victory for Tubz.",
  },
  "zaim-vs-tez": {
    winner: "Zaim",
    resultSource: "official",
    score: "3-0",
    judges: ["Judge 1", "Judge 2", "Pete Cashmore"],
    judgementSummary: {
      verdict: "Zaim 3-0",
      summary:
        "Unanimous 3-0 official judges' win for Zaim. Pete Cashmore scored it 3-0 Zaim on content and projection, while all judges praised Zaim's crowd control and noted Tez improved massively from his last clash.",
    },
    clashSummary:
      "A fun Clash Money Trials clash pairing rising star Zaim against Long Eaton's Tez. Tez showed real improvement with energetic shots ('Kim K', 'Frodo', 'propane'), though talking through Zaim's rounds drew a cheeky 'disqualified' joke from Pete Cashmore. Zaim cruised to a 3-0 sweep with polished personality, Sonic/Hulk Hogan flips, a killer 'three personas passed away' angle, and a Matrix/Agent Smith pocket.",
    performanceAnalysis: [
      {
        performer: "Zaim",
        overview:
          "Charismatic, structured, and effortlessly in command of the room — sweeping all three judges cleanly.",
        lyricalThemes: "Tez's name changes (Tez/Young D/DC), Hell's Kitchen, Matrix/Agent Smith, and checkers vs chess.",
        keyTechnicalHighlights: [
          { title: "Three Personas", description: "Clever angle mocking Tez switching names three times in six months." },
          { title: "Playing Checkers", description: "Clean closer: 'you're playing checkers screaming checkmate'." },
        ],
      },
      {
        performer: "Tez",
        overview:
          "Big improvement in confidence and energy, earning praise from the panel even in a 3-0 loss.",
        lyricalThemes: "Kim K/Frodo, propane flip, and Osama blow-up joke.",
        keyTechnicalHighlights: [
          { title: "Rolling a Fag Mid-Round", description: "Playful moment noted post-battle: 'rolling a fag for his third, gangster as fuck'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Zaim", theme: "Hell's Kitchen", bar: "Drag you into Hell's Kitchen and get stabbed with the cutlery.", explanation: "Clean Round 1 imagery." },
      { performer: "Zaim", theme: "Gunpowder Jam Sandwich", bar: "I spit fire like I sprinkled gunpowder inside my jam sandwich.", explanation: "Playful Round 1 closer." },
      { performer: "Zaim", theme: "Nobody in Audience", bar: "Your song's called Nobody — because there's nobody in your audience.", explanation: "Sharp music critique." },
      { performer: "Zaim", theme: "Three Personas", bar: "You've called yourself Tez, Young D, and DC — after this battle, all three personas will have passed away.", explanation: "Standout Round 3 angle." },
      { performer: "Zaim", theme: "Matrix / Agent Smith", bar: "Get a bar to your face like Agent Smith when Neo in The Matrix was waving sticks.", explanation: "Slick movie reference." },
      { performer: "Zaim", theme: "Checkers / Checkmate", bar: "You're playing checkers screaming checkmate without even checking the score.", explanation: "Clean closing punchline." },
      { performer: "Tez", theme: "Frodo", bar: "You're bare ugly — kind of looking like Frodo.", explanation: "Simple quick roast." },
      { performer: "Tez", theme: "Propane", bar: "What kind of name is propane anyway? I'll slap your lips off.", explanation: "Funny Round 3 jab." },
      { performer: "Tez", theme: "Homemade Rocket", bar: "Tie your ass to a homemade rocket and launch you straight into orbit.", explanation: "High-energy closing threat." },
    ],
    oddMoments: [
      "Tez was rolling a cigarette right before Round 3, drawing laughs from the judges.",
    ],
    coolMoments: [
      "Pete Cashmore calling it a crisp 'three to zip' for Zaim while praising Tez's massive progress.",
    ],
    postBattleContext:
      "A clean 3-0 win powering Zaim straight into the Clash Money main-card conversation.",
  },
  "double-l-vs-oshea": {
    winner: "O'Shea",
    resultSource: "lota",
    judgementSummary: {
      verdict: "O'Shea",
      summary:
        "Unjudged Wolverhampton dream battle at Yolo Bar. In a hilarious, chaotic classic, O'Shea takes the LOTA edge with iconic comedy ('Buckaroo', 'potato skins', 'Special Olympics', 'Morrison's frozen section', 'hash money / moustache money / cash money').",
    },
    clashSummary:
      "Hosted by Pete Clashmore at Yolo Bar, Wolverhampton's own Double L finally squared off with battle-rap legend O'Shea in a dream matchup years in the making. Both kept it hilariously loose, trading brutal Midlands-vs-Scouse banter, drug jokes, and wild freestyles. O'Shea stole the room with effortless comedic timing — 'Buckaroo', 'Special Olympics', 'smoke weed through potato skins', 'five car stereos missing', 'DFS couch potato', and an all-time 'money' closer.",
    performanceAnalysis: [
      {
        performer: "O'Shea",
        overview:
          "Pure, unfiltered O'Shea magic — hilarious, chaotic, and completely unbothered, turning every random tangent into a room-shaking laugh.",
        lyricalThemes: "Buckaroo, Scouse/Wolves banter, Morrison's frozen section, DFS couch potato, and the 'money' closer.",
        keyTechnicalHighlights: [
          { title: "DFS Couch Potato", description: "Classic O'Shea absurdism delivered deadpan." },
          { title: "Clash Money Closer", description: "Unforgettable run: 'hash money, moustache money, fash money, Kim Kardashian money, cash money'." },
        ],
      },
      {
        performer: "Double L",
        overview:
          "Proud hometown performance holding his own right alongside a UK legend — sharp, game, and funny throughout.",
        lyricalThemes: "Five car stereos missing, JLS/JSL, WCW Nitro, and Sean Dyche/pies.",
        keyTechnicalHighlights: [
          { title: "Five Car Stereos", description: "Instant crowd laugh flipping the Scouse-in-Wolves stereotype." },
        ],
      },
    ],
    notableBars: [
      { performer: "O'Shea", theme: "Buckaroo", bar: "Your favourite computer game was Buckaroo.", explanation: "Iconic O'Shea opening gag." },
      { performer: "O'Shea", theme: "Potato Skins", bar: "I've got no papers, but I smoke weed through potato skins.", explanation: "Classic absurd line." },
      { performer: "O'Shea", theme: "Special Olympics", bar: "I've Double L limping like the Special Olympics.", explanation: "Vintage O'Shea shock punch." },
      { performer: "O'Shea", theme: "Colgate", bar: "Catch me in your mother's mouth like Colgate — lying to myself like she's me soulmate.", explanation: "Smooth comedic bar." },
      { performer: "O'Shea", theme: "Morrison's Frozen Section", bar: "For the last three years he's been the best rapper in the frozen section.", explanation: "Big crowd laugh." },
      { performer: "O'Shea", theme: "DFS Couch Potato", bar: "This guy's so dumb, he was in DFS trying to look for a couch potato.", explanation: "Pure O'Shea gold." },
      { performer: "O'Shea", theme: "Cash Money Closer", bar: "Hash money... moustache money... fash money... Kim Kardashian money... cash money.", explanation: "Legendary closing rhyme run." },
      { performer: "Double L", theme: "Five Car Stereos", bar: "Only been here five minutes — there's five car stereos missing.", explanation: "Hometown crowd pop." },
      { performer: "Double L", theme: "WCW Nitro", bar: "Don't bring trouble to O'Shea's nitro — like WCW.", explanation: "Fun wrestling nod." },
      { performer: "Double L", theme: "Tax Return", bar: "I gave him an ounce of herb and he filled out a tax return.", explanation: "Clever punchline." },
    ],
    oddMoments: [
      "Hosted by Pete Clashmore at Yolo Bar as Wolverhampton's long-awaited dream battle.",
    ],
    coolMoments: [
      "O'Shea's closing 'hash money / moustache money / cash money' sequence.",
    ],
    postBattleContext:
      "A beloved Clash Money Wolves classic uniting UK battle-rap royalty with Wolverhampton's hometown favourite.",
  },
  "tubz-vs-thin-lee": {
    winner: "Thin Lee",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Thin Lee",
      summary:
        "Unjudged crowd-reaction finish on tape at KOTR x Clash Money. Thin Lee takes the LOTA edge with cleaner written punchlines ('Norton antivirus', 'bank like a fruit bowl — never had three figs').",
    },
    clashSummary:
      "A compact KOTR x Clash Money crossover pitting Tubz against Thin Lee. Thin Lee came sharp with structured bars ('Norton antivirus', 'Tino / typhoon', 'bank like a fruit bowl — never had three figs'), while Tubz stayed gritty and playful with Derby pride and 'Paul O'Grady' lookalike roasts.",
    performanceAnalysis: [
      {
        performer: "Thin Lee",
        overview:
          "More polished and technically sharper across the short crossover exchange.",
        lyricalThemes: "Norton antivirus, rusty steel car metaphor, legal highs, and fruit bowl/three figs.",
        keyTechnicalHighlights: [
          { title: "Three Figs", description: "Clever closer: 'your bank's like your fruit bowl — never had three figs'." },
        ],
      },
      {
        performer: "Tubz",
        overview:
          "Direct, energetic Derby presence landing quick laughs ('Paul O'Grady', 'Page 3').",
        lyricalThemes: "Paul O'Grady lookalike, Page 3, and Derby pride.",
        keyTechnicalHighlights: [
          { title: "Paul O'Grady", description: "Instant cheeky opening jab." },
        ],
      },
    ],
    notableBars: [
      { performer: "Thin Lee", theme: "Norton Antivirus", bar: "Even Norton failed to protect me from your bars.", explanation: "Clean tech-themed opener." },
      { performer: "Thin Lee", theme: "Legal Highs / Spice", bar: "Instead of eating cereal, you pop the bowl with spice.", explanation: "Sharp local drug joke." },
      { performer: "Thin Lee", theme: "Three Figs", bar: "Your bank's like your fruit bowl — never had three figs.", explanation: "His cleverest wordplay of the clash." },
      { performer: "Thin Lee", theme: "TT / Typhoon", bar: "Spin man like a typhoon — take a break, I'm a Tino typhoon.", explanation: "Fun closing rhyme." },
      { performer: "Tubz", theme: "Paul O'Grady", bar: "Your dad looks like Paul O'Grady — your mom is Paul O'Grady.", explanation: "Funny UK TV laugh." },
      { performer: "Tubz", theme: "Page 3", bar: "Won't cover Page 3 even after you've drawn on it.", explanation: "Quick playful line." },
      { performer: "Tubz", theme: "Frisbee", bar: "Your mom gets tossed about more times than a frisbee.", explanation: "Simple crowd laugh." },
    ],
    oddMoments: [
      "Ended on a crowd cheer-off with no formal judges' verdict recorded on tape.",
    ],
    coolMoments: [
      "Thin Lee's 'bank like your fruit bowl — never had three figs' punchline.",
    ],
    postBattleContext:
      "A short, snappy KOTR x Clash Money crossover clash.",
  },
  "bard-vs-dirty-wallz": {
    winner: "Bard",
    resultSource: "official",
    judgementSummary: {
      verdict: "Bard (Crowd Vote)",
      summary:
        "Crowd-reaction decision at KOTR x Clash Money. After cheers for both MCs, the host called it clearly for Bard ('Bard got that one').",
    },
    clashSummary:
      "A high-energy KOTR x Clash Money crossover pitting reigning KOTR champ Bard against Clash Money's Dirty Wallz. Dirty Wallz brought fearless comedy ('Big Show / chokeslam', 'Donald Duck', 'Asperger King / Look Into My Eyes', 'Dr. Robotnik'). Bard came razor-sharp and ruthless — tearing into Wallz's 'Attack on Titan' name, 'Syndrome of a Down', 'BMI', 'ginger stepson', and 'MK Dons' — to capture the crowd vote.",
    performanceAnalysis: [
      {
        performer: "Bard",
        overview:
          "Commanding, polished, and funny — effortlessly handled the away crowd with sharp wordplay and great pacing.",
        lyricalThemes: "Rupert Grint/Weasley, Attack on Titan, MK Dons, Syndrome of a Down, and BMI.",
        keyTechnicalHighlights: [
          { title: "Syndrome of a Down", description: "Clever metal-band wordplay opening Round 3." },
          { title: "MK Dons", description: "Sharp geographical jab mocking Dirty Wallz's battle history." },
        ],
      },
      {
        performer: "Dirty Wallz",
        overview:
          "Fearless and hilarious — landed some of the biggest laughs of his career with 'Asperger King' and 'Dr. Robotnik'.",
        lyricalThemes: "KOTR wrestling title, Big Show/HBK, Caitlyn Jenner/Rachel, and Asperger King.",
        keyTechnicalHighlights: [
          { title: "Look Into My Eyes", description: "Hilarious Round 2 punchline mocking Bard's music video." },
        ],
      },
    ],
    notableBars: [
      { performer: "Dirty Wallz", theme: "Big Show / Chokeslam", bar: "Fuck a chokeslam — if I grab your throat in a fight it's tap or you die.", explanation: "Clean wrestling rebuttal." },
      { performer: "Dirty Wallz", theme: "Look Into My Eyes", bar: "The song was called 'Look Into My Eyes' — you're so autistic you couldn't look them in their eyes.", explanation: "Huge crowd laugh in Round 2." },
      { performer: "Dirty Wallz", theme: "Dr. Robotnik", bar: "I'm the boss with the metal shells like Dr. Robotnik.", explanation: "Fun Sonic gaming nod." },
      { performer: "Dirty Wallz", theme: "Choppers / Helicopters", bar: "Only man in battle who says his man's got choppers — and they're actual helicopters.", explanation: "Hilarious Round 3 roast." },
      { performer: "Bard", theme: "Rupert Grint", bar: "Fuck the fat Rupert Grint... soon as the Titan shows muscle, you'll see walls coming down.", explanation: "Clever Attack on Titan / Dirty Wallz flip." },
      { performer: "Bard", theme: "Lost to Blunt Ted", bar: "And you lost to Blunt Ted — that's God telling you something, Titan.", explanation: "Savage Round 1 closer." },
      { performer: "Bard", theme: "Syndrome of a Down", bar: "Dirty Wallz is in a metal band — freaking Syndrome of a Down.", explanation: "Instant crowd pop." },
      { performer: "Bard", theme: "BMI", bar: "You're claiming you're my equal — why? Well, your BMI.", explanation: "Crisp short fat joke." },
    ],
    oddMoments: [
      "Both MCs brought peak banter in a spirited KOTR vs Clash Money crossover.",
    ],
    coolMoments: [
      "Bard turning 'Dirty Wallz' into an 'Attack on Titan' wall scheme.",
      "Dirty Wallz's 'Look Into My Eyes' video angle.",
    ],
    postBattleContext:
      "A headline KOTR x Clash Money crowd-pleaser won by Bard on the cheer-off.",
  },
  "blunt-ted-vs-see-why": {
    winner: "CY",
    resultSource: "lota",
    judgementSummary: {
      verdict: "CY",
      summary:
        "Crowd-vote finish on tape at KOTR x Clash Money (the hosts admitted they forgot to appoint judges). CY takes the LOTA edge with sharper angles ('Windows 95', 'Arsenal / Wenger / Cazorla', 'turkey twisters / Rizlas', '34 and still burning drawers').",
    },
    clashSummary:
      "A fierce, personal KOTR x Clash Money grudge match pitting Blunt Ted against CY (Swamp Dons). Blunt Ted brought sharp critiques of CY's posh-to-roadman accent switching ('Mrs. Doubtfire / Big Momma's House', 'C-3PO') and went extremely dark in Round 3. CY answered with razor-sharp comedy ('Windows 95', 'Arsenal / Wenger / Cazorla / Sanchez', 'turkey twisters with Rizlas for napkins', '34 and still burning drawers') to claim the LOTA edge.",
    performanceAnalysis: [
      {
        performer: "CY",
        overview:
          "Polished, witty, and deadly with the Arsenal football scheme and relentless broke-dad roasts.",
        lyricalThemes: "Blunt Ted's age (34), Windows 95, Arsenal football scheme, and turkey twisters / Rizlas.",
        keyTechnicalHighlights: [
          { title: "Arsenal Football Scheme", description: "Links Wenger, Arteta, Cazorla in the hole, and 'too chilly / Sanchez'." },
          { title: "Turkey Twisters / Rizlas", description: "Hilarious Christmas-dinner poverty punch." },
        ],
      },
      {
        performer: "Blunt Ted",
        overview:
          "Aggressive and sharp early on CY's accent switching ('Nicki Minaj / Mrs. Doubtfire'), before going too dark in Round 3.",
        lyricalThemes: "Posh-to-roadman accent switch, C-3PO, and dark Round 3 accusations.",
        keyTechnicalHighlights: [
          { title: "C-3PO", description: "Clever acronym: 'Clash Money's Pedo 3-0'." },
        ],
      },
    ],
    notableBars: [
      { performer: "Blunt Ted", theme: "Nicki Minaj Accent", bar: "You switch accents in your battles that much I should call you Nicki Minaj.", explanation: "Sharp delivery roast." },
      { performer: "Blunt Ted", theme: "C-3PO", bar: "Your style is robotic, I should call you C-3PO — Clash in the Pedal 3-0.", explanation: "Creative acronym flip." },
      { performer: "Blunt Ted", theme: "Ronald History", bar: "I'll do what McDonald's did in 2011 and make this Ronald history.", explanation: "Slick KOTR wordplay." },
      { performer: "CY", theme: "Windows 95", bar: "You're so old you still use Windows 95 and have a floppy disk collection.", explanation: "Funny age roast." },
      { performer: "CY", theme: "Arsenal Scheme", bar: "Can't go the distance like Arteta... house too chilly so she's calling Sanchez.", explanation: "Crisp football wordplay." },
      { performer: "CY", theme: "Rizlas for Napkins", bar: "Instead of a carved turkey, they were served turkey twisters — no napkins, so all you used was Rizlas.", explanation: "Huge crowd laugh." },
      { performer: "CY", theme: "34 & Burning Drawers", bar: "He's 34 and still burning drawers.", explanation: "Blunt Round 2 knockout line." },
    ],
    oddMoments: [
      "The hosts openly admitted after Round 3: 'we fucked up and didn't appoint judges, so we're going KOTR style (crowd vote)'.",
    ],
    coolMoments: [
      "CY's Arsenal football scheme and 'Rizlas for napkins' line.",
    ],
    postBattleContext:
      "A heated KOTR x Clash Money showdown showcasing CY's sharp comedic pen.",
  },
  "eljay-vs-bombshell": {
    winner: "Bombshell",
    resultSource: "official",
    judgementSummary: {
      verdict: "Bombshell",
      summary:
        "Unanimous official judges' win for Bombshell at KOTR x Clash Money. CY and the judges credited Eljay for a strong, hard Round 1, then gave Rounds 2 and 3 cleanly to Bombshell.",
    },
    clashSummary:
      "A standout female clash at KOTR x Clash Money pitting Nottingham's Eljay against neuroscientist/battler Bombshell. Eljay came out swinging hard in Round 1 ('Cadillac Ron', 'Blizzard vs Mark Grist', 'Igor's daughter', 'Anne Robinson and Mick Hucknall'), winning plenty of respect early. Bombshell completely took over in Rounds 2 and 3 with elite, creative writing ('Large Hadron Collider', 'Ghostbusters vacuum', 'Jon Snow / killed by your own team', 'nuclear bunker').",
    performanceAnalysis: [
      {
        performer: "Bombshell",
        overview:
          "Fierce, witty, and effortlessly intellectual. Her scientific and pop-culture wordplay completely dominated Rounds 2 and 3.",
        lyricalThemes: "Neuroscientist pride, Large Hadron Collider, nuclear bunker, Jon Snow, and Ghostbusters.",
        keyTechnicalHighlights: [
          { title: "Large Hadron Collider", description: "Clever physics punch tailored directly to her background." },
          { title: "Jon Snow", description: "Brutal Game of Thrones closer in Round 3." },
        ],
      },
      {
        performer: "Eljay",
        overview:
          "Fearless Round 1 opener ('Blizzard and Mark Grist', 'Igor's daughter') that impressed every judge before fading in Round 3.",
        lyricalThemes: "Spoken-word drama club, Anne Robinson/Mick Hucknall, and Myra Hindley haircut.",
        keyTechnicalHighlights: [
          { title: "Anne Robinson & Mick Hucknall", description: "Hilarious Round 2 lookalike line." },
        ],
      },
    ],
    notableBars: [
      { performer: "Eljay", theme: "Blizzard & Mark Grist", bar: "I blame that battle between Blizzard and Mark Grist — now every toff that fails drama thinks they can do this.", explanation: "Sharp UK battle-rap critique." },
      { performer: "Eljay", theme: "Igor's Daughter", bar: "A name like Bombshell, I was expecting some busty blonde — we get Igor's daughter.", explanation: "Big Round 2 laugh." },
      { performer: "Eljay", theme: "Anne Robinson / Hucknall", bar: "You look like the outcome if Anne Robinson and Mick Hucknall were to procreate.", explanation: "Savage visual roast." },
      { performer: "Bombshell", theme: "Neuroscientist", bar: "I'm a neuroscientist, not a drama kid — and I ain't a fucking toff.", explanation: "Clean Round 1 rebuttal." },
      { performer: "Bombshell", theme: "Large Hadron Collider", bar: "More physics than the Large Hadron Collider.", explanation: "Iconic science wordplay." },
      { performer: "Bombshell", theme: "Nuclear Bunker", bar: "We've kickstarted a nuclear bunker to bury your sounds.", explanation: "Slick Round 2 punch." },
      { performer: "Bombshell", theme: "Jon Snow", bar: "You'll get shagged by your own team like they murdered Jon Snow.", explanation: "Brilliant Game of Thrones flip." },
      { performer: "Bombshell", theme: "Ghostbusters", bar: "I'll suck you up with a vacuum like Ghostbusters do.", explanation: "Playful Round 3 closer." },
    ],
    oddMoments: [
      "Eljay cut her Round 3 short after the 'Myra Hindley' haircut line, handing Bombshell an easy final round.",
    ],
    coolMoments: [
      "CY and all judges praising the high-level clash between two standout female battlers.",
    ],
    postBattleContext:
      "A highlight-reel KOTR x Clash Money win for Bombshell.",
  },
  "grazza-vs-ollie-walker": {
    winner: "Grazza",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Grazza",
      summary:
        "Unjudged on tape at KOTR x Clash Money. Grazza takes a clear LOTA verdict with sharper comedy and creative angles ('skull caps as nipple tassels', 'Ty Healy's hairline', 'own breadmaker', 'Smiler Ride', 'Edward/Esther', 'David Bowie album').",
    },
    clashSummary:
      "A wild KOTR x Clash Money clash pitting Peterborough's Grazza against Nottingham's Ollie Walker. Ollie opened strong with a hilarious 'bobblehead / massive forehead' scheme and 'Ronnie / Corbis' jab. Grazza answered relentlessly with laugh-out-loud punches ('skull caps as nipple tassels', 'further back than Ty Healy's hairline', 'I own and use my own breadmaker', 'Hulk Hogan N-bomb', and a sharp 'David Bowie album' closer).",
    performanceAnalysis: [
      {
        performer: "Grazza",
        overview:
          "At his comedic best — fearless, absurd, and razor-sharp from start to finish.",
        lyricalThemes: "Skull-cap nipple tassels, Ty Healy hairline, breadmaker pride, Smiler Ride, and David Bowie.",
        keyTechnicalHighlights: [
          { title: "Own Breadmaker", description: "Hilarious twist on gully rap: '60% more gullied than you and I own and use my own breadmaker'." },
          { title: "David Bowie Album", description: "Timely 2016 closer: 'as likely to get signed as my David Bowie album'." },
        ],
      },
      {
        performer: "Ollie Walker",
        overview:
          "Funny Round 1 opener ('massive forehead / real-life bobblehead') before slipping late.",
        lyricalThemes: "Forehead/bobblehead, orc/incest jokes, and souffle softness.",
        keyTechnicalHighlights: [
          { title: "Real-Life Bobblehead", description: "Crowd-pleasing opening visual." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ollie Walker", theme: "Bobblehead", bar: "What is it like living life as a real-life bobblehead?", explanation: "Big Round 1 laugh." },
      { performer: "Ollie Walker", theme: "Own Orbit", bar: "I bet that forehead has its own orbit.", explanation: "Quick follow-up jab." },
      { performer: "Ollie Walker", theme: "Soft Like a Souffle", bar: "You still think you're hard, but you're soft like a souffle.", explanation: "Playful Round 2 roast." },
      { performer: "Grazza", theme: "Skull Caps", bar: "That bitch wears skull caps as nipple tassels.", explanation: "Instant crowd pop." },
      { performer: "Grazza", theme: "Ty Healy's Hairline", bar: "Me and her go further back than Ty Healy's hairline.", explanation: "Classic Clash Money stray shot." },
      { performer: "Grazza", theme: "Own Breadmaker", bar: "I'm 60% more gullied than you and I own and use my own breadmaker.", explanation: "Hilarious deadpan comedy." },
      { performer: "Grazza", theme: "Smiler Ride", bar: "One word, they're cutting off limbs like the Smiler Ride.", explanation: "Dark, topical Alton Towers punch." },
      { performer: "Grazza", theme: "Edward / Esther", bar: "His name is Edward, but prefers the name Esther much better.", explanation: "Sharp Round 3 jab." },
      { performer: "Grazza", theme: "David Bowie Album", bar: "In 2016 you're about as likely to get signed as my David Bowie album.", explanation: "Sharp closing reference." },
    ],
    oddMoments: [
      "No judges' verdict was captured on tape after the clash wrapped.",
    ],
    coolMoments: [
      "Grazza dropping 'I own and use my own breadmaker' with a totally straight face.",
    ],
    postBattleContext:
      "Another hilarious showcase proving Grazza was one of the funniest voices on Clash Money.",
  },
  "kinell-vs-max": {
    winner: "Kinell",
    resultSource: "official",
    judgementSummary: {
      verdict: "Kinell",
      summary:
        "Unanimous official judges' win for Kinell at KOTR x Clash Money. Every judge voted Kinell cleanly — praising him as 'nailed it' and 'slowly becoming one of my new favourites'.",
    },
    clashSummary:
      "One of the funniest clashes of the entire KOTR x Clash Money crossover, pitting North Wales's Kinell against Geordie battler Max. Max landed a solid 'Dudley Boys' and 'Marks & Spencer' line early, before Kinell unleashed an absolute comedy clinic — 'Spuggy and Geoff from Byker Grove', 'Tom Cleverley', 'Father Ted / ecumenical matter', 'Wang Chu / Yu Ni', 'Gryffindor Glock', and a brutal Round 3 roasting Max's emo/MySpace phase ('Ian Watkins in A minor').",
    performanceAnalysis: [
      {
        performer: "Kinell",
        overview:
          "Pure stand-up level battle rap — judges were laughing all the way through and declared him a new favourite.",
        lyricalThemes: "Byker Grove/Geordie roasts, Father Ted, Wang Chu, Gryffindor Glock, and emo/MySpace phase.",
        keyTechnicalHighlights: [
          { title: "Ian Watkins / A Minor", description: "Brutal Round 3 shock pun." },
          { title: "Gryffindor Glock", description: "Hilarious Harry Potter gun-bar parody." },
        ],
      },
      {
        performer: "Max",
        overview:
          "Good energy and clever early lines ('Dudley Boys', 'Marks & Spencer', 'American Dad'), just outgunned by Kinell's relentless comedy.",
        lyricalThemes: "Slim Jesus, Dudley Boys, Marks & Spencer, and James Bond.",
        keyTechnicalHighlights: [
          { title: "Dudley Boys", description: "Fun wrestling opening pop." },
        ],
      },
    ],
    notableBars: [
      { performer: "Max", theme: "Dudley Boys", bar: "Running big bodies through the table like the Dudley Boys.", explanation: "Fun wrestling opener." },
      { performer: "Max", theme: "Marks & Spencer", bar: "All of my clothes are from Marks and Spencer — you're such a gangster you don't know a Mark or a Spencer.", explanation: "Clever Round 1 wordplay." },
      { performer: "Max", theme: "American Dad", bar: "Roger that — you need to stop talking fishy like an American Dad.", explanation: "Playful cartoon nod." },
      { performer: "Kinell", theme: "Byker Grove", bar: "The illegitimate love child of Spuggy and Geoff from Byker Grove.", explanation: "Spot-on Newcastle nostalgia roast." },
      { performer: "Kinell", theme: "Tom Cleverley", bar: "I'm an Evertonian that drinks heavily — I'll smash Newcastle in the final minute, Tom Cleverley.", explanation: "Brilliant timely football punch." },
      { performer: "Kinell", theme: "Ecumenical Matter", bar: "Think you've got bars? That would be an ecumenical matter.", explanation: "Instant classic Father Ted reference." },
      { performer: "Kinell", theme: "Gryffindor Glock", bar: "Bullets the size of horses' dicks... if I see a Gryffindor Glock.", explanation: "Hilarious parody of exaggerated gun bars." },
      { performer: "Kinell", theme: "Ian Watkins / A Minor", bar: "This lad's into his Lostprophets — Ian Watkins in A minor.", explanation: "Devastating Round 3 punch." },
      { performer: "Kinell", theme: "MySpace / MCR", bar: "Not been long since he had My Chemical Romance as his MySpace profile song.", explanation: "Classic emo-phase roast." },
      { performer: "Kinell", theme: "Anemic Camel", bar: "Face like an anemic camel's minge — we'll all forgive you if you grow back the fringe.", explanation: "Unforgettable visual closer." },
    ],
    oddMoments: [
      "Kinell joked straight after 'that would be an ecumenical matter' that he didn't even know what ecumenical meant.",
    ],
    coolMoments: [
      "Every judge unanimous for Kinell — calling him 'one of my new favourites' on KOTR x Clash Money.",
    ],
    postBattleContext:
      "A breakout crossover performance that made Kinell an instant favourite across both Clash Money and KOTR.",
  },
  "oshea-vs-matter": {
    winner: "Matter",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Matter (LOTA Editorial Verdict)",
      summary:
        "Unjudged on tape. Matter delivered the cleaner, tighter written opener with sharp wordplay and punches ('Sumo / SuBo', 'Pinochet', 'Young Metro', 'Andres Escobar'), while both veterans descended into a hilarious, chaotic freestyle/joke exchange featuring Zen, Bru-C, and P-Solja.",
    },
    clashSummary:
      "A long-awaited UK legend showdown between Leeds's Matter and Liverpool's O'Shea on Clash Money's main event stage. Matter came out firing with a polished written round — mixing 'Sumo / SuBo', 'Cluedo', 'Pinochet', 'Young Metro', 'Luna C', 'Ian McKellen', and 'Andres Escobar' — before O'Shea responded with classic off-the-cuff chaos, roasting Matter as a 'Proclaimer', 'Mr. Muscle without the muscle', 'Stephen Hawking without the chair', and dragging Zen and Bru-C into a wild back-and-forth freestyle cipher about H&M, New Look, Zara Man, and Jonás Gutiérrez.",
    performanceAnalysis: [
      {
        performer: "Matter",
        overview:
          "Brought the sharpest written material of the clash, stacking punchlines and classic UK battle references with composed delivery before gamely jumping into the freestyle chaos.",
        lyricalThemes: "Sumo/SuBo wordplay, Pinochet gun bars, Luna C / Ogmios callbacks, Andres Escobar, and deadpan JD Sports jokes.",
        keyTechnicalHighlights: [
          { title: "Pinochet / Cluedo / SuBo", description: "Relentless early punchline cadence in Round 1." },
          { title: "Andres Escobar Scheme", description: "Layered South American callback flipping Ogmios and Valderrama." },
          { title: "JD Sports Closer", description: "Classic shock-comedy closer capping off his written round." },
        ],
      },
      {
        performer: "O'Shea",
        overview:
          "Unfiltered Liverpool legend energy — skipped strict writtens to turn the main event into a crowd-pleasing freestyle roast session aimed at Matter, Zen, and Bru-C.",
        lyricalThemes: "Proclaimers, Mr. Muscle, Zimbabwean prime minister, Stephen Hawking, and high-street fashion roasts.",
        keyTechnicalHighlights: [
          { title: "Mr. Muscle / Match of the Day", description: "Signature rapid-fire simile chain ('raw I'mma give it ya')." },
          { title: "High-Street Freestyle", description: "Hilarious improvised roast flipping H&M, Primark, New Look, and Zara Man." },
        ],
      },
    ],
    notableBars: [
      { performer: "Matter", theme: "Sumo / SuBo", bar: "If O'Shea brings salt to the ring like sumo, I'm bringing out the heavy arms to let it sing like SuBo.", explanation: "Clever opening double pairing wrestling salt with Susan Boyle." },
      { performer: "Matter", theme: "Cluedo", bar: "Youth doesn't wanna play fight, he wants a tombstone — that's why he put a killer on the card like Cluedo.", explanation: "Clean board-game setup punch." },
      { performer: "Matter", theme: "Pinochet", bar: "Going on raw like Pinochet in the war — I'll pin O'Shea to the wall.", explanation: "Sharp historical name-flip and wordplay." },
      { performer: "Matter", theme: "Young Metro", bar: "You ain't making it to the on-beat round — you getting dropped before the beat like Young Metro don't trust ya.", explanation: "Timely producer-tag punch that popped the room." },
      { performer: "Matter", theme: "Luna C Callback", bar: "I'm about half as good as Luna, so it'll be a better back and forth with drastically less views.", explanation: "Self-aware UK battle rap humour." },
      { performer: "Matter", theme: "Ian McKellen", bar: "You don't understand the need for progression — your style's old and gay like Ian McKellen.", explanation: "Blunt, crowd-pleasing punchline." },
      { performer: "Matter", theme: "Andres Escobar", bar: "Ogmios had your number, then he charged like a credit card — you died for that old G like Andres Escobar.", explanation: "Smart layered South American/football reference." },
      { performer: "Matter", theme: "Cheap Quiche", bar: "Why do you always smell like quiche? Not even a nice quiche, cheap quiche.", explanation: "Absurd deadpan O'Shea roast." },
      { performer: "Matter", theme: "JD Sports", bar: "Do you remember when Flossie told you the baby's yours... because you shagged her in the kids' aisle at JD Sports.", explanation: "Outrageous Round 1 shock closer." },
      { performer: "O'Shea", theme: "Matter Name-Flip", bar: "Matter don't matter, bone matter, man will make matters, bone shatter, one punch will make his dome splatter.", explanation: "Classic O'Shea multi-syllabic opening rush." },
      { performer: "O'Shea", theme: "The Proclaimers", bar: "The first line that instantly came to my mind was a no-brainer — Matter, you look like a Proclaimer.", explanation: "Instant visual roast that landed straight away." },
      { performer: "O'Shea", theme: "Mr. Muscle", bar: "Lad, you look like Mr. Muscle without the muscle — skinnier than kids from Namibia.", explanation: "Signature O'Shea blunt comedy simile." },
      { performer: "O'Shea", theme: "Raw Simile Chain", bar: "Raw I'mma give it ya, cocaine straight from Bolivia... like a Zimbabwean prime minister... like Match of the Day with no Gary Lineker.", explanation: "Wild freestyle run keeping the crowd howling." },
      { performer: "O'Shea", theme: "Stephen Hawking", bar: "You look like Stephen Hawking without the chair — you look like Iron Solomon mixed with Iron Man.", explanation: "Back-to-back absurd visual comparisons." },
      { performer: "O'Shea", theme: "Axe Nose Flip", bar: "I say axe, axe, axe, because his first run was an accident.", explanation: "Sharp on-the-spot freestyle rebuttal." },
      { performer: "O'Shea", theme: "P-Solja Setup", bar: "How do I know what your knob looks like? P-Solja showed me a pic.", explanation: "Self-deprecating locker-room laugh." },
      { performer: "O'Shea", theme: "High-Street Clothes", bar: "H&M, New Look, you got all your shit from Zara Man.", explanation: "Classic improvised outfit roast aimed at the stage." },
      { performer: "O'Shea", theme: "Jonás Gutiérrez", bar: "How am I standing on stage with Gutiérrez? I swear he plays for Newcastle — I'm the manager.", explanation: "Hilarious left-field football comparison." },
    ],
    oddMoments: [
      "What started as a 1v1 veteran main event quickly turned into an improvised free-for-all as O'Shea started roasting Zen and Bru-C on stage.",
      "Matter dropped a whole tangent explaining where he keeps the 'can' underneath his TV stand.",
    ],
    coolMoments: [
      "Ten-plus years into both careers, Clash Money finally got Matter and O'Shea face-to-face on the same card.",
      "The room loved the unscripted banter between Leeds and Liverpool — pure grassroots UK battle rap chemistry.",
    ],
    postBattleContext:
      "A cult Clash Money main event remembered equally for Matter's sharp written opener and O'Shea turning the venue into a chaotic freestyle comedy show.",
  },
  "p-solja-vs-sykx": {
    winner: "Sykx",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Sykx (LOTA Editorial Verdict)",
      summary:
        "Unjudged grime clash on tape. Sykx brought higher grime energy, cleaner reloads, and the sharpest moments of the night — including the 'Jamaican Hulk Hogan', 'Go-Go Gadget', 'Anton Ferdinand', and the huge 'PS1 / PS2 hostel / I don't know you' Round 2 scheme — edging P-Solja despite P-Solja's solid opener and 'Swift 10k views' jab.",
    },
    clashSummary:
      "A fiery Leeds vs Birmingham grime clash hosted by Double L on Clash Money. P-Solja opened with 'more balls than a goalie' and 'Sykx is lonely', then leaned into Toy Story/Jade Goody wordplay and a shot at Swift ('get 10k views then chat to me'). Sykx fired back with relentless aggression and massive room reactions, roasting P-Solja as a 'skidded Jamaican Hulk Hogan' and 'Anton Ferdinand', accusing Dialect of writing his bars, and snapping in Round 2 with the crowd-shaking 'selling crack in a hostel / PS1 / PS2 / I don't know you' scheme.",
    performanceAnalysis: [
      {
        performer: "Sykx",
        overview:
          "Commanded the room with relentless grime delivery, sharp name-flips, and the biggest reload moment of the clash in Round 2.",
        lyricalThemes: "Jamaican Hulk Hogan, Go-Go Gadget, Anton Ferdinand, ghostwriting shots at Dialect, David Brent, and the PS1/PS2 hostel scheme.",
        keyTechnicalHighlights: [
          { title: "PS1 / PS2 Hostel Scheme", description: "Massive Round 2 build-up into the 'I don't know you' flip." },
          { title: "Jamaican Hulk Hogan / Go-Go Gadget", description: "Instant crowd-popping grime punchlines." },
          { title: "Anton Ferdinand", description: "Sharp football lookalike line into a 'Dialect writes them all' angle." },
        ],
      },
      {
        performer: "P-Solja",
        overview:
          "Came out with strong conviction and a few memorable jabs ('more balls than a goalie', 'Swift 10k views', 'lost to Pedro'), though stumbles and a loose freestyle finish kept him behind Sykx.",
        lyricalThemes: "Sykx is lonely, Toy Story/Jade Goody, techno raves, Swift 10k views, and Pedro loss.",
        keyTechnicalHighlights: [
          { title: "More Balls Than a Goalie", description: "Catchy opening hook with immediate crowd bounce." },
          { title: "Swift 10k Views", description: "Cheeky crew jab that sparked Sykx's explosive Round 2 response." },
        ],
      },
    ],
    notableBars: [
      { performer: "P-Solja", theme: "More Balls Than a Goalie", bar: "You've held more balls in them hands than a goalie — and if I kick off, you can't hold me.", explanation: "Punchy opening grime scheme that earned an early reaction." },
      { performer: "P-Solja", theme: "Sykx Is Lonely", bar: "Man saw P and he saw B and he wanted to start phoning homies — but Sykx ain't got none, Sykx is lonely.", explanation: "Simple, effective crowd hook." },
      { performer: "P-Solja", theme: "Any White Lad Called Gav", bar: "Bottle this youth for acting bad — you look like any white lad called Gav.", explanation: "Blunt visual insult that got a laugh." },
      { performer: "P-Solja", theme: "Earthworms With a Perm", bar: "Why are you constantly shouting 'no'? And you look like earthworms eating with a perm.", explanation: "Absurd lookalike roast." },
      { performer: "P-Solja", theme: "Toy Story / Jade Goody", bar: "No Toy Story, but you man are chasing Woody — when your chick's dead like Jade Goody.", explanation: "Dark Round 2 wordplay run." },
      { performer: "P-Solja", theme: "Swift 10k Views", bar: "Tell your boy Swift when he gets 10k views, fam, then he can chat to me.", explanation: "Direct crew shot that fired up Sykx's next round." },
      { performer: "P-Solja", theme: "Longer Than Zen's Nose", bar: "My man stretches his skin so long that his skin got longer than the nose of Zen.", explanation: "Playful freestyle callback aimed at the stage." },
      { performer: "P-Solja", theme: "Lost to Pedro", bar: "Everyone thinks you're going on hard — fam, you raw lost to Pedro.", explanation: "Direct battle-record angle closing out the freestyle." },
      { performer: "Sykx", theme: "Jamaican Hulk Hogan", bar: "So how can you say that you make P when he looks like a skidded Jamaican Hulk Hogan?", explanation: "Instant classic grime visual roast." },
      { performer: "Sykx", theme: "Go-Go Gadget", bar: "Draw for the tool like Go-Go Gadget — it's not a .22, make a man backflip.", explanation: "Sharp gun-bar cadence with heavy delivery." },
      { performer: "Sykx", theme: "Mum Was a Fed", bar: "Bullied at school because your mum was a fed — put all my man in the can.", explanation: "Aggressive street angle that landed cleanly." },
      { performer: "Sykx", theme: "Anton Ferdinand", bar: "You ain't a baller just because you look like Anton Ferdinand.", explanation: "Spot-on football comparison." },
      { performer: "Sykx", theme: "Dialect Writes Them All", bar: "Only guy who rates your bars — Dialect writes them all.", explanation: "Direct ghostwriting dig targeting P-Solja's camp." },
      { performer: "Sykx", theme: "David Brent", bar: "Yeah, it's ironic how you're in the office — you're more of a dick than David Brent.", explanation: "Clean pop-culture punch." },
      { performer: "Sykx", theme: "PS1 / PS2 Hostel Scheme", bar: "I remember selling crack in a hostel — wait, that's where I know you from! Knocking on that window like 'how much can I get for this PS1?'... 'how much can I get for this PS2?' I don't know you!", explanation: "Huge Round 2 reload scheme and the highlight of the clash." },
      { performer: "Sykx", theme: "Michael Owen", bar: "Any man wanna come through, well — gone back in the day like my name's Michael Owen.", explanation: "Clean grime closer capping off Round 2." },
    ],
    oddMoments: [
      "P-Solja had to restart his Round 2 bars multiple times before finally catching his rhythm.",
      "Double L opened the clash jokingly admitting he had no idea how to host before throwing it straight into the grime energy.",
    ],
    coolMoments: [
      "Sykx's 'PS1 / PS2 hostel / I don't know you' Round 2 scheme drew one of the biggest reactions on the Clash Money channel.",
      "P-Solja mentioning Swift set off an instant heated energy shift right before Sykx exploded into Round 2.",
    ],
    postBattleContext:
      "A staple early Clash Money grime clash that showcased Sykx's reload power and became one of the channel's most talked-about Birmingham-vs-Leeds encounters.",
  },
  "pamflit-vs-ty-healy": {
    winner: "Ty Healy",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Ty Healy (LOTA Editorial Verdict)",
      summary:
        "Unjudged on tape. Ty Healy delivered a ruthless, polished three-round title-champ performance ('Benjamin Button / Scrabble / Jimmy Savile', 'Boris Johnson', 'concentration camp', 'Mr. Tumble / 619', 'direct debit', 'Brandon Lee', 'handouts'), while Don't Flop veteran Pamflit suffered uncharacteristic chokes in both Rounds 2 and 3.",
    },
    clashSummary:
      "A high-profile Clash Money crossover pitting reigning Clash Money champion Ty Healy against Don't Flop veteran Pamflit (billed as his 75th battle). Ty Healy came out sharpest from the start with brutal personal angles, impressions, and punchlines — dismantling Pamflit's multi-syllabic style, career longevity, and appearance — before closing Round 3 with a devastating 'handouts' haymaker. Pamflit landed fun jokes in Round 1 ('camouflage', 'Sonic the Hedgehog') and flashes in Round 2 ('Gulpface Killer', 'Ty Helium'), but choked badly in both the second and third rounds, handing Ty Healy a commanding editorial win.",
    performanceAnalysis: [
      {
        performer: "Ty Healy",
        overview:
          "Composed, aggressive, and dialed in across all three rounds — proving why he held the Clash Money title while taking shots at both Pamflit and YouTube commenters.",
        lyricalThemes: "Benjamin Button / Scrabble / Jimmy Savile, Boris Johnson, concentration camp, Mr. Tumble / 619, direct debit, Brandon Lee, and handouts.",
        keyTechnicalHighlights: [
          { title: "Benjamin Button / Jimmy Savile", description: "Brutal Round 1 angle targeting Pamflit's career and appearance." },
          { title: "Direct Debit / Street Credit", description: "Clean crowd-pleasing bar that tied into his Clash Money champ status." },
          { title: "Pamflit / Handouts", description: "Cutting Round 3 name-flip closer." },
        ],
      },
      {
        performer: "Pamflit",
        overview:
          "Showed his signature quirky Don't Flop comedy in Round 1 and memorable turtle-trivia concepts, but severe chokes in Rounds 2 and 3 derailed his debut.",
        lyricalThemes: "Camouflage, 19/half of that, Sonic the Hedgehog, Gulpface Killer, Ty Helium, and Casey Jones/TMNT trivia.",
        keyTechnicalHighlights: [
          { title: "Camouflage Opener", description: "Effortless self-styled visual joke in Round 1." },
          { title: "Gulpface Killer / Ty Helium", description: "Brief bright spots between Round 2 stumbles." },
        ],
      },
    ],
    notableBars: [
      { performer: "Ty Healy", theme: "Holland & Barrett", bar: "I bet you love swallowing carrots, you get your vitamins from Holland & Barrett's... on cheat day he's got the coke and I'm not talking about cola.", explanation: "Clean multi-syllabic setup flipping straight into a punch." },
      { performer: "Ty Healy", theme: "Benjamin Button", bar: "How are you middle-aged with a baby face? That's like Benjamin Button getting stuck in a time machine.", explanation: "Creative angle dissecting Pamflit's 75-battle career." },
      { performer: "Ty Healy", theme: "Scrabble / Jimmy Savile", bar: "If you love the wordplay why don't you stick to playing Scrabble? Because in that apparel you look like a younger Jimmy Savile.", explanation: "Devastating Round 1 closer." },
      { performer: "Ty Healy", theme: "Boris Johnson", bar: "Looking like Boris Johnson if he signed up to one gym and then got rid of the blonde trim.", explanation: "Spot-on visual roast." },
      { performer: "Ty Healy", theme: "Concentration Camp", bar: "I still killed you off like a Nazi hating Pam — because you've been gassed but you lack the concentration camp.", explanation: "Dark, clever wordplay line." },
      { performer: "Ty Healy", theme: "Freddo Bars", bar: "I could keep going up like the prices on Freddo bars.", explanation: "Simple nostalgic punchline that Pamflit later flipped." },
      { performer: "Ty Healy", theme: "Mr. Tumble / 619", bar: "He's like Mr. Tumble entering the Royal Rumble thinking Rey Mysterio's a child — so he cheerfully declines and 619s your face off.", explanation: "Hilarious wrestling imagery opening Round 3." },
      { performer: "Ty Healy", theme: "Direct Debit", bar: "The type of guy to try and buy street credit then ask if he can set up a direct debit.", explanation: "Crowd-popping highlight of Ty's third round." },
      { performer: "Ty Healy", theme: "Brandon Lee", bar: "Apparently you're the man to beat — well if it's mandatory watch how this fireworks, you will die like Brandon Lee.", explanation: "Sharp film-reference punch." },
      { performer: "Ty Healy", theme: "Handouts Closer", bar: "In real life you are whack, but in battle rap you're the man now — with a name like Pamflit, you've literally been given handouts.", explanation: "Perfect Round 3 name-flip haymaker." },
      { performer: "Pamflit", theme: "Camouflage", bar: "You were wearing camouflage, that's the stupidest gear — you've been here for two hours and no one knew you were here.", explanation: "Classic Pamflit observational joke." },
      { performer: "Pamflit", theme: "Bouncer ID", bar: "His girlfriend didn't get in, she said she was 19 — I had to laugh when the bouncer saw her ID, she was half of that.", explanation: "Shock-comedy line early in Round 1." },
      { performer: "Pamflit", theme: "Sonic the Hedgehog", bar: "You should get a life-size tattoo of Sonic the Hedgehog on the top of your head chasing your nose ring.", explanation: "Surreal visual joke aimed at Ty's piercing." },
      { performer: "Pamflit", theme: "Curly Wurly Flip", bar: "He said my price goes up like a Freddo bar — yeah, now it goes in your mum's vagina, Curly Wurly.", explanation: "Quick cheeky rebuttal opening Round 2." },
      { performer: "Pamflit", theme: "Gulpface Killer", bar: "He's in a Wu-Tang tribute group — his name's the Gulpface Killer.", explanation: "Funny mid-round jab after recovering from a stumble." },
      { performer: "Pamflit", theme: "Ty Helium", bar: "He should call himself Ty Helium because his voice is quite squeaky.", explanation: "Playful name-flip mocking Ty's delivery." },
      { performer: "Pamflit", theme: "Sesame Street Flip", bar: "He said I look like Big Bird, but nothing about you says 'Sesame Street' — says to me street.", explanation: "Clever quick flip opening Round 3." },
      { performer: "Pamflit", theme: "Casey Jones / Turtle Bars", bar: "I got fucked off Casey Jones like I was April O'Neil — see, I got great big fat dirty ass turtle bars.", explanation: "Peak absurd Pamflit trivia energy despite the Round 3 stumble." },
    ],
    oddMoments: [
      "Pamflit admitted mid-round that he had never choked before in his life — then ended up stumbling in both Round 2 and Round 3.",
      "Ty Healy paused his second round specifically to address negative YouTube commenters.",
    ],
    coolMoments: [
      "Ty Healy delivered one of the sharpest title-champion showings on Clash Money, even working in a full Pamflit multi-syllabic impression.",
      "Pamflit brought authentic Ninja Turtles trivia (Mondo Gecko and Donatello's original yellow mask) into Round 3.",
    ],
    postBattleContext:
      "A landmark Clash Money crossover clash that cemented Ty Healy's run as champion while standing as one of the rare nights Pamflit stumbled on camera.",
  },
  "metaphor-vs-leetabix": {
    winner: "Leetabix",
    resultSource: "official",
    judgementSummary: {
      verdict: "Leetabix (Official Judges' Decision)",
      summary:
        "Unanimous official judges' win for Leetabix on his debut battle (Clash Money Trials). Every judge gave it to Leetabix because Metaphor choked in all three rounds while Leetabix brought his A-game, cleaner delivery, and sharper jokes — including the brutal Round 3 house-party story.",
    },
    clashSummary:
      "Recorded at Clash Money's Nuclear Power EP launch, this Trials clash saw Clash Money's regular photographer Leetabix step into the ring for his very first battle against veteran Metaphor. Metaphor opened with a sharp phone-bars warning and Linkin Park/Rock City jabs, plus a solid 'slaughterhouse / Red's' angle in Round 2, but choked in every single round. Leetabix seized the opportunity with confident comedy — flipping Metaphor's name into 'Mighty Morphin Megazord', roasting his eyesight ('chameleon') and alleged cheating, and closing with a wild personal story about Metaphor vomiting off a balcony onto a stranger's head.",
    performanceAnalysis: [
      {
        performer: "Leetabix",
        overview:
          "Impressed judges immediately in his debut battle — composed, funny, and ruthless enough to punish Metaphor's chokes across all three rounds.",
        lyricalThemes: "Megazord/Leprechaun name-flips, chameleon eyesight, serial cheat angle, and the infamous balcony vomit story.",
        keyTechnicalHighlights: [
          { title: "Mighty Morphin / Lucky Charms", description: "Clever opening sequence flipping Metaphor's name and cereal jokes." },
          { title: "Balcony Vomit Story", description: "Unforgettable Round 3 personal closer that sealed the judges' decision." },
        ],
      },
      {
        performer: "Metaphor",
        overview:
          "Had good initial concepts (reception/phone bars, Red's slaughterhouse, design history for Cryptic/Nixie/FLE), but choking in all three rounds cost him the battle cleanly.",
        lyricalThemes: "Phone-bar reception, Captain Crunch/Linkin Park, slaughterhouse/Red's, and 2008-09 graphic design credits.",
        keyTechnicalHighlights: [
          { title: "Bars on Your Phone", description: "Strong opening line about Clash Money Trials standards." },
          { title: "Red's Slaughterhouse", description: "Best stretch of his Round 2 before the choke hit." },
        ],
      },
    ],
    notableBars: [
      { performer: "Metaphor", theme: "Phone Reception", bar: "The only time you should be checking for bars on your phone is when you're checking for reception.", explanation: "Clean opening shot that popped the room before Round 1 even began." },
      { performer: "Metaphor", theme: "Linkin Park", bar: "The only time he listens to hip hop is when he listens to Linkin Park.", explanation: "Simple, effective genre jab." },
      { performer: "Metaphor", theme: "Rock City Pits", bar: "Catching him up Rock City in the pits, banging his head throwing up that devil sign.", explanation: "Local Nottingham dig painting Leetabix as a metalhead." },
      { performer: "Metaphor", theme: "Red's Slaughterhouse", bar: "You've entered my slaughterhouse — throw you in the freezer, take you to Red's, cook you up, and serve you to all of your mates.", explanation: "His best Round 2 concept before choking." },
      { performer: "Metaphor", theme: "08-09 Design History", bar: "Back in 08-09 I was speaking my designs — Cryptic, Nixie, FLE, CRS.", explanation: "Veteran credentials angle mid-Round 2." },
      { performer: "Metaphor", theme: "Chameleon Setup", bar: "Look like a punk, Captain Crunch looking punk — I'm not gonna take a piece, I'm gonna take a whole chunk.", explanation: "Playful cereal flip targeting Leetabix's name." },
      { performer: "Metaphor", theme: "Alcohol Rhymes", bar: "My rhymes like alcohol, they'll get you licked — get you off your face with just one taste of this.", explanation: "Straightforward Round 1 multi." },
      { performer: "Metaphor", theme: "Trevor Roach Apology", bar: "To Trevor Roach I apologise — I was doing the design at the time and I became depressed.", explanation: "Candid mid-round confession during his Round 2 stumble." },
      { performer: "Leetabix", theme: "Megazord Name-Flip", bar: "I'm like a Metaphor the way I'm Mighty Morphin transforming to a Megazord and squashing you like a leprechaun.", explanation: "Energetic debut opener turning Metaphor's name against him." },
      { performer: "Leetabix", theme: "Lucky Charms / Cookie Crisp", bar: "You're gonna need more than Lucky Charms to beat me, kid, because this morning I had three bowls of Cookie Crisp.", explanation: "Fun cereal rebuttal firing straight back at Metaphor." },
      { performer: "Leetabix", theme: "Vegans / Meatier Shits", bar: "I gave your girl a spritz with my penis tip — I've seen vegans with meatier shits.", explanation: "Blunt, crowd-pleasing shock line." },
      { performer: "Leetabix", theme: "Can't Afford a Beer", bar: "Five minutes ago you told me you couldn't afford a beer — I'll buy you a beer, fam, just for giving me the chance to spit.", explanation: "Confident freestyle jab while sipping his Guinness." },
      { performer: "Leetabix", theme: "Famous Hat / Aimless", bar: "My hat says Famous — your eyesight is aimless.", explanation: "Quick visual punch targeting Metaphor's eyes." },
      { performer: "Leetabix", theme: "Chameleon Eyes", bar: "You look like a fucking chameleon — why are your eyes trying to make contact with everybody?", explanation: "Hard-hitting Round 2 roast that landed cleanly." },
      { performer: "Leetabix", theme: "Serial Cheat", bar: "He's in the third girl's house, balls deep getting freaky in the sheets — when I call him a serial cheat.", explanation: "Personal angle delivered with steady composure." },
      { performer: "Leetabix", theme: "Balcony Vomit Story", bar: "You came to my house, nearly OD'd off one line... it all went over the balcony and you was sick on some random old dude's head.", explanation: "Devastating Round 3 closer that left the judges laughing and sealed the win." },
    ],
    oddMoments: [
      "Metaphor choked in all three rounds despite setting a strict rule about Trials standards before starting.",
      "Leetabix took a casual sip of his Guinness and Jeremiah Weed mid-battle while freestyling about buying Metaphor a pint.",
    ],
    coolMoments: [
      "Clash Money's regular photographer stepped out from behind the camera for his first-ever battle and earned a unanimous win.",
      "Held at the official launch night for the Nuclear Power EP.",
    ],
    postBattleContext:
      "A memorable debut for Leetabix, who went on to judge and battle again on Clash Money Trials after beating a seasoned veteran on his first outing.",
  },
  "brodes-vs-blunt-ted": {
    winner: "Brodes",
    resultSource: "lota",
    judgementSummary: {
      verdict: "Brodes (LOTA Editorial Verdict)",
      summary:
        "Unjudged on tape (online vote tournament clash). Both Nottingham battlers brought raw, unfiltered disrespect, but Brodes edged it clearly with sharper punchlines and better variety ('Shawshank Redemption', 'Paul Walker / Fast & Furious', 'Madonna & Drake', 'Carl Froch / Groves', 'Smiler / Alton Towers', 'George & Lenny', 'cracks in my iPhone screen'), whereas Blunt Ted leaned heavily on shock-value mum jokes.",
    },
    clashSummary:
      "A fierce Nottingham-vs-Nottingham Clash Money tournament clash recorded at the Nuclear Power EP launch. Blunt Ted came out with pure crude shock value — roasting Brodes's 'Greasiest Grease' track, scooter-trick status, past clashes with Jay Red and Ronnie, and an all-out Round 3 barrage of mum jokes. Brodes fired back with far cleaner, tighter punchlines across all three rounds, mixing film/sport bars ('Shawshank Redemption', 'Paul Walker', 'Carl Froch vs Groves', 'Smiler / Alton Towers') with sharp personal roasts aimed at Blunt Ted's old dubstep tracks, Mixsy partnership ('George and Lenny'), and lookalikes ('Jason Statham', 'Alan Partridge', 'Chris Evans').",
    performanceAnalysis: [
      {
        performer: "Brodes",
        overview:
          "More varied, sharper punches, and cleaner crowd reactions across all three rounds — proving he deserved his top-eight spot.",
        lyricalThemes: "Shawshank Redemption, Paul Walker, old dubstep tracks, Madonna/Drake, Carl Froch vs Groves, £2 scratch card, George & Lenny, and Alton Towers Smiler.",
        keyTechnicalHighlights: [
          { title: "Shawshank / Paul Walker Opener", description: "Back-to-back Round 1 punchlines that immediately set the tone." },
          { title: "Carl Froch / Groves", description: "Local Nottingham boxing punchline hitting cleanly in Round 2." },
          { title: "George & Lenny / Alton Towers", description: "Strong Round 3 closing stretch." },
        ],
      },
      {
        performer: "Blunt Ted",
        overview:
          "Relentless aggression and zero filter — landed good local research on Brodes's Facebook/YouTube history, though Round 3 relied too heavily on repetitive shock/mum jokes.",
        lyricalThemes: "Greasiest Grease track, scooter status, Jay Red & Ronnie recaps, nipple-licking Facebook pic, and crude Round 3 mum jokes.",
        keyTechnicalHighlights: [
          { title: "Greasiest Grease / Menthol", description: "Funny lyric-breakdown angle in Round 1." },
          { title: "Jay Red / Ronnie Breakdown", description: "Effective Round 2 tour through Brodes's past battles." },
        ],
      },
    ],
    notableBars: [
      { performer: "Blunt Ted", theme: "Greasiest Grease / Menthol", bar: "The hook goes 'I'm Brodes, I'm mental, I brush my teeth with a menthol' — bruv, a menthol's a fag.", explanation: "Clever research flip mocking Brodes's own track." },
      { performer: "Blunt Ted", theme: "Scooter Tricks Status", bar: "10 likes on his status he'll upload a vid of him doing scooter tricks on the back of a scooter — what did you think we'd think, on the back of a Hoover?", explanation: "Simple, funny Facebook takedown." },
      { performer: "Blunt Ted", theme: "Facebook Photo", bar: "There's a photo on his Facebook he's been trying to lick his own titty.", explanation: "Blunt visual callout opening Round 2." },
      { performer: "Blunt Ted", theme: "Jay Red Recap", bar: "By Round 3 you were spluttering and splurting — bruv, when you spit you really have got to learn how to breathe.", explanation: "Accurate angle attacking Brodes's stamina." },
      { performer: "Blunt Ted", theme: "Ronnie / Piss Patch", bar: "The only reason Brodes won that clash is because Ronnie came to the battle with a piss patch.", explanation: "Cheeky dismissal of Brodes's previous win." },
      { performer: "Blunt Ted", theme: "England Team", bar: "Like the England team, you're going out in the first round — wait for Round 3, Die Hard with a Vengeance.", explanation: "Clean tournament sports punch." },
      { performer: "Blunt Ted", theme: "Mike Tyson's Fist", bar: "Her arsehole's about the same size as one of Mike Tyson's fists.", explanation: "Peak crude Round 3 shock line." },
      { performer: "Blunt Ted", theme: "Ketamine Pete Flip", bar: "When you said to Ronnie his dad was Ketamine Pete — hilarious, because your dad's known as Pedophile Steve.", explanation: "Dark callback flipping Brodes's own line." },
      { performer: "Blunt Ted", theme: "Mass Panic / Black Casket", bar: "This clash I've smashed it — Blunt Ted will send Brodes home in a mass panic and a black casket.", explanation: "Sharp multi-syllabic closing line." },
      { performer: "Brodes", theme: "Shawshank Redemption", bar: "I guess there's holes behind your bars like Shawshank Redemption.", explanation: "Clean, hard-hitting Round 1 opener." },
      { performer: "Brodes", theme: "Paul Walker", bar: "You're not in the scene, like Paul Walker in the final minutes of Fast and Furious.", explanation: "Dark, clever film punch that popped the room." },
      { performer: "Brodes", theme: "Dead Dubstep Tracks", bar: "Them dead dubstep tracks you made a couple years back — 9 likes, 19 dislikes, hold your tears back.", explanation: "Specific research angle exposing Blunt Ted's old music." },
      { performer: "Brodes", theme: "Madonna / Drake", bar: "Bars might go over your head but they're aiming straight for your face — getting licked on stage like Madonna did Drake.", explanation: "Timely pop-culture punchline." },
      { performer: "Brodes", theme: "Carl Froch / Groves", bar: "You're getting knocked out of the eight like what Carl Froch did to Groves.", explanation: "Spot-on Nottingham boxing bar." },
      { performer: "Brodes", theme: "£2 Scratch Card", bar: "The only reason you gassed about two pound was because it's the most money you'd seen all week — and it was a Sunday.", explanation: "Funny Facebook callout landing cleanly." },
      { performer: "Brodes", theme: "Jason Statham / Alan Partridge", bar: "If I knew I was against this cracked-off Jason Statham... the looks of a cracked-off Alan Partridge.", explanation: "Back-to-back sharp visual roasts." },
      { performer: "Brodes", theme: "George & Lenny", bar: "One reason he's not making a penny — him and Mixsy move like George and Lenny.", explanation: "Classic literary callback opening Round 3." },
      { performer: "Brodes", theme: "Smiler / Alton Towers", bar: "I'll have this Smiler crashing like Alton Towers.", explanation: "Timely, punchy Midlands reference." },
    ],
    oddMoments: [
      "Blunt Ted explicitly paused his third round to announce he was giving the crowd mum jokes because 'people were expecting it'.",
      "Brodes joked about Mixsy tagging him in a £2 scratch card photo mid-round while Blunt Ted defended it from the side.",
    ],
    coolMoments: [
      "Pure local Nottingham rivalry with both MCs digging deep into each other's Facebook posts, old dubstep tracks, and previous Clash Money battles.",
      "Brodes tied his final line right back to his Ronnie clash ('you can join Ronnie in the body bag pit').",
    ],
    postBattleContext:
      "A standout Clash Money tournament battle showing Brodes's punchline growth and Blunt Ted's signature no-holds-barred aggression.",
  },
  "brodes-vs-trickyy": {
    winner: "Trickyy",
    resultSource: "official",
    judges: ["Dialect", "Euphorical", "Most Prob"],
    judgementSummary: {
      verdict: "Trickyy (3-0 Unanimous Official Decision)",
      summary:
        "Unanimous official judges' win for Trickyy (appearing as Tricksta) in the Clash Money tournament semi-final. Dialect, Euphorical, and Most Prob all noted that Brodes started strongest in Round 1, before choking and unraveling across Rounds 2 and 3 — allowing a clean, choke-free Trickyy to advance comfortably.",
    },
    clashSummary:
      "The Clash Money tournament semi-final between Nottingham's Brodes and Trickyy (billed as Tricksta). Brodes came out swinging in Round 1 with sharp openers ('natural wisp', 'body shots like Houdini', 'Pinocchio / snooker cue') and a funny 'naked handstands to Chris Brown' recovery after a stumble. From there, Trickyy stayed calm and memorized across all three rounds — firing off 'Robin Hood', '420 / 140', 'Morse code', 'Flora / margarine', and a confident Round 3 closer — while Brodes stumbled badly in Round 3 and couldn't freestyle his way out.",
    performanceAnalysis: [
      {
        performer: "Trickyy",
        overview:
          "Consistent, prepared, and choke-free across all three rounds — easily enough to secure a 3-0 judges' nod against an unraveling opponent.",
        lyricalThemes: "Robin Hood / Dog Squad, torture DVD, Words Are Weapons callback, 420/140, Morse code, and Flora/margarine.",
        keyTechnicalHighlights: [
          { title: "420 / 140 / Morse Code", description: "Clever grime-tempo wordplay in Round 2." },
          { title: "Zero Chokes", description: "Clean memorisation praised by all three judges." },
        ],
      },
      {
        performer: "Brodes",
        overview:
          "Took Round 1 on energy and sharper early punches ('Houdini', 'snooker cue', 'magic Trix'), but severe chokes in Rounds 2 and 3 handed the semi-final away.",
        lyricalThemes: "Natural wisp / ket head, Houdini body shots, Pinocchio / snooker cue, Domino's leaflet job, and Jay from The Inbetweeners.",
        keyTechnicalHighlights: [
          { title: "Houdini / Semi Flip", description: "Strong Round 1 punchline burst that won over Most Prob." },
          { title: "Domino's Pizza Leaflet", description: "Fun Round 2 angle before the third-round collapse." },
        ],
      },
    ],
    notableBars: [
      { performer: "Brodes", theme: "First Semi", bar: "This is the first semi you've seen since you walked in on your mum getting beat by your dad.", explanation: "Blunt, shocking Round 1 tournament flip." },
      { performer: "Brodes", theme: "Houdini Body Shots", bar: "He's too greasy, he's too geeky — I'm killing this Tricksta with body shots like Houdini.", explanation: "Clean Round 1 punchline that popped the room." },
      { performer: "Brodes", theme: "Magic Trix", bar: "If Finlay had shown up you would have got shown up — look at the card got changed, bet you was thinking it was magic, Trix.", explanation: "Smart name-flip about the late card change." },
      { performer: "Brodes", theme: "Snooker Cue", bar: "How you gonna knock me out when your arms are the same width as a snooker cue?", explanation: "Simple, visual roast landing cleanly." },
      { performer: "Brodes", theme: "Chris Brown Recovery", bar: "Honestly I've forgotten the rest of the bars for this round — your dad once walked in on you doing naked handstands to Chris Brown.", explanation: "Funny improvised save praised by judge Most Prob." },
      { performer: "Brodes", theme: "Blunt Ted Callback", bar: "From Blunt Ted to Tricksta, I'm killing more tramps than heroin.", explanation: "Sharp continuity line referencing his previous tournament win." },
      { performer: "Brodes", theme: "Walking Stick Man", bar: "I told Blunt Ted he was a walking par, but you're a walking stick man.", explanation: "Quick, punchy visual comparison." },
      { performer: "Brodes", theme: "Domino's Leaflets", bar: "His job is to dress up on road as a Domino's Pizza handing out leaflets just to afford a drawer of the reefer.", explanation: "Playful Round 2 angle." },
      { performer: "Trickyy", theme: "New Age Robin Hood", bar: "You look like the new age Robin Hood — and with the bars you're spitting you're already robbing us.", explanation: "Clever opening Round 1 punch." },
      { performer: "Trickyy", theme: "DVD Line", bar: "We'll even get the cameraman taping it too — if anybody wants a DVD hit me up, I'll be making a few.", explanation: "Dark, playful closing image." },
      { performer: "Trickyy", theme: "Piss Patch Dismiss", bar: "Talking about a piss patch for a whole battle isn't rap — that's Brodes as usual getting gassed.", explanation: "Direct critique of Brodes's Ronnie win." },
      { performer: "Trickyy", theme: "BO / Holding Spray", bar: "Covering up your BO's the only time you'll ever hold and spray.", explanation: "Clean grime wordplay punch." },
      { performer: "Trickyy", theme: "420 / 140", bar: "You ain't testing me with the grime bars you've got wrote — I'm in 420 every day so I'm three times you on a 140.", explanation: "Smart numerical punchline in Round 2." },
      { performer: "Trickyy", theme: "Morse Code", bar: "I was gonna write a grimey bar myself, then I thought no — I'll beat this guy even if I battled him in Morse code.", explanation: "Confident Round 2 closer." },
      { performer: "Trickyy", theme: "B-Roads Flip", bar: "After I beat Brodes, I'll take B-roads and leave his body buried on a B-road somewhere on the East Coast.", explanation: "Neat name-flip tying up Round 2." },
      { performer: "Trickyy", theme: "Flora / Margarine", bar: "It's easy to get that Flora to spread... it's just a shame the legs spread easier than margarine.", explanation: "Punchy Round 3 multi sequence sealing the semi-final." },
    ],
    oddMoments: [
      "Brodes admitted mid-Round 3 that he sounded like Jay from The Inbetweeners while trying to freestyle his way out of a choke.",
      "The judges' panel featured Dialect, Euphorical, and BattleRap.com's Most Prob.",
    ],
    coolMoments: [
      "All three judges unanimously praised Trickyy's composure and preparation in a high-stakes tournament semi-final.",
      "Brodes's mid-choke 'naked handstands to Chris Brown' line made judge Most Prob laugh out loud in his verdict.",
    ],
    postBattleContext:
      "Sent Trickyy (as Tricksta) through to the Clash Money tournament final against Zaim.",
  },
};

export const getClashMoneyClashData = (slug: string): ClashMoneyClashRecord | undefined =>
  clashMoneyClashData[slug];
