import LatestJobCards from "./LatestJobCards";
import { useSelector } from "react-redux";
import { Briefcase, TrendingUp, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job);
  const navigate = useNavigate();

  return (
    <div className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Latest Opportunities</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Latest & Top
            </span>{" "}
            Job Openings
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover exciting career opportunities from leading companies around
            the world
          </p>
        </div>

        {/* Jobs Grid */}
        {allJobs.length <= 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Briefcase className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
              No Jobs Available
            </h3>
            <p className="text-gray-500 mb-8">
              Check back soon for new opportunities or explore other sections.
            </p>
            <button
              onClick={() => navigate("/browse")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
            >
              Browse All Jobs
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {allJobs?.slice(0, 6).map((job, index) => (
                <div
                  key={job._id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <LatestJobCards job={job} />
                </div>
              ))}
            </div>

            {/* View More Button */}
            {allJobs.length > 6 && (
              <div className="text-center">
                <button
                  onClick={() => navigate("/browse")}
                  className="group inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold"
                >
                  View All Jobs ({allJobs.length})
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LatestJobs;
