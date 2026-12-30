"use client";

import Link from "next/link";
import { useState } from "react";
import { LuArrowRight, LuExternalLink, LuGithub } from "react-icons/lu";
import type { ProjectItem, TopicItem } from "@/lib/types";

export interface SeriesPost {
	slug: string;
	title: string;
	date: string;
	readTimeMinutes: number;
	topics: string[];
}

export interface SystemWithSeries extends ProjectItem {
	posts: SeriesPost[];
}

// Parts listed before the rest of a long series folds into "Show N more".
const VISIBLE_PARTS = 3;

function PostRow({ post, index }: { post: SeriesPost; index?: number }) {
	return (
		<li>
			<Link
				href={`/blog/${post.slug}`}
				className="group/row flex items-baseline gap-4 py-3 border-t border-border-card hover:bg-accent-subtle -mx-3 px-3 rounded-md transition-colors"
			>
				{index !== undefined && (
					<span className="font-mono text-xs text-accent shrink-0">
						{String(index + 1).padStart(2, "0")}
					</span>
				)}
				<span className="flex-1 min-w-0 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
					<span className="block font-secondary text-sm sm:text-base text-text-primary group-hover/row:text-accent transition-colors leading-snug">
						{post.title}
					</span>
					<span className="block mt-1 sm:mt-0 font-mono text-[11px] uppercase tracking-wider text-text-muted shrink-0">
						{post.date} · {post.readTimeMinutes} min
					</span>
				</span>
				<LuArrowRight className="w-4 h-4 text-accent shrink-0 self-center transition-transform group-hover/row:translate-x-1" />
			</Link>
		</li>
	);
}

function SeriesList({ posts, numbered }: { posts: SeriesPost[]; numbered: boolean }) {
	const visible = posts.slice(0, VISIBLE_PARTS);
	const rest = posts.slice(VISIBLE_PARTS);
	return (
		<>
			<ul>
				{visible.map((post, i) => (
					<PostRow key={post.slug} post={post} index={numbered ? i : undefined} />
				))}
			</ul>
			{rest.length > 0 && (
				<details className="group/more">
					<summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden py-3 border-t border-border-card font-mono text-xs uppercase tracking-wider text-accent hover:text-text-primary transition-colors">
						<span className="group-open/more:hidden">Show {rest.length} more</span>
						<span className="hidden group-open/more:inline">Show less</span>
					</summary>
					<ul>
						{rest.map((post, i) => (
							<PostRow
								key={post.slug}
								post={post}
								index={numbered ? i + VISIBLE_PARTS : undefined}
							/>
						))}
					</ul>
				</details>
			)}
		</>
	);
}

const linkClass =
	"inline-flex items-center gap-1.5 font-secondary text-xs font-medium text-text-secondary hover:text-accent transition-colors";

export default function SystemsExplorer({
	systems,
	otherPosts,
	topics,
}: {
	systems: SystemWithSeries[];
	otherPosts: SeriesPost[];
	topics: TopicItem[];
}) {
	const [topic, setTopic] = useState<string | null>(null);
	const matches = (post: SeriesPost) => topic === null || post.topics.includes(topic);
	const allPosts = [...systems.flatMap((system) => system.posts), ...otherPosts];

	// With a topic selected, show only matching posts and the systems that have one.
	const shownSystems = systems
		.map((system) => ({ ...system, posts: system.posts.filter(matches) }))
		.filter((system) => topic === null || system.posts.length > 0);
	const shownOther = otherPosts.filter(matches);

	const chips = [
		{ id: null, label: "All", count: allPosts.length },
		...topics.map((t) => ({
			id: t.id,
			label: t.label,
			count: allPosts.filter((post) => post.topics.includes(t.id)).length,
		})),
	];

	return (
		<div className="max-w-4xl space-y-6">
			<fieldset className="flex flex-wrap items-center gap-2 mx-0 p-0 border-0 min-w-0">
				<legend className="sr-only">Filter articles by topic</legend>
				{chips.map((chip) => {
					const active = topic === chip.id;
					return (
						<button
							key={chip.label}
							type="button"
							aria-pressed={active}
							onClick={() => setTopic(chip.id)}
							className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
								active
									? "border-accent bg-accent-subtle text-accent"
									: "border-border-card bg-bg-card text-text-secondary hover:border-accent/40 hover:text-text-primary"
							}`}
						>
							{chip.label}
							<span className="text-text-muted">{chip.count}</span>
						</button>
					);
				})}
			</fieldset>

			{shownSystems.map((system) => (
				<article
					key={system.id}
					className="p-6 sm:p-7 rounded-xl bg-bg-card border border-border-card hover:border-accent/40 hover:shadow-glow transition-all duration-300"
				>
					<div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
						<div>
							<span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-1.5">
								{system.tagline}
							</span>
							<h3 className="font-primary text-2xl font-normal text-text-primary leading-snug">
								{system.title}
							</h3>
						</div>
						<div className="flex items-center gap-4 shrink-0">
							{system.liveUrl && (
								<a
									href={system.liveUrl}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
								>
									<span>{new URL(system.liveUrl).host}</span>
									<LuExternalLink className="w-3.5 h-3.5" />
								</a>
							)}
							{system.githubUrl && (
								<a
									href={system.githubUrl}
									target="_blank"
									rel="noopener noreferrer"
									className={linkClass}
									aria-label={`${system.title} GitHub repository`}
								>
									<LuGithub className="w-4 h-4" />
									<span>Code</span>
								</a>
							)}
						</div>
					</div>

					<p className="mt-3 font-secondary text-text-secondary text-sm leading-relaxed">
						{system.description}
					</p>

					<div className="mt-4 flex flex-wrap gap-1.5">
						{system.tags.map((tag) => (
							<span
								key={tag}
								className="font-mono text-[10px] uppercase tracking-wider text-text-muted bg-bg-primary/50 px-2 py-0.5 rounded border border-border-card"
							>
								{tag}
							</span>
						))}
					</div>

					{system.posts.length > 0 && (
						<div className="mt-6">
							<div className="font-mono text-[11px] uppercase tracking-widest text-text-muted mb-1">
								{system.posts.length === 1 ? "Write-up" : `Series · ${system.posts.length} parts`}
							</div>
							<SeriesList posts={system.posts} numbered={system.posts.length > 1} />
						</div>
					)}
				</article>
			))}

			{shownOther.length > 0 && (
				<article className="p-6 sm:p-7 rounded-xl bg-bg-card border border-border-card">
					<div className="font-mono text-[11px] uppercase tracking-widest text-text-muted mb-1">
						More articles
					</div>
					<SeriesList posts={shownOther} numbered={false} />
				</article>
			)}

			<Link
				href="/blog"
				className="inline-flex items-center gap-2 font-secondary text-sm font-medium text-accent hover:text-text-primary transition-colors"
			>
				<span>All articles</span>
				<LuArrowRight className="w-4 h-4" />
			</Link>
		</div>
	);
}
