/** The one place the product names live, so a rename is a single edit here. */
export const brand = {
  /** The umbrella name used in running text and the site title. */
  name: 'LaraKube',
  desktop: 'LaraKube Desktop',
  cli: 'LaraKube CLI',
  cloud: 'LaraKube Cloud',
} as const;

/** Flip to true when the first stable Desktop release (v0.0.1) is published. Until then only canary exists. */
export const stableReleased = false;
