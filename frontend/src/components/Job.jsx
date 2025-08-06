/* eslint-disable react/prop-types */
import { Button } from "./ui/button";
import {
  Bookmark,
  MapPin,
  Building2,
  Clock,
  DollarSign,
  Users,
  Eye,
  Heart,
} from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Job = ({ job }) => {
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };

  const handleBookmark = (e) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div className="group bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:border-blue-300 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            <span>
              {daysAgoFunction(job?.createdAt) === 0
                ? "Posted today"
                : `${daysAgoFunction(job?.createdAt)} days ago`}
            </span>
          </div>
          <button
            onClick={handleBookmark}
            className={`p-2 rounded-full transition-all duration-200 ${
              isBookmarked
                ? "bg-blue-50 text-blue-600"
                : "bg-gray-50 text-gray-400 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            {isBookmarked ? (
              <Heart className="w-4 h-4 fill-current" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Company Info */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <Avatar className="w-12 h-12 ring-2 ring-gray-200 group-hover:ring-blue-300 transition-all duration-200">
              <AvatarImage src={job?.company?.logo} className="object-cover" />
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
            </Avatar>
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
              {job?.company?.name}
            </h2>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="w-3 h-3" />
              <span>India</span>
            </div>
          </div>
        </div>

        {/* Job Details */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors duration-200 line-clamp-2">
            {job?.title}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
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

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button
            onClick={() => navigate(`/description/${job?._id}`)}
            variant="outline"
            className="flex-1 border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View Details
          </Button>
          <Button
            onClick={handleBookmark}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 ${
              isBookmarked
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
          >
            {isBookmarked ? (
              <Heart className="w-4 h-4 fill-current" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Quick Apply Button - Shows on Hover */}
        <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            onClick={() => navigate(`/description/${job?._id}`)}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200"
          >
            Quick Apply →
          </Button>
        </div>
      </div>

      {/* Hover effect background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-indigo-50/0 group-hover:from-blue-50/20 group-hover:to-indigo-50/20 transition-all duration-300 pointer-events-none"></div>
    </div>
  );
};

export default Job;
