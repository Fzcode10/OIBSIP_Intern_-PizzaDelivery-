import React from 'react';
import { REVIEWS } from '../data.js';

export default function ReviewsSection() {
  const shortPills = REVIEWS.filter((r) => r.comment.length < 20);
  const fullReviews = REVIEWS.filter((r) => r.comment.length >= 20);

  return (
    <section className="py-16 bg-[#FFF9F2] dark:bg-[#1A1412] overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary dark:text-orange-400 text-xs font-bold uppercase tracking-widest">
            Loved By Thousands
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
            What Our Customers Say
          </h2>
          <p className="text-slate-600 dark:text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-medium">
            Real feedback from pizza enthusiasts who keep coming back for our artisanal hearth slices.
          </p>
        </div>

        {/* Floating Cloud Bubbles */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 py-4">
          {shortPills.map((review) => (
            <div
              key={review.id}
              className={`cloud-shape bg-gradient-to-r from-orange-500 to-primary text-white font-extrabold px-6 py-4 shadow-xl transform transition-all duration-300 hover:scale-110 cursor-pointer flex items-center gap-2 ${review.rotationClass}`}
            >
              <span className="material-icons-round text-amber-300 text-lg">star</span>
              <span className="text-sm sm:text-base tracking-wide">{review.comment}</span>
              <span className="text-[10px] font-medium opacity-80">— {review.name}</span>
            </div>
          ))}
        </div>

        {/* Detailed Customer Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {fullReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 shadow-md border border-orange-100 dark:border-stone-800 flex flex-col justify-between space-y-4 hover:shadow-xl transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <span key={i} className="material-icons-round text-lg">star</span>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-stone-300 italic leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-stone-800">
                {rev.avatar ? (
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-orange-200 dark:border-stone-700"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                    {rev.name[0]}
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{rev.name}</h4>
                  <p className="text-[10px] text-slate-400 dark:text-stone-500">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
