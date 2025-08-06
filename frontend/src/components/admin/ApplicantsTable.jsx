import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Badge } from "../ui/badge";
import { 
  MoreHorizontal, 
  User, 
  Mail, 
  Phone, 
  FileText, 
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Download,
  Eye,
  Filter
} from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { motion } from "framer-motion";
import { useState } from "react";

const shortlistingStatus = [
  { 
    label: "Accepted", 
    value: "accepted",
    icon: CheckCircle,
    color: "bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-blue-500",
    hoverColor: "hover:from-blue-600 hover:to-indigo-700"
  },
  { 
    label: "Pending", 
    value: "pending",
    icon: Clock,
    color: "bg-gradient-to-r from-purple-500 to-pink-600 text-white border-purple-500",
    hoverColor: "hover:from-purple-600 hover:to-pink-700"
  },
  { 
    label: "Rejected", 
    value: "rejected",
    icon: XCircle,
    color: "bg-gradient-to-r from-gray-500 to-slate-600 text-white border-gray-500",
    hoverColor: "hover:from-gray-600 hover:to-slate-700"
  }
];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);
  const [loadingStates, setLoadingStates] = useState({});

  const getStatusConfig = (status) => {
    return shortlistingStatus.find(s => s.value === status?.toLowerCase()) || shortlistingStatus[1];
  };

  const statusHandler = async (status, id) => {
    setLoadingStates(prev => ({ ...prev, [id]: true }));
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status: status.toLowerCase() }
      );
      if (res.data.success) {
        toast.success(`Application ${status.toLowerCase()} successfully!`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
    } finally {
      setLoadingStates(prev => ({ ...prev, [id]: false }));
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="overflow-hidden bg-white border border-gray-100 shadow-xl rounded-2xl">
      {applicants?.applications && applicants.applications.length > 0 ? (
        <>
          {/* Header */}
          <div className="p-6 text-white bg-gradient-to-r from-indigo-600 to-purple-600">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="flex items-center text-2xl font-bold">
                  <User className="w-6 h-6 mr-2" />
                  Job Applicants ({applicants.applications.length})
                </h2>
                <p className="mt-1 text-indigo-100">Review and manage candidate applications</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-white/20">
                  <Filter className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b-2 border-gray-200 bg-gray-50 hover:bg-gray-50">
                  <TableHead className="py-4 font-semibold text-gray-700">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4" />
                      <span>Full Name</span>
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>Contact</span>
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4" />
                      <span>Resume</span>
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Applied Date</span>
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">Status</TableHead>
                  <TableHead className="font-semibold text-right text-gray-700">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applicants.applications.map((item, index) => {
                  const statusConfig = getStatusConfig(item.status);
                  const StatusIcon = statusConfig.icon;
                  const isLoading = loadingStates[item._id];
                  
                  return (
                    <motion.tr
                      key={item._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="transition-all duration-200 border-b border-gray-100 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50"
                    >
                      <TableCell className="py-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{item?.applicant?.fullname}</p>
                            <p className="text-sm text-gray-500">Candidate</p>
                          </div>
                        </div>
                      </TableCell>
                      
                      <TableCell className="py-4">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-700">{item?.applicant?.email}</span>
                        </div>
                      </TableCell>
                      
                      <TableCell className="py-4">
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-700">{item?.applicant?.phoneNumber || "Not provided"}</span>
                        </div>
                      </TableCell>
                      
                      <TableCell className="py-4">
                        {item.applicant?.profile?.resume ? (
                          <a
                            href={item?.applicant?.profile?.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center px-3 py-2 space-x-2 text-blue-700 transition-colors duration-200 bg-blue-100 rounded-lg hover:bg-blue-200 w-fit"
                          >
                            <Download className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              {item?.applicant?.profile?.resumeOriginalName || "Download Resume"}
                            </span>
                          </a>
                        ) : (
                          <div className="flex items-center px-3 py-2 space-x-2 text-gray-500 bg-gray-100 rounded-lg w-fit">
                            <FileText className="w-4 h-4" />
                            <span className="text-sm">No Resume</span>
                          </div>
                        )}
                      </TableCell>
                      
                      <TableCell className="py-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-700">
                            {formatDate(item?.applicant?.createdAt)}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="py-4">
                        <Badge className={`${statusConfig.color} px-3 py-1 text-sm font-semibold rounded-full shadow-lg`}>
                          <StatusIcon className="w-4 h-4 mr-1" />
                          {statusConfig.label}
                        </Badge>
                      </TableCell>
                      
                      <TableCell className="py-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 transition-colors duration-200 bg-gray-100 rounded-lg hover:bg-gray-200"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4 text-gray-600" />
                          </motion.button>
                          
                          <Popover>
                            <PopoverTrigger asChild>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 transition-colors duration-200 bg-indigo-100 rounded-lg hover:bg-indigo-200"
                                disabled={isLoading}
                              >
                                {isLoading ? (
                                  <div className="w-4 h-4 border-2 border-indigo-600 rounded-full border-t-transparent animate-spin" />
                                ) : (
                                  <MoreHorizontal className="w-4 h-4 text-indigo-600" />
                                )}
                              </motion.button>
                            </PopoverTrigger>
                            <PopoverContent className="w-48 p-2 bg-white border border-gray-200 shadow-2xl rounded-xl">
                              <div className="space-y-1">
                                {shortlistingStatus.map((status, statusIndex) => {
                                  const StatusIcon = status.icon;
                                  return (
                                    <motion.button
                                      key={statusIndex}
                                      whileHover={{ scale: 1.02 }}
                                      whileTap={{ scale: 0.98 }}
                                      onClick={() => statusHandler(status.label, item?._id)}
                                      disabled={isLoading}
                                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${status.color} ${status.hoverColor} shadow-md hover:shadow-lg`}
                                    >
                                      <StatusIcon className="w-4 h-4" />
                                      <span className="font-medium">{status.label}</span>
                                    </motion.button>
                                  );
                                })}
                              </div>
                            </PopoverContent>
                          </Popover>
                        </div>
                      </TableCell>
                    </motion.tr>
                  );
                })}
              </TableBody>
              <TableCaption className="py-4 text-sm text-gray-500 bg-gray-50">
                Manage candidate applications and update their status
              </TableCaption>
            </Table>
          </div>
        </>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="px-8 py-16 text-center"
        >
          <div className="max-w-md p-12 mx-auto bg-gradient-to-br from-indigo-50 to-purple-100 rounded-2xl">
            <User className="w-16 h-16 mx-auto mb-4 text-indigo-400" />
            <h3 className="mb-2 text-2xl font-bold text-gray-800">No Applications Yet</h3>
            <p className="mb-6 text-gray-600">
              When candidates apply for your jobs, they&apos;ll appear here for review.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ApplicantsTable;
