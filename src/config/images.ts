// Sfeerfoto's van Unsplash (gratis te gebruiken, Unsplash License).
// Vervang ze door eigen foto's zodra die er zijn.
const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}`;

export const images = {
  oogst: u('1635174815483-81657b67ec48', 2000),
  spuit: u('1656232488334-c37a2294ce3a'),
  hooi: u('1750987661701-428e0d4201fe'),
  werkplaats: u('1771340012319-0b4fca008b54'),
};
