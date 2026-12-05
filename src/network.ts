// CDNs are left out because WARP and iCloud Private Relay egress through them.
const HOSTING_ASNS = new Set([
  16509, // Amazon
  14618, // Amazon
  15169, // Google
  396982, // Google
  8075, // Microsoft
  31898, // Oracle
  45102, // Alibaba
  132203, // Tencent
  14061, // DigitalOcean
  63949, // Linode
  20473, // Vultr
  24940, // Hetzner
  16276, // OVH
  51167, // Contabo
  12876, // Scaleway
]);

export function fromHosting(asn: unknown): boolean {
  return typeof asn === "number" && HOSTING_ASNS.has(asn);
}
