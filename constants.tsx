
import { ServiceModel } from './types';

export const COLORS = {
  primary: '#0F172A', 
  accent: '#3B82F6',  
  background: '#F8FAFC',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B'
};

export const MOCK_SERVICES: ServiceModel[] = [
  // Business Setup - Free Zones
  {
    id: 'ifza_01',
    title: 'IFZA Free Zone License',
    category: 'Business Setup',
    jurisdiction: 'Free Zone',
    basePrice: 12900,
    authority: 'IFZA / DSO',
    timeline: '3-5 Working Days',
    description: 'Dubai Silicon Oasis jurisdiction. Ideal for professional services and consultancy. Includes 1 visa eligibility.',
    requirements: ['Passport Copy', 'Digital Photo', 'Trade Name Options'],
  },
  {
    id: 'meydan_01',
    title: 'Meydan Free Zone License',
    category: 'Business Setup',
    jurisdiction: 'Free Zone',
    basePrice: 12500,
    authority: 'Meydan',
    timeline: '2-4 Working Days',
    description: 'Located in the heart of Dubai. Best for e-commerce and startups with flexi-desk options.',
    requirements: ['Passport Copy', 'Emirates ID (if resident)', 'Personal Profile'],
  },
  {
    id: 'shams_01',
    title: 'SHAMS Sharjah Media City',
    category: 'Business Setup',
    jurisdiction: 'Free Zone',
    basePrice: 8050,
    authority: 'SHAMS',
    timeline: '2-3 Working Days',
    description: 'Cost-effective media and creative license options in Sharjah. Flexible and fast setup.',
    requirements: ['Passport Copy', 'Trade Name'],
  },
  // Business Setup - Mainland
  {
    id: 'ded_dubai',
    title: 'Dubai Mainland (DED) Professional',
    category: 'Business Setup',
    jurisdiction: 'Mainland',
    basePrice: 18500,
    authority: 'Dubai Economy (DED)',
    timeline: '7-10 Working Days',
    description: '100% ownership professional license. Direct market access across the UAE and government contracts.',
    requirements: ['Passport Copy', 'UID Number', 'MoA (Drafted by us)'],
    requiresExternalApproval: true,
  },
  // Visa Services
  {
    id: 'gv_01',
    title: 'Golden Visa (10-Year Residency)',
    category: 'Visa Services',
    basePrice: 5200,
    authority: 'ICP / GDRFA',
    timeline: '14-21 Working Days',
    description: 'Long-term residency for investors and specialized talents. Full family sponsorship included.',
    requirements: ['Attested Degree', 'Bank Statements (6mo)', 'Medical Health Insurance'],
  },
  {
    id: 'res_01',
    title: 'Investor/Partner Visa (2-Year)',
    category: 'Visa Services',
    basePrice: 3800,
    authority: 'Immigration',
    timeline: '5-7 Working Days',
    description: 'Standard residency for business owners in Free Zones or Mainland.',
    requirements: ['Trade License Copy', 'Passport Copy', 'Establishment Card'],
  },
  // PRO & Compliance
  {
    id: 'tax_reg',
    title: 'Corporate Tax Registration',
    category: 'Compliance',
    basePrice: 1500,
    authority: 'FTA',
    timeline: '5 Working Days',
    description: 'Mandatory registration with the Federal Tax Authority for UAE Corporate Tax (9%).',
    requirements: ['Trade License', 'Emirates ID of Manager', 'MOA'],
  },
  {
    id: 'ubo_esr',
    title: 'UBO & ESR Filing',
    category: 'Compliance',
    basePrice: 2500,
    authority: 'Ministry of Economy',
    timeline: '3 Working Days',
    description: 'Ultimate Beneficial Owner (UBO) declaration and Economic Substance Regulation (ESR) compliance.',
    requirements: ['Share Register', 'Director Details'],
  },
  // Office Solutions
  {
    id: 'office_01',
    title: 'Virtual Office / Ejari',
    category: 'Office Solutions',
    basePrice: 4000,
    authority: 'RERA / Land Dept',
    timeline: '1 Working Day',
    description: 'Physical or virtual address solutions required for Mainland license renewals.',
    requirements: ['Trade License', 'Owner ID'],
  }
];

export const MOCK_DOCUMENTS = [
  { id: 'doc_01', title: 'Trade License 2025', type: 'pdf', category: 'License', uploadDate: '2024-11-21', fileSize: '1.2 MB' },
  { id: 'doc_02', title: 'Memorandum of Association', type: 'pdf', category: 'Legal', uploadDate: '2024-09-15', fileSize: '4.5 MB' },
  { id: 'doc_03', title: 'Passport Copy - Founder', type: 'jpg', category: 'Legal', uploadDate: '2025-01-10', fileSize: '0.9 MB' },
];
