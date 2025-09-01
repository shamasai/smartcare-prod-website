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
import { GetServicePackages } from "@/Network/Department";
import package_hero from "../../public/Banners/Package_banner.jpg";

export default function PackagesPage() {
  const [ServicePackagesData, setServicePackagesData] = useState();
  const fetchServicePackages = async () => {
    const response = await GetServicePackages();
    setServicePackagesData(response?.data);
  };
  useEffect(() => {
    fetchServicePackages();
  }, []);
  return (
    <div className="flex flex-col min-h-screen">
      <section className="w-full py-12 md:py-24 lg:py-32 relative min-h-[40vh] md:min-h-[70vh]">
        <Image
          src={package_hero || "/placeholder.svg"}
          alt="Smart Care Polyclinic Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/25"></div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-brand-blue/10 to-brand-blue/5">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {ServicePackagesData?.map((items) => (
              <Link href={`/packages/${items.id}`} key={items.id}>
                <div
                  className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all hover:border-brand-blue hover:shadow-sm
                
                `}
                >
                  <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-white shadow-sm mr-4">
                    <Image
                      src="/placeholder.svg?height=64&width=64"
                      alt={items.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-medium">{items?.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {items?.components?.length > 0
                        ? items.components.map((item, index) => (
                            <span key={index} className="me-4">
                              {item},
                            </span>
                          ))
                        : ""}
                    </p>

                    {items?.clinicPrice !== null && (
                      <div className="text-xs text-brand-blue mt-1">
                        Clinic Price: {items?.clinicPrice} AED
                      </div>
                    )}
                    {items?.homePrice !== null && (
                      <div className="text-xs text-brand-blue mt-1">
                        Home Price: {items?.homePrice} AED
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
