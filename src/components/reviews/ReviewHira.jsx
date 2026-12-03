import Avatar from "./Avatar";
import Rating from "./Rating";

function ReviewHira() {
  return (
    <div className="review-card">
      <Avatar />
      <h3>Hira</h3>
      <Rating />
      <p>Loved the cinnamon rolls. Highly recommended!</p>
    </div>
  );
}

export default ReviewHira;