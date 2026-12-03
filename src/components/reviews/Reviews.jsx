
import { reviews } from "../../data/reviews.js";

function Avatar() {
  return <div className="avatar">👩</div>;
}

function Rating({ rating }) {
  return (
    <div className="rating">
      {"★".repeat(rating)}
    </div>
  );
}

function ReviewCard({ name, rating, comment }) {
  return (
    <div className="review-card">
      <Avatar />
      <h3>{name}</h3>
      <Rating rating={rating} />
      <p>{comment}</p>
    </div>
  );
}

function Reviews() {
  let total = 0;

  for (let i = 0; i < reviews.length; i++) {
    total += reviews[i].rating;
  }

  const average =
    reviews.length > 0 ? (total / reviews.length).toFixed(1) : 0;

  return (
    <section className="review-section" id="reviews">
      <h1>Customer Reviews</h1>

      {reviews.length > 0 ? (
        <>
          <p>Average rating: {average}</p>

          <div className="reviews">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                name={review.name}
                rating={review.rating}
                comment={review.comment}
              />
            ))}
          </div>
        </>
      ) : (
        <p>No reviews yet. Be the first!</p>
      )}
    </section>
  );
}

export default Reviews;
