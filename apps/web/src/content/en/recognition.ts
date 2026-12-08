// Gated (docs/04 §3): stays empty until real.
export type Recognition = { title: string; issuer: string; source: string; consentRef: string; verifiedOn: string };
export const recognition: Recognition[] = [];
