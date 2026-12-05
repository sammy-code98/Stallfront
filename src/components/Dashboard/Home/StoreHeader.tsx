import { FaUserCircle } from "react-icons/fa";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";

export default function StoreHeader({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-4 py-4 px-2 border-gray-200">
      <FaUserCircle size={32} className="text-gray-600" />

      <div className="flex gap-2">
        <div className="flex items-center gap-1">
          <span className="font-medium">Zainab's Store</span>
          <BsFillPatchCheckFill size={14} className="text-blue-500" />
        </div>

        <div className="flex items-center gap-1 mt-1">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) =>
              i < rating ? (
                <AiFillStar key={i} className="text-black" />
              ) : (
                <AiOutlineStar key={i} className="text-black" />
              ),
            )}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="ml-1">({rating}/5)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
