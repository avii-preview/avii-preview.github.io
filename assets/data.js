/* Shared content data — sourced from arkansasvii.org (Dec 2026) */

/* County directory — names only (no election results / officer contacts).
   Annual refresh cadence: every January 30, re-check the 75-name list and
   that arkansasvii.org JP directory links still resolve. Do not invent data. */
const COUNTY_DIRECTORY = {
  lastReviewed: '2026-12-04',
  nextReviewDue: '2027-01-30',
  annualReviewMonth: 1,  /* January */
  annualReviewDay: 30,
  sourceUrl: 'https://arkansasvii.org/arkansas-counties/',
  note: 'Refresh = verify county names + JP directory links. Not election results.',
  names: ['Arkansas','Ashley','Baxter','Benton','Boone','Bradley','Calhoun','Carroll','Chicot','Clark','Clay','Cleburne','Cleveland','Columbia','Conway','Craighead','Crawford','Crittenden','Cross','Dallas','Desha','Drew','Faulkner','Franklin','Fulton','Garland','Grant','Greene','Hempstead','Hot Spring','Howard','Independence','Izard','Jackson','Jefferson','Johnson','Lafayette','Lawrence','Lee','Lincoln','Little River','Logan','Lonoke','Madison','Marion','Miller','Mississippi','Monroe','Montgomery','Nevada','Newton','Ouachita','Perry','Phillips','Pike','Poinsett','Polk','Pope','Prairie','Pulaski','Randolph','St. Francis','Saline','Scott','Searcy','Sebastian','Sevier','Sharp','Stone','Union','Van Buren','Washington','White','Woodruff','Yell'],
};

const COUNTIES = COUNTY_DIRECTORY.names;

/** Next January 30 on/after `from` (local calendar). */
function nextCountyReviewDate(from = new Date()) {
  const y = from.getFullYear();
  const m = COUNTY_DIRECTORY.annualReviewMonth - 1;
  const d = COUNTY_DIRECTORY.annualReviewDay;
  const dueThisYear = new Date(y, m, d);
  return from <= dueThisYear ? dueThisYear : new Date(y + 1, m, d);
}

/** Status for UI / maintainer console. Does not fetch remote data. */
function countyDirectoryStatus(now = new Date()) {
  const due = new Date(COUNTY_DIRECTORY.nextReviewDue + 'T12:00:00');
  const overdue = now > due;
  const next = overdue ? nextCountyReviewDate(now) : due;
  const fmt = (dt) => dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  return {
    count: COUNTIES.length,
    lastReviewed: COUNTY_DIRECTORY.lastReviewed,
    nextReviewDue: COUNTY_DIRECTORY.nextReviewDue,
    overdue,
    nextLabel: fmt(next),
    lastLabel: fmt(new Date(COUNTY_DIRECTORY.lastReviewed + 'T12:00:00')),
    sourceUrl: COUNTY_DIRECTORY.sourceUrl,
    note: COUNTY_DIRECTORY.note,
  };
}

/** Fill elements with [data-county-stamp] with the review cadence line. */
function renderCountyDirectoryStamp(root = document) {
  const st = countyDirectoryStatus();
  const line = st.overdue
    ? `Directory review due · next check ${st.nextLabel} · ${st.count} counties`
    : `Directory reviewed ${st.lastLabel} · next check ${st.nextLabel} · ${st.count} counties`;
  root.querySelectorAll('[data-county-stamp]').forEach((el) => {
    el.textContent = line;
    el.dataset.overdue = st.overdue ? 'true' : 'false';
    el.title = COUNTY_DIRECTORY.note;
  });
  if (st.overdue && typeof console !== 'undefined') {
    console.info('[AVII] County directory annual review is due (Jan 30 cadence).', COUNTY_DIRECTORY);
  }
  return st;
}

const REFS = [
    ['expert', 'Why Voters Should Mark Ballots by Hand', 'Andrew W. Appel · Verified Voting', '', 'https://verifiedvoting.org/why-voters-should-mark-ballots-by-hand-andrew-appel/'],
    ['expert', 'Ballot-Marking Devices Cannot Assure the Will of the Voters', 'Appel, DeMillo, Stark · Election Law Journal', '2020', 'https://www.stat.berkeley.edu/~stark/Preprints/appelEtal20.pdf'],
    ['expert', 'Studies of voting technology', 'Andrew W. Appel · Princeton University', '', 'https://www.cs.princeton.edu/~appel/voting/'],
    ['expert', 'Why paper is considered state-of-the-art voting technology', 'Brookings Institution · TechTank', '2019', 'https://www.brookings.edu/blog/techtank/2019/08/14/why-paper-is-considered-state-of-the-art-voting-technology/'],
    ['expert', 'Ten ways to make voting machines cheat with plausible deniability', 'Freedom to Tinker · Princeton CITP', '2018', 'https://freedom-to-tinker.com/2018/10/25/ten-ways-to-make-voting-machines-cheat-with-plausible-deniability/'],
    ['expert', 'On the insecurity of ES&S voting machines’ hash code', 'Schneier on Security', '2021', 'https://www.schneier.com/blog/archives/2021/03/on-the-insecurity-of-ess-voting-machines-hash-code.html'],
    ['expert', 'Not enough voters detecting ballot errors and potential hacks', 'University of Michigan · College of Engineering', '2020', 'https://news.engin.umich.edu/2020/01/new-study-finds-voters-not-detecting-ballot-errors-potential-hacks/'],
    ['expert', 'Verified Voting recommends hand-marked paper ballots for Georgia', 'Verified Voting', '', 'https://verifiedvoting.org/verified-voting-recommends-hand-marked-paper-ballots-for-georgia-to-safe-commission/'],
    ['fact', 'Letter investigating vulnerabilities of the election technology industry', 'Sens. Warren, Klobuchar, Wyden · Rep. Pocan', '2019', 'https://www.warren.senate.gov/oversight/letters/warren-klobuchar-wyden-and-pocan-investigate-vulnerabilities-and-shortcomings-of-election-technology-industry-with-ties-to-private-equity'],
    ['history', 'Arkansas election officials baffled by machines that flipped race', 'Wired', '2008', 'https://www.wired.com/2008/05/arkansas-voting/'],
    ['history', 'Virginia bars voting machines considered top hacking target', 'Politico', '2017', 'https://www.politico.com/story/2017/09/08/virginia-election-machines-hacking-target-242492'],
    ['history', '“Online and vulnerable”: experts find voting systems connected to internet', 'NBC News', '', 'https://www.nbcnews.com/politics/elections/online-vulnerable-experts-find-nearly-three-dozen-u-s-voting-n1112436'],
    ['history', 'Pennsylvania county promises accurate tally after clerical error', 'Associated Press', '2023', 'https://apnews.com/article/pennsylvania-election-voting-machines-votes-flipping-1aede0966e0c418b4efbbb36b513acef'],
    ['history', 'Election problems in Northampton County, PA', 'Securiosa', '2023', 'https://securiosa.com/posts/northampton_problems_2023.html'],
    ['history', 'Computer expert demonstrates voting-machine vulnerability in court', 'WDBO', '', 'https://www.wdbo.com/news/computer-expert-hacks-dominion-voting-machine-front-judge-changes-votes-with-bic-pen/EM5Q4XKDARGPPC7Z6MTUWSOYSA/', 'A demonstration of a potential vulnerability during litigation. Not evidence that votes were altered in an election.'],
    ['contested', 'Mitch McConnell suspected of cheating in 2020 election', 'Medium · opinion', '', 'https://medium.com/politically-speaking/mitch-mcconnell-suspected-of-cheating-in-2020-election-567f2e94a2a1', 'Opinion piece. The claim has not been established by any official proceeding.'],
    ['contested', 'Your wake up call', 'FrankSpeech · video', '', 'https://frankspeech.com/video/your-wake-call-help-save-our-country-share-everywhere', 'Advocacy video. Its claims are disputed and not independently verified.'],
    ['contested', 'Is the GOP stealing Ohio?', 'Salon · opinion', '2012', 'https://www.salon.com/2012/11/05/ohio_republicans_sneak_risky_software_onto_voting_machines/', 'Opinion piece. Allegations not established by an official finding.'],
  ];

const LBL = { expert: 'Expert opinion', history: 'Reporting', fact: 'Official record', contested: 'Contested claim' };

const TAGC = { expert: 'expert', history: 'history', fact: 'fact', contested: 'contested' };

const VIDS = [
    ['1rJotiCwSxE', 'Arkansas Voter Integrity Initiative, Inc.', 'Arkansas VII'],
    ['GHIT0xeqVaM', 'The AVII hand-count method', 'America Voter Integrity Initiative'],
    ['RHSwQAFOV08', 'Arkansas election commissioner talks about switch to paper ballots', 'Colonel of Truth'],
    ['AffWV6D99KU', 'Dr. Appel, Princeton, on securing elections with paper ballots and hand counts', 'Colonel of Truth'],
  ];

/* Additional references (shown on Resources, not on the homepage) */
REFS.push(
  ['expert', 'Hand-marked paper ballots: consensus solution of cybersecurity experts — letter to legislators', 'Cybersecurity experts · PDF', '2024', 'https://arkansasvii.org/wp-content/uploads/2024/03/Suggested-Principles-Regarding-Ballot-Marking.pdf', '', 'more'],
  ['history', 'Harris on election security: “Russia can’t hack a piece of paper”', 'The Hill', '2019', 'https://thehill.com/policy/cybersecurity/430565-harris-calls-for-paper-ballots-in-elections-russia-cant-hack-a-piece-of/', '', 'more'],
  ['history', 'Trump on paper ballots', 'C-SPAN · video clip', '', 'https://www.c-span.org/video/?c5041334/user-clip-trump-paper-ballots', '', 'more'],
  ['history', 'Inside America’s biggest maker of voting machines', 'NBC News', '', 'https://www.nbcnews.com/news/all/chinese-parts-hidden-ownership-growing-scrutiny-inside-america-s-biggest-n1104516', '', 'more'],
  ['history', 'Europe rejects digital voting machines', 'Newsweek', '', 'https://www.newsweek.com/europe-rejects-digital-voting-machines-80085', '', 'more'],
  ['contested', 'Republicans have a friend in the company that counts their votes', 'AlterNet · opinion', '2020', 'https://www.alternet.org/2020/12/voting-machine/', 'Opinion piece. Its characterizations are not established by an official finding.', 'more'],
  ['contested', 'Georgia Republicans reward governor’s cronies with $150 million deal for insecure voting machines', 'Daily Kos · opinion', '2019', 'https://m.dailykos.com/stories/2019/3/13/1841906/-Georgia-Republicans-reward-governor-s-cronies-with-150-million-deal-for-insecure-voting-machines', 'Partisan opinion blog. Characterizations are the author’s.', 'more']
);

/* The proposed legislation: 13 draft bills (AVII_Full_Legislation.pdf, 67 pp.)
   Prepared by Lancaster Law Firm, PLLC for the 94th General Assembly, Regular Session 2023.
   Summaries are neutral paraphrases of each bill's executive-summary memorandum. */
const BILLS = [
  [1, 'Absentee voting', '§ 7-5-402 · § 7-5-416', 'Would add strict security requirements for absentee ballots, direct that ballots failing them not be counted, and require a notice to absentee applicants recommending in-person voting.'],
  [2, 'Recording and live streaming of ballot counting', '§ 7-5-603', 'Would require that all ballot tabulation be video recorded, retained and live streamed on the internet.'],
  [3, 'Recount process', '§ 7-5-319', 'Would require recount petitions to be filed with the county clerk, before certification of the vote.'],
  [4, 'Judicial challenges to elections', '§ 7-5-802', 'Would revise the statute that governs election contests brought in court.'],
  [5, 'Protection of election data', 'New § 7-5-617', 'Would restrict the disclosure of certain voter and election data while an election is under way.'],
  [6, 'Secure paper ballot', '§ 7-5-601', 'Would establish a single paper ballot with security features, including an ultraviolet watermark, for hand-marked, electronic and absentee voting.'],
  [7, 'Hand counting as the official count', '§ 7-5-301', 'Would make hand-counted paper ballots the official count, with accommodations for voters with disabilities, and create criminal penalties for connecting voting machines to the internet.'],
  [8, 'Right to a paper ballot', 'New § 7-5-325', 'Would establish a voter’s right to request a paper ballot and bar election officials from refusing one.'],
  [9, 'Voter-roll maintenance', 'New § 7-5-113', 'Would require county clerks to notify and remove voters who are no longer eligible, following procedures modeled on the National Voter Registration Act.'],
  [10, 'Where and how votes are counted', '§ 7-5-614', 'Would require locations with 400 or fewer ballots to count on site, and require ballot-quantity accounting when ballots are moved to a central count.'],
  [11, 'State audits of elections', '§ 7-4-121', 'Would extend state audits to primary elections and require audits by hand count, compared against electronic results.'],
  [12, 'Official manner of tabulation', '§ 7-5-601', 'Would require ballots to be deposited in clear, secured boxes under continuous recorded and live-streamed camera view.'],
  [13, 'Timing of early and absentee counts', '§ 7-5-416', 'Would allow counting of early and absentee ballots to begin at noon on election day, keep the results undisclosed until polls close, and penalize early disclosure.'],
];

const DOCS = [
  ['proposal', 'Full proposed legislation', '13 draft bills with executive-summary memoranda, prepared for the 2023 Regular Session.', 'PDF · 67 pp. · 2023', 'https://arkansasvii.org/wp-content/uploads/2023/02/AVII_Full_Legislation.pdf'],
  ['position', 'Model resolution for Quorum Courts', 'A draft county resolution for hand-marked paper ballots and a hand audit of all elections.', 'PDF · 2 pp. · 2023', 'https://arkansasvii.org/wp-content/uploads/2023/04/QC-Paper-Ballots.pdf'],
  ['expert', 'Suggested principles regarding ballot marking', 'A letter to legislators from cybersecurity experts on hand-marked paper ballots.', 'PDF · 2024', 'https://arkansasvii.org/wp-content/uploads/2024/03/Suggested-Principles-Regarding-Ballot-Marking.pdf'],
  ['history', 'Links to supporting documents', 'The organization’s index of sources it cites in support of its positions.', 'PDF · 2023', 'https://arkansasvii.org/wp-content/uploads/2023/03/AVII-Links-to-Supporting-Docs.pdf'],
];
