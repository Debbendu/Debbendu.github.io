/**
 * Top Navigation Bar Configuration
 *
 * Customize the links displayed in the primary header masthead.
 */

export interface NavItem {
  /** Navigation item label */
  title: string;
  /** Destination route or external URL */
  url: string;
}

export const navigation: NavItem[] = [
  { title: 'Research', url: '/portfolio/' },
  { title: 'Publications', url: '/publications/' },
  { title: 'Presentations', url: '/talks/' },
  { title: 'Conferences', url: '/conferences/' },
  { title: 'Community Work', url: '/community/' },
  { title: 'Certifications', url: '/certifications/' },
  { title: 'Teaching', url: '/teaching/' },
  { title: 'Gallery', url: '/gallery/' },
  { title: 'CV', url: '/cv/' },
];
