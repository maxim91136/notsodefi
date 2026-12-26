// One company often runs several ASNs (network numbers). Counting each on its own
// makes hosting look more spread out than it is. Two rules join them:
// the hand-kept list in data/networks/provider-groups.json, and ASNs whose
// registered organisation name is exactly the same.

/**
 * @param {Record<string, string[]>} listed group name → ASNs, the first one stands for the group
 * @param {Map<string, string>} registered ASN → registered organisation name
 * @param {Record<string, number>} weight ASN → count over all days, picks who stands for a same-name group
 */
export function buildGroups(listed, registered, weight) {
  const primary = new Map();
  const names = new Map();
  for (const [name, asns] of Object.entries(listed)) {
    for (const asn of asns) primary.set(asn, asns[0]);
    names.set(asns[0], name);
  }
  const byName = new Map();
  for (const [asn, name] of registered) {
    if (primary.has(asn)) continue;
    const key = name.toLowerCase();
    byName.set(key, [...(byName.get(key) ?? []), asn]);
  }
  for (const asns of byName.values()) {
    if (asns.length < 2) continue;
    const [first] = [...asns].sort((a, b) => (weight[b] ?? 0) - (weight[a] ?? 0) || a.localeCompare(b));
    for (const asn of asns) primary.set(asn, first);
  }
  const of = (asn) => primary.get(asn) ?? asn;
  const merge = (dist) => {
    const out = {};
    for (const [asn, count] of Object.entries(dist)) out[of(asn)] = (out[of(asn)] ?? 0) + count;
    return out;
  };
  return { of, merge, name: (asn) => names.get(asn) };
}
