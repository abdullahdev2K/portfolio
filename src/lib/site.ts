import type { Project } from '@/types';

export const site = {
  name: 'Abdullah Irfan',
  email: 'abdullah2k.dev@gmail.com',
  phone: '+92 309 1888687',
  github: 'https://github.com/abdullahdev2K',
  linkedin: 'https://www.linkedin.com/in/devabdullah2k/',
};

/**
 * Add projects here, best one first: the first gets the large tile.
 * While the list is empty, the section shows a "coming soon" tile instead.
 */
export const projects: Project[] = [
  {
    title: 'Kausar Dairy',
    description:
      'An online store for a Lahore dairy that has been in business since 1950. Customers choose their city, order without an account and track their delivery. I built the storefront, the Laravel API behind it, and an admin portal for managing products, orders, deals and staff permissions.',
    image: '/projects/kausar-dairy.jpg',
    imageAlt: 'Kausar Dairy product page showing mozzarella, khoya, pizza cheese and desi ghee',
    tags: ['React', 'Laravel', 'MySQL', 'Tailwind CSS'],
    liveLink: 'https://kausarfoods.com/',
  },
];

export const stack = {
  Interface: ['React', 'Next.js', 'TypeScript', 'JavaScript'],
  Server: ['Node.js', 'Express', 'PHP', 'Laravel', 'WordPress'],
  Data: ['PostgreSQL', 'MySQL', 'MongoDB'],
  Workflow: ['Git', 'GitHub', 'Postman', 'VS Code'],
};
