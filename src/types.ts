/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: 'uiux' | 'branding' | 'information' | 'all';
  categoryLabel: string;
  description: string;
  longDescription: string;
  year: string;
  role: string;
  deliverables: string[];
  challenge: string;
  solution: string;
  brandColors: string[];
  mockupUrl: string; // Background visual placeholder / Picsum seed
  accentColor: string; // Hex color for highlights
  processSteps: {
    title: string;
    description: string;
  }[];
}

export interface GuestbookNote {
  id: string;
  name: string;
  message: string;
  timestamp: string;
  avatarSeed: string;
}

export interface Soundtrack {
  title: string;
  artist: string;
  genre: string;
  url: string;
}
