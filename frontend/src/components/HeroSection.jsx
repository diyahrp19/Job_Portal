import { Button } from "./ui/button";
import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div className="relative min-h-[600px] bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute bg-blue-200 rounded-full top-20 left-10 w-72 h-72 mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bg-purple-200 rounded-full top-20 right-10 w-72 h-72 mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bg-indigo-200 rounded-full -bottom-8 left-20 w-72 h-72 mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Animated heading */}
          <div className="mb-8 space-y-4">
            <h1 className="text-5xl font-bold leading-tight text-gray-800 md:text-6xl">
              Search, Apply & <br />
              Get Your{" "}
              <span className="relative inline-block">
                <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
                  Dream Jobs
                </span>
                <div className="absolute left-0 w-full h-1 transform scale-x-0 rounded-full -bottom-2 bg-gradient-to-r from-blue-600 to-purple-600 animate-scale-in"></div>
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl leading-relaxed text-gray-600">
              Connect with top companies and discover opportunities that match
              your skills and passion
            </p>
          </div>

          {/* Enhanced search bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative flex items-center overflow-hidden transition-all duration-300 bg-white border-2 border-gray-200 shadow-2xl rounded-2xl hover:border-blue-300 focus-within:border-blue-500 focus-within:shadow-blue-100">
              <div className="flex items-center flex-1 gap-3 pl-6">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for jobs, companies, or skills..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full py-4 text-lg text-gray-700 placeholder-gray-400 border-none outline-none"
                  onKeyPress={(e) => e.key === "Enter" && searchJobHandler()}
                />
              </div>
              <Button
                onClick={searchJobHandler}
                className="flex items-center gap-2 px-8 py-3 m-2 text-white transition-all duration-200 transform shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl hover:shadow-xl hover:scale-105"
              >
                <Search className="w-5 h-5" />
                Search Jobs
              </Button>
            </div>
          </div>

          {/* Stats section */}
          {/* <div className="grid max-w-3xl grid-cols-1 gap-8 mx-auto md:grid-cols-3">
            <div className="p-6 text-center transition-all duration-300 transform shadow-lg bg-white/70 backdrop-blur-sm rounded-xl hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-blue-100 rounded-lg">
                <Briefcase className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-1 text-2xl font-bold text-gray-800">10,000+</h3>
              <p className="text-gray-600">Active Jobs</p>
            </div>

            <div className="p-6 text-center transition-all duration-300 transform shadow-lg bg-white/70 backdrop-blur-sm rounded-xl hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-1 text-2xl font-bold text-gray-800">5,000+</h3>
              <p className="text-gray-600">Companies</p>
            </div>

            <div className="p-6 text-center transition-all duration-300 transform shadow-lg bg-white/70 backdrop-blur-sm rounded-xl hover:shadow-xl hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-1 text-2xl font-bold text-gray-800">95%</h3>
              <p className="text-gray-600">Success Rate</p>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
