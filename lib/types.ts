import type { IconType } from "react-icons";

export interface NavItem {
	id: string;
	label: string;
	icon: IconType;
}

export interface SkillItem {
	name: string;
	category:
		| "Core ML & AI"
		| "Backend & Distributed Systems"
		| "DevOps, Cloud & Infrastructure"
		| "Frontend & Application Frameworks"
		| "Research & Institutions"
		| string;
	logo?: string;
	url?: string;
}

export interface IndustryExperienceItem {
	image?: string;
	company: string;
	title: string;
	externalUrl: string;
	technologies: string[];
	keywords: string[];
	date: string;
	details: string[];
}

export interface AcademicInstitutionItem {
	institutionAcronym: string;
	institutionName: string;
	degree?: string;
	major?: string;
	image?: string;
	externalLink: string;
	summary: string;
	startDate: string;
	endDate: string;
	notableCurriculum?: string[];
	status?: string;
}

export interface BlogPost {
	slug: string;
	title: string;
	date: string;
	tags: string[];
	canonical_url?: string;
	cover_image?: string;
	summary: string;
	content: string;
	readTimeMinutes: number;
	/** Intrinsic size of each self-hosted SVG the post embeds, keyed by src, to reserve its space. */
	images: Record<string, { width: number; height: number }>;
}

export interface CertificationItem {
	name: string;
	shortName: string;
	acronym: string;
	issuer: string;
	date: string;
	issueDateISO: string;
	credlyUrl: string;
	badgeImage: string;
}

export interface ProjectItem {
	title: string;
	tagline: string;
	description: string;
	tags: string[];
	liveUrl?: string;
	githubUrl?: string;
	blogUrl?: string;
}
