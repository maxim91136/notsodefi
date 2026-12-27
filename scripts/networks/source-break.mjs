// A break in the Bitcoin node series: on 25 to 27 October 2026 the counts from
// bitnodes.io jumped from one day to the next (nodes with a visible host 8,698 on
// 24 October, 4,288 on 27 October, about 6,000 since). Two large hosts almost
// vanished from the list at once while access providers fell only by about a tenth, and Tor
// did not move. That points to a change at the source; the cause is not proven.
// Bitcoin hosting numbers before and after are therefore never compared.

export const SOURCE_BREAK = { from: "2026-10-25", to: "2026-10-27" };

/** Would comparing these two days (earlier, later) reach across the break? */
export const crossesBreak = (earlier, later, brk = SOURCE_BREAK) => brk !== null && earlier <= brk.to && later >= brk.from;

/** Short form for the ticker, the feed and the event list. */
export const BREAK_EVENT = {
  en: "Bitcoin: the node count jumped, probably because of a change at the source (bitnodes.io); the cause is not proven. Values before and after are not compared.",
  de: "Bitcoin: Die Zahl der gezählten Knoten sprang, vermutlich durch eine Umstellung bei der Quelle (bitnodes.io); belegt ist die Ursache nicht. Werte davor und danach werden nicht verglichen.",
};

export const BREAK_NOTE = {
  en: "Between 25 and 27 October 2026 the count of Bitcoin nodes jumped abruptly, probably because of a change at the source, bitnodes.io; the cause is not proven. Bitcoin node and hosting numbers before and after are not comparable.",
  de: "Zwischen dem 25. und 27. Oktober 2026 änderte sich die Zählung der Bitcoin-Knoten sprunghaft, vermutlich durch eine Umstellung bei der Quelle bitnodes.io; belegt ist die Ursache nicht. Die Knoten- und Hosting-Werte von Bitcoin davor und danach sind nicht vergleichbar.",
};
