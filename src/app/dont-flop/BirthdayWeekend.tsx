import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { allProfileMcs, getArchiveMcHref } from "../../data/archiveMcProfiles";
import { dontFlopBattles } from "../../data/dontFlop";
import { formatViewCount } from "../../data/viewCounts";

const fourthFlyer = "/assets/events/dont-flop-fourth-birthday-day-2.webp";
const card = [
  [
    "Ogmios",
    "Adam the Rapper",
    "HSX1_9eVQmY"
  ],
  [
    "Psychosis Holocaust",
    "Madness",
    ""
  ],
  [
    "Villun",
    "Carloss",
    "gNkuWs0_juk"
  ],
  [
    "Uno Lavoz & Micky Worthless",
    "Bowski & The Calcium Kid",
    ""
  ],
  [
    "Caustic",
    "Jefferson Price",
    "F4IRwiMDKF8"
  ],
  [
    "The Saurus",
    "Matter",
    "lG1sk4Y2WpY"
  ],
  [
    "Shotty Horroh",
    "Arsonal",
    "eFQcyAHCT9s"
  ]
];
const fifthCard = [
  ["Tony D", "Chris Leese", "f6hzFDDw2gQ"],
  ["Unanymous", "Dizaster", "YCQtiQF3e7k"],
  ["Arkaic", "The Saurus", "AywB3jvnH00"],
  ["Wizard & Scizzahz", "DNA & Cortez", "-UTJvPSCfWs"],
  ["Eurgh & Cruger", "Loe Pesci & Bender", "avbvHSSEz08"],
  ["The Calcium Kid", "Daylyt", ""],
  ["Enigma & Eek", "Mos Prob & Rapunsell", "O7gVlRsLvB0"],
  ["Mr 13", "Bowski", "0u2uFNPsaVI"],
  ["Dialect", "Cortez", "Rd7S9ww8Vug"],
  ["Oshea", "Charlie Clips", "HIqcj8GfBHo"],
  ["Villun", "DNA", "01GPmGuJ_34"],
  ["Cee Major & Cracker", "Shuffle-T & Marlo", "xjCHp03EYj4"],
  ["Matter", "Loe Pesci", "Kl-qP_22a44"],
  ["Bamalam", "Bender", "cv9bqHeOWeU"],
  ["Pedro & Philly Swain", "Oshea & Dizaster", "6px40ZILO6A"],
  ["Quill", "Zen", "Z9wq3OFDwVo"],
];
interface EventGroup {
  start: number;
  title: string;
  date: string;
  venue?: string;
}

interface EventCard {
  title: string;
  venue: string;
  date: string;
  width: number;
  height: number;
  note: string;
  artwork?: string;
  extraFlyer?: { src: string; alt: string; width: number; height: number };
  confirmed?: string[];
  groups?: EventGroup[];
  bouts: string[][];
}

const additionalEvents = {
  "a3c-2015": {
    title: "A3C Festival",
    venue: "The Music Room, Atlanta",
    date: "2015-10-10",
    width: 960,
    height: 960,
    note: "",
    bouts: [
      ["Big T", "Caustic", "X0d4uG6ccig"],
      ["MarvWon", "Uno Lavoz", "-ZoMdwq_-Ww"],
      ["Cortez", "Brixx Belvedere", "BUul2SpGPAE"],
      ["A-Class", "Syd Vicious", "coV_CRIufjA"],
      ["Troy Brown", "Automatic Ray", "BrSy0UeoJk8"],
    ],
  },
  "rapping-it-park-2015": {
    title: "Rapping It Park 2015",
    venue: "Kensington Gardens, London",
    date: "2015-07-11",
    width: 676,
    height: 960,
    note: "The flyer gives the Albert Memorial as the meeting point.",
    groups: [
      { start: 0, title: "Battles", date: "2015-07-11" },
      { start: 6, title: "Tryouts", date: "2015-07-11" },
    ],
    bouts: [
      ["Danny Jaqq", "J Dillon", "D5bxMS-Canc"],
      ["Ren DMC", "J-Red", "XXcGufSXrOs"],
      ["Press1", "Craft-D", "MMkBVHrhgrk"],
      ["Ambi", "Jaybe", "kW-9mDIokAE"],
      ["Amity", "Dean", ""],
      ["Hyphen", "Spitz Semis", ""],
      ["Jayce", "Diztract", ""],
      ["A", "Disfigure", ""],
      ["Lex", "Jay", ""],
      ["Pakz", "Chase", ""],
      ["Selass", "Attila the Pun", ""],
      ["Yorkz", "Immoral", ""],
      ["Nyraa", "Fanta37", ""],
      ["Karma", "142", ""],
      ["Soliloquy", "Turner", ""],
      ["Defenin", "Maister", ""],
    ],
  },
  "second-quarter-manchester": {
    title: "Second Quarter: Manchester Tryouts",
    venue: "The Attic, Manchester",
    date: "",
    width: 874,
    height: 1100,
    note: "The exact event date is unverified.",
    bouts: [
      ["Jai-90", "Nero", "McTW2laW8iQ"],
      ["Shadow", "Seta", ""],
      ["Bru-C", "Dirty Wallz", "s8jmiXKHZyA"],
      ["Tom Kane", "Karl Phillips", "f6_tAAbl4-g"],
      ["Cystic", "Rick Fury", "2zWwZFM6rIE"],
      ["Elliot Fresh", "Jay", ""],
      ["Don Fessy", "Jamie Hurren", ""],
      ["Foh", "Villun", ""],
      ["J-Smug", "Nu-Low", ""],
      ["Bleek", "Sickle Cell", ""],
      ["Billy Cypher", "JShort", ""],
      ["Byron", "Carloss", "rMAtNYtCkcY"],
    ],
  },
  "raise-the-bar-brighton": {
    title: "Raise the Bar: Brighton",
    venue: "The Blind Tiger Club, Brighton",
    date: "2014-04-19",
    width: 754,
    height: 960,
    note: "Prospectz vs Flawless and Jaybe vs Rinsulin were advertised as tryouts.",
    bouts: [
      ["Scizzahz & Wizard", "Shuffle-T & Marlo", "64af_LsfHx8"],
      ["Mos Prob", "Adam the Rapper", "ONwWnQMlxCg"],
      ["Mr Tongue Twister", "Sleepygee", "_QxB9xmDA0U"],
      ["Prospectz", "Flawless", ""],
      ["Jaybe", "Rinsulin", ""],
    ],
  },
  "raise-the-bar-nottingham": {
    title: "Raise the Bar: Nottingham",
    venue: "Rescue Rooms, Nottingham",
    date: "2014-04-05",
    width: 434,
    height: 640,
    note: "",
    bouts: [
      ["Tony D", "Youthoracle", "DYHVIW-iBzo"],
      ["Unanymous", "Dialect", "hNh-0M-UGyE"],
      ["Oshea", "Ogmios", "Pw-c0m2Hy2g"],
      ["Arkaic", "Soul", "szcsaifJOa8"],
      ["Zen", "Sensa", "gBeFhiTeBI0"],
      ["Bru-C", "Carloss", ""],
      ["Double L", "Chris Leese", "TJow9HBUDwk"],
      ["Jay Madden", "Chronicle", ""],
    ],
  },
  inxvitable: {
    title: "INXVITABLE (16th Anniversary)",
    venue: "Hoxton Hall, London",
    date: "2025-02-01",
    width: 1200,
    height: 1200,
    note: "",
    bouts: [
      ["Quill", "Arsonal", ""],
      ["Scoop", "Bigg K", "M3UKQ5zhOug"],
      ["Gemin1", "Unanymous", ""],
      ["Marlo", "Anderson Burrus", ""],
      ["Sean Kray", "Coffee Brown", "skJzJZjQcgc"],
      ["Lazy", "XQZ", ""],
      ["Crow", "RX Southside", ""],
    ],
  },
  "checkpoint-5": {
    title: "CheckPoint 5",
    venue: "Loki Brixton, London",
    date: "2024-06-01",
    width: 1024,
    height: 326,
    artwork: "/assets/events/dont-flop-checkpoint-5.jpg",
    confirmed: ["Enigma", "Ghast Buff", "Vizual", "Bert Broadbent & Jeevz", "Raz Ren", "DoeJoe"],
    note: "",
    bouts: [
      ["Lunar C", "Madness", "3esCrIvH_Fo"],
      ["Zen", "MarvWon", "aKDhw59W8pA"],
      ["Enigma", "Bonnie Godiva", ""],
      ["Lefty", "Pamflit", "EVqzrI_293w"],
      ["Pedro", "Nils m Skils", "xoxf_Ji_u4M"],
      ["Ghast Buff", "Crow", ""],
      ["MOAK", "Kinell", ""],
      ["Vizual", "Villun", ""],
      ["Bert Broadbent & Jeevz", "Trickyy & Blxtz", ""],
      ["Raz Ren", "Frequent Thought", ""],
      ["DoeJoe", "Seany B", ""],
    ],
  },
  "institution-xv": {
    title: "Institution XV (15th Anniversary)",
    extraFlyer: {
      src: "/assets/events/dont-flop-institution-xv-doubles.webp",
      alt: "Institution XV doubles title match flyer: Shuffle-T and Marlo vs A. Ward and Loso",
      width: 960,
      height: 960,
    },
    venue: "London",
    date: "2023-11-04",
    width: 1620,
    height: 2048,
    note: "",
    groups: [
      { start: 0, title: "Day One", venue: "The George Tavern", date: "2023-11-04" },
      { start: 8, title: "Day Two", venue: "Oslo Hackney", date: "2023-11-05" },
      { start: 15, title: "Day Two Afterparty", venue: "The Victoria Dalston", date: "2023-11-05" },
    ],
    bouts: [
      ["Real Deal", "Respek BA", ""],
      ["Slimbuck", "Pedro", "04558AtFTYw"],
      ["Mr Tongue Twister", "Kingslee Thunder", ""],
      ["Hulk", "Orwin", ""],
      ["Coopar", "Carlton Shanks", ""],
      ["J Franklin", "Zain Azrai", ""],
      ["Impact", "Giz", ""],
      ["Kinell", "DNT Uncontained", ""],
      ["Quill", "Gemin1", "sLck6hADQ6s"],
      ["Shuffle-T & Marlo", "A. Ward & Loso", ""],
      ["Charlie Clips", "Moak", ""],
      ["The Saurus", "Frankie Phraser", "LD8koYAvdtQ"],
      ["Emerson Kennedy", "Crow", ""],
      ["Lefty", "Uno Lavoz", "VC1YspCvssQ"],
      ["Sean Kray", "Rawwz", ""],
      ["Free Will", "Doe Joe", ""],
    ],
  },
  "bristol-2019": {
    title: "Bristol",
    venue: "Exchange, Bristol",
    date: "2019-05-31",
    width: 678,
    height: 960,
    note: "The flyer billed Press1 vs Cortez as the on-beat title match and Mr Ess vs Impact Merv as a grime clash.",
    bouts: [
      ["Press1", "Cortez", ""],
      ["Craft-D", "Quill", "awvqRKaMk_s"],
      ["Micky Worthless", "Kinell", ""],
      ["Shawgi Bear", "Loxy", "JNg5a21Ehto"],
      ["Mr Ess", "Impact Merv", "kvKLT43q9oc"],
    ],
  },
  "birthday-6-5": {
    title: "Birthday 6.5",
    venue: "The Wardrobe, Leeds",
    date: "",
    width: 640,
    height: 640,
    note: "VerseTracker lists the event on 30 January 2015. Exact dates for the two cards are unverified.",
    confirmed: ["T-Kid"],
    groups: [
      { start: 0, title: "Day One", date: "" },
      { start: 7, title: "Day Two", date: "" },
    ],
    bouts: [
      ["Tony D", "Unanymous", "3qR73-DDIhw"],
      ["Double L", "Mr Re", "OmvH7rMjN-g"],
      ["Zen", "Bru-C", "BOsq9xt_KI0"],
      ["Cracker", "Shox the Rebel", "1eGNDZ9i0E8"],
      ["P Solja", "Impact", "iPayrPPut8g"],
      ["Willzy & Soljitsu", "Innuendo & Juke", "68YcUa_-wXI"],
      ["Heretic", "Rob Wilson", "-oVg43ir5Go"],
      ["Dialect", "Bamalam", "x-rulYwAZ4I"],
      ["Marlo", "Tricky P", "eZZNACan78U"],
      ["Oshea", "Pedro", "5nC0CjSUqlM"],
      ["Marvin", "Lady Shocker", ""],
      ["Juan", "Sleepygee", "DYTgyEsD4aY"],
      ["Briggzy", "Olde English", "RbDsOiKdAdY"],
      ["T-Kid", "Danny Jaqq", ""],
    ],
  },
  "set-the-standard-vi": {
    title: "Set the Standard VI",
    venue: "Cable, London",
    date: "2013-03-16",
    width: 738,
    height: 960,
    note: "The flyer also advertises four doubles tournament quarter-finals without naming the matchups.",
    bouts: [
      ["Shotty Horroh", "Math Hoffa", "O49_SEWL-Dg"],
      ["Youthoracle", "Fredo", "EBrC2Nfmuj0"],
      ["Carloss", "Almighty", ""],
      ["Micky Worthless", "Eek", "TJqVIr1nkKc"],
    ],
  },
  "to-the-test-8": {
    title: "To the Test 8",
    venue: "Saki Bar, Manchester",
    date: "2011-09-24",
    width: 450,
    height: 579,
    note: "Chris Leese vs Suus was the Times Change tournament semi-final.",
    bouts: [
      ["Chris Leese", "Suus", "u5uslp27q5s"],
      ["Unanymous", "Joker Starr", "kY9wFNqSeQM"],
      ["Soul", "Matter", "7084R8uuFP8"],
      ["Elz", "Pedro", "K-IwHvt4_8c"],
      ["Micky Worthless", "Evileyz", "dcc8HaO3F1Q"],
      ["Jefferson Price", "Token", "49OUCvAGQ2w"],
      ["Bowski", "Ben Karlow", "LpmzyQGz5VI"],
      ["Appeal", "Fame", ""],
      ["DPF", "J1", ""],
    ],
  },
  "north-vs-south-vol-2": {
    title: "North vs South Vol. 2",
    venue: "The Bodega, Nottingham",
    date: "2011-06-11",
    width: 800,
    height: 1125,
    note: "",
    bouts: [
      ["Deffinition", "Pamflit", ""],
      ["Chronicle", "Nishi", "5em-4_kV3TY"],
      ["Disciple", "Joker Starr", "rGulSIjf6rY"],
      ["Briggzy", "Unanymous", "qWFV77Zq3AA"],
      ["Elz", "YTV", "dS1FzzpG4I4"],
      ["Jefferson Price", "Micky Worthless", "MBBKypBAP5U"],
      ["Bowski", "IM", "nB0u0eWNMLQ"],
      ["Evila", "Ketz", "2_DfKRj6A78"],
      ["Ben Karlow", "Pedro", "ui1H37KZCnc"],
    ],
  },
};

const profiles = new Set(allProfileMcs.map(({ slug }) => "/mc/" + slug));
const cell = "px-2 py-3 md:px-6 md:py-5";

export default function BirthdayWeekend({ fifth = false, eventId }: { fifth?: boolean; eventId?: keyof typeof additionalEvents }) {
  const event: EventCard | undefined = eventId ? additionalEvents[eventId] : undefined;
  const flyer = event?.artwork ?? (event ? "/assets/events/dont-flop-" + eventId + ".webp" : fifth ? "/assets/events/dont-flop-fifth-birthday-weekend.webp" : fourthFlyer);
  const bouts = event?.bouts ?? (fifth ? fifthCard : card);
  const groups = event?.groups ?? (fifth ? [
    { start: 0, title: "Day One", date: "2013-11-09" },
    { start: 8, title: "Day Two", date: "2013-11-10" },
  ] : []);
  return (
    <section id={eventId ?? (fifth ? "fifth-birthday-weekend" : "fourth-birthday-day-2")} className="mt-8 scroll-mt-32">
      <h2 className="mb-5 text-xl font-semibold md:text-2xl">
        {event?.title ?? (fifth ? "5th Birthday Weekend" : "4th Birthday Weekend (Day 2)")} <span className="text-zinc-400">{"\u00b7"} {event?.venue ?? (fifth ? "Stylus, Leeds University Union" : "Cable, London")}</span>
      </h2>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0 overflow-x-auto rounded-3xl border border-white/5 bg-zinc-900/20">
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-white/5 bg-zinc-900/40 text-xs text-zinc-400">
              <tr>
                {["Ep", "Battle", "Date", "Views", "Status"].map((label) => (
                  <th key={label} scope="col" className={cell}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {bouts.map(([left, right, videoId], index) => {
                const battle = dontFlopBattles.find((entry) => entry.videoId === videoId);
                const href = battle && "/dont-flop/" + battle.slug;
                const confirmed = event?.confirmed?.includes(left);
                const group = groups.reduce<(typeof groups)[number] | undefined>((current, next) => next.start <= index ? next : current, undefined);
                const date = group?.date ?? event?.date ?? "2012-10-21";
                return (
                  <Fragment key={left}>
                  {group?.start === index && (
                    <tr><th colSpan={5} className={cell + " text-sm text-brand"}>{group.title}{group.venue && " \u00b7 " + group.venue}</th></tr>
                  )}
                  <tr className="hover:bg-white/5">
                    <td className={cell + " font-mono text-xs text-brand"}>
                      {href ? <Link href={href}>{index + 1}</Link> : index + 1}
                    </td>
                    <td className={cell}>
                      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold md:text-lg">
                        {[left, right].map((side, sideIndex) => (
                          <Fragment key={side}>
                            {sideIndex > 0 && (href
                              ? <Link href={href} aria-label={"Open " + left + " vs " + right} className="text-xs text-zinc-400 hover:text-brand">VS</Link>
                              : <span className="text-xs text-zinc-400">VS</span>)}
                            {side.split(" & ").map((name, artistIndex) => {
                              const profile = getArchiveMcHref(name);
                              return (
                                <Fragment key={name}>
                                  {artistIndex > 0 && <span className="text-zinc-400">&amp;</span>}
                                  {profiles.has(profile) ? <Link href={profile} className="hover:text-brand hover:underline">{name}</Link> : name}
                                </Fragment>
                              );
                            })}
                          </Fragment>
                        ))}
                      </div>
                    </td>
                    <td className={cell + " whitespace-nowrap text-xs text-zinc-400"}>{date ? <time dateTime={date}>{date.split("-").reverse().join("-")}</time> : "\u2014"}</td>
                    <td className={cell + " font-mono text-xs"}>{formatViewCount(battle?.views, "\u2014")}</td>
                    <td className={cell + " text-xs font-semibold text-brand"}>{battle ? "Catalogued" : confirmed || (!event && !fifth) ? "Confirmed" : "Advertised"}</td>
                  </tr>
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="space-y-3">
        <a href={flyer} className="block w-full max-w-60 overflow-hidden rounded-2xl border border-white/10 hover:border-brand">
          <Image src={flyer} alt={event ? event.title + " flyer" : fifth ? "Full fifth birthday weekend flyer" : "Full fourth birthday weekend Day 2 flyer"} width={event?.width ?? (fifth ? 723 : 503)} height={event?.height ?? (fifth ? 960 : 640)} sizes="240px" className="aspect-[4/5] w-full object-contain" />
        </a>
        {event?.extraFlyer && (
          <a href={event.extraFlyer.src} className="block w-full max-w-60 overflow-hidden rounded-2xl border border-white/10 hover:border-brand">
            <Image {...event.extraFlyer} sizes="240px" className="h-auto w-full" />
          </a>
        )}
        </div>
      </div>
      {event?.note && <p className="mt-3 text-sm text-zinc-400">{event.note}</p>}
      {!event && !fifth && <p className="mt-3 text-sm text-zinc-400">The flyer advertised Unanymous vs O-Red and Dialect vs Daylyt. Both matchups are unconfirmed.</p>}
    </section>
  );
}
