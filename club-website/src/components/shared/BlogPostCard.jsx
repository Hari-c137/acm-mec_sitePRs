import { Link } from "react-router";
import { formatDate } from "../../utils/dates";
import Badge from "../ui/Badge";
import StatusMeta from "../ui/StatusMeta";

export default function BlogPostCard({ post }) {
  return (
    <article className="border border-rule rounded-xl card-lift p-6 group overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        {post.coverImage && (
          <div className="mb-4 rounded-lg overflow-hidden border border-rule bg-bg-surface">
            <img
              src={post.coverImage}
              alt={post.alt || post.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        )}
        <StatusMeta id={post.id} status={post.status} />
        <h3 className="text-xl md:text-2xl font-display font-bold text-ink tracking-tight mb-3">
          <Link to={`/blog/${post.id}`} className="hover:text-accent transition-colors duration-200">
            {post.title}
          </Link>
        </h3>
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-4">
          <span>{post.author}</span>
          <span className="text-rule">·</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <p className="text-sm font-body text-ink-muted leading-relaxed mb-6">
          {post.excerpt}
        </p>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="muted">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <Link
          to={`/blog/${post.id}`}
          className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-accent hover:text-accent-glow transition-colors duration-200 group"
        >
          Read more
          <span className="ml-0.5">→</span>
        </Link>
      </div>
    </article>
  );
}
