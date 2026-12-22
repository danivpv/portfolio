import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { getBlogPosts } from "@/lib/blog-data";
import type { BlogPost } from "@/lib/types";

export const metadata: Metadata = {
	title: "Engineering Blog | Daniel Iván Parra Verde",
	description:
		"Production notes and architectural deep dives on machine learning platforms, AI agents, and distributed cloud systems.",
	alternates: {
		canonical: "https://danivpv.com/blog",
	},
};

export default function BlogIndexPage() {
	const posts = getBlogPosts();

	return (
		<div className="min-h-screen bg-transparent text-text-primary py-16 px-6 sm:px-12 lg:px-24">
			<div className="max-w-5xl mx-auto">
				<div className="mb-12">
					<Link
						href="/"
						className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-card hover:bg-accent-subtle text-text-secondary hover:text-accent font-secondary text-xs uppercase tracking-wider border border-border-card hover:border-accent/40 transition-all duration-300 mb-8"
					>
						<LuArrowLeft className="w-4 h-4" />
						<span>Back to Portfolio</span>
					</Link>

					<div className="flex items-baseline justify-between border-b border-border-card pb-6">
						<h1 className="font-primary text-4xl sm:text-5xl font-normal text-text-primary tracking-tight">
							Engineering Blog
						</h1>
						<span className="font-mono text-xs uppercase tracking-widest text-accent">
							{"// Articles"}
						</span>
					</div>
					<p className="font-secondary text-base sm:text-lg text-text-secondary mt-4 leading-relaxed">
						Production notes and architectural deep dives on machine learning platforms, AI agents,
						and distributed cloud systems.
					</p>
				</div>

				<div className="max-w-3xl grid grid-cols-1 gap-8">
					{posts.map((post: BlogPost) => (
						<article
							key={post.slug}
							className="group flex flex-col justify-between p-6 sm:p-8 rounded-xl bg-bg-card border border-border-card hover:border-accent/40 transition-all duration-300"
						>
							<div>
								<div className="flex flex-wrap items-center gap-3 font-mono text-xs text-text-muted uppercase tracking-wider mb-3">
									<span>{post.date}</span>
									<span>•</span>
									<span>{post.readTimeMinutes} min read</span>
								</div>

								<Link href={`/blog/${post.slug}`} className="block focus:outline-none">
									<h2 className="font-primary text-xl sm:text-2xl font-normal text-text-primary group-hover:text-accent transition-colors tracking-tight leading-snug mb-3">
										{post.title}
									</h2>
								</Link>

								<p className="font-secondary text-text-secondary text-sm sm:text-base leading-relaxed mb-6 font-normal">
									{post.summary}
								</p>
							</div>

							<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-border-card">
								<div className="flex flex-wrap gap-x-4 gap-y-2">
									{post.tags.map((tag: string) => (
										<span
											key={tag}
											className="font-mono text-xs uppercase tracking-wider text-text-muted group-hover:text-text-secondary transition-colors"
										>
											#{tag}
										</span>
									))}
								</div>

								<Link
									href={`/blog/${post.slug}`}
									className="inline-flex items-center gap-2 font-secondary text-sm font-medium text-accent hover:text-text-primary group-hover:translate-x-1.5 transition-all duration-300 shrink-0"
								>
									<span>Read Article</span>
									<LuArrowRight className="w-4 h-4" />
								</Link>
							</div>
						</article>
					))}
				</div>
			</div>
		</div>
	);
}
