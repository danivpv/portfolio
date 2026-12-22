import SystemsExplorer, {
	type SeriesPost,
	type SystemWithSeries,
} from "@/components/SystemsExplorer";
import { getBlogPosts } from "@/lib/blog-data";
import { FEATURED_PROJECTS, TOPICS } from "@/lib/data";
import type { BlogPost } from "@/lib/types";

// Only what the cards render, so post bodies never reach the client bundle.
const toSeriesPost = (post: BlogPost): SeriesPost => ({
	slug: post.slug,
	title: post.title,
	date: post.date,
	readTimeMinutes: post.readTimeMinutes,
	topics: post.topics,
});

// Series order: `part`, then date for posts without one.
const bySeriesOrder = (a: BlogPost, b: BlogPost) =>
	(a.part ?? Number.MAX_SAFE_INTEGER) - (b.part ?? Number.MAX_SAFE_INTEGER) ||
	a.date.localeCompare(b.date);

export default function ProjectsSection() {
	const posts = getBlogPosts();
	const projectIds = new Set(FEATURED_PROJECTS.map((proj) => proj.id));

	const systems: SystemWithSeries[] = FEATURED_PROJECTS.map((proj) => ({
		...proj,
		posts: posts
			.filter((post) => post.project === proj.id)
			.sort(bySeriesOrder)
			.map(toSeriesPost),
	}));
	// Posts without a known project are still listed once, after the systems (newest first).
	const otherPosts = posts
		.filter((post) => !post.project || !projectIds.has(post.project))
		.map(toSeriesPost);

	return (
		<section id="projects" className="scroll-mt-20 py-8 sm:py-10 space-y-8 sm:space-y-10">
			{/* Section Header */}
			<div className="flex items-baseline justify-between border-b border-border-card pb-4">
				<h2 className="font-primary text-4xl sm:text-5xl font-normal text-text-primary tracking-wide leading-relaxed">
					Systems & Architecture
				</h2>
				<span className="font-mono text-xs uppercase tracking-widest text-accent">
					03 {/* How */}
				</span>
			</div>

			<SystemsExplorer systems={systems} otherPosts={otherPosts} topics={TOPICS} />
		</section>
	);
}
