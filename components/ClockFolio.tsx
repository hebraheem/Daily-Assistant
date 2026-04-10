import React from "react";
import { Clock } from "lucide-react";

const ClockFolio = ({
  classname = "w-10 h-10 bg-linear-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center",
}: {
  classname?: string;
}) => {
  return (
    <div className={` ${classname}`}>
      <Clock className="w-6 h-6 text-white" />
    </div>
  );
};
export default ClockFolio;
