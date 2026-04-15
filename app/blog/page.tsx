'use client';
import { Calendar, ArrowRight } from 'lucide-react';

const posts = [
  { title: "Why I Chose Kotlin Multiplatform Over Flutter in 2025", date: "April 5, 2025", readTime: "12 min", link: "https://github.com/Moekyawaung-coder/senior-android-blog/blob/main/posts/why-kmp-2025.md" },
  { title: "Building a Scalable Design System with Jetpack Compose", date: "March 28, 2025", readTime: "18 min", link: "#" },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white py-20">
      <div className="max-w-4xl mx-auto px-8">
        <h1 className="text-6xl font-bold text-green-400 mb-6">Senior Technical Blog</h1>
        <p className="text-2xl text-zinc-400 mb-16">Deep dives from a Senior Android Engineer</p>
        
        {posts.map((post, i) => (
          <div key={i} className="bg-zinc-900 border border-green-500/20 rounded-3xl p-10 mb-8 hover:border-green-400 transition group">
            <div className="flex items-center gap-4 text-sm text-zinc-500 mb-4">
              <Calendar className="w-5 h-5" /> {post.date} • {post.readTime}
            </div>
            <h2 className="text-3xl font-semibold mb-6 group-hover:text-green-400 transition">{post.title}</h2>
            <a href={post.link} target="_blank" className="inline-flex items-center gap-3 text-green-400">
              Read Full Article <ArrowRight className="group-hover:translate-x-2 transition" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );

}
