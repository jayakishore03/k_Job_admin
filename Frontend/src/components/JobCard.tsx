import React from "react";
import { MapPin, Building, Clock, Trash2, Pencil } from "lucide-react";
import { Job } from "../types";

interface JobCardProps {
  job: Job;
  onDelete?: (id: number) => void;
  onEdit?: (job: Job) => void;
}

/**
 * Returns either a local logo from /images, a logo from the company's provided URL,
 * or the default building icon if no valid logo info is present.
 */
const getLogoComponent = (logo: string) => {
  // If logo value is a valid URL, show it as provided by user
  if (logo && /^https?:\/\//i.test(logo)) {
    return (
      <img
        src={logo}
        alt="Company logo"
        className="w-12 h-12 object-contain"
        onError={(e) => {
          // Optional: fallback on error
          (e.target as HTMLImageElement).src = "/images/defaultlogo.png";
        }}
      />
    );
  }
  // If one of the pre-recognized company names, show the local version
  switch (logo?.toLowerCase()) {
    case "amazon":
      return <img src="/images/amazon.png" alt="Amazon logo" className="w-20 h-20 object-contain" />;
    case "tesla":
      return <img src="/images/Tesla_Motors.svg.png" alt="Tesla logo" className="w-12 h-12 object-contain" />;
      case "google":
      return <img src="/images/Google.png" alt="Google logo" className="w-12 h-12 object-contain" />;
    case "microsoft":
      return <img src="/images/microsoft.png" alt="Microsoft logo" className="w-12 h-12 object-contain" />;
    case "netflix":
      return <img src="/images/netflix.png" alt="Netflix logo" className="w-12 h-12 object-contain" />;
    case "openai":
      return <img src="/images/openai.png" alt="OpenAI logo" className="w-12 h-12 object-contain" />;
    case "meta":
      return <img src="/images/meta.png" alt="Meta logo" className="w-12 h-12 object-contain" />;
    case "ibm":
      return <img src="/images/ibm.png" alt="IBM logo" className="w-12 h-12 object-contain" />;
    case "cognizant":
      return <img src="/images/cognizant.png" alt="Cognizant logo" className="w-12 h-12 object-contain" />;
    case "tcs":
      return <img src="/images/tcs.png" alt="TCS logo" className="w-12 h-12 object-contain" />;
    default:
      // Render default generic icon
      return (
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
          <Building className="w-6 h-6 text-gray-600" />
        </div>
      );
  }
};

const JobCard: React.FC<JobCardProps> = ({ job, onDelete, onEdit }) => (
  <div
    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow 
      flex flex-col justify-between min-h-[320px] w-[310px]"
  >
    {/* Top Section */}
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        {getLogoComponent(job.logo)}
        <div className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">{job.postedTime}</div>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1">{job.title}</h3>

      {/* Meta Info */}
      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
        <span>{job.experience}</span>
        <div className="flex items-center space-x-1">
          <MapPin className="w-4 h-4" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="w-4 h-4" />
          <span>{job.salary}</span>
        </div>
      </div>

      {/* Description */}
      <div className="text-sm text-gray-600 mb-4 line-clamp-3">
        {job.description ? (
          <p>{job.description}</p>
        ) : (
          <p className="italic text-gray-400">No description provided.</p>
        )}
      </div>
    </div>

    {/* Bottom Section (Buttons) */}
    <div className="flex gap-2 mt-auto">
      <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors">
        Apply Now
      </button>
      {onEdit && (
        <button
          onClick={() => onEdit(job)}
          className="p-2 bg-yellow-400 hover:bg-yellow-500 rounded-lg text-white"
          aria-label="Edit job"
        >
          <Pencil className="w-4 h-4" />
        </button>
      )}
      {onDelete && (
        <button
          onClick={() => onDelete(job.id)}
          className="p-2 bg-red-500 hover:bg-red-600 rounded-lg text-white"
          aria-label="Delete job"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);

export default JobCard;
