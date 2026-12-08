import twelfthAvenueImg from '../assets/media/projects/12th-avenue-aundh.jpg';
import iosTathawadeImg from '../assets/media/projects/ios-tathawade.jpg';
import ashaKunjImg from '../assets/media/projects/asha-kunj-kiwale.jpg';
import bZoneImg from '../assets/media/projects/b-zone-chinchwad.jpg';
import aksharaSerenityImg from '../assets/media/projects/akshara-serenity-tathawade.jpg';
import aksharaMeadowsImg from '../assets/media/projects/akshara-meadows-tathawade.jpg';
import starSolastaImg from '../assets/media/projects/star-solasta-ravet.jpg';
import kpitHinjewadiImg from '../assets/media/projects/kpit-hinjewadi.jpg';
import devdeshwarImg from '../assets/media/projects/devdeshwar-karegaon.jpg';
import haripriyaImg from '../assets/media/projects/haripriya-chikhali.jpg';
import centralWarehousingImg from '../assets/media/projects/central-warehousing-noida.jpg';
import durvankurHospitalImg from '../assets/media/projects/durvankur-hospital-koregaon.jpg';
import sachinEnterprisesImg from '../assets/media/projects/sachin-enterprises-chakan.jpg';
import blissHospitalImg from '../assets/media/projects/bliss-hospital-moshi.jpg';
import madhubanSocietyImg from '../assets/media/projects/madhuban-society-dudulgaon.jpg';

export type ProjectSector =
  | 'Commercial'
  | 'Residential'
  | 'Corporate IT'
  | 'Industrial & Warehousing'
  | 'Healthcare';

export interface ProjectEntry {
  id: string;
  name: string;
  location: string;
  sector: ProjectSector;
  featured?: boolean;
  featuredLabel?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: '12th-avenue-aundh',
    name: '12th Avenue',
    location: 'Aundh',
    sector: 'Commercial',
    featured: true,
    featuredLabel: '12th Avenue Complex',
    image: twelfthAvenueImg,
    imageAlt: '12th Avenue multi-storey commercial tower in Aundh.',
    imagePosition: 'center 25%',
  },
  {
    id: 'ios-tathawade',
    name: 'iOS Tower',
    location: 'Tathawade',
    sector: 'Commercial',
    featured: true,
    featuredLabel: 'iOS Tower Tathawade',
    image: iosTathawadeImg,
    imageAlt: 'iOS Tower commercial and mixed-use complex in Tathawade.',
    imagePosition: 'center center',
  },
  {
    id: 'asha-kunj-kiwale',
    name: 'Asha Kunj',
    location: 'Kiwale',
    sector: 'Residential',
    featured: true,
    featuredLabel: 'Asha Kunj Towers',
    image: ashaKunjImg,
    imageAlt: 'Asha Kunj residential tower elevation in Kiwale.',
    imagePosition: 'center 20%',
  },
  {
    id: 'b-zone-chinchwad',
    name: 'B Zone Commercial',
    location: 'Chinchwad',
    sector: 'Commercial',
    featured: true,
    featuredLabel: 'B Zone Commercial',
    image: bZoneImg,
    imageAlt: 'B Zone Commercial glazed office and retail building in Chinchwad.',
    imagePosition: 'center center',
  },
  {
    id: 'akshara-serenity-tathawade',
    name: 'Akshara Serenity',
    location: 'Tathawade',
    sector: 'Residential',
    image: aksharaSerenityImg,
    imageAlt: 'Akshara Serenity residential apartment block in Tathawade.',
    imagePosition: 'center center',
  },
  {
    id: 'akshara-meadows-tathawade',
    name: 'Akshara Meadows',
    location: 'Tathawade',
    sector: 'Residential',
    image: aksharaMeadowsImg,
    imageAlt: 'Akshara Meadows multi-wing residential development in Tathawade.',
    imagePosition: 'center center',
  },
  {
    id: 'star-solasta-ravet',
    name: 'Star Solasta',
    location: 'Ravet',
    sector: 'Residential',
    image: starSolastaImg,
    imageAlt: 'Star Solasta residential facade in Ravet.',
    imagePosition: 'center center',
  },
  {
    id: 'kpit-hinjewadi',
    name: 'KPIT',
    location: 'Hinjewadi',
    sector: 'Corporate IT',
    image: kpitHinjewadiImg,
    imageAlt: 'KPIT corporate IT campus facility in Hinjewadi.',
    imagePosition: 'center center',
  },
  {
    id: 'devdeshwar-enterprises-karegaon',
    name: 'Devdeshwar Enterprises',
    location: 'Karegaon',
    sector: 'Industrial & Warehousing',
    image: devdeshwarImg,
    imageAlt: 'Devdeshwar Enterprises industrial commercial facility in Karegaon.',
    imagePosition: 'center center',
  },
  {
    id: 'haripriya-creations-chikhali',
    name: 'Haripriya Creations',
    location: 'Chikhali',
    sector: 'Residential',
    image: haripriyaImg,
    imageAlt: 'Haripriya Creations apartment building in Chikhali.',
    imagePosition: 'center center',
  },
  {
    id: 'central-warehousing-greater-noida',
    name: 'Central Warehousing',
    location: 'Greater Noida',
    sector: 'Industrial & Warehousing',
    image: centralWarehousingImg,
    imageAlt: 'Central Warehousing industrial storage depot in Greater Noida.',
    imagePosition: 'center 35%',
  },
  {
    id: 'durvankur-hospital-bhima-koregaon',
    name: 'Durvankur Hospital',
    location: 'Bhima Koregaon',
    sector: 'Healthcare',
    image: durvankurHospitalImg,
    imageAlt: 'Durvankur Hospital building exterior in Bhima Koregaon.',
    imagePosition: 'center 25%',
  },
  {
    id: 'sachin-enterprises-chakan',
    name: 'Sachin Enterprises',
    location: 'Chakan',
    sector: 'Industrial & Warehousing',
    image: sachinEnterprisesImg,
    imageAlt: 'Sachin Enterprises industrial plant and office block in Chakan.',
    imagePosition: 'center center',
  },
  {
    id: 'bliss-hospital-moshi',
    name: 'Bliss Hospital',
    location: 'Moshi',
    sector: 'Healthcare',
    image: blissHospitalImg,
    imageAlt: 'Bliss Hospital multi-storey healthcare building in Moshi.',
    imagePosition: 'center 25%',
  },
  {
    id: 'madhuban-society-dudulgaon',
    name: 'Madhuban Society',
    location: 'Dudulgaon',
    sector: 'Residential',
    image: madhubanSocietyImg,
    imageAlt: 'Madhuban Society residential building in Dudulgaon.',
    imagePosition: 'center 20%',
  },
];

export const FEATURED_PROJECTS = [
  PROJECTS.find((p) => p.id === 'b-zone-chinchwad')!,
  PROJECTS.find((p) => p.id === '12th-avenue-aundh')!,
  PROJECTS.find((p) => p.id === 'ios-tathawade')!,
  PROJECTS.find((p) => p.id === 'asha-kunj-kiwale')!,
];

export const PROJECT_SECTORS: Array<'All' | ProjectSector> = [
  'All',
  'Commercial',
  'Residential',
  'Industrial & Warehousing',
  'Healthcare',
  'Corporate IT',
];

