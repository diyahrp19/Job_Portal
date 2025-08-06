import { useState } from "react";
import Navbar from "./shared/Navbar";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  Contact,
  Mail,
  Pen,
  MapPin,
  Calendar,
  Award,
  Briefcase,
} from "lucide-react";
import { Badge } from "./ui/badge";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs";
import { motion } from "framer-motion";

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />

      {/* Profile Header */}
      <div className="text-white bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-6xl px-4 py-8 mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold text-center"
          >
            My Profile
          </motion.h1>
        </div>
      </div>

      <div className="max-w-6xl px-4 py-8 mx-auto space-y-8">
        {/* Main Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden bg-white border border-gray-200 shadow-xl rounded-2xl"
        >
          {/* Profile Header */}
          <div className="p-8 text-white bg-gradient-to-r from-blue-600 to-indigo-600">
            <div className="flex flex-col items-start justify-between space-y-4 md:flex-row md:items-center md:space-y-0">
              <div className="flex items-center space-x-6">
                <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt="profile"
                  />
                  <AvatarFallback className="text-2xl font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600">
                    {user?.fullname?.charAt(0)?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-bold md:text-3xl">
                    {user?.fullname}
                  </h1>
                  <p className="mt-1 text-lg text-blue-100">
                    {user?.profile?.bio || "Professional Profile"}
                  </p>
                  <div className="flex items-center mt-2 text-blue-100">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-sm">
                      Member since {new Date(user?.createdAt).getFullYear()}
                    </span>
                  </div>
                </div>
              </div>
              <Button
                onClick={() => setOpen(true)}
                className="text-white transition-all duration-200 bg-white/20 hover:bg-white/30 border-white/30"
                variant="outline"
              >
                <Pen className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-8">
            {/* Contact Information */}
            <div className="grid gap-8 mb-8 md:grid-cols-2">
              <div>
                <h2 className="flex items-center mb-4 text-xl font-bold text-gray-800">
                  <Contact className="w-5 h-5 mr-2 text-blue-600" />
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center p-3 space-x-3 rounded-lg bg-gray-50">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">{user?.email}</span>
                  </div>
                  <div className="flex items-center p-3 space-x-3 rounded-lg bg-gray-50">
                    <Contact className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">
                      {user?.phoneNumber || "Not provided"}
                    </span>
                  </div>
                  {user?.profile?.location && (
                    <div className="flex items-center p-3 space-x-3 rounded-lg bg-gray-50">
                      <MapPin className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700">
                        {user.profile.location}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Resume Section */}
              {/* <div>
                <h2 className="flex items-center mb-4 text-xl font-bold text-gray-800">
                  <FileText className="w-5 h-5 mr-2 text-blue-600" />
                  Resume
                </h2>
                {user?.profile?.resume ? (
                  <div className="p-4 border border-green-200 rounded-lg bg-gradient-to-r from-green-50 to-blue-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-8 h-8 text-green-600" />
                        <div>
                          <p className="font-medium text-gray-800">
                            {user?.profile?.resumeOriginalName}
                          </p>
                          <p className="text-sm text-gray-600">
                            Resume uploaded
                          </p>
                        </div>
                      </div>
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={user?.profile?.resume}
                        className="flex items-center px-4 py-2 space-x-2 text-white transition-colors duration-200 bg-blue-600 rounded-lg hover:bg-blue-700"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 border-2 border-gray-300 border-dashed rounded-lg bg-gray-50">
                    <div className="text-center">
                      <FileText className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                      <p className="text-gray-600">No resume uploaded</p>
                      <p className="text-sm text-gray-500">
                        Click edit profile to upload your resume
                      </p>
                    </div>
                  </div>
                )}
              </div> */}
            </div>

            {/* Skills Section */}
            <div className="mb-8">
              <h2 className="flex items-center mb-4 text-xl font-bold text-gray-800">
                <Award className="w-5 h-5 mr-2 text-blue-600" />
                Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {user?.profile?.skills?.length > 0 ? (
                  user.profile.skills.map((skill, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Badge
                        variant="secondary"
                        className="px-3 py-1 text-blue-800 transition-colors duration-200 bg-blue-100 hover:bg-blue-200"
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))
                ) : (
                  <div className="w-full p-4 rounded-lg bg-gray-50">
                    <p className="text-center text-gray-600">
                      No skills added yet
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Applied Jobs Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden bg-white border border-gray-200 shadow-xl rounded-2xl"
        >
          <div className="p-6 text-white bg-gradient-to-r from-indigo-600 to-purple-600">
            <h2 className="flex items-center text-2xl font-bold">
              <Briefcase className="w-6 h-6 mr-3" />
              Applied Jobs
            </h2>
            <p className="mt-1 text-indigo-100">
              Track your job applications and their status
            </p>
          </div>
          <div className="p-6">
            <AppliedJobTable />
          </div>
        </motion.div>
      </div>

      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
