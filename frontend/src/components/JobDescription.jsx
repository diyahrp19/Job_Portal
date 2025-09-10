import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { motion } from "framer-motion";
import Navbar from "./shared/Navbar";
import {
  MapPin,
  DollarSign,
  Clock,
  Users,
  Calendar,
  Building2,
  CheckCircle,
  Send,
  ArrowLeft,
  Star,
  Briefcase,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const JobDescription = () => {
  const { singleJob, allAppliedJobs } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  // Only treat as applied if not rejected
  const alreadyApplied = allAppliedJobs?.some(
    (app) => app?.job?._id === singleJob?._id && app?.status !== "rejected" && app?.applicant === user?._id
  );
  const [isApplied, setIsApplied] = useState(alreadyApplied);
  const [loading, setLoading] = useState(false);

  const params = useParams();
  const jobId = params.id;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const applyJobHandler = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        setIsApplied(true);
        const updatedSingleJob = {
          ...singleJob,
          applications: [...singleJob.applications, { applicant: user?._id }],
        };
        dispatch(setSingleJob(updatedSingleJob));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchSingleJob();
  }, [jobId, dispatch]);

  // Keep isApplied in sync with allAppliedJobs
  useEffect(() => {
    setIsApplied(alreadyApplied);
  }, [alreadyApplied]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  if (!singleJob) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading job details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Jobs</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Job Header Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">
                      {singleJob?.title}
                    </h1>
                    <div className="flex items-center space-x-2 text-blue-100 mb-4">
                      <Building2 className="w-5 h-5" />
                      <span className="text-lg">
                        {singleJob?.company?.name}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
                        <Users className="w-4 h-4 mr-1" />
                        {singleJob?.postion} Positions
                      </Badge>
                      <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
                        <Briefcase className="w-4 h-4 mr-1" />
                        {singleJob?.jobType}
                      </Badge>
                      <Badge className="bg-white/20 text-white border-white/30 px-3 py-1">
                        <DollarSign className="w-4 h-4 mr-1" />
                        {singleJob?.salary}LPA
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-yellow-300 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-blue-100 text-sm">
                      4.8/5 Company Rating
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="p-6 bg-gray-50 border-b border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-semibold">{singleJob?.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="text-sm text-gray-500">Experience</p>
                      <p className="font-semibold">
                        {singleJob?.experience} yrs
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="text-sm text-gray-500">Applicants</p>
                      <p className="font-semibold">
                        {singleJob?.applications?.length}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5 text-orange-600" />
                    <div>
                      <p className="text-sm text-gray-500">Posted</p>
                      <p className="font-semibold text-sm">
                        {formatDate(singleJob?.createdAt)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Briefcase className="w-6 h-6 mr-2 text-blue-600" />
                  Job Description
                </h2>
                <div className="prose prose-gray max-w-none">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {singleJob?.description}
                  </p>
                </div>

                {/* Requirements Section */}
                {singleJob?.requirements && (
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      Requirements
                    </h3>
                    <div className="space-y-2">
                      {singleJob.requirements.map((req, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Apply Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Ready to Apply?
                </h3>
                <p className="text-gray-600 mb-6">
                  Join {singleJob?.applications?.length} other candidates who
                  have applied
                </p>
                <Button
                  onClick={isApplied ? null : applyJobHandler}
                  disabled={isApplied || loading}
                  className={`w-full py-4 text-lg font-semibold rounded-xl transition-all duration-200 ${isApplied
                    ? "bg-green-100 text-green-800 cursor-not-allowed border-2 border-green-200"
                    : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white transform hover:scale-105 shadow-lg"
                    }`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Applying...
                    </div>
                  ) : isApplied ? (
                    <div className="flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Already Applied
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Send className="w-5 h-5 mr-2" />
                      Apply Now
                    </div>
                  )}
                </Button>
              </div>
            </div>

            {/* Company Info Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Building2 className="w-6 h-6 mr-2 text-blue-600" />
                About Company
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl mx-auto mb-4">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-lg text-gray-800 mb-2">
                    {singleJob?.company?.name}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    A leading company in the industry, committed to innovation
                    and excellence. Join our team and be part of something
                    amazing.
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <button className="w-full px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                    View Company Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Similar Jobs Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Similar Jobs
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Explore other opportunities that match your profile
              </p>
              <button
                onClick={() => navigate("/browse")}
                className="w-full px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all duration-200"
              >
                Browse Similar Jobs
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;
