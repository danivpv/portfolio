"use client";

import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import PostFooter from "@/components/blog/PostFooter";
import TableOfContents, {
	parseHierarchicalTableOfContents,
} from "@/components/blog/TableOfContents";
import MarkdownRenderer from "@/components/markdown/MarkdownRenderer";
import type { BlogPost } from "@/lib/types";

export default function BlogPostClient({ post }: { post: BlogPost }) {
	// Rely directly on React 19 babel-plugin-react-compiler for automatic memoization
	const toc = parseHierarchicalTableOfContents(post.content);

	return (
		<div className="min-h-screen bg-transparent text-text-primary py-16 px-6 sm:px-12 lg:px-24">
			<div className="max-w-7xl mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
					{/* Left Column: Back Button + Article Header + Content stacked vertically */}
					<div className="lg:col-span-8 min-w-0 space-y-10">
						<div>
							<Link
								href="/#projects"
								className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-card hover:bg-accent-subtle text-text-secondary hover:text-accent font-secondary text-xs uppercase tracking-wider border border-border-card hover:border-accent/40 transition-all duration-300"
							>
								<LuArrowLeft className="w-4 h-4" />
								<span>Back to Overview</span>
							</Link>
						</div>

						<header className="border-b border-border-card pb-8">
							<div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm text-accent uppercase tracking-widest mb-6">
								<span>{post.date}</span>
								<span>•</span>
								<span>{post.readTimeMinutes} min read</span>
							</div>

							<h1 className="font-primary text-2xl sm:text-3xl lg:text-4xl font-normal text-text-primary tracking-tight leading-[1.18] mb-6">
								{post.title}
							</h1>

							<div className="flex flex-wrap gap-2 pt-2">
								{post.tags.map((tag: string) => (
									<span
										key={tag}
										className="font-mono text-xs px-3 py-1 rounded-md bg-bg-card border border-border-card text-text-secondary tracking-wide"
									>
										#{tag}
									</span>
								))}
							</div>
						</header>

						<article className="relative z-10">
							<MarkdownRenderer
								content={post.content.replace(/^\s*#\s+[^\n]+(?:\r?\n)+/, "")}
								images={post.images}
							/>
							<PostFooter />
						</article>
					</div>

					{/* Right Column: Scrollable Table of Contents sticky horizontal to the left group */}
					{toc.length > 0 && <TableOfContents sections={toc} />}
				</div>
			</div>
		</div>
	);
}
