import { FaStar } from 'react-icons/fa';

type Props = {
    value: number;
}

const StarRating = ({ value }: Props) => {
    const placeholders = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <div className="flex gap-1">
      {placeholders.map((_, i) => (
        <FaStar
          key={i}
          className={i < Math.floor(value) ? "text-yellow-500" : "text-gray-300"}
        />
      ))}
      <span className="ml-1 text-sm text-gray-600">{value}/5</span>
    </div>  
  )
}

export default StarRating