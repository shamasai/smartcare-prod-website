"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, XCircle } from "lucide-react";
import { GetServicePackagesById, GetServices } from "@/Network/Department";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ServicePackageDetail({ params }) {
  const router = useRouter();
  const [departmentsDetail, setDepartmentsDetail] = useState(null);
  const [ServicesData, setServicesData] = useState(null);
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });

  const fetchDetparmentDetail = async () => {
    const id = decodeURIComponent(params.id || "");
    const response = await GetServicePackagesById(id);
    setDepartmentsDetail(response?.data);
  };

  const fetchServicesData = async () => {
    const response = await GetServices();
    setServicesData(response);
  };

  useEffect(() => {
    fetchDetparmentDetail();
    fetchServicesData();
  }, []);

  console.log(ServicesData);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12">
        <div className="container ">
          <Card>
            <CardContent className="pt-6 px-0">
              <h2 className="text-2xl font-bold mb-4 px-4 md:px-6">
                Service Package Details
              </h2>
              {ServicesData ? (
                <div
                  className="overflow-x-auto"
                  style={{
                    paddingLeft: "0",
                    paddingRight: "0",
                  }}
                >
                  <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-white uppercase bg-[#3da2dae6]">
                      <tr>
                        <th scope="col" className="px-6 py-3">
                          Service
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Description
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Stay Essentially Smart
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Stay Totally Smart
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Stay Exceptionally Smart
                        </th>
                        <th scope="col" className="px-6 py-3">
                          Travel Smart
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(() => {
                        // Sort ServicesData to put Price row first
                        const sortedServices = [...ServicesData].sort(
                          (a, b) => {
                            if (a.name === "Price") return -1;
                            if (b.name === "Price") return 1;
                            return 0;
                          }
                        );

                        return sortedServices.map((service) => (
                          <tr
                            key={service.service_id}
                            className={`bg-white border-b`}
                          >
                            <td
                              className={`px-6 py-4  text-gray-900 ${
                                service.name === "Price" ? "font-bold" : "font-medium"
                              }`}
                            >
                              {service.name}
                            </td>
                            <td className="px-6 py-4">
                              {service.description || "-"}
                            </td>
                            <td className="px-6 py-4">
                              {service.stayEssentiallySmart_available ? (
                                <span className="flex items-center">
                                  <CheckCircle2
                                    className={`h-5 w-5 text-green-500 mr-2 ${
                                      service.name === "Price"
                                        ? "hidden"
                                        : "visible"
                                    }`}
                                  />
                                  {service.stayEssentiallySmart_notes ||
                                    "Included"}
                                </span>
                              ) : (
                                <XCircle className="h-5 w-5 text-red-500" />
                              )}
                            </td>
                            <td className="px-6 py-4">
                              {service.stayTotallySmart_available ? (
                                <span className="flex items-center">
                                  <CheckCircle2
                                    className={`h-5 w-5 text-green-500 mr-2 ${
                                      service.name === "Price"
                                        ? "hidden"
                                        : "visible"
                                    }`}
                                  />
                                  {service.stayTotallySmart_notes || "Included"}
                                </span>
                              ) : (
                                <XCircle className="h-5 w-5 text-red-500" />
                              )}
                            </td>
                            <td className="px-6 py-4">
                              {service.stayExceptionallySmart_available ? (
                                <span className="flex items-center">
                                  <CheckCircle2
                                    className={`h-5 w-5 text-green-500 mr-2 ${
                                      service.name === "Price"
                                        ? "hidden"
                                        : "visible"
                                    }`}
                                  />
                                  {service.stayExceptionallySmart_notes ||
                                    "Included"}
                                </span>
                              ) : (
                                <XCircle className="h-5 w-5 text-red-500" />
                              )}
                            </td>
                            <td className="px-6 py-4">
                              {service.travelSmart_available ? (
                                <span className="flex items-center">
                                  <CheckCircle2
                                    className={`h-5 w-5 text-green-500 mr-2 ${
                                      service.name === "Price"
                                        ? "hidden"
                                        : "visible"
                                    }`}
                                  />
                                  {service.travelSmart_notes || "Included"}
                                </span>
                              ) : (
                                <XCircle className="h-5 w-5 text-red-500" />
                              )}
                            </td>
                          </tr>
                        ));
                      })()}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>Loading services...</p>
              )}
            </CardContent>
          </Card>
        </div>
        {/* <div className="mt-10 container flex justify-end">
          <Link
            href="/appointments/book"
            aria-label="Book an appointment now"
            className="w-[200px]"
          >
            <Button
              className="w-[200px] bg-brand-blue hover:bg-brand-blue/90 text-white"
              size="lg"
            >
              Book Now
            </Button>
          </Link>
        </div> */}
      </section>
    </div>
  );
}
