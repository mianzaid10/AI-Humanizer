import { Link, useParams } from 'react-router-dom';
import { posts } from '../data/posts';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;

  return (
    <article className="max-w-3xl mx-auto pt-28 pb-16 px-4">
      <Link to="/blog" className="text-sm text-[#c084fc]">← All articles</Link>
      <h1 className="font-[Space_Grotesk] text-3xl sm:text-4xl font-bold mt-6 mb-3">{post.title}</h1>
      <p className="text-xs text-[#64748b] mb-8">{post.date} · {post.readTime}</p>
      {post.body.map((line) =>
        line.startsWith('## ')
          ? <h2 key={line} className="text-xl font-semibold mt-8 mb-3">{line.slice(3)}</h2>
          : <p key={line} className="text-[#94a3b8] leading-relaxed mb-4">{line}</p>
      )}
    </article>
  );
}
