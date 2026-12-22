import { AUTHOR, CERTIFICATIONS, SOCIAL_LINKS } from "@/lib/data";

// One footer for every post, so the bio, certifications and links cannot drift between posts.
export default function PostFooter() {
	return (
		<footer className="mt-16 p-6 sm:p-8 rounded-2xl bg-bg-card border border-border-card space-y-4">
			<div className="font-mono text-xs uppercase tracking-widest text-accent">{"// Author"}</div>
			<p className="font-secondary text-sm sm:text-base leading-relaxed text-text-secondary">
				{AUTHOR.bio}
			</p>
			<p className="font-secondary text-xs sm:text-sm leading-relaxed text-text-secondary">
				{CERTIFICATIONS.map((cert, i) => (
					<span key={cert.credlyUrl}>
						{i > 0 && <span className="text-text-muted"> · </span>}
						<a
							href={cert.credlyUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="text-accent underline underline-offset-4 hover:text-text-primary transition-colors"
						>
							{cert.name}
						</a>
					</span>
				))}
			</p>
			<div className="flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t border-border-card font-mono text-xs uppercase tracking-wider">
				<a
					href={SOCIAL_LINKS.github}
					target="_blank"
					rel="noopener noreferrer"
					className="text-text-secondary hover:text-accent transition-colors"
				>
					GitHub
				</a>
				<a
					href={SOCIAL_LINKS.linkedin}
					target="_blank"
					rel="noopener noreferrer"
					className="text-text-secondary hover:text-accent transition-colors"
				>
					LinkedIn
				</a>
			</div>
		</footer>
	);
}
