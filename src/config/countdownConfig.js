export const YT_ID = '0E4haJHYUJw';
export const MAX_PARTICLES = 180;
export const PALETTE = ['#22D3EE', '#00F5D4', '#FDE68A', '#FBBF24', '#FFFFFF', '#FB7185', '#38BDF8'];

// Set local filenames (in public/) or direct https:// URLs here
export const BACKGROUND_CONFIG = {
  basePhotoUrl: `${import.meta.env.BASE_URL}${encodeURI('overview1.jpg')}`,
  overlayUrl: `${import.meta.env.BASE_URL}${encodeURI('cdbackground.jpg')}`,
  logoUrl: `${import.meta.env.BASE_URL}${encodeURI('Henann Palm logo.png')}`,
  logoURL: `${import.meta.env.BASE_URL}${encodeURI('Henann Palm.PNG')}`,
  celebrationVideoUrl: `${import.meta.env.BASE_URL}fireworks.mp4`,
  celebrationVideoOpacity: 0.78, // Adjust 0.1 - 1.0 to control video visibility
  celebrationVideoBlendMode: 'screen', // 'screen' blends black sky; 'normal' shows full dark video
  // '100% 100%' fits a 1920x1080 image edge-to-edge on 16:9 screens without cropping;
  // use 'contain' if you prefer unstretched scaling with letterbox/pillarbox margins on other aspect ratios.
  backgroundSize: '100% 100%',
  overlayOpacity: 0.8,
  blendMode: 'normal', // 'lighten' | 'screen' keeps fireworks/flare bright over overview1.jpg; use 'normal' for darker overlay
};

export const BANNER = {
  countdownTitle: 'REMAINING COUNTDOWN',
  celebrationTitle: 'HAPPY NEW YEAR!',
  subtitle: 'Island breeze, golden skies, and a brand-new year on Boracay.',
};