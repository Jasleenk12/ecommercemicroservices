export default function StarRating({ rating = 0, reviewCount }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex text-amber-400 text-sm">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star}>
            {star <= full ? '★' : star === full + 1 && half ? '★' : '☆'}
          </span>
        ))}
      </div>
      <span className="text-sm font-medium text-gray-700">{rating.toFixed(1)}</span>
      {reviewCount !== undefined && (
        <span className="text-xs text-gray-500">
          ({reviewCount >= 1000 ? `${(reviewCount / 1000).toFixed(1)}k` : reviewCount})
        </span>
      )}
    </div>
  );
}
