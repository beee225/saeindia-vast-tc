import saidali from '../assets/team/saidali.webp'
import vishak from '../assets/team/vishak.webp'
import cad1 from '../assets/workshop/1.webp'
import cad2 from '../assets/workshop/2.webp'
import cad3 from '../assets/workshop/3.webp'
import kart1 from '../assets/gokart/1.webp'
import kart2 from '../assets/gokart/2.webp'
import photo1 from '../assets/event/1.webp'
import photo2 from '../assets/event/2.webp'
import photo3 from '../assets/event/3.webp'
import beeLogo from '../assets/bee225.webp'
import vishnu from '../assets/team/vishnu.webp'
import adithyadev from '../assets/team/adithyadev.webp'
import adisankar from '../assets/team/adisankar.webp'
import abhin from '../assets/team/abhin.webp'
import grace from '../assets/team/grace.webp'
import abhijith from '../assets/team/abhijith.webp'
import soorya from '../assets/team/soorya.webp'
import nahila from '../assets/team/nahila.webp'
import jayakrishnan from '../assets/team/jayakrishnan.webp'
export interface EventItem { title: string; date?: string; time?: string; venue?: string; status: 'Completed' | 'Upcoming'; summary: string; guest?: string; photos?: { src: string; alt: string; tall?: boolean }[] }
export interface Project { name: string; category: string; description: string; photos: { src: string; alt: string; width: number; height: number }[] }
export interface Member { role: string; name?: string; photo?: string; link?: string }

export const nav = [['home','Home'],['about','About us'],['vision','Vision'],['events','Events'],['projects','Projects'],['team','Our team'],['contact','Contact us']] as const

export const events: EventItem[] = [{
  title: 'Chapter inauguration', date: 'Wednesday, 9 September 2026', time: '2:00 PM', venue: 'ME Seminar Hall', status: 'Completed',
  summary: 'The program marked the start of our chapter, with addresses from the stage and student presentations to a full seminar hall.',
  guest: 'Mr. Rony Mohan, Dean of Student Affairs, Bishop Jerome Institute, Kollam, and SAEISS Cochin Division MC member.',
  photos: [
    { src: photo1, alt: 'Guests seated on stage in front of the inauguration screen' },
    { src: photo2, alt: 'A student speaking at the podium during the inauguration' },
    { src: photo3, alt: 'The stage and guests seen from the side during an address' },
  ],
}, {
  title: 'CAD workshop', status: 'Completed', summary: 'A hands-on session where students practised computer-aided drafting in the lab.',
  photos: [
    { src: cad1, alt: 'An instructor standing behind students drafting at lab computers' },
    { src: cad2, alt: 'Two students working on drafting software beside a projector screen', tall: true },
    { src: cad3, alt: 'A row of students practising drawings on lab computers', tall: true },
  ],
}]

export const projects: Project[] = [{
  name: 'GoKart', category: 'Vehicle build', description: 'Our chapter’s go-kart, out on the ground.',
  photos: [
    { src: kart2, alt: 'A helmeted driver in the red go-kart, with students standing beside it', width: 1280, height: 960 },
    { src: kart1, alt: 'The red go-kart frame parked on wet red soil', width: 960, height: 1280 },
  ],
}]

export const faculty: Member[] = [
  { name: 'Saidali S S', role: 'Faculty coordinator', photo: saidali },
  { name: 'Vishak S L', role: 'Faculty coordinator', photo: vishak },
]

export const team: Member[] = [
  { name: 'Vishnu Shankar', role: 'Chairperson', photo: vishnu },
  { name: 'Adithyadev V S', role: 'Vice chairperson', photo: adithyadev },
  { name: 'Adisankar S', role: 'Program chair', photo: adisankar },
  { name: 'Abhin JR', role: 'Reception chair', photo: abhin },
  { name: 'Grace P Raju', role: 'Secretary', photo: grace },
  { name: 'Abhijith S', role: 'Publicity chair', photo: abhijith },
  { name: 'Soorya Kiran M S', role: 'Membership chair', photo: soorya },
  { name: 'Nahila N', role: 'SEC representative', photo: nahila },
  { name: 'Jayakrishnan A M', role: 'Treasurer', photo: jayakrishnan },
]

// Paste the official links between the quotes
export const socials = [{ label: 'Instagram', url: 'https://www.instagram.com/sae_vasttc' }, { label: 'LinkedIn', url: '' }]
export const credit = { name: 'bee.225', instagram: 'https://www.instagram.com/_bee.225', logo: beeLogo }
