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
};

export const getClashMoneyClashData = (slug: string): ClashMoneyClashRecord | undefined =>
  clashMoneyClashData[slug];
