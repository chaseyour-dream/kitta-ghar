import { getReview, getReviews, Review } from '@/lib/api';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReviewsSlider from '@/components/ReviewsSlider';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(i => (
        <svg key={i} className={`w-5 h-5 ${i <= rating ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}
interface Props { params: Promise<{ id: string }> }

export default async function ReviewDetailPage({ params }: Props) {
  const { id } = await params;
  const [review, allReviews] = await Promise.all([
    getReview(Number(id)),
    getReviews(),
  ]);

  if (!review) notFound();

  const related = allReviews.filter((r: Review) => r.id !== review.id);
  const initials = review.reviewer_name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase();
  const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500'];
  const color = colors[review.reviewer_name.charCodeAt(0) % colors.length];
  const date = new Date(review.date_posted).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-red-600">Home</Link>
          <span>/</span>
          <span className="text-gray-900">Review</span>
        </div>

        {/* Review card */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-10">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              {review.reviewer_avatar ? (
                <img src={review.reviewer_avatar} alt={review.reviewer_name} className="w-16 h-16 rounded-full object-cover" />
              ) : (
                <div className={`w-16 h-16 rounded-full ${color} flex items-center justify-center text-white font-bold text-xl`}>
                  {initials}
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold text-gray-900">{review.reviewer_name}</h1>
                <p className="text-sm text-gray-400">{date}</p>
                <div className="mt-1"><StarRating rating={review.rating} /></div>
              </div>
            </div>
            <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          </div>
          <p className="text-gray-700 leading-relaxed text-base">{review.review_text}</p>
        </div>

        {/* Related reviews */}
        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Other Reviews</h2>
            <ReviewsSlider reviews={related} />
          </div>
        )}
      </div>
    </main>
  );
}
