import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function Blog() {
  return (
    <div className="pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <span className="text-xs font-semibold text-[#c084fc] uppercase tracking-[0.15em] mb-3 block">Blog</span>
          <h1 className="font-[Space_Grotesk] text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Latest <span className="gradient-text">insights</span></h1>
          <p className="text-[#94a3b8] max-w-lg mx-auto">Tips, guides, and research on AI detection, humanization, and writing better content.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article key={post.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="spotlight card overflow-hidden group"
              onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`); }}
            >
              <Link to={`/blog/${post.slug}`} className="block">
              <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${post.color}, transparent)` }} />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex items-center gap-1 text-[10px] text-[#64748b]">
                    <Clock className="w-3 h-3" />{post.readTime}
                  </span>
                  <span className="text-[10px] text-[#64748b]">{post.date}</span>
                </div>
                <h2 className="text-lg font-semibold text-[#f1f5f9] mb-3 group-hover:text-[#c084fc] transition-colors leading-snug">{post.title}</h2>
                <p className="text-sm text-[#94a3b8] leading-relaxed mb-5">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/[0.03] text-[#64748b] border border-white/[0.04]">{tag}</span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-xs text-[#a855f7] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
