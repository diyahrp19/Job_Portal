/* eslint-disable react/jsx-key */
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import {
  Code,
  Database,
  BarChart3,
  Palette,
  MonitorSpeaker,
} from "lucide-react";

const category = [
  { name: "Frontend Developer", icon: Code },
  { name: "Backend Developer", icon: Database },
  { name: "Data Science", icon: BarChart3 },
  { name: "Graphic Designer", icon: Palette },
  { name: "FullStack Developer", icon: MonitorSpeaker },
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  // Only set search query, do not navigate
  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
  };

  return (
    <div className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Explore Job Categories
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover opportunities across various tech domains and find your
            perfect role
          </p>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent className="-ml-2 md:-ml-4">
            {category.map((cat, index) => {
              const IconComponent = cat.icon;
              return (
                <CarouselItem
                  key={index}
                  className="pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <div className="p-1">
                    <Button
                      onClick={() => searchJobHandler(cat.name)}
                      variant="outline"
                      className="w-full h-24 rounded-2xl border-2 border-gray-200 bg-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 hover:text-white hover:border-transparent transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <IconComponent className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors duration-300" />
                        <span className="text-sm font-medium text-center leading-tight">
                          {cat.name}
                        </span>
                      </div>
                    </Button>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg border-gray-200 hover:bg-white/90 hover:text-blue-600" />
          <CarouselNext className="right-2 bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg border-gray-200 hover:bg-white/90 hover:text-blue-600" />
        </Carousel>
      </div>
    </div>
  );
};

export default CategoryCarousel;
