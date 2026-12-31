import rajatPhoto320 from '../assets/optimized/Rajat_photo(1)-320.webp';
import rajatPhoto536 from '../assets/optimized/Rajat_photo(1)-536.webp';
import diptiPhoto320 from '../assets/optimized/dipti_photo-320.webp';
import diptiPhoto536 from '../assets/optimized/dipti_photo-536.webp';
import pritiPhoto320 from '../assets/optimized/Priti_photo-320.webp';
import pritiPhoto536 from '../assets/optimized/Priti_photo-536.webp';
import niharPhoto320 from '../assets/optimized/Nihar_photo-320.webp';
import niharPhoto536 from '../assets/optimized/Nihar_photo-536.webp';
import satyajitPhoto320 from '../assets/optimized/satyajit_Photo-320.webp';
import satyajitPhoto536 from '../assets/optimized/satyajit_Photo-536.webp';
import monalisaPhoto320 from '../assets/optimized/monalisa_photo-320.webp';
import monalisaPhoto536 from '../assets/optimized/monalisa_photo-536.webp';
import bapuniPhoto320 from '../assets/optimized/Bapuni_photo-320.webp';
import bapuniPhoto536 from '../assets/optimized/Bapuni_photo-536.webp';

export const TEAM_PHOTO_SIZES = '(min-width: 1024px) 268px, (min-width: 640px) 200px, (min-width: 380px) 158px, 118px';

export const TEAM_MEMBERS = [
  {
    id: 'rajat',
    name: 'Rajat',
    role: 'Founder of Longevita',
    photo: rajatPhoto536,
    photoSrcSet: `${rajatPhoto320} 320w, ${rajatPhoto536} 536w`,
    imagePosition: 'object-[center_12%]',
    bio: 'Founder guiding Longevita’s vision for technology-driven preventive healthcare that is clear, connected, and accessible.',
  },
  {
    id: 'dipti',
    name: 'Dipti Ranjan Behera (Pankaj)',
    role: 'Founder & Senior Software Engineer',
    photo: diptiPhoto536,
    photoSrcSet: `${diptiPhoto320} 320w, ${diptiPhoto536} 536w`,
    imagePosition: 'object-[center_28%]',
    bio: 'Founder and senior engineer setting product direction and the engineering craft behind Longevita’s preventive care platform.',
  },
  {
    id: 'priti',
    name: 'Priti',
    role: 'Co-founder & Senior Software Engineer',
    photo: pritiPhoto536,
    photoSrcSet: `${pritiPhoto320} 320w, ${pritiPhoto536} 536w`,
    imagePosition: 'object-[center_12%]',
    bio: 'Co-founder focused on product engineering — building reliable, member-first healthcare software with the founding team.',
  },
  {
    id: 'nihar',
    name: 'Nihar',
    role: 'Co-founder of Longevita | Head of Cloud & DevOps Engineer',
    photo: niharPhoto536,
    photoSrcSet: `${niharPhoto320} 320w, ${niharPhoto536} 536w`,
    imagePosition: 'object-[center_14%]',
    bio: 'Co-founder leading cloud and DevOps so Longevita stays secure, available, and ready to scale with the care we deliver.',
  },
  {
    id: 'satyajit',
    name: 'Satyajit',
    role: 'Senior Software Engineer',
    photo: satyajitPhoto536,
    photoSrcSet: `${satyajitPhoto320} 320w, ${satyajitPhoto536} 536w`,
    imagePosition: 'object-[center_12%]',
    bio: 'Senior engineer connecting testing, insights, and member workflows into systems that stay dependable in daily use.',
  },
  {
    id: 'monalisa',
    name: 'Monalisa',
    role: 'Frontend Engineer',
    photo: monalisaPhoto536,
    photoSrcSet: `${monalisaPhoto320} 320w, ${monalisaPhoto536} 536w`,
    imagePosition: 'object-[center_10%]',
    bio: 'Frontend engineer shaping the member experience with calm, accessible interfaces that stay consistent across the platform.',
  },
  {
    id: 'bapuni',
    name: 'Bapuni',
    role: 'Frontend Engineer',
    photo: bapuniPhoto536,
    photoSrcSet: `${bapuniPhoto320} 320w, ${bapuniPhoto536} 536w`,
    imagePosition: 'object-[center_16%]',
    bio: 'Frontend engineer bringing polish, consistency, and care to the screens members and clinicians use every day.',
  },
];
