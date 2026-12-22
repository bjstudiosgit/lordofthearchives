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
  },
};

export const getClashMoneyClashData = (slug: string): ClashMoneyClashRecord | undefined =>
  clashMoneyClashData[slug];
