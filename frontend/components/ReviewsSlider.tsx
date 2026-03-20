'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Review } from '@/lib/api';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-4 h-4 ${i <= rating ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSlider({ reviews }: { reviews: Review[] }) {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(reviews.length / perPage);
  const visible = reviews.slice(page * perPage, page * perPage + perPage);
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500'];

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {visible.map((review) => {
          const initials = review.reviewer_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
          const color = colors[review.reviewer_name.charCodeAt(0) % colors.length];
          const date = new Date(review.date_posted).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
          return (
            <Link key={review.id} href={`/reviews/${review.id}`}
              className="block bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                {review.reviewer_avatar ? (
                  <img src={review.reviewer_avatar} alt={review.reviewer_name} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white font-semibold text-sm`}>
                    {initials}
                  </div>
                )}
                <div>
                  <div className="font-semibold text-gray-900 text-sm">{review.reviewer_name}</div>
                  <div className="text-xs text-gray-400">{date}</div>
                </div>
              </div>
              <StarRating rating={review.rating} />
              <p className="text-gray-600 text-sm mt-2 line-clamp-3">{review.review_text}</p>
            </Link>
          );
        })}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-red-300 hover:text-red-600 disabled:opacity-30 transition-colors"
          >‹</button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button key={i} onClick={() => setPage(i)}
              className={`h-2.5 rounded-full transition-all ${i === page ? 'bg-red-600 w-6' : 'w-2.5 bg-gray-200 hover:bg-gray-300'}`}
            />
          ))}
          <button onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page === totalPages - 1}
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-red-300 hover:text-red-600 disabled:opacity-30 transition-colors"
          >›</button>
        </div>
      )}
    </div>
  );
}
