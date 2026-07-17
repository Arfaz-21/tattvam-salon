export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  bio: string;
  imageUrl: string;
}

export const teamData: TeamMember[] = [
  {
    id: 'ramesh-prasad',
    name: 'Ramesh Prasad',
    role: 'Creative Director & Master Barber',
    experience: '12+ Years',
    specialties: ['Precision Men\'s Haircuts', 'Beard Sculpting', 'Royal Hot Towel Shave'],
    bio: 'Renowned for his meticulous attention to detail, Ramesh has styled high-profile clients across India and leads our men\'s grooming team.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500',
  },
  {
    id: 'priya-nair',
    name: 'Priya Nair',
    role: 'Senior Hair Artisan & Chemical Expert',
    experience: '8+ Years',
    specialties: ['Botox Hair Treatment', 'Nanoplastia', 'Keratin Smoothing', 'Precision Women\'s Cuts'],
    bio: 'Priya is a certified hair doctor, specializing in advanced organic hair restoration and complex restructuring therapies.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=500',
  },
  {
    id: 'ananya-gowda',
    name: 'Ananya Gowda',
    role: 'Head Aesthetician & Skin Care Specialist',
    experience: '9+ Years',
    specialties: ['Hydrafacials', '24k Gold Facials', 'Advanced Tan Removal', 'Soothe Therapy'],
    bio: 'Ananya believes in organic cellular rejuvenation. She customized premium skin treatment plans that deliver long-lasting radiance.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=500',
  },
  {
    id: 'shruthi-shetty',
    name: 'Shruthi Shetty',
    role: 'Elite Bridal Makeup Artist',
    experience: '6+ Years',
    specialties: ['HD Bridal Makeup', 'Party Makeovers', 'Sari Draping', 'Hairstyling'],
    bio: 'Shruthi specializes in creating natural, flawless, high-definition bridal looks that photograph beautifully under any lighting.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=500',
  },
  {
    id: 'vikram-raj',
    name: 'Vikram Raj',
    role: 'Wellness Therapist',
    experience: '7+ Years',
    specialties: ['Swedish Massage', 'Aromatic Scalp Massage', 'Detox Pedicures'],
    bio: 'Vikram is trained in traditional and modern massage therapies. He excels in relieving deep muscular tension and creating a serene spa atmosphere.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=500',
  },
];
