// Gated (docs/04 §3, §5): no numbers until real and sourced. Nothing renders these yet.
export type Stat = { value: string; label: string; source: string; consentRef: string; verifiedOn: string };
export const stats: Stat[] = [];
