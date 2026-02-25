// A shared file to store our projects so both the 3D canvas and the 
// DOM layout can calculate heights and textures dynamically.

export const PROJECTS = [
    { id: 1, image: '/images/eraya-wellness.png', title: 'Eraya Wellness', tags: ['Branding', 'Web Design'] },
    { id: 2, image: '/images/doreeclothing.png', video: '/videos/doree-clothing.mp4', title: 'Doree Clothing', tags: ['E-Commerce', 'Brand Identity'] },
    { id: 3, image: '/images/zepwash.png', title: 'Zepwash', tags: ['Branding', 'Web Design'] },
    { id: 4, image: '/images/marcella.png', title: 'Marcella', tags: ['Branding', 'Digital'] },
];

export const IMAGES = PROJECTS.map(p => p.image);
