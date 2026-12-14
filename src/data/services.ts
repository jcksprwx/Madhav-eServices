export type ServiceCategoryId =
  | 'government'
  | 'assam-government'
  | 'insurance'
  | 'vehicle'
  | 'digital'
  | 'other';

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: string;
  shortName: string;
  description: string;
  accentColor: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  categoryId: ServiceCategoryId;
  name: string;
  shortDescription: string;
  fullDescription: string;
  iconName:
    | 'CreditCard'
    | 'FileCheck2'
    | 'ClipboardList'
    | 'Building2'
    | 'Landmark'
    | 'Award'
    | 'ShieldCheck'
    | 'HeartHandshake'
    | 'FileText'
    | 'Car'
    | 'IdCard'
    | 'Truck'
    | 'Monitor'
    | 'Printer'
    | 'ScanLine'
    | 'Copy'
    | 'Globe'
    | 'Sparkles';
  highlights: string[];
  typicalRequirements: string[];
  importantNote: string;
  whatsappTopic: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'government',
    name: 'Government Services',
    shortName: 'Government',
    description:
      'Guided assistance for PAN card applications, citizen service requests, and online government forms.',
    accentColor: 'from-navy-700 to-navy-500',
  },
  {
    id: 'assam-government',
    name: 'Assam Government Services',
    shortName: 'Assam Services',
    description:
      'Support for Sewa Setu applications, online certificate requests, and available Assam citizen services.',
    accentColor: 'from-navy-800 to-navy-600',
  },
  {
    id: 'insurance',
    name: 'Insurance Services',
    shortName: 'Insurance',
    description:
      'Assistance with LIC services, insurance applications, and policy-related support.',
    accentColor: 'from-saffron-600 to-saffron-500',
  },
  {
    id: 'vehicle',
    name: 'Vehicle Services',
    shortName: 'Vehicle & Transport',
    description:
      'Convenient help with driving licence applications, vehicle-related online services, and transport forms.',
    accentColor: 'from-navy-700 to-blue-600',
  },
  {
    id: 'digital',
    name: 'Digital Services',
    shortName: 'Digital & Print',
    description:
      'Everyday online form filling, high-quality printing, document scanning, and photocopy services.',
    accentColor: 'from-slate-700 to-navy-600',
  },
  {
    id: 'other',
    name: 'Other Services',
    shortName: 'Other Services',
    description:
      'Additional local digital and documentation services configured by Madhav eServices CSC.',
    accentColor: 'from-navy-900 to-navy-700',
  },
];

export const SERVICES: ServiceItem[] = [
  // 1. Government Services
  {
    id: 'pan-card',
    slug: 'pan-card-services',
    categoryId: 'government',
    name: 'PAN Card Services',
    shortDescription:
      'Application assistance for new PAN cards, corrections, updates, and reprint requests.',
    fullDescription:
      'We assist individuals and families in Barpeta Road with preparing and submitting PAN card applications, demographic corrections, name or date-of-birth updates, and reprint requests with clear document guidance.',
    iconName: 'CreditCard',
    highlights: [
      'New PAN card application assistance',
      'Correction & update of PAN details',
      'Lost or damaged PAN reprint assistance',
      'Document verification & scan formatting',
    ],
    typicalRequirements: [
      'Proof of identity (as per applicable guidelines)',
      'Proof of address & date of birth',
      'Recent passport-size photographs',
    ],
    importantNote:
      'PAN issuance, verification, and delivery timelines are determined solely by the respective issuing authority.',
    whatsappTopic: 'PAN Card services',
  },
  {
    id: 'citizen-service-applications',
    slug: 'citizen-service-applications',
    categoryId: 'government',
    name: 'Citizen Service Applications',
    shortDescription:
      'In-person guidance for eligible public and citizen-centric online service applications.',
    fullDescription:
      'Get patient, step-by-step help filling out citizen service applications accurately, uploading supporting documents in required formats, and tracking submission acknowledgements.',
    iconName: 'FileCheck2',
    highlights: [
      'Guided online application entry',
      'Document scanning & size optimization',
      'Acknowledgement receipt printing',
    ],
    typicalRequirements: [
      'Applicant basic details & mobile number for OTP verification (entered directly by applicant)',
      'Supporting identity/address documents as applicable to the service',
    ],
    importantNote:
      'Service availability depends on the respective portal and eligibility criteria. Approval rests with the concerned department.',
    whatsappTopic: 'Citizen Service Applications',
  },
  {
    id: 'government-form-assistance',
    slug: 'government-form-assistance',
    categoryId: 'government',
    name: 'Government Form Assistance',
    shortDescription:
      'Accurate online form filling for welfare schemes, registrations, and public applications.',
    fullDescription:
      'Avoid common form-filling errors and rejected uploads. We help you complete online government forms cleanly, verify your details before submission, and print confirmation receipts.',
    iconName: 'ClipboardList',
    highlights: [
      'Error-free data entry with applicant review',
      'PDF & photo resizing to portal specifications',
      'Printed confirmation & reference slip',
    ],
    typicalRequirements: [
      'Relevant supporting certificates or IDs',
      'Passport-size photograph & signature scan',
    ],
    importantNote:
      'Madhav eServices CSC provides application assistance only; final scrutiny and approval depend on the relevant authority.',
    whatsappTopic: 'Government Form Assistance',
  },
  {
    id: 'other-authorized-services',
    slug: 'other-authorized-services',
    categoryId: 'government',
    name: 'Other Authorized Services',
    shortDescription:
      'Support for additional citizen services and utility requests available at our centre.',
    fullDescription:
      'Visit or message us on WhatsApp to check current availability for other authorized citizen and utility-related online services handled at our Barpeta Road centre.',
    iconName: 'Building2',
    highlights: [
      'Local availability check before you visit',
      'Clear checklist of required documents',
      'Transparent, customer-first support',
    ],
    typicalRequirements: [
      'Service-specific documents (confirmed on enquiry)',
    ],
    importantNote:
      'Availability varies by service and portal status. Contact us beforehand to confirm.',
    whatsappTopic: 'Other Authorized Services',
  },

  // 2. Assam Government Services
  {
    id: 'sewa-setu-assistance',
    slug: 'sewa-setu-application-assistance',
    categoryId: 'assam-government',
    name: 'Sewa Setu Application Assistance',
    shortDescription:
      'Local assistance for submitting eligible Assam citizen service requests via Sewa Setu.',
    fullDescription:
      'We help residents of Barpeta Road and nearby areas prepare documents, complete online forms, and submit eligible service applications on the Assam Sewa Setu portal.',
    iconName: 'Landmark',
    highlights: [
      'Guidance on required supporting documents',
      'Proper scanning & PDF compilation',
      'Application tracking number printout',
    ],
    typicalRequirements: [
      'Identity & residence proof',
      'Supporting documents specific to the requested service',
      'Active mobile number for applicant verification',
    ],
    importantNote:
      'We are an independent local assistance centre. Processing and approval timelines depend entirely on the concerned Assam government department.',
    whatsappTopic: 'Sewa Setu Application Assistance',
  },
  {
    id: 'online-certificate-assistance',
    slug: 'online-certificate-application-assistance',
    categoryId: 'assam-government',
    name: 'Online Certificate Application Assistance',
    shortDescription:
      'Help with applying for income, residence, caste, and other eligible state certificates.',
    fullDescription:
      'Applying for state certificates online requires careful document formatting and accurate details. We assist you in preparing and submitting eligible online certificate requests.',
    iconName: 'Award',
    highlights: [
      'Pre-submission document checklist review',
      'Clean digital form entry & upload',
      'Certificate download & printing once issued',
    ],
    typicalRequirements: [
      'Supporting affidavits or local verification documents as required',
      'Identity & address proof',
    ],
    importantNote:
      'Certificate issuance is subject to verification and approval by the competent authority.',
    whatsappTopic: 'Online Certificate Application Assistance',
  },
  {
    id: 'assam-citizen-services',
    slug: 'other-assam-citizen-services',
    categoryId: 'assam-government',
    name: 'Other Available Assam Citizen Services',
    shortDescription:
      'Assistance for additional state-level online applications and citizen renewals.',
    fullDescription:
      'From state scholarship portals to local citizen registrations, reach out to confirm if we can assist with your specific Assam online application.',
    iconName: 'FileText',
    highlights: [
      'Personalized guidance for state portals',
      'Document preparation & scanning',
      'Friendly local support in Barpeta Road',
    ],
    typicalRequirements: [
      'Relevant eligibility & identity documents',
    ],
    importantNote:
      'Portal availability and rules are governed by the respective state departments.',
    whatsappTopic: 'Assam Citizen Services',
  },

  // 3. Insurance Services
  {
    id: 'lic-services',
    slug: 'lic-services',
    categoryId: 'insurance',
    name: 'LIC Services',
    shortDescription:
      'Convenient assistance with LIC premium enquiries, status checks, and policy support.',
    fullDescription:
      'Get help with LIC policy-related online services, premium payment assistance, receipt printing, and general policy service guidance right in Barpeta Road.',
    iconName: 'ShieldCheck',
    highlights: [
      'Policy status & premium due assistance',
      'Premium receipt printing',
      'Guidance for policy service requests',
    ],
    typicalRequirements: [
      'LIC policy number & policyholder date of birth',
      'Registered mobile number if OTP verification is needed',
    ],
    importantNote:
      'All insurance terms, coverage, and claims are governed by the respective insurer.',
    whatsappTopic: 'LIC Services',
  },
  {
    id: 'insurance-application-assistance',
    slug: 'insurance-application-assistance',
    categoryId: 'insurance',
    name: 'Insurance Application Assistance',
    shortDescription:
      'Support for filling out life, health, or general insurance application forms.',
    fullDescription:
      'We help you organize documents, fill out digital insurance proposals accurately, and print policy copies for your records.',
    iconName: 'HeartHandshake',
    highlights: [
      'Accurate proposal form entry',
      'KYC document scanning & upload support',
      'Printed copy of application confirmation',
    ],
    typicalRequirements: [
      'Applicant identity & address proof',
      'Nominee details & bank details as required',
    ],
    importantNote:
      'Policy issuance and underwriting decisions are made solely by the respective insurance provider.',
    whatsappTopic: 'Insurance Application Assistance',
  },
  {
    id: 'policy-related-assistance',
    slug: 'policy-related-assistance',
    categoryId: 'insurance',
    name: 'Policy-Related Assistance',
    shortDescription:
      'Help with policy document downloads, renewal receipts, and update requests.',
    fullDescription:
      'Need a printed copy of your policy schedule, renewal receipt, or help submitting an online service request? Visit our centre for quick assistance.',
    iconName: 'FileCheck2',
    highlights: [
      'Policy document download & printing',
      'Renewal payment & receipt support',
      'Form preparation for policy updates',
    ],
    typicalRequirements: [
      'Existing policy number & basic details',
    ],
    importantNote:
      'Changes to policy records are subject to verification by the insurance company.',
    whatsappTopic: 'Policy-related Assistance',
  },

  // 4. Vehicle Services
  {
    id: 'driving-licence-assistance',
    slug: 'driving-licence-assistance',
    categoryId: 'vehicle',
    name: 'Driving Licence Assistance',
    shortDescription:
      'Guidance for learner licence, driving licence applications, and renewal forms.',
    fullDescription:
      'We assist applicants with online form submission for learner licences, permanent driving licence applications, renewals, and slot booking support.',
    iconName: 'IdCard',
    highlights: [
      'Learner & driving licence online form filling',
      'Renewal & address update application support',
      'Document upload & fee receipt printing',
    ],
    typicalRequirements: [
      'Age & address proof documents',
      'Passport-size photograph & signature',
      'Existing licence details (for renewals/updates)',
    ],
    importantNote:
      'Driving tests, verification, and licence issuance are conducted and approved solely by the concerned RTO/DTO authority.',
    whatsappTopic: 'Driving Licence Assistance',
  },
  {
    id: 'vehicle-online-services',
    slug: 'vehicle-related-online-services',
    categoryId: 'vehicle',
    name: 'Vehicle-Related Online Services',
    shortDescription:
      'Online form assistance for vehicle registration updates, fitness, and permits.',
    fullDescription:
      'Get help completing online transport forms for vehicle-related requests, fee receipts, and status checks without struggling with complex portals.',
    iconName: 'Car',
    highlights: [
      'Online transport application assistance',
      'Challan & status check printouts',
      'Document scanning for vehicle records',
    ],
    typicalRequirements: [
      'Vehicle Registration Certificate (RC) details',
      'Valid insurance & PUC details where applicable',
    ],
    importantNote:
      'Final processing and approvals are handled by the relevant transport department.',
    whatsappTopic: 'Vehicle-related Online Services',
  },
  {
    id: 'transport-application-assistance',
    slug: 'transport-application-assistance',
    categoryId: 'vehicle',
    name: 'Transport Application Assistance',
    shortDescription:
      'Support with transport portal applications, form printouts, and document uploads.',
    fullDescription:
      'From commercial permit applications to ownership transfer form preparation, we help you submit accurate digital transport applications.',
    iconName: 'Truck',
    highlights: [
      'Accurate form entry & verification',
      'Clear checklist of required RTO documents',
      'Printed application & receipt copies',
    ],
    typicalRequirements: [
      'RC, owner ID, and transport-specific documents',
    ],
    importantNote:
      'Processing times and approvals depend on the concerned transport authority.',
    whatsappTopic: 'Transport Application Assistance',
  },

  // 5. Digital Services
  {
    id: 'online-form-filling',
    slug: 'online-form-filling',
    categoryId: 'digital',
    name: 'Online Form Filling',
    shortDescription:
      'Careful online form submission for exams, admissions, jobs, and portals.',
    fullDescription:
      'Whether it is a college admission form, recruitment application, or scholarship portal, we ensure your details, photo, and signature are uploaded cleanly and on time.',
    iconName: 'Monitor',
    highlights: [
      'Exam, admission & job application forms',
      'Photo & signature resizing to exact KB limits',
      'Printed confirmation page for your records',
    ],
    typicalRequirements: [
      'Educational certificates / mark sheets',
      'Passport photo & signature on white paper',
      'Active email ID & mobile number',
    ],
    importantNote:
      'Applicants are encouraged to review all entered fields on screen before final submission.',
    whatsappTopic: 'Online Form Filling',
  },
  {
    id: 'document-printing',
    slug: 'document-printing',
    categoryId: 'digital',
    name: 'Document Printing',
    shortDescription:
      'Crisp colour and black-and-white printing for forms, certificates, and PDFs.',
    fullDescription:
      'Fast, clear A4 black-and-white and colour printing for official forms, e-tickets, admit cards, assignments, and PDFs sent via WhatsApp or email.',
    iconName: 'Printer',
    highlights: [
      'Sharp monochrome & colour A4 prints',
      'Quick print from WhatsApp, email, or USB',
      'Clean formatting for official submissions',
    ],
    typicalRequirements: [
      'Document file (PDF, image, or Word)',
    ],
    importantNote:
      'Files shared for printing are used only to complete your print request.',
    whatsappTopic: 'Document Printing',
  },
  {
    id: 'document-scanning',
    slug: 'document-scanning',
    categoryId: 'digital',
    name: 'Document Scanning',
    shortDescription:
      'High-resolution scanning into PDF or JPEG formats sized for online portals.',
    fullDescription:
      'Need your certificates scanned into a single multi-page PDF or compressed under a specific KB limit for an online upload? We handle it accurately.',
    iconName: 'ScanLine',
    highlights: [
      'High-clarity colour & greyscale scans',
      'Multi-page PDF merging & compression',
      'Delivered to your email or WhatsApp',
    ],
    typicalRequirements: [
      'Original physical documents to scan',
    ],
    importantNote:
      'We return your original documents immediately after scanning.',
    whatsappTopic: 'Document Scanning',
  },
  {
    id: 'photocopy',
    slug: 'photocopy-services',
    categoryId: 'digital',
    name: 'Photocopy',
    shortDescription:
      'Clean, fast single and bulk photocopying for IDs, forms, and study material.',
    fullDescription:
      'Reliable everyday photocopying for identity proofs, application sets, educational notes, and office paperwork in Barpeta Road.',
    iconName: 'Copy',
    highlights: [
      'Clear single-sided & double-sided copies',
      'ID card front-and-back on single page',
      'Quick turnaround for document sets',
    ],
    typicalRequirements: [
      'Original document to copy',
    ],
    importantNote:
      'Available during all regular centre business hours.',
    whatsappTopic: 'Photocopy services',
  },
  {
    id: 'online-application-assistance',
    slug: 'online-application-assistance',
    categoryId: 'digital',
    name: 'Online Application Assistance',
    shortDescription:
      'End-to-end help with everyday web portals, bookings, and digital submissions.',
    fullDescription:
      'If you need reliable help navigating an online portal, uploading documents, or downloading a digital acknowledgement, our team is ready to assist.',
    iconName: 'Globe',
    highlights: [
      'Patient one-on-one digital guidance',
      'Document formatting & upload help',
      'Receipt & acknowledgement printing',
    ],
    typicalRequirements: [
      'Portal details & supporting documents',
    ],
    importantNote:
      'We never ask for or store your personal banking passwords or confidential PINs.',
    whatsappTopic: 'Online Application Assistance',
  },

  // 6. Other Services
  {
    id: 'custom-owner-services',
    slug: 'additional-digital-services',
    categoryId: 'other',
    name: 'Additional Local Digital Services',
    shortDescription:
      'Additional digital, utility, and documentation services configured by the centre.',
    fullDescription:
      'Madhav eServices CSC regularly updates its local offerings to serve Barpeta Road residents better. Contact us on WhatsApp or visit the centre to ask about any specific digital service you need.',
    iconName: 'Sparkles',
    highlights: [
      'Flexible local digital support',
      'Direct WhatsApp confirmation before visiting',
      'Tailored assistance for families & students',
    ],
    typicalRequirements: [
      'Depends on the specific service requested',
    ],
    importantNote:
      'This category can be expanded easily in src/data/services.ts as new services are added.',
    whatsappTopic: 'Additional Digital Services',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(categoryId: ServiceCategoryId): ServiceItem[] {
  return SERVICES.filter((s) => s.categoryId === categoryId);
}

export function getCategoryById(categoryId: ServiceCategoryId): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((c) => c.id === categoryId);
}
