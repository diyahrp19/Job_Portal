/* eslint-disable react/jsx-key */
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal, Calendar, Building2, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { COMPANY_API_END_POINT } from "@/utils/constant";

const CompaniesTable = () => {
  const { companies, searchCompanyByText } = useSelector((store) => store.company);
  const [filterCompany, setFilterCompany] = useState(companies);
  const navigate = useNavigate();

  // Delete company handler
  const handleDeleteCompany = async (companyId) => {
    if (!window.confirm("Are you sure you want to delete this company?")) return;
    try {
      await axios.delete(`${COMPANY_API_END_POINT}/delete/${companyId}`, { withCredentials: true });
      setFilterCompany((prev) => prev.filter((company) => company._id !== companyId));
    } catch (err) {
      alert("Failed to delete company");
    }
  };

  useEffect(() => {
    const filteredCompany =
      companies.length >= 0 &&
      companies.filter((company) => {
        if (!searchCompanyByText) return true;
        return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());
      });
    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByText]);

  if (!filterCompany || filterCompany.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="text-center">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            No Companies Found
          </h3>
          <p className="text-gray-500 mb-6">
            Start by creating your first company to get started.
          </p>
          <button
            onClick={() => navigate("/admin/companies/create")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Create Company
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Desktop Table View */}
      <div className="hidden md:block">
        <Table>
          <TableCaption className="text-gray-600 mb-4">
            A list of your registered companies ({filterCompany.length} total)
          </TableCaption>
          <TableHeader>
            <TableRow className="border-gray-200 hover:bg-gray-50">
              <TableHead className="font-semibold text-gray-700">Logo</TableHead>
              <TableHead className="font-semibold text-gray-700">Company Name</TableHead>
              <TableHead className="font-semibold text-gray-700">Date Created</TableHead>
              <TableHead className="text-right font-semibold text-gray-700">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filterCompany.map((company) => (
              <TableRow
                key={company._id}
                className="border-gray-200 hover:bg-gray-50 transition-colors duration-200 group"
              >
                <TableCell className="py-4">
                  <Avatar className="w-12 h-12 ring-2 ring-gray-200 group-hover:ring-blue-300 transition-all duration-200">
                    <AvatarImage src={company.logo} className="object-cover" />
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {company.name?.charAt(0)?.toUpperCase()}
                      </span>
                    </div>
                  </Avatar>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
                      {company.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      {company.description || "No description available"}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {new Date(company.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right py-4">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 group-hover:bg-blue-50">
                        <MoreHorizontal className="w-5 h-5 text-gray-600 group-hover:text-blue-600" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-40 p-2 shadow-lg border border-gray-200">
                      <div
                        onClick={() => navigate(`/admin/companies/${company._id}`)}
                        className="flex items-center gap-2 cursor-pointer w-full p-2 hover:bg-blue-50 rounded-md transition-colors duration-200 text-gray-700 hover:text-blue-600"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span className="font-medium">Edit</span>
                      </div>
                      <div
                        onClick={() => handleDeleteCompany(company._id)}
                        className="flex items-center gap-2 cursor-pointer w-full p-2 hover:bg-red-50 rounded-md transition-colors duration-200 text-gray-700 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span className="font-medium">Delete</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {filterCompany.map((company) => (
          <div
            key={company._id}
            className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <Avatar className="w-12 h-12 ring-2 ring-gray-200">
                  <AvatarImage src={company.logo} className="object-cover" />
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {company.name?.charAt(0)?.toUpperCase()}
                    </span>
                  </div>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-gray-800">{company.name}</h3>
                  <p className="text-sm text-gray-500">
                    {company.description || "No description"}
                  </p>
                </div>
              </div>
              <Popover>
                <PopoverTrigger asChild>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                    <MoreHorizontal className="w-5 h-5 text-gray-600" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-40 p-2">
                  <div
                    onClick={() => navigate(`/admin/companies/${company._id}`)}
                    className="flex items-center gap-2 cursor-pointer w-full p-2 hover:bg-blue-50 rounded-md transition-colors duration-200"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Edit</span>
                  </div>
                  <div
                    onClick={() => handleDeleteCompany(company._id)}
                    className="flex items-center gap-2 cursor-pointer w-full p-2 hover:bg-red-50 rounded-md transition-colors duration-200 text-gray-700 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              <span>
                Created {new Date(company.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompaniesTable;
