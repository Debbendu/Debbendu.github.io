/**
 * Photo Gallery
 *
 * HOW TO ADD A PHOTO
 * 1. Upload the photo into the folder public/images/gallery/
 *    Tip: give it a descriptive name, e.g. AGU-2026-oral-presentation.jpg
 * 2. That's it. Any photo in that folder shows up on the Gallery page
 *    under "More photos", with a caption made from the file name.
 *
 * To give a photo a proper caption and section, add it to the list below:
 *   {
 *     file: 'AGU-2026-oral-presentation.jpg',
 *     caption: 'Presenting flash flood susceptibility work at AGU 2026',
 *     section: 'conferences',
 *   },
 *
 * Sections: 'conferences', 'community', 'field', 'research', 'certificates'
 *
 * Pictures you add to an entry (image: in a presentation, project,
 * conference, community or certification file) also show here on their own.
 */

export interface GalleryPhoto {
  /** File name inside public/images/gallery/ */
  file: string;
  /** Text shown under the photo */
  caption: string;
  /** Which section the photo goes in */
  section: keyof typeof gallerySections;
}

export const gallerySections = {
  conferences: 'Conferences and presentations',
  community: 'Working with communities and agencies',
  field: 'Field work and site visits',
  research: 'Research figures and models',
  certificates: 'Certificates',
  teaching: 'Teaching',
  milestones: 'Milestones',
};

export const galleryPhotos: GalleryPhoto[] = [
  // Pictures in other folders are captioned with their entry's title,
  // or from the file name.
  {
    file: 'ou-research-showcase-introduction.jpg',
    caption: 'Presenting my M.S. research on Neosho River flooding in Miami, Oklahoma, at the OU departmental research showcase',
    section: 'conferences',
  },
  {
    file: 'ou-research-showcase-hec-ras-model.jpg',
    caption: 'Explaining the HEC-RAS model development for the Neosho River at the OU departmental research showcase',
    section: 'conferences',
  },
  {
    file: 'ou-ms-convocation-2026.jpg',
    caption: 'Receiving my M.S. in Civil Engineering at the University of Oklahoma convocation, 2026',
    section: 'milestones',
  },
  {
    file: 'ou-ms-convocation-2026-seal.jpg',
    caption: 'At the University of Oklahoma convocation, Class of 2026',
    section: 'milestones',
  },
  // Add your photos here (see the example at the top of this file)
];
