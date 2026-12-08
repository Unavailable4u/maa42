// Gated (docs/04 §3): stays empty until real and consented.
export type Story = {
  title: string;
  summary: string;
  href: string;
  source: string;
  consentRef: string;
  verifiedOn: string;
};
export const stories: Story[] = [];
