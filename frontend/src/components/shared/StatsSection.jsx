/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  Briefcase,
  Building2,
  Users,
  Trophy,
  TrendingUp,
  Star,
} from "lucide-react";

const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef();
  const isInView = useInView(countRef, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, end, duration]);

  return <span ref={countRef}>{count.toLocaleString()}</span>;
};

const StatsCard = ({
  title,
  count,
  icon: IconComponent,
  color = "blue",
  delay = 0,
}) => {
  const colorClasses = {
    blue: {
      gradient: "from-blue-500 via-blue-600 to-indigo-600",
      shadow: "shadow-blue-500/25",
      ring: "ring-blue-500/20",
    },
    green: {
      gradient: "from-green-500 via-emerald-600 to-teal-600",
      shadow: "shadow-green-500/25",
      ring: "ring-green-500/20",
    },
    purple: {
      gradient: "from-purple-500 via-violet-600 to-indigo-600",
      shadow: "shadow-purple-500/25",
      ring: "ring-purple-500/20",
    },
    orange: {
      gradient: "from-orange-500 via-amber-600 to-yellow-600",
      shadow: "shadow-orange-500/25",
      ring: "ring-orange-500/20",
    },
  };

  const currentColor = colorClasses[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.2 },
      }}
      className={`bg-gradient-to-br ${currentColor.gradient} text-white p-8 rounded-2xl ${currentColor.shadow} shadow-2xl ring-1 ${currentColor.ring} backdrop-blur-sm border border-white/10 relative overflow-hidden group cursor-pointer`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
      </div>

      {/* Floating Background Elements */}
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm border border-white/30">
            <IconComponent className="w-8 h-8 text-white" />
          </div>
          <div className="text-right">
            <TrendingUp className="w-6 h-6 text-white/70" />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-white/90 text-sm font-medium uppercase tracking-wider">
            {title}
          </p>
          <p className="text-4xl font-bold text-white tracking-tight">
            <Counter end={parseInt(count.replace(/[^0-9]/g, ""))} />
            {count.includes("+") && "+"}
            {count.includes("k") && "k"}
          </p>
        </div>

        {/* Progress Bar Animation */}
        <div className="mt-4 w-full bg-white/20 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 2, delay: delay + 0.5 }}
            className="h-full bg-white/50 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  );
};

const StatsSection = () => {
  const stats = [
    { title: "Active Jobs", count: "1250", icon: Briefcase, color: "blue" },
    { title: "Companies", count: "350+", icon: Building2, color: "green" },
    { title: "Job Seekers", count: "5k+", icon: Users, color: "purple" },
    { title: "Success Stories", count: "2100+", icon: Trophy, color: "orange" },
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="px-4 mx-auto max-w-7xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
              <Star className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="mb-4 text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Connecting talent with opportunity across the globe. Join thousands
            who have found their dream careers through our platform.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              count={stat.count}
              icon={stat.icon}
              color={stat.color}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">
                  Real-time job updates
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">
                  AI-powered matching
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 font-medium">
                  24/7 support available
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StatsSection;
