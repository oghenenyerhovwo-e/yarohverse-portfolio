export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  gallery: string[];
  videoUrl?: string;
  problem: string;
}

export const projects: Project[] = [
  {
    id: 'school-result-management',
    title: 'School Result Management System',
    description: 'Computes student results quickly, allows students to track progress, and lets teachers and admins manage classes efficiently.',
    longDescription: 'A comprehensive system that automates the entire result computation and management process for educational institutions. Handles multiple terms, subjects, and grading systems while providing real-time analytics.',
    category: 'Education',
    gallery: ['/screenshots/result-1.jpg', '/screenshots/result-2.jpg', '/screenshots/result-3.jpg'],
    problem: 'Manual result computation is time-consuming, error-prone, and makes it difficult for students to track their academic progress over time.'
  },
  {
    id: 'online-exam-portal',
    title: 'Online Exam & Quiz Portal',
    description: 'Allows schools to conduct quizzes and exams online with automatic marking and instant results.',
    longDescription: 'Secure online examination platform supporting multiple question types, time limits, and automated grading. Includes anti-cheating measures and comprehensive analytics for educators.',
    category: 'Education',
    gallery: ['/screenshots/exam-1.jpg', '/screenshots/exam-2.jpg', '/screenshots/exam-3.jpg'],
    videoUrl: 'https://example.com/demo',
    problem: 'Traditional paper-based exams require significant administrative work for creation, distribution, marking, and result compilation.'
  },
  {
    id: 'rental-virtual-tour',
    title: 'Secure Rental & Virtual Tour Portal',
    description: 'Enables people to browse and rent houses or spaces online with integrated virtual tours.',
    longDescription: 'Complete property rental platform featuring 360° virtual tours, secure booking system, digital contracts, and payment processing. Includes landlord and tenant management portals.',
    category: 'Real Estate',
    gallery: ['/screenshots/rental-1.jpg', '/screenshots/rental-2.jpg', '/screenshots/rental-3.jpg'],
    problem: 'Traditional property viewing requires multiple physical visits, making the rental process inefficient for both landlords and potential tenants.'
  },
  {
    id: 'receipt-generator',
    title: 'Automatic Receipt Generator',
    description: 'Helps Nigerian businesses generate professional receipts and stay tax-compliant easily.',
    longDescription: 'Tax-compliant receipt generation system specifically designed for Nigerian businesses. Automatically calculates taxes, generates serial numbers, and maintains digital records for auditing purposes.',
    category: 'Business Tools',
    gallery: ['/screenshots/receipt-1.jpg', '/screenshots/receipt-2.jpg', '/screenshots/receipt-3.jpg'],
    problem: 'Small businesses struggle with manual receipt creation, tax calculation, and maintaining proper financial records for compliance.'
  }
];

export interface Service {
  id: number;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Digital Management Systems',
    description: 'Systems for schools and businesses to manage daily operations digitally.'
  },
  {
    id: 2,
    title: 'Assessment & Learning Tools',
    description: 'Online tests, exams, and result systems that reduce marking and admin work.'
  },
  {
    id: 3,
    title: 'Custom Business Automation Tools',
    description: 'Tools that automate repetitive tasks like records, receipts, reporting, and internal workflows.'
  }
];