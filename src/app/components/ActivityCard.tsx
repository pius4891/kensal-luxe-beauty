import { ReactNode } from 'react';

interface ActivityCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  image?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

export function ActivityCard({
  title,
  description,
  icon,
  image,
  buttonText = 'Learn More',
  onButtonClick,
}: ActivityCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      {image && (
        <div className="h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        {icon && <div className="mb-4 text-orange-500">{icon}</div>}
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        {onButtonClick && (
          <button
            onClick={onButtonClick}
            className="w-full bg-gradient-to-r from-orange-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
}
