import dressPhoto from './assets/dress.jpg';
import friendsPhoto from './assets/friends.jpg';

export const appearances = {
  hybrid: 'Photo + particles',
  glass: 'Glass',
  particles: 'Particle ring',
  orbit: 'Gradient orbit',
};

export const bubbles = [
  {
    id: 'dress', label: 'My dress', photo: dressPhoto, source: 'From Emily’s gallery',
    title: 'Emily’s dress', explanation: 'This is the dress Emily found in her gallery and wants to wear to Léa’s wedding.',
    x: '49.5%', y: 15, size: 133, layer: 2, colors: ['#8d82ff', '#e6abd5', '#283367'],
    entrance: [0, -24], particles: 73, seed: 0,
  },
  {
    id: 'wedding', label: 'Wedding', photo: friendsPhoto, source: 'Date shared by Emily',
    title: '8 Aug', subtitle: 'Léa’s wedding', explanation: 'Emily is planning around her friend Léa’s wedding.',
    x: '24%', y: 94, size: 86, layer: 1, colors: ['#669ff2', '#a9c8ff', '#18365d'],
    entrance: [-30, 16], particles: 44, seed: 53,
  },
  {
    id: 'goal', label: 'Weight goal', source: 'Emily’s goal',
    title: 'Feel good in the dress', explanation: 'Emily asked for help making a plan before the wedding. She can decide what she wants to work on first.',
    x: '76.5%', y: 89, size: 89, layer: 3, colors: ['#7184f3', '#b9a2ff', '#262854'],
    entrance: [29, 14], particles: 44, seed: 106,
  },
];

export const datePrompt = {
  id: 'plan', source: 'Wedding date', title: 'When is the big day?',
  explanation: 'Emily says Léa’s wedding is on 8 August.', seed: 126,
};
