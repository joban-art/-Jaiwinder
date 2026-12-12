export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export interface ProjectItem {
  number: string;
  category: 'Client' | 'Personal';
  name: string;
  summary: string;
  col1Images: [string, string];
  col2Image: string;
}

export const HERO_PORTRAIT_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';

export const MARQUEE_IMAGES: string[] = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

export interface MarqueeTileMeta {
  url: string;
  title: string;
  discipline: string;
  gradient: string;
}

const MARQUEE_TITLES: Array<{ title: string; discipline: string; gradient: string }> = [
  { title: 'Space Voyage', discipline: '3D Environment', gradient: 'radial-gradient(circle at 30% 25%, rgba(100,105,115,0.45), rgba(12,12,12,0.98) 70%)' },
  { title: 'CodeNest', discipline: 'Motion Identity', gradient: 'radial-gradient(circle at 75% 30%, rgba(182,0,168,0.28), rgba(14,14,18,0.98) 68%)' },
  { title: 'Vex Ventures', discipline: 'Brand System', gradient: 'radial-gradient(circle at 25% 75%, rgba(187,204,215,0.28), rgba(12,12,12,0.98) 70%)' },
  { title: 'Stellar AI', discipline: '3D Product Reel', gradient: 'radial-gradient(circle at 70% 25%, rgba(118,33,176,0.35), rgba(12,12,15,0.98) 70%)' },
  { title: 'ASME Studio', discipline: 'Spatial Web', gradient: 'radial-gradient(circle at 50% 20%, rgba(190,76,0,0.28), rgba(12,12,12,0.98) 72%)' },
  { title: 'Transform Data', discipline: 'Interactive 3D', gradient: 'radial-gradient(circle at 20% 40%, rgba(100,105,115,0.4), rgba(14,15,19,0.98) 68%)' },
  { title: 'Vitara', discipline: 'Art Direction', gradient: 'radial-gradient(circle at 80% 70%, rgba(187,204,215,0.25), rgba(12,12,12,0.98) 70%)' },
  { title: 'Terra', discipline: 'Shader Study', gradient: 'radial-gradient(circle at 35% 30%, rgba(190,76,0,0.25), rgba(14,14,16,0.98) 70%)' },
  { title: 'SkyElite', discipline: 'Motion Graphics', gradient: 'radial-gradient(circle at 65% 25%, rgba(100,105,115,0.42), rgba(12,12,14,0.98) 72%)' },
  { title: 'Aethera', discipline: 'Lighting Study', gradient: 'radial-gradient(circle at 30% 65%, rgba(118,33,176,0.32), rgba(12,12,12,0.98) 70%)' },
  { title: 'DesignPro', discipline: 'Web Experience', gradient: 'radial-gradient(circle at 75% 35%, rgba(187,204,215,0.3), rgba(12,12,15,0.98) 70%)' },
  { title: 'Stellar Core', discipline: '3D Keyframes', gradient: 'radial-gradient(circle at 25% 30%, rgba(182,0,168,0.26), rgba(12,12,12,0.98) 72%)' },
  { title: 'XPortfolio', discipline: 'Editorial Motion', gradient: 'radial-gradient(circle at 65% 65%, rgba(100,105,115,0.4), rgba(12,12,12,0.98) 70%)' },
  { title: 'Orbit Web3', discipline: '3D Tokenomics', gradient: 'radial-gradient(circle at 40% 25%, rgba(118,33,176,0.34), rgba(13,13,16,0.98) 70%)' },
  { title: 'Nexora', discipline: 'Product Render', gradient: 'radial-gradient(circle at 75% 65%, rgba(190,76,0,0.26), rgba(12,12,12,0.98) 70%)' },
  { title: 'EVR Ventures', discipline: 'Brand Launch', gradient: 'radial-gradient(circle at 25% 60%, rgba(187,204,215,0.28), rgba(12,12,14,0.98) 70%)' },
  { title: 'Planet Orbit', discipline: 'Simulation', gradient: 'radial-gradient(circle at 60% 30%, rgba(100,105,115,0.44), rgba(12,12,12,0.98) 72%)' },
  { title: 'New Era', discipline: 'Title Sequence', gradient: 'radial-gradient(circle at 35% 35%, rgba(182,0,168,0.25), rgba(14,14,16,0.98) 70%)' },
  { title: 'Wealth Studio', discipline: 'UI Motion', gradient: 'radial-gradient(circle at 70% 35%, rgba(187,204,215,0.26), rgba(12,12,12,0.98) 70%)' },
  { title: 'Luminex', discipline: 'Caustics Study', gradient: 'radial-gradient(circle at 30% 30%, rgba(118,33,176,0.32), rgba(12,12,14,0.98) 70%)' },
  { title: 'Celestia', discipline: '3D Sculpture', gradient: 'radial-gradient(circle at 65% 65%, rgba(190,76,0,0.24), rgba(12,12,12,0.98) 70%)' },
];

export const MARQUEE_ITEMS: MarqueeTileMeta[] = MARQUEE_IMAGES.map((url, idx) => ({
  url,
  title: MARQUEE_TITLES[idx]?.title ?? `Showcase ${idx + 1}`,
  discipline: MARQUEE_TITLES[idx]?.discipline ?? '3D Motion',
  gradient:
    MARQUEE_TITLES[idx]?.gradient ??
    'radial-gradient(circle at 50% 30%, rgba(100,105,115,0.35), rgba(12,12,12,0.98) 70%)',
}));

export const ABOUT_DECORATIVE_IMAGES = {
  topLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  bottomLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  topRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  bottomRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export const ABOUT_PARAGRAPH =
  "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: '3D Modeling',
    description:
      'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
  },
  {
    number: '02',
    name: 'Rendering',
    description:
      'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
  },
  {
    number: '03',
    name: 'Motion Design',
    description:
      'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
  },
  {
    number: '04',
    name: 'Branding',
    description:
      'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.',
  },
  {
    number: '05',
    name: 'Web Design',
    description:
      'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'Client',
    name: 'Nextlevel Studio',
    summary:
      '3D art direction, spatial lighting studies, and interactive digital launch assets crafted for Nextlevel Studio.',
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    number: '02',
    category: 'Personal',
    name: 'Aura Brand Identity',
    summary:
      'Sculptural material explorations and cohesive brand system blending tactile 3D forms with editorial typography.',
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    number: '03',
    category: 'Client',
    name: 'Solaris Digital',
    summary:
      'Photorealistic product scenes, motion frames, and flagship web showcase engineered for Solaris Digital.',
    col1Images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    ],
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
];
