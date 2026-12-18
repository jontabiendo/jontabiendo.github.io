// Stops on the About page's growth timeline, oldest first.
export type Stop = {
  label: string;   // the small pixel-font tag
  title: string;
  text: string;
  href?: string;
};

export const timeline: Stop[] = [
  {
    label: 'START',
    title: 'App Academy',
    text: "Graduated from App Academy's online Software Developer bootcamp on August 4, 2023, learning JavaScript, React, Redux, Python and PostgreSQL.",
  },
  {
    label: 'STOP 1',
    title: 'EpicEats',
    text: 'An UberEats-style app built with a small team. It showed me how to work in a team, and I did a lot of the debugging. It is still live.',
    href: 'https://epic-eats-yc7r.onrender.com',
  },
  {
    label: 'STOP 2',
    title: 'airbee’n’bee and levelUp',
    text: 'Solo full-stack apps, ending with levelUp, my capstone: a single-page task manager that updates as soon as a change is saved.',
    href: 'https://levelup-lknw.onrender.com',
  },
  {
    label: 'STOP 3',
    title: 'TFT Helper and game jams',
    text: 'A data tool built on the Riot Games API, and CuckooClimb, a Unity game made with a team in 48 hours at the Buffalo Game Jam.',
  },
  {
    label: 'STOP 4',
    title: '9 Door Dungeon',
    text: 'A game built solo in 9 days, then rebuilt from scratch in four layers with 200+ automated tests. The clearest picture of how my architecture has grown.',
    href: '/work/9-door-dungeon/',
  },
  {
    label: 'STOP 5',
    title: 'MUV Magazine',
    text: 'A real client project: a new website for a Buffalo community magazine, built to their vision and loved on staging.',
    href: '/work/muv-magazine/',
  },
  {
    label: 'STOP 6',
    title: 'Crystal Ball',
    text: 'Millions of rows of flight data cleaned down to what matters and turned into regression models a business could use to make decisions.',
    href: '/work/crystal-ball/',
  },
  {
    label: 'NOW',
    title: 'Engineer by trade, storyteller at heart',
    text: 'Building products that connect with people, including the chat guide on this site.',
  },
];
