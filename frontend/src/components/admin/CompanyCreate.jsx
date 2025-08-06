import { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";
import { Building2, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const registerNewCompany = async () => {
    if (!companyName.trim()) {
      toast.error("Please enter a company name");
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/register`,
        { companyName },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to create company. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navbar />
      <div className="max-w-4xl px-4 py-12 mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 shadow-lg bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl">
            <Building2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="mb-4 text-4xl font-bold text-gray-800">
            Create Your Company
          </h1>
          <p className="max-w-2xl mx-auto text-lg leading-relaxed text-gray-600">
            Start your journey by giving your company a name. You can always
            update this and add more details later.
          </p>
        </div>

        {/* Main Form Card */}
        <div className="overflow-hidden bg-white border border-gray-200 shadow-xl rounded-2xl">
          <div className="p-8 md:p-12">
            <div className="max-w-md mx-auto">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-blue-500" />
                  <Label className="text-lg font-semibold text-gray-800">
                    Company Name
                  </Label>
                </div>
                <Input
                  type="text"
                  value={companyName}
                  className="w-full px-4 py-3 text-lg transition-all duration-200 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  placeholder="e.g. TechCorp, InnovateLabs, FutureWorks..."
                  onChange={(e) => setCompanyName(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && registerNewCompany()}
                />
                <p className="mt-2 text-sm text-gray-500">
                  Choose a name that represents your company&apos;s mission and
                  values
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <Button
                  variant="outline"
                  onClick={() => navigate("/admin/companies")}
                  className="flex items-center w-full gap-2 px-6 py-3 transition-all duration-200 border-2 border-gray-300 sm:w-auto hover:border-gray-400 rounded-xl"
                  disabled={isLoading}
                >
                  <ArrowLeft className="w-4 h-4" />
                  Cancel
                </Button>
                <Button
                  onClick={registerNewCompany}
                  disabled={isLoading || !companyName.trim()}
                  className="flex items-center w-full gap-2 px-8 py-3 text-white transition-all duration-200 transform shadow-lg sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Decorative bottom */}
          <div className="h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
        </div>

        {/* Help text */}
        {/*  */}
      </div>
    </div>
  );
};

export default CompanyCreate;
