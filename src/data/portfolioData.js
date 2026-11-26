import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaYoutube,
} from 'react-icons/fa6';

import archiveOne from '../assets/about/s1.jpg';
import archiveTwo from '../assets/about/s2.jpg';
import archiveThree from '../assets/about/s3.jpg';
import archiveFour from '../assets/about/s4.jpg';
import archiveFive from '../assets/about/s5.jpg';
import archiveSix from '../assets/about/s6.jpg';
import archiveSeven from '../assets/about/s7.jpg';
import archiveNine from '../assets/about/s9.jpg';
import archiveTen from '../assets/about/s10.jpg';
import archiveEleven from '../assets/about/s11.jpg';
import dealZoneImage from '../assets/projects/p13.png';
import dealZoneAdminImage from '../assets/projects/p14.png';
import dealZoneListingImage from '../assets/projects/p15.png';
import overthinkingImage from '../assets/projects/p1.png';
import creativeExperimentImage from '../assets/projects/p2.png';
import campusMailImage from '../assets/projects/p4.png';
import campusMailComposeImage from '../assets/projects/p5.png';
import transportImage from '../assets/projects/p6.png';
import transportScreenOne from '../assets/projects/p7.png';
import transportScreenTwo from '../assets/projects/p8.png';
import compilerHomeImage from '../assets/projects/p9.png';
import compilerDashboardImage from '../assets/projects/p10.png';
import compilerImage from '../assets/projects/p11.png';
import compilerOutputImage from '../assets/projects/p12.png';
import workOraimoImage from '../assets/work/w1.jpg';
import workDarazImage from '../assets/work/w2.jpg';
import workAjkerDealImage from '../assets/work/w3.png';
import activityOne from '../assets/extra/e1.png';
import activityTwo from '../assets/extra/e2.png';
import activityThree from '../assets/extra/e3.png';
import activityFour from '../assets/extra/e4.png';
import activityFive from '../assets/extra/e5.png';
import activitySix from '../assets/extra/e6.png';
import activitySeven from '../assets/extra/e7.png';
import activityEight from '../assets/extra/e8.png';
import activityNine from '../assets/extra/e9.png';
import activityTen from '../assets/extra/e10.png';

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'What I Do', href: '#capabilities' },
  { label: 'Ventures', href: '#ventures' },
  { label: 'Projects', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Videos', href: '#content' },
  { label: 'Contact', href: '#contact' },
];

export const projects = [
  {
    number: '01',
    name: 'DIU DealZone',
    category: 'FULL-STACK MARKETPLACE',
    status: 'LIVE PROJECT',
    statusClass: 'live',
    summary: 'A campus marketplace for Daffodil International University students to buy, sell and exchange products through an organised digital platform.',
    focus: 'Product listings, marketplace workflows, messaging, reviews, and database-backed features.',
    image: dealZoneImage,
    alt: 'DIU DealZone marketplace homepage',
    screens: [dealZoneAdminImage, dealZoneListingImage],
    tags: ['React', 'Node.js', 'Express', 'MySQL'],
    link: 'https://diudealz.shaikatzaman.com.bd/',
    linkLabel: 'Visit DIU DealZone',
    featured: true,
  },
  {
    number: '02',
    name: 'bChat',
    category: 'CONNECTED DIGITAL ECOSYSTEM',
    status: 'LIVE PLATFORM',
    statusClass: 'live',
    summary: 'A student-focused digital ecosystem bringing identity, communication, community and everyday services into one connected experience.',
    focus: 'Product experience, service discovery, verified identity and connected user journeys.',
    visualType: 'ecosystem',
    tags: ['React', 'Node.js', 'MySQL', 'JavaScript'],
    link: 'https://bchat.tech/',
    linkLabel: 'Explore bChat',
  },
  {
    number: '03',
    name: 'FlagShip',
    category: 'PLATFORM ENGINEERING',
    status: 'IN DEVELOPMENT',
    statusClass: 'progress',
    summary: 'A self-hosted feature-flag and gradual-rollout platform, paired with a Spring Boot Starter so Java services can evaluate flags inside an application.',
    focus: 'Typed flag values, Spring Boot Starter integration, SSE updates, version history, approvals, and controlled rollout workflows.',
    visualType: 'flagship',
    tags: ['Java 21', 'Spring Boot', 'React', 'Maven', 'SSE'],
  },
  {
    number: '04',
    name: 'DIU Class Plan',
    category: 'STUDENT WEB PLATFORM',
    status: 'LIVE PROJECT',
    statusClass: 'live',
    summary: 'A class-routine platform designed to help DIU students find and read their schedules without digging through complex tables.',
    focus: 'Clear schedule presentation, quick access and responsive student-facing UI.',
    visualType: 'routine',
    tags: ['React', 'JavaScript', 'Responsive UI'],
    link: 'https://routine.bchat.tech/',
    linkLabel: 'Visit DIU Class Plan',
  },
  {
    number: '05',
    name: 'Remove Drug',
    category: 'REPORTING & MODERATION SYSTEM',
    status: 'LIVE PROJECT',
    statusClass: 'Live',
    summary: 'An anonymous reporting platform with trackable submissions and an administrator review process before information is published.',
    focus: 'Report intake, optional details, moderation controls, and publication workflow.',
    visualType: 'drugsignal',
    tags: ['React', 'Vite', 'Node.js', 'MySQL'],
    link: 'https://removedrug.bchat.tech/',
    linkLabel: 'Visit',
  },
  {
    number: '06',
    name: 'KYC Verification',
    category: 'IDENTITY & ACCOUNT VERIFICATION',
    status: 'PROTOTYPE',
    statusClass: 'prototype',
    summary: 'A step-by-step identity check built around capturing an identity document and taking a selfie before an account is verified.',
    focus: 'Document capture, OCR-assisted detail extraction, selfie capture, and API/database verification.',
    visualType: 'kyc',
    tags: ['React', 'Camera API', 'Tesseract.js', 'Node.js', 'MySQL'],
  },
  {
    number: '07',
    name: 'AI Overthinking Analyzer',
    category: 'AI CONCEPT & INTERFACE PROTOTYPE',
    status: 'EARLY PROTOTYPE',
    statusClass: 'prototype',
    summary: 'An early concept for a reflective chat-based experience that helps people put overwhelming thoughts into words and work through them.',
    focus: 'Prompt design, conversational flow, readable responses, and a calm interface.',
    image: overthinkingImage,
    alt: 'AI Overthinking Analyzer concept interface',
    tags: ['Python', 'AI / NLP', 'Product UI'],
  },
  {
    number: '08',
    name: 'DIU Smart Transport',
    category: 'DATABASE-DRIVEN SYSTEM',
    status: 'ACADEMIC BUILD',
    statusClass: 'academic',
    summary: 'A university transport-management project covering booking, administration and verification workflows in one connected system.',
    focus: 'Backend routes, relational data, booking workflows and administrative screens.',
    image: transportImage,
    alt: 'DIU Smart Transport project interface',
    screens: [transportScreenOne, transportScreenTwo],
    tags: ['Node.js', 'Express', 'MySQL'],
  },
  {
    number: '09',
    name: 'Compiler Phase Solver',
    category: 'ACADEMIC SOFTWARE PROJECT',
    status: 'ACADEMIC BUILD',
    statusClass: 'academic',
    summary: 'An interactive compiler-learning tool that guides source code through lexical, syntax, semantic, intermediate-code, optimization and code-generation stages.',
    focus: 'An editable code workspace, staged outputs, compiler concepts and readable error feedback.',
    image: compilerImage,
    alt: 'Compiler Phase Solver interface',
    screens: [compilerHomeImage, compilerDashboardImage, compilerOutputImage],
    tags: ['React', 'Compiler Design', 'Algorithms', 'Node.js'],
  },
  {
    number: '10',
    name: 'Campus Mail Hub',
    category: 'MAIL SERVER & WEB APPLICATION',
    status: 'PROJECT BUILD',
    statusClass: 'academic',
    summary: 'A campus mail environment built around centralised messaging, mail-server configuration and practical email workflows.',
    focus: 'Postfix and Dovecot setup, SMTP relay, inbox workflows and application integration.',
    image: campusMailImage,
    alt: 'Campus Mail Hub server and mail interface',
    screens: [campusMailComposeImage],
    tags: ['PHP', 'Postfix', 'Dovecot', 'SMTP Relay'],
  },
  {
    number: '11',
    name: 'Digital Content & Creative Experiments',
    category: 'CREATIVE WEB WORK',
    status: 'SELECTED EXPERIMENT',
    statusClass: 'academic',
    summary: 'A collection of visual experiments and practical digital work combining interface design, creative production and technology.',
    focus: 'Visual communication, interface composition and small interactive ideas.',
    image: creativeExperimentImage,
    alt: 'Creative interactive web experiment',
    tags: ['Web UI', 'JavaScript', 'Visual Design'],
  },
];

export const capabilities = [
  {
    number: '01',
    title: 'Full-stack web products',
    description: 'Build the parts of a web product that users see, then connect them to APIs, application logic and the data behind each workflow.',
    deliverable: 'Web apps · Portals · Marketplaces',
    evidence: 'DIU DealZone · bChat · DIU Class Plan · Smart Transport',
  },
  {
    number: '02',
    title: 'Backend & workflow systems',
    description: 'Turn a real process into backend endpoints, database structures, admin screens and clear review or verification steps.',
    deliverable: 'REST APIs · Admin tools · Integrations',
    evidence: 'DrugSignal · KYC Verification · Campus Mail Hub',
  },
  {
    number: '03',
    title: 'Platform engineering',
    description: 'Work on application-level infrastructure such as feature evaluation, rollout controls, and service integration.',
    deliverable: 'Spring services · Feature flags · Release controls',
    evidence: 'FlagShip',
  },
  {
    number: '04',
    title: 'Prototyping & applied research',
    description: 'Explore practical ideas with computer vision, OCR, sensor input, and human-computer interaction concepts.',
    deliverable: 'Proofs of concept · Experiments · UI prototypes',
    evidence: 'Gaze & blink HCI · AI Overthinking Analyzer · KYC prototype',
  },
  {
    number: '05',
    title: 'AI-assisted workflows',
    description: 'Use prompt design and AI tools to support research, explore ideas, organise information and move early concepts toward a testable prototype.',
    deliverable: 'Prompt workflows · Research support · AI prototypes',
    evidence: 'AI Overthinking Analyzer · HCI research exploration',
  },
  {
    number: '06',
    title: 'Content & digital production',
    description: 'Plan and create technology-focused videos and visual content, from researching a topic to presenting it in a clear and engaging way.',
    deliverable: 'Video content · Visual communication · Digital storytelling',
    evidence: 'Facts of Shaikat Zaman · Selected video gallery',
  },
];

export const skillGroups = [
  {
    title: 'Frontend & interfaces',
    note: 'Product UI and interaction',
    skills: ['React', 'Next.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Responsive UI', 'UI/UX Principles'],
  },
  {
    title: 'Backend & data',
    note: 'Application logic and persistence',
    skills: ['Node.js', 'Express', 'REST APIs', 'MySQL', 'PHP'],
  },
  {
    title: 'Java & platform work',
    note: 'Services and developer tooling',
    skills: ['Java 21', 'Spring Boot', 'Maven', 'Server-Sent Events'],
  },
  {
    title: 'AI, HCI & creative tools',
    note: 'Research and prototyping',
    skills: ['Python', 'MediaPipe', 'OpenCV', 'Tesseract OCR', 'Prompt Engineering', 'Arduino', 'Content Creation'],
  },
  {
    title: 'Developer tools & delivery',
    note: 'Version control and deployment',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render', 'Railway', 'Cloudflare'],
  },
];

export const education = [
  {
    date: '2023 - PRESENT',
    title: 'B.Sc. in Computer Science & Engineering',
    place: 'Daffodil International University',
    detail:
      'Exploring software engineering, algorithms, intelligent systems, and the ideas that turn into useful products.',
    current: true,
  },
  {
    date: '2020 - 2022',
    title: 'Higher Secondary Certificate · Science',
    place: 'TMSS Public School and College, Bogura',
    detail: 'Built a foundation in physics, mathematics, and chemistry.',
  },
  {
    date: '2018 - 2020',
    title: 'Secondary School Certificate · Science',
    place: 'Sherwood International School and College, Bogura',
    detail: 'Developed an early interest in science, structured thinking, and problem solving.',
  },
];

export const experience = [
  { role: 'Campus Ambassador', organization: 'Oraimo Bangladesh', type: 'CAMPUS AMBASSADOR', image: workOraimoImage, alt: 'Oraimo Bangladesh campus ambassador recognition graphic' },
  { role: 'Former Seller Merchant', organization: 'Daraz Bangladesh', type: 'E-COMMERCE', image: workDarazImage, alt: 'Daraz brand image' },
  { role: 'Former Seller Merchant', organization: 'Ajker Deal', type: 'E-COMMERCE', image: workAjkerDealImage, alt: 'Ajker Deal brand image' },
];

export const recognitions = [
  {
    title: 'District Science Fair',
    detail: '1st place at the district level.',
    year: 'SCIENCE',
  },
  {
    title: 'National Biology Festival 2021',
    detail: '2nd position in the regional phase.',
    year: 'BIOLOGY',
  },
  {
    title: 'Government Scholarship',
    detail: '2nd position at Upazila level in Class Five.',
    year: 'ACADEMIC',
  },
  {
    title: 'Debate & Essay Competitions',
    detail: '1st place in multiple school-level competitions.',
    year: 'COMMUNICATION',
  },
  {
    title: 'Primary School Scholarship',
    detail: 'Recognized in Kindergarten Association examinations.',
    year: 'ACADEMIC',
  },
  {
    title: 'Consistent Academic Progress',
    detail: 'A continued journey from school to university.',
    year: 'LEARNING',
  },
];

export const volunteerRoles = [
  { role: 'Organising Committee Member', event: 'Annual Educational Tour', organization: 'Sherwood International School & College' },
  { role: 'Publicity & Publications Editor', event: 'Anti Smoking Organization', organization: 'Bogura' },
  { role: 'Publicity & Publications Editor', event: 'Hand for Humanitarian Help', organization: 'Sherwood International School & College' },
  { role: 'Executive Member', event: 'Blood Donation Service', organization: 'TMSS Public School and College' },
];

export const trainingItems = [
  { title: 'Data Science & Machine Learning', provider: 'Skills Jobs' },
  { title: 'YouTubing & Content Creation', provider: '10 Minute School & a2i' },
  { title: 'Digital Journalism', provider: 'Reuters & Meta' },
  { title: 'Digital Security Essentials', provider: 'Digital Security Agency, Bangladesh' },
  { title: 'Covid-19 Awareness & Prevention', provider: 'BRAC & a2i' },
  { title: 'Digital Marketing: Campaign Planning', provider: '10 Minute School & a2i' },
  { title: 'Graphics Design', provider: 'Pentanik IT' },
  { title: 'Google Analytics', provider: '10 Minute School & a2i' },
];

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/shaikat-zaman', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shaikatzamanshipon/', icon: FaLinkedinIn },
  { label: 'YouTube', href: 'https://www.youtube.com/@factsofshaikatzaman/featured', icon: FaYoutube },
  { label: 'Facebook', href: 'https://www.facebook.com/EngrShaikatZaman/', icon: FaFacebookF },
  { label: 'Facebook Page', href: 'https://www.facebook.com/factsofShaikatzaman?mibextid=ZbWKwL', icon: FaFacebookF },
];

export const personalArchivePhotos = [
  { src: archiveOne, label: 'Recognition', alt: 'Shaikat at an award and recognition event' },
  { src: archiveTwo, label: 'Team outing', alt: 'A group photograph from a team outing' },
  { src: archiveThree, label: 'School community', alt: 'A group photograph with schoolmates' },
  { src: archiveFour, label: 'Community event', alt: 'Participation in a school or community event' },
  { src: archiveFive, label: 'Creative practice', alt: 'Working on a drawing and creative activity' },
  { src: archiveSix, label: 'Public awareness', alt: 'Taking part in a public awareness activity' },
  { src: archiveSeven, label: 'Volunteer activity', alt: 'A group participating in a community activity' },
  { src: archiveNine, label: 'Event recognition', alt: 'Receiving recognition at an event' },
  { src: archiveTen, label: 'Science project', alt: 'A student team presenting a science project' },
  { src: archiveEleven, label: 'Project exhibition', alt: 'A science project exhibition with a media crew' },
];

export const contactEmail = 'info@shaikatzaman.com.bd';
export const bchatVenturesUrl = 'https://bchat.tech/ventures';

export const contentVideos = [
  { id: '88sg7AhQ4Dk', number: '01' },
  { id: '4oKhbcrMrYg', number: '02' },
  { id: 'XfnzifQTcoI', number: '03' },
];

export const activityPhotos = [
  { src: activityOne, label: 'Recognition and participation', alt: 'A recognition moment at an event' },
  { src: activityTwo, label: 'Science and media activity', alt: 'Students taking part in a science and media activity' },
  { src: activityThree, label: 'Cultural programme', alt: 'A cultural programme on stage' },
  { src: activityFour, label: 'Community involvement', alt: 'A group taking part in a community activity' },
  { src: activityFive, label: 'Team recognition', alt: 'A team receiving recognition' },
  { src: activitySix, label: 'Outdoor activity', alt: 'Students taking part in an outdoor activity' },
  { src: activitySeven, label: 'Creative teamwork', alt: 'A team working on a creative project' },
  { src: activityEight, label: 'Campus community', alt: 'A group photograph with classmates' },
  { src: activityNine, label: 'Friends and student life', alt: 'A group photograph with friends' },
  { src: activityTen, label: 'University gathering', alt: 'A university event gathering' },
];


export const publicSocialIconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  x: FaXTwitter,
};
