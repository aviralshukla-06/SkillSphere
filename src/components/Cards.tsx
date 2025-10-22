import { Star } from 'lucide-react';

interface CourseCardProps {
  title?: string;
  instructor?: string;
  tutorName?: string;
  tutorImage?: string;
  courseImage?: string;
  rating?: number;
  onEnroll?: () => void;
}

function Cards(props: CourseCardProps) {
  return (
    <div className="w-96 bg-white rounded-3xl shadow-lg overflow-hidden">
      {/* Image Section with Overlay Text */}
      <div className="relative h-44">
        {props.courseImage}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
        
        {/* Title and Subtitle */}
        <div className="absolute top-6 left-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-1">{title}</h2>
          <p className="text-gray-500 text-sm">{instructor}</p>
        </div>
        
        {/* Star Rating */}
        <div className="absolute bottom-4 left-6 flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-5 h-5 ${
                star <= rating 
                  ? 'fill-yellow-400 text-yellow-400' 
                  : 'fill-none text-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex items-center justify-between px-6 py-5">
        {/* Tutor Info */}
        <div className="flex items-center gap-3">
          <img 
            src={tutorImage}
            alt={tutorName}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-800">{tutorName}</p>
            <p className="text-sm text-gray-400">Maptsattoe Mal</p>
          </div>
        </div>

        {/* Enroll Button */}
        <button 
          onClick={onEnroll}
          className="bg-orange-400 hover:bg-orange-500 text-white font-semibold px-8 py-3 rounded-full transition-colors"
        >
          Enroll
        </button>
      </div>
    </div>
  );
}

export default Cards