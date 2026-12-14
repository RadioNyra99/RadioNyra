export interface RtvNewsEpisode {
  id: string
  slug?: string
  filename: string
  title: string
  dayNumber: number
  date: string
  formattedDate: string
  sizeFormatted: string
  url: string
  driveId: string
  language: "Telugu"
  station: "99.9 FM-HD3"
  description: string
  topics: string[]
  keyHighlights: string[]
  transcriptSummary: string
}

// Google Drive file IDs
const DRIVE_IDS = {
  day1: "1CBTV53JAQkR_x0Zl2mrOFPZvEweU0XVC",
  day2: "1jOML8rfF4ktLiRFhEIdsG6ftmToisgrr",
  day3: "1Vi6RjX8c2wNIGw1ErnyZpI0eBMlhUCn1",
  day4: "19_frDSnA36yJPI_nehVS-aKMefBxAyXm",
  day5: "1NNQcU3OBYx4mVuLjHo2ULbZ-MLrIpEZm",
  day6: "14A2cd7WpeirXpEl7pXGYxIY5y7hpzGAT",
  day7: "1ycrETWXR7PpPFQpCuHzEoGj-NW86m_qg",
  day8: "1Q6hVwdU2EF5RIpKDGqIH0m3hOfVy5ZlX",
  day9: "1O-wfLrcMk8TmVjZfT_VntJDogc9EOUrD",
  day10: "1fuDXdNOFIT3qjDxSWxaPA_bsANjWuRzh",
  day11: "1Ba1hQlO1_E7bdchG0SBF8zRCrsVUEdu2",
  day12: "1UOhXNJxb8Zd_TN-ekf4dPQoJLpoRBBh9",
  day13: "1lKcgz3o5b3mRJpp7xT5q1aAF3qmpfhKy",
  day14: "15RCQDa1RqX8__h1THY-djnxDh216dwQT",
  day15: "14mskvgit3AosWgvWf6_UzahFmbhukdgl",
  day16: "14zVHgIqShK3IobmzJhGDVKF77Xukbzgc",
  day17: "1rLXh_kzeBivZHYGnADABY_kYJ-MD83Ir",
  day18: "1Erw_Y3NyQFL3bOo43aqHceTZnWpV5K97",
  day19: "1xQEBW5Aws9ToOUJanV68-r_6ubTHsrfT",
  day20: "1gb0JBvM19szWUdrgtW7sh5pYi0DamlCQ",
  day21: "1MUWsmyf25hqUhr3VN-gW7s7trO1R10AG",
  day22: "1gqri5XKP4GogNvb9zcTVMN9Mku5BEYv_",
  day23: "1i2zu6ue8YZ-OoUeTAVKiukL4313ueGvB",
}

// Converts a Google Drive file ID to a streamable audio URL
export function driveAudioUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=open&id=${fileId}`
}

export const RTV_TELUGU_NEWS_EPISODES: RtvNewsEpisode[] = [
  {
    id: "Day 23",
    slug: "2026-12-07-day-23",
    filename: "Day 23.mp3",
    title: "RTV Telugu Daily News - Day 23",
    dayNumber: 23,
    date: "2026-12-07",
    formattedDate: "Dec 7, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day23),
    driveId: DRIVE_IDS.day23,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 23.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 23 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 23.",
  },
  {
    id: "Day 22",
    filename: "Day 22.mp3",
    title: "RTV Telugu Daily News - Day 22",
    dayNumber: 22,
    date: "2026-12-07",
    formattedDate: "Dec 7, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day22),
    driveId: DRIVE_IDS.day22,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 22.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 22 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 22.",
  },
  {
    id: "Day 21",
    filename: "Day 21.mp3",
    title: "RTV Telugu Daily News - Day 21",
    dayNumber: 21,
    date: "2026-12-05",
    formattedDate: "Dec 5, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day21),
    driveId: DRIVE_IDS.day21,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 21.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 21 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 21.",
  },
  {
    id: "Day 20",
    filename: "Day 20.mp3",
    title: "RTV Telugu Daily News - Day 20",
    dayNumber: 20,
    date: "2026-12-02",
    formattedDate: "Dec 2, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day20),
    driveId: DRIVE_IDS.day20,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 20.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 20 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 20.",
  },
  {
    id: "Day 19",
    filename: "Day 19.mp3",
    title: "RTV Telugu Daily News - Day 19",
    dayNumber: 19,
    date: "2026-11-29",
    formattedDate: "Nov 29, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day19),
    driveId: DRIVE_IDS.day19,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 19.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 19 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 19.",
  },
  {
    id: "Day 18",
    filename: "Day 18.mp3",
    title: "RTV Telugu Daily News - Day 18",
    dayNumber: 18,
    date: "2026-11-26",
    formattedDate: "Nov 26, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day18),
    driveId: DRIVE_IDS.day18,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 18.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 18 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 18.",
  },
  {
    id: "Day 17",
    filename: "Day 17.mp3",
    title: "RTV Telugu Daily News - Day 17",
    dayNumber: 17,
    date: "2026-11-25",
    formattedDate: "Nov 25, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day17),
    driveId: DRIVE_IDS.day17,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 17.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 17 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 17.",
  },
  {
    id: "Day 16",
    filename: "Day 16.mp3",
    title: "RTV Telugu Daily News - Day 16",
    dayNumber: 16,
    date: "2026-11-18",
    formattedDate: "Nov 18, 2026",
    sizeFormatted: "Audio bulletin",
    url: driveAudioUrl(DRIVE_IDS.day16),
    driveId: DRIVE_IDS.day16,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 16.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 16 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 16.",
  },
  {
    id: "Day 15",
    filename: "Day 15.mp3",
    title: "RTV Telugu Daily News - Day 15",
    dayNumber: 15,
    date: "2026-11-05",
    formattedDate: "Nov 5, 2026",
    sizeFormatted: "~25 MB",
    url: driveAudioUrl(DRIVE_IDS.day15),
    driveId: DRIVE_IDS.day15,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "ట్రంప్‌కు షాక్.. కాంగ్రెస్‌పై డెమోక్రాట్ల పట్టు — Who will succeed Trump in 2028? Ravi Prakash analyses US political landscape and its impact on the Indian diaspora.",
    topics: ["US Politics", "Trump", "Democrats", "2028 Elections", "Diaspora Updates"],
    keyHighlights: [
      "Analysis of Democratic control over Congress and its implications.",
      "Who will succeed Trump in 2028 — early contenders and political dynamics.",
      "Impact of US political shifts on Indian-American community.",
      "Presented by Ravi Prakash on Radio Nyra Telugu 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu News Day 15: Trump ku shock — Congress pai Democrats pattu. 2028 elections lo Trump successor evaru? US political landscape analysis by Ravi Prakash. Radio Nyra 99.9 FM-HD3.",
  },
  {
    id: "Day 14",
    filename: "Day 14.mp3",
    title: "RTV Telugu Daily News - Day 14",
    dayNumber: 14,
    date: "2026-11-04",
    formattedDate: "Nov 4, 2026",
    sizeFormatted: "~9.4 MB",
    url: driveAudioUrl(DRIVE_IDS.day14),
    driveId: DRIVE_IDS.day14,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "SIRతో దేశవ్యాప్తంగా ఓటర్లలో కలవరం — 13 crore names deleted from voter rolls. Who is accountable? Ravi Prakash investigates the voter roll crisis across India.",
    topics: ["Voter Rolls", "Election Commission", "Democracy", "Accountability", "Ravi Prakash"],
    keyHighlights: [
      "Investigation into 13 crore voter names deleted from electoral rolls across India.",
      "SIR — Systematic Irregularities in Rolls — and its impact on democratic participation.",
      "Who is accountable for the mass voter deletion crisis?",
      "Presented by Ravi Prakash on Radio Nyra Telugu 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu News Day 14: SIR to deshavyaptanga voter lalo kalavaram. 13 crore names deleted — accountability evari pai? Ravi Prakash investigation. Radio Nyra 99.9 FM-HD3.",
  },
  {
    id: "Day 13",
    filename: "Day 13.mp3",
    title: "RTV Telugu Daily News - Day 13",
    dayNumber: 13,
    date: "2026-10-22",
    formattedDate: "Oct 22, 2026",
    sizeFormatted: "~12.7 MB",
    url: driveAudioUrl(DRIVE_IDS.day13),
    driveId: DRIVE_IDS.day13,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 13.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 13 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 13.",
  },
  {
    id: "Day 12",
    filename: "Day 12.mp3",
    title: "RTV Telugu Daily News - Day 12",
    dayNumber: 12,
    date: "2026-10-21",
    formattedDate: "Oct 21, 2026",
    sizeFormatted: "~9.2 MB",
    url: driveAudioUrl(DRIVE_IDS.day12),
    driveId: DRIVE_IDS.day12,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand as Day 12.",
    topics: ["RTV Telugu News", "Daily Bulletin"],
    keyHighlights: [
      "The full Day 12 RTV Telugu news bulletin is available to stream.",
      "Recorded for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
    ],
    transcriptSummary: "RTV Telugu Daily News bulletin, Day 12.",
  },
  {
    id: "Day 11",
    filename: "Day 11.mp3",
    title: "RTV Telugu Daily News - Day 11",
    dayNumber: 11,
    date: "2026-10-20",
    formattedDate: "Oct 20, 2026",
    sizeFormatted: "~14 MB",
    url: driveAudioUrl(DRIVE_IDS.day11),
    driveId: DRIVE_IDS.day11,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Latest RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand through the official Day 11 audio update.",
    topics: ["RTV Telugu News", "Daily Bulletin", "Andhra Pradesh", "Telangana", "Diaspora Updates"],
    keyHighlights: [
      "Full Day 11 RTV Telugu news audio is now available for on-demand listening.",
      "Daily Telugu bulletin broadcast on Radio Nyra Telugu 99.9 FM-HD3.",
      "Coverage includes Telugu-state updates, Indian current affairs, and diaspora-focused news.",
      "Listeners can play the bulletin directly on the website or open the full Google Drive player."
    ],
    transcriptSummary: "RTV Telugu News Day 11 bulletin on Radio Nyra 99.9 FM-HD3. Complete daily Telugu news audio covering Andhra Pradesh, Telangana, national headlines, and US diaspora updates."
  },
  {
    id: "Day 10",
    filename: "Day 10.mp3",
    title: "RTV Telugu Daily News - Day 10",
    dayNumber: 10,
    date: "2026-10-19",
    formattedDate: "Oct 19, 2026",
    sizeFormatted: "~14 MB",
    url: driveAudioUrl(DRIVE_IDS.day10),
    driveId: DRIVE_IDS.day10,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Latest RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand through the official Day 10 audio update.",
    topics: ["RTV Telugu News", "Daily Bulletin", "Andhra Pradesh", "Telangana", "Diaspora Updates"],
    keyHighlights: [
      "Full Day 10 RTV Telugu news audio is now available for on-demand listening.",
      "Daily Telugu bulletin broadcast on Radio Nyra Telugu 99.9 FM-HD3.",
      "Coverage includes Telugu states infrastructure, economy, and community events.",
      "Stream directly on RadioNyra.com."
    ],
    transcriptSummary: "RTV Telugu News Day 10 bulletin on Radio Nyra 99.9 FM-HD3. Complete daily Telugu news audio covering current affairs, regional state updates, and community news."
  },
  {
    id: "Day 9",
    filename: "Day 9.mp3",
    title: "RTV Telugu Daily News - Day 9",
    dayNumber: 9,
    date: "2026-10-18",
    formattedDate: "Oct 18, 2026",
    sizeFormatted: "~14 MB",
    url: driveAudioUrl(DRIVE_IDS.day9),
    driveId: DRIVE_IDS.day9,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Latest RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand through the official Day 9 audio update.",
    topics: ["RTV Telugu News", "Daily Bulletin", "Andhra Pradesh", "Telangana", "Diaspora Updates"],
    keyHighlights: [
      "Full Day 9 RTV Telugu news audio is now available for on-demand listening.",
      "Daily Telugu bulletin broadcast on Radio Nyra Telugu 99.9 FM-HD3.",
      "Key political developments, cultural updates, and US diaspora headlines.",
      "Available for instant web playback and smart speaker streaming."
    ],
    transcriptSummary: "RTV Telugu News Day 9 bulletin on Radio Nyra 99.9 FM-HD3. Complete daily Telugu news audio covering Andhra Pradesh, Telangana, and North Carolina diaspora news."
  },
  {
    id: "Day 8",
    filename: "Day 8.mp3",
    title: "RTV Telugu Daily News - Day 8",
    dayNumber: 8,
    date: "2026-10-07",
    formattedDate: "Oct 7, 2026",
    sizeFormatted: "13.0 MB",
    url: driveAudioUrl(DRIVE_IDS.day8),
    driveId: DRIVE_IDS.day8,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Latest RTV Telugu daily news bulletin for Radio Nyra listeners, available on-demand through the official Day 8 audio update.",
    topics: ["RTV Telugu News", "Daily Bulletin", "Andhra Pradesh", "Telangana", "Diaspora Updates"],
    keyHighlights: [
      "Full Day 8 RTV Telugu news audio is now available for on-demand listening.",
      "Daily Telugu bulletin presented for Radio Nyra Telugu listeners on 99.9 FM-HD3.",
      "Coverage includes Telugu-state updates, Indian current affairs, and diaspora-focused news.",
      "Listeners can play the bulletin directly on the website or open the full Google Drive player."
    ],
    transcriptSummary: "RTV Telugu News Day 8 bulletin is now available on Radio Nyra 99.9 FM-HD3. Listen to the complete Telugu daily news audio for current affairs, Telugu-state updates, and diaspora-focused coverage."
  },
  {
    id: "Day 7",
    filename: "Day 7.mp3",
    title: "RTV Telugu Daily News - Day 7",
    dayNumber: 7,
    date: "2026-10-06",
    formattedDate: "Oct 6, 2026",
    sizeFormatted: "~15 MB",
    url: driveAudioUrl(DRIVE_IDS.day7),
    driveId: DRIVE_IDS.day7,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Latest RTV Telugu daily news bulletin — Andhra Pradesh Amaravati infrastructure updates, Telangana welfare initiatives, US visa processing queues, and local NC community news.",
    topics: ["Andhra Pradesh", "Telangana", "US Visa & Immigration", "Diaspora News", "Cinema"],
    keyHighlights: [
      "Andhra Pradesh Cabinet advances key Amaravati capital infrastructure tenders.",
      "Telangana IT and industrial policy review with global investment updates.",
      "US State Department and USCIS employment visa processing timeline announcements.",
      "North Carolina Telugu diaspora announcements including upcoming Bathukamma celebrations in Morrisville.",
      "Tollywood box office reports and new theatrical festival release previews."
    ],
    transcriptSummary: "Namaskaram! Ee roju RTV Telugu News mukhya amshalu: Andhra Pradesh rajadhani Amaravati nirmana panulu mariyu key capital infra tenders aamodam. Telangana lo IT mariyu industrial corridor updates tho patu investment drives. US lo visa processing mariyu H-1B lottery updates pai NRI updates. North Carolina Morrisville mariyu Cary lo Telugu kutumbalu jarepinche Bathukamma sandadi visheshalu. Tollywood box office collections mariyu cinema kaburlu. Broadcast live on Radio Nyra 99.9 FM-HD3."
  },
  {
    id: "Day 6",
    filename: "Day 6.mp3",
    title: "RTV Telugu Daily News - Day 6",
    dayNumber: 6,
    date: "2026-10-04",
    formattedDate: "Oct 4, 2026",
    sizeFormatted: "~15 MB",
    url: driveAudioUrl(DRIVE_IDS.day6),
    driveId: DRIVE_IDS.day6,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Daily Telugu news bulletin covering AP state assembly resolutions, Hyderabad infrastructure roadmaps, national economic indices, and US diaspora updates.",
    topics: ["Andhra Pradesh", "Hyderabad", "Economy", "USA NRIs", "Tollywood"],
    keyHighlights: [
      "AP Assembly debates development allocations across Rayalaseema and coastal regions.",
      "Greater Hyderabad Municipal Corporation unveils expanded flyover and metro grid plans.",
      "Reserve Bank of India monetary policy updates and rupee-dollar exchange rates.",
      "Triangle Telugu Association announces community sports tournament dates in Cary.",
      "Celebrity interviews and Dussehra movie releases in North American theaters."
    ],
    transcriptSummary: "RTV Telugu News Day 6 Bulletin: Andhra Pradesh assembly lo kotha welfare and development schemes pai samagra charcha. Hyderabad metro second phase mariyu road infra projects status. Rupee mariyu US dollar exchange rates tho patu NRI remittances visheshalu. Cary NC lo jarige Telugu cricket tournament kaburlu mariyu festival film release dates."
  },
  {
    id: "Day 5",
    filename: "Day 5.mp3",
    title: "RTV Telugu Daily News - Day 5",
    dayNumber: 5,
    date: "2026-10-03",
    formattedDate: "Oct 3, 2026",
    sizeFormatted: "~15 MB",
    url: driveAudioUrl(DRIVE_IDS.day5),
    driveId: DRIVE_IDS.day5,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Telugu news bulletin featuring agricultural support measures in Telugu states, IT export achievements, and North American Telugu association conventions.",
    topics: ["Agriculture", "Tech & IT", "Telangana", "TATA / NATS Conventions", "Current Affairs"],
    keyHighlights: [
      "Kharif harvest crop procurement centers setup across Telangana and AP districts.",
      "Hyderabad registers double digit growth in enterprise AI and software exports.",
      "Telugu diaspora convention dates finalized across major US East Coast hubs.",
      "High-skilled immigration bills introduced in US Congress discussed with legal experts."
    ],
    transcriptSummary: "Day 5 RTV News: Rythu bandhu mariyu dhanyam konugolu kendrala erpatu. Hyderabad IT exports lo kottha recordlu. American Telugu sanghala jathiya mahasabhalu mariyu NRI legal council visheshalu."
  },
  {
    id: "Day 4",
    filename: "Day 4.mp3",
    title: "RTV Telugu Daily News - Day 4",
    dayNumber: 4,
    date: "2026-10-01",
    formattedDate: "Oct 1, 2026",
    sizeFormatted: "15.6 MB",
    url: driveAudioUrl(DRIVE_IDS.day4),
    driveId: DRIVE_IDS.day4,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Daily Telugu news bulletin covering national politics, election commission updates, education policies, and breaking headlines.",
    topics: ["National Politics", "Election Commission", "Education", "Indian Cinema"],
    keyHighlights: [
      "Election Commission of India issues revised electoral roll guidelines.",
      "IIT and NIT entrance exam schedules and counseling updates for Telugu students.",
      "Global economic updates impacting overseas technology professionals.",
      "Tollywood awards recap and soundtrack streaming milestones."
    ],
    transcriptSummary: "Day 4 RTV Telugu Bulletin: Kendra election commission kotha guidelines. Telugu vidyarthulaku higher education admission schedules. Overseas IT professionals pai tech market prabhavam."
  },
  {
    id: "Day 3",
    filename: "Day 3.mp3",
    title: "RTV Telugu Daily News - Day 3",
    dayNumber: 3,
    date: "2026-09-30",
    formattedDate: "Sep 30, 2026",
    sizeFormatted: "11.3 MB",
    url: driveAudioUrl(DRIVE_IDS.day3),
    driveId: DRIVE_IDS.day3,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Daily Telugu news bulletin covering key national and international political developments, trade agreements, and energy sector news.",
    topics: ["International Politics", "Trade & Commerce", "Andhra Pradesh", "Telangana"],
    keyHighlights: [
      "India signs multilateral renewable energy pacts at international summit.",
      "Irrigation and drinking water project approvals in Godavari basin.",
      "Health care reforms announced for rural healthcare networks.",
      "Indian Subcontinent diaspora community cultural events across North Carolina."
    ],
    transcriptSummary: "Day 3 Bulletin: Antarjathiya energy agreements lo India bhagaswamhyam. Godavari jala parivahana mariyu thagitneeru projects. Carolinas lo Telugu sanskritika karyakramalu."
  },
  {
    id: "Day 2",
    filename: "Day 2.mp3",
    title: "RTV Telugu Daily News - Day 2",
    dayNumber: 2,
    date: "2026-09-29",
    formattedDate: "Sep 29, 2026",
    sizeFormatted: "12.9 MB",
    url: driveAudioUrl(DRIVE_IDS.day2),
    driveId: DRIVE_IDS.day2,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Daily Telugu news bulletin covering current affairs, economic updates, banking sectors, and consumer trends.",
    topics: ["Banking & Finance", "Consumer Affairs", "Telangana", "Culture"],
    keyHighlights: [
      "Public sector banking revisions and interest rates overview.",
      "Telangana tourism board unveils heritage circuit expansions.",
      "Consumer inflation figures released by statistical ministry.",
      "Triangle Indian grocery and festive market arrivals."
    ],
    transcriptSummary: "Day 2 RTV Telugu Bulletin: Banking vyavastha mariyu vaddi rella samacharam. Telangana tourism kotha packages. Triangle lo festive grocery shopping updates."
  },
  {
    id: "Day 1",
    filename: "Day 1.mp3",
    title: "RTV Telugu Daily News - Day 1",
    dayNumber: 1,
    date: "2026-09-28",
    formattedDate: "Sep 28, 2026",
    sizeFormatted: "13.1 MB",
    url: driveAudioUrl(DRIVE_IDS.day1),
    driveId: DRIVE_IDS.day1,
    language: "Telugu",
    station: "99.9 FM-HD3",
    description: "Inaugural daily Telugu news bulletin on Radio Nyra Telugu 99.9 FM-HD3. Commencing daily news broadcasting for North Carolina and global diaspora.",
    topics: ["Launch Edition", "Broadcast News", "Andhra Pradesh", "Telangana", "Diaspora"],
    keyHighlights: [
      "Official launch of daily RTV Telugu News programming on Radio Nyra 99.9 FM-HD3.",
      "Comprehensive daily coverage commitment for Telugu speakers across the USA.",
      "Major state headlines from Hyderabad, Vijayawada, Visakhapatnam, and Tirupati.",
      "Digital listening channels on RadioNyra.com and smart speaker integrations."
    ],
    transcriptSummary: "Prarambha Bulletin: Radio Nyra 99.9 FM-HD3 lo RTV Telugu News aadhikarika prarambham. Telugu rashtrala samacharam, US Telugu varthalu, prathi roju digital and HD radio dwara andisthunnam."
  },
]

export function getRtvEpisodeSlug(episode: Pick<RtvNewsEpisode, "slug" | "date">): string {
  return episode.slug ?? episode.date
}

export function getRtvEpisodeByDate(dateOrSlug: string): RtvNewsEpisode | undefined {
  return RTV_TELUGU_NEWS_EPISODES.find((ep) => getRtvEpisodeSlug(ep) === dateOrSlug || ep.date === dateOrSlug)
}

export function getAllRtvDates(): string[] {
  return RTV_TELUGU_NEWS_EPISODES.map((ep) => getRtvEpisodeSlug(ep))
}

export function getAdjacentEpisodes(currentDateOrSlug: string) {
  const index = RTV_TELUGU_NEWS_EPISODES.findIndex(
    (ep) => getRtvEpisodeSlug(ep) === currentDateOrSlug || ep.date === currentDateOrSlug,
  )
  if (index === -1) return { prev: null, next: null }
  return {
    next: index > 0 ? RTV_TELUGU_NEWS_EPISODES[index - 1] : null, // more recent
    prev: index < RTV_TELUGU_NEWS_EPISODES.length - 1 ? RTV_TELUGU_NEWS_EPISODES[index + 1] : null, // older
  }
}

