import ReviewSara from "./ReviewSara";
import ReviewHira from "./ReviewHira";

function ReviewSection() {
  return (
    <section className="review-section" id="reviews">
      <h1>Customer Reviews</h1>

      <div className="reviews">
        <ReviewSara />
        <ReviewHira />
      </div>
    </section>
  );
}

export default ReviewSection;