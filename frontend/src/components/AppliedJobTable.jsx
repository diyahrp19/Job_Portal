/* eslint-disable react/no-unescaped-entities */
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  Calendar,
  Building2,
  User,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.job);

  const getStatusConfig = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
      case "hired":
        return {
          color:
            "bg-gradient-to-r from-green-500 to-emerald-600 text-white border-green-500",
          icon: CheckCircle,
          pulse: "",
        };
      case "rejected":
        return {
          color:
            "bg-gradient-to-r from-red-500 to-rose-600 text-white border-red-500",
          icon: XCircle,
          pulse: "",
        };
      case "pending":
        return {
          color:
            "bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-yellow-500",
          icon: Clock,
          pulse: "animate-pulse",
        };
      default:
        return {
          color:
            "bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-blue-500",
          icon: TrendingUp,
          pulse: "",
        };
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      {allAppliedJobs.length <= 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center py-16 px-8"
        >
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-12 max-w-md mx-auto">
            <User className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              No Applications Yet
            </h3>
            <p className="text-gray-600 mb-6">
              You haven&apos;t applied to any jobs yet. Start exploring
              opportunities!
            </p>
            <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
              Browse Jobs
            </button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
            <h2 className="text-xl font-bold flex items-center">
              <TrendingUp className="w-6 h-6 mr-2" />
              Your Job Applications ({allAppliedJobs.length})
            </h2>
            <p className="text-indigo-100 mt-1">
              Track the status of your applications
            </p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 hover:bg-gray-50 border-b-2 border-gray-200">
                  <TableHead className="font-semibold text-gray-700 py-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Date Applied</span>
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>Job Role</span>
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4" />
                      <span>Company</span>
                    </div>
                  </TableHead>
                  <TableHead className="text-right font-semibold text-gray-700">
                    <div className="flex items-center justify-end space-x-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>Status</span>
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allAppliedJobs.map((appliedJob, index) => {
                  const statusConfig = getStatusConfig(appliedJob.status);
                  const StatusIcon = statusConfig.icon;

                  return (
                    <motion.tr
                      key={appliedJob._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 border-b border-gray-100"
                    >
                      <TableCell className="py-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="font-medium text-gray-700">
                            {formatDate(appliedJob?.createdAt)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-800 text-lg">
                            {appliedJob.job?.title}
                          </span>
                          <span className="text-sm text-gray-500">
                            Applied{" "}
                            {Math.ceil(
                              (new Date() - new Date(appliedJob.createdAt)) /
                              (1000 * 60 * 60 * 24)
                            )}{" "}
                            days ago
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-semibold text-gray-800">
                              {appliedJob.job?.company?.name}
                            </span>
                            <span className="text-sm text-gray-500">
                              {appliedJob.job?.location ||
                                "Location not specified"}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right py-4">
                        <Badge
                          className={`${statusConfig.color} ${statusConfig.pulse} px-3 py-2 text-sm font-semibold rounded-full shadow-lg transition-all duration-200 hover:scale-105`}
                        >
                          <StatusIcon className="w-4 h-4 mr-1" />
                          {appliedJob.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                    </motion.tr>
                  );
                })}
              </TableBody>
              <TableCaption className="text-gray-500 text-sm py-4 bg-gray-50">
                Keep track of your job applications and their current status
              </TableCaption>
            </Table>
          </div>
        </>
      )}
    </div>
  );
};

export default AppliedJobTable;
