import React, { useState } from "react";
import { BookOpen, User, Calendar, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { CMSData, BlogPost } from "../types";

interface BlogProps {
  cmsData: CMSData;
}

export default function Blog({ cmsData }: BlogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  const blogCategories = [
    { label: "All Topics", value: "all" },
    { label: "Skincare Science", value: "Skincare Science" },
    { label: "Treatment Highlights", value: "Treatment Highlights" },
  ];

  const filteredPosts = selectedCategory === "all"
    ? cmsData.blogPosts
    : cmsData.blogPosts.filter(post => post.category === selectedCategory);

  return (
    <section id="blog-section" className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {activeArticle ? (
          /* Detailed Single Article View */
          <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] p-8 sm:p-12 border border-slate-100 shadow-xl animate-fade-in text-left">
            <button
              onClick={() => setActiveArticle(null)}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-xs font-semibold mb-8 transition-colors uppercase tracking-wider"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Journal
            </button>

            <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest block mb-3">
              {activeArticle.category} • {activeArticle.publishDate}
            </span>

            <h1 className="text-3xl sm:text-4xl font-serif text-slate-900 mb-6 leading-tight">
              {activeArticle.title}
            </h1>

            {/* Author Profile block */}
            <div className="flex items-center gap-3 pb-8 mb-8 border-b border-slate-100">
              <img src={activeArticle.author.avatar} alt={activeArticle.author.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-serif font-bold text-sm text-slate-800 leading-none">{activeArticle.author.name}</p>
                <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider">{activeArticle.author.role}</p>
              </div>
              <span className="text-xs text-slate-300 ml-auto flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeArticle.readTime}
              </span>
            </div>

            <div className="relative h-80 sm:h-96 rounded-[2rem] overflow-hidden mb-8 shadow-sm">
              <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
            </div>

            {/* Formatted body paragraphs */}
            <div className="prose prose-teal max-w-none text-slate-600 font-light leading-relaxed text-sm sm:text-base space-y-6 whitespace-pre-line">
              {activeArticle.content}
            </div>

            <div className="h-[1px] bg-slate-100 my-10" />

            <div className="bg-slate-50 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <h4 className="font-semibold text-slate-800 text-sm">Need a specialized skin diagnosis?</h4>
                <p className="text-xs text-slate-500 font-light mt-0.5">Let Elena Rostova analyze your face scientifically.</p>
              </div>
              <a href="#booking-target" className="px-5 py-2.5 bg-slate-950 text-white text-xs font-semibold rounded-xl hover:bg-slate-800 transition-colors">
                Book Diagnostic Set
              </a>
            </div>
          </div>
        ) : (
          /* Overview listings grid */
          <div className="text-center">
            <span 
              className="text-xs font-bold uppercase tracking-[0.25em] mb-3 block"
              style={{ color: cmsData.colors.primary }}
            >
              The Clinical Diary
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-slate-900 mb-6 tracking-tight">
              Skincare Insights & Lifestyle
            </h2>
            <p className="text-slate-500 font-light max-w-xl mx-auto mb-16 text-sm sm:text-base">
              Absorb biological directions, ingredient definitions, and seasonal skincare regimens curated by Dr. Evelyn Ross and guest physicians.
            </p>

            {/* Blog filters */}
            <div className="flex justify-center items-center gap-3 mb-16">
              {blogCategories.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-5 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all uppercase cursor-pointer border ${
                    selectedCategory === cat.value
                      ? "bg-slate-900 text-white border-transparent"
                      : "bg-white text-slate-600 border-slate-100 hover:border-slate-300"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Grid listing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-5xl mx-auto">
              {filteredPosts.map((post) => (
                <article 
                  key={post.id}
                  className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 rounded-[1.5rem] overflow-hidden bg-slate-100 mb-6">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-3">
                      <span>{post.category}</span>
                      <span>•</span>
                      <span>{post.publishDate}</span>
                    </div>

                    <h3 className="text-lg font-serif font-bold text-slate-800 leading-tight mb-3 hover:text-teal-600 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-xs text-slate-500 font-light leading-relaxed mb-6">
                      {post.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
                    <div className="flex items-center gap-2">
                      <img src={post.author.avatar} alt={post.author.name} className="w-7 h-7 rounded-full object-cover" />
                      <span className="text-[11px] font-medium text-slate-600">{post.author.name}</span>
                    </div>

                    <button
                      onClick={() => setActiveArticle(post)}
                      className="text-xs font-bold text-slate-900 hover:text-teal-600 transition-colors flex items-center gap-1 py-1"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
