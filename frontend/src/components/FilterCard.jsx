/* eslint-disable react/jsx-key */
import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { MapPin, Briefcase, DollarSign, Filter, X } from "lucide-react";
import { motion } from "framer-motion";

const filterData = [
  {
    filterType: "Location",
    icon: MapPin,
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    icon: Briefcase,
    array: ["Frontend Developer", "Backend Developer", "FullStack Developer"],
  },
  {
    filterType: "Salary",
    icon: DollarSign,
    array: ["0-40k", "42-1lakh", "1lakh to 5lakh"],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  const clearFilters = () => {
    setSelectedValue("");
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue, dispatch]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Filter className="w-6 h-6" />
            <h1 className="text-xl font-bold">Filter Jobs</h1>
          </div>
          {selectedValue && (
            <button
              onClick={clearFilters}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
              title="Clear filters"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        {selectedValue && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 px-3 py-2 bg-white/20 rounded-lg"
          >
            <span className="text-sm">Active filter: {selectedValue}</span>
          </motion.div>
        )}
      </div>

      {/* Filter Content */}
      <div className="p-6">
        <RadioGroup value={selectedValue} onValueChange={changeHandler}>
          {filterData.map((data, index) => {
            const IconComponent = data.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="mb-6 last:mb-0"
              >
                <div className="flex items-center space-x-2 mb-4 pb-2 border-b border-gray-200">
                  <IconComponent className="w-5 h-5 text-blue-600" />
                  <h2 className="text-lg font-semibold text-gray-800">
                    {data.filterType}
                  </h2>
                </div>

                <div className="space-y-3">
                  {data.array.map((item, idx) => {
                    const itemId = `filter-${index}-${idx}`;
                    const isSelected = selectedValue === item;
                    return (
                      <motion.div
                        key={idx}
                        whileHover={{ x: 4 }}
                        className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                          isSelected
                            ? "bg-blue-50 border border-blue-200"
                            : "hover:bg-gray-50 border border-transparent"
                        }`}
                      >
                        <RadioGroupItem
                          value={item}
                          id={itemId}
                          className="border-2 border-gray-300 data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600"
                        />
                        <Label
                          htmlFor={itemId}
                          className={`cursor-pointer text-sm font-medium transition-colors duration-200 ${
                            isSelected
                              ? "text-blue-700"
                              : "text-gray-700 hover:text-gray-900"
                          }`}
                        >
                          {item}
                        </Label>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </RadioGroup>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Select a filter to refine your job search results
        </p>
      </div>
    </motion.div>
  );
};

export default FilterCard;
