import Rating from "../Rating/Rating";

export default function ReviewsTab({ productDetails }) {
  // & Static data because there's no data about reviews in the API.

  const reviews = [
    {
      id: 1,
      name: "Ahmed Mahmoud",
      rating: 5,
      date: "2024-01-15",
      comment:
        "Excellent quality Nike shoes! The size was perfect and the authenticity is guaranteed. Fast shipping and great customer service from FreshCart as always.",
    },
    {
      id: 2,
      name: "Nour El-Din",
      rating: 4,
      date: "2024-01-10",
      comment:
        "Bought the latest iPhone from FreshCart. Competitive price and it came with official warranty. The protective packaging was impressive. Very satisfied with my purchase.",
    },
    {
      id: 3,
      name: "Mariam Hassan",
      rating: 5,
      date: "2024-01-08",
      comment:
        "Love my new Adidas workout set! The material quality is fantastic and it fits perfectly. Quick delivery and the return process for size exchange was smooth. Highly recommend!",
    },
    {
      id: 4,
      name: "Khaled Ibrahim",
      rating: 4,
      date: "2024-01-05",
      comment:
        "Got a Samsung Smart TV - great deal and genuine product. The installation service was professional. FreshCart's electronics category never disappoints with their authentic products.",
    },
  ];

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900">
            Customer Reviews
          </h3>
          <div className="flex items-center space-x-2">
            <div className="flex">
              <Rating rating={productDetails.ratingsAverage} />
            </div>
            <span className="text-sm text-gray-600">
              {productDetails.ratingsAverage} out of 5 (
              {productDetails.ratingsQuantity} reviews)
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border-b border-gray-200 pb-6 last:border-b-0"
            >
              <div className="mb-2 flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">{review.name}</h4>
                  <div className="mt-1 flex items-center space-x-2">
                    <div className="flex">
                      <Rating rating={review.rating} />
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="leading-relaxed text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>

        <div className="bg-primary-50 mt-8 rounded-lg p-4">
          <p className="text-primary-800 text-sm">
            <strong>Write a review:</strong> Share your experience with other
            customers. Your feedback helps others make informed decisions about
            product quality, sizing, and authenticity.
          </p>
        </div>
      </div>
    </>
  );
}
