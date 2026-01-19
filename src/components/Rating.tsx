import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

type RatingProps = {
  value: number;
};

const Rating = ({ value }: RatingProps) => {
  return (
    <div className="flex gap-1 text-yellow-400">
      {[1, 2, 3, 4, 5].map((star) => {
        if (value >= star) {
          return <FaStar key={star} />;
        }
        if (value >= star - 0.5) {
          return <FaStarHalfAlt key={star} />;
        }
        return <FaRegStar key={star} />;
      })}
    </div>
  );
};

export default Rating;
