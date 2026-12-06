import React from "react";
import FeaturDoctorHeader from "./FeaturDoctorHeader";
import doctorCardData from "@/lib/data/doctorCard.json"
import DoctorCards from "@/components/features/doctors/DoctorCard";
const FeatureDcotor = async () => {
     const FeaturDoctordata = doctorCardData;
  return (
    <div className="flex flex-col gap-12">
      <FeaturDoctorHeader />
      <DoctorCards FeaturDoctordata={FeaturDoctordata}/>  
    </div>
  );
};

export default FeatureDcotor;
