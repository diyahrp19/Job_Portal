/* eslint-disable react/prop-types */
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { MapPin, Building2, DollarSign, Users, Clock } from "lucide-react";

const LatestJobCards = ({ job }) => {
  const navigate = useNavigate();
  const { allAppliedJobs } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  // Only treat as applied if not rejected
  const alreadyApplied = allAppliedJobs?.some(
    (app) => app?.job?._id === job?._id && app?.status !== "rejected" && app?.applicant === user?._id
  );

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="group p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:border-blue-300 relative overflow-hidden"
    >
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

      {/* Company Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
              {job?.company?.name}
            </h1>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="w-3 h-3" />
              <span>India</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Clock className="w-3 h-3" />
          <span>2 days ago</span>
        </div>
      </div>

      {/* Job Details */}
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-200">
          {job?.title}
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
          {job?.description}
        </p>
      </div>

      {/* Job Badges */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium px-3 py-1 rounded-full border border-blue-200 transition-colors duration-200 flex items-center gap-1">
          <Users className="w-3 h-3" />
          {job?.position} Positions
        </Badge>
        <Badge className="bg-green-50 text-green-700 hover:bg-green-100 font-medium px-3 py-1 rounded-full border border-green-200 transition-colors duration-200">
          {job?.jobType}
        </Badge>
        <Badge className="bg-purple-50 text-purple-700 hover:bg-purple-100 font-medium px-3 py-1 rounded-full border border-purple-200 transition-colors duration-200 flex items-center gap-1">
          <DollarSign className="w-3 h-3" />
          {job?.salary} LPA
        </Badge>
      </div>

      {/* Call to Action */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">Click to view details</div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {alreadyApplied ? (
            <div className="bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium">
              Already Applied
            </div>
          ) : (
            <div className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transform translate-x-2 group-hover:translate-x-0 transition-transform duration-300">
              Apply Now →
            </div>
          )}
        </div>
      </div>

      {/* Hover effect background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-indigo-50/0 group-hover:from-blue-50/20 group-hover:to-indigo-50/20 transition-all duration-300 pointer-events-none"></div>
    </div>
  );
};

export default LatestJobCards;
