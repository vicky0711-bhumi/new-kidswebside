import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';
import { REVIEWS_HIGHLIGHTS } from '../data/products';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="bg-amber-50/50 py-16 border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-1.5 text-amber-500 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-500" />
            ))}
            <span className="text-xs font-bold text-stone-900 ml-2 font-mono tabular-nums">
              4.9 / 5.0 Average
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
            Loved by Happy Parents & Kids
          </h2>
          <p className="text-sm text-stone-500 mt-2">
            Real reviews from parents across India dressing their kids in Kidzzone every day.
          </p>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_HIGHLIGHTS.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-xl border border-orange-100/90 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] text-stone-400 font-mono">{review.date}</span>
                </div>

                <h4 className="text-sm font-bold text-stone-900 mb-2">
                  "{review.title}"
                </h4>

                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  {review.content}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-stone-900">{review.author}</span>
                    <span title="Verified Buyer">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    </span>
                  </div>
                  <div className="text-[11px] text-stone-400">{review.location}</div>
                </div>

                <span className="text-[11px] text-stone-500 bg-stone-100 px-2 py-0.5 rounded font-medium">
                  {review.productName}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
