import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { BlogPost } from "./types";

// Reads width/height from the root <svg> of each self-hosted diagram (/blog/<slug>/*.svg) a post embeds.
function readImageSizes(content: string): BlogPost["images"] {
	const sizes: BlogPost["images"] = {};
	for (const [, src] of content.matchAll(/!\[[^\]]*\]\((\/blog\/[^)\s]+\.svg)\)/g)) {
		const file = path.join(process.cwd(), "public", src);
		if (!fs.existsSync(file)) continue;
		const head = fs.readFileSync(file, "utf-8").slice(0, 2000);
		const match = /<svg[^>]*\swidth="(\d+)(?:px)?"[^>]*\sheight="(\d+)(?:px)?"/.exec(head);
		if (match) sizes[src] = { width: Number(match[1]), height: Number(match[2]) };
	}
	return sizes;
}

export function getBlogPosts(): BlogPost[] {
	const contentDir = path.join(process.cwd(), "content", "blog");
	let files: string[] = [];

	try {
		if (fs.existsSync(contentDir)) {
			files = fs.readdirSync(contentDir).filter((file) => file.endsWith(".md"));
		}
	} catch (error) {
		console.error("Failed to read blog directory:", error);
		return [];
	}

	const isProd = process.env.NODE_ENV === "production";

	const posts: BlogPost[] = files.flatMap((filename) => {
		const filePath = path.join(contentDir, filename);
		const rawContent = fs.readFileSync(filePath, "utf-8");
		const { data, content } = matter(rawContent);

		// Hide 'published: false' posts only in production
		if (isProd && data.published === false) {
			return [];
		}

		// Dynamic read time calculation (200 words per minute)
		const wordCount = content.trim().split(/\s+/).length;
		const readTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

		// Strict slug resolution: The portfolio convention enforces that
		// the Markdown filename exactly matches the intended URL slug.
		const slug = filename.replace(/\.md$/, "");

		// Format Date correctly if it's a Date object from YAML parsing
		let formattedDate = data.date;
		if (data.date instanceof Date) {
			formattedDate = data.date.toISOString().split("T")[0];
		} else if (typeof data.date === "string") {
			formattedDate = data.date;
		} else {
			formattedDate = "2026-01-01"; // Fallback
		}

		return [
			{
				slug,
				title: data.title || "Untitled",
				date: formattedDate,
				tags: Array.isArray(data.tags) ? data.tags : [],
				canonical_url: data.canonical_url || "",
				cover_image: data.cover_image,
				project: typeof data.project === "string" ? data.project : undefined,
				part: typeof data.part === "number" ? data.part : undefined,
				topics: Array.isArray(data.topics) ? data.topics : [],
				summary: data.summary || "",
				readTimeMinutes,
				content,
				images: readImageSizes(content),
			},
		];
	});

	// Sort descending by date
	return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
	const posts = getBlogPosts();
	return posts.find((p) => p.slug === slug);
}
