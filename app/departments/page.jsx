"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Microscope,
  ChevronRight,
  Users,
} from "lucide-react";
import { GetDepartments } from "@/Network/Department";
import department_hero from "../../public/Banners/Departments.jpg";
import supabase from "../../SupabaseConfig";

export default function DepartmentsPage() {
  const [departmentsData, setDepartmentsData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  // const fetchDepartments = async () => {
  //   setIsLoading(true);
  //   const response = await GetDepartments();
  //   setDepartmentsData(response?.data);
  //   setIsLoading(false);
  // };
  const fetchDepartments = async () => {
    const { data, error } = await supabase
      .from("departments")
      .select("*")
      .eq("status", "Active")
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setDepartmentsData(data || []);
  };
  useEffect(() => {
    fetchDepartments();
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 relative min-h-[40vh] md:min-h-[70vh]">
        <Image
          src={department_hero}
          alt="Smart Care Polyclinic Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/25"></div>
      </section>

      {isLoading ? (
        <div>Loading...</div> // Replace with a skeleton loader
      ) : (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-brand-blue/10 to-brand-blue/5">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {departmentsData?.map((department) => (
                <div
                  key={department.id}
                  className="group relative bg-white overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  {/* <div className="absolute inset-0 z-10"></div> */}
                  <div className="relative h-[200px] w-full">
                    <Image
                      src={
                        department.cover_img === null ||
                        department.cover_img === ""
                          ? "/placeholder.svg"
                          : `${department.cover_img}`
                      }
                      alt={department.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    {/* {department.comingSoon && (
                    <div className="absolute top-4 left-4 z-20 bg-brand-red text-white text-xs font-bold px-2 py-1 rounded">
                      {department.comingSoonText || "Coming Soon"}
                    </div>
                  )} */}
                  </div>
                  {/* <div className="absolute top-4 right-4 z-20">
                  <div className="rounded-full bg-white p-3 shadow-md">
                    {department.icon || (
                      <Stethoscope className="h-8 w-8 text-brand-red" />
                    )}
                  </div>
                </div> */}
                  <div className="bg-white p-6 relative z-20">
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-blue transition-colors">
                      {department.name}
                    </h3>
                    <p className="text-muted-foreground group-hover:text-gray-700 transition-colors">
                      {department?.short_desc?.length > 175
                        ? `${department.short_desc.slice(0, 175)}...`
                        : department.short_desc}
                    </p>
                    <div className="mt-6 pt-4 border-t border-gray-100 group-hover:border-brand-blue/20 transition-colors">
                      <Link
                        href={`/departments/${department.name}`}
                        className="inline-flex items-center text-brand-blue font-medium group-hover:text-brand-red transition-colors"
                      >
                        Learn More <ChevronRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
