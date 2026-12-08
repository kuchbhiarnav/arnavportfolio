import { education, roles } from './experience';
import { site } from './site';

export function personReference(origin: URL) {
  const url = new URL('/about', origin).href;
  return { '@type': 'Person', '@id': `${url}#arnav-patnaik`, name: site.name, url };
}

export function personProfile(origin: URL) {
  const currentRole = roles.find((role) => role.id === 'plutas')!;
  const degree = education.find((item) => item.id === 'cu')!;
  return {
    ...personReference(origin),
    description: site.description,
    jobTitle: currentRole.title,
    worksFor: { '@type': 'Organization', name: currentRole.org },
    alumniOf: { '@type': 'CollegeOrUniversity', name: degree.school },
    sameAs: [site.links.linkedin, site.links.github, site.links.researchgate],
    knowsAbout: ['Product strategy', 'Business analytics', 'Power BI', 'SQL', 'Groundwater arsenic analytics', 'Parametric insurance'],
  };
}

/** Search-result titles and descriptions for priority landing pages. */
export const seo: Record<string, { title: string; description?: string }> = {
  '/': {
    title: 'Arnav Patnaik | Product Strategy & Data Analytics Portfolio',
    description: 'Explore Arnav Patnaik’s portfolio in product strategy and data analytics. See case studies in parametric insurance, groundwater safety, SQL and Power BI.',
  },
  '/about': {
    title: 'About Arnav Patnaik | Product Strategy & Analytics in Brussels',
    description: 'Meet Arnav Patnaik, a Program Manager at Plutas.ai and management master’s student at Vrije Universiteit Brussel. See his experience, research and CV.',
  },
  '/projects': {
    title: 'Product Strategy, SQL & Power BI Projects | Arnav Patnaik',
    description: 'Explore Arnav Patnaik’s case studies in parametric insurance and groundwater safety, plus SQL, Excel and Power BI projects with dashboards and code.',
  },
  '/research': {
    title: 'Groundwater & Deepfake Detection Research | Arnav Patnaik',
    description: 'Read Arnav Patnaik’s co-authored research on arsenic mitigation and groundwater decision support in Bangladesh, and deepfake video detection.',
  },
  '/contact': {
    title: 'Contact Arnav Patnaik | Roles, Projects & Research',
    description: 'Email or schedule a call with Arnav Patnaik in Brussels about product strategy, data analytics, climate-tech roles or research collaborations.',
  },
  '/projects/groundwater-arsenic-decision-support': {
    title: 'Bangladesh Groundwater Arsenic Analytics | Arnav Patnaik',
    description: 'How Arnav Patnaik processed 6.37 million arsenic screening records and built Power BI dashboards for groundwater decision support in Bangladesh.',
  },
  '/projects/parametric-insurance-plutas-insure': {
    title: 'Plutas Insure: Parametric Insurance in India | Arnav Patnaik',
    description: 'How Arnav Patnaik researched the Indian parametric insurance market and prototyped Plutas Insure, including insurer workflows and product trade-offs.',
  },
  '/projects/project/ad-hoc-analysis-consumer-goods': {
    title: 'AtliQ Hardware SQL Case Study | Arnav Patnaik',
    description: 'A Codebasics SQL project analysing about 970,000 AtliQ Hardware records to answer 10 business questions. See the queries and findings.',
  },
  '/projects/project/atliq-hardware-excel-reports': { title: 'AtliQ Hardware Excel Sales & Finance Reports | Arnav Patnaik' },
  '/projects/project/telangana-tourism-dashboard': { title: 'Telangana Tourism Power BI Dashboard | Arnav Patnaik' },
  '/projects/project/codex-product-dashboard': { title: 'Consumer Insights & Marketing Analytics | Arnav Patnaik' },
  '/research/gsa-connects-2025-arsenic-mitigation': {
    title: 'Arsenic Mitigation in Bangladesh | GSA Connects 2025',
    description: 'Read the GSA Connects 2025 abstract co-authored by Arnav Patnaik on arsenic mitigation in Bangladesh using screening data and hydrogeological analysis.',
  },
  '/research/gsa-connects-2024-climate-resilient-dss': {
    title: 'Drinking Water Safety in Bangladesh | GSA Connects 2024',
    description: 'Read the GSA Connects 2024 abstract co-authored by Arnav Patnaik on a climate-resilient decision support system for drinking water safety in Bangladesh.',
  },
  '/research/deepfake-detection-neural-networks': {
    title: 'Deepfake Video Detection with ResNeXt & LSTM | Arnav Patnaik',
    description: 'An IEEE paper co-authored by Arnav Patnaik on combining a ResNeXt CNN with an LSTM to detect deepfake videos, with 86% accuracy in the reported evaluation.',
  },
};
