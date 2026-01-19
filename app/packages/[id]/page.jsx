"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, XCircle } from "lucide-react";
import { GetServicePackagesById, GetServices } from "@/Network/Department";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import healthPackageOne from "../../../public/healthPackageOne.jpg";
import healthPackageTwo from "../../../public/healthPackageTwo.png";
import healthPackageThree from "../../../public/healthPackageThree.png";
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
    <>
      <div className="container">
        <h2 className="section-title">Health Packages</h2>
        <div className="packages-grid">
          {/* <!-- NOTE: REPLACE IMGUR WITH OUR ASSET DIRECTION --> */}
          <div className="card">
            <div className="image-container">
              <Image
                src={healthPackageOne}
                alt="Smart Essential Health package"
              />
              <div className="price-overlay">179 AED</div>
            </div>
            <div className="health-content">
              <h3>Smart Essential Health</h3>
              <ul className="feature-list-simple">
                <li>59 Parameters</li>
                <li>General Consultation</li>
                <li>Complete Blood Count</li>
                <li>Lipid Profile</li>
                <li>Liver Function Test</li>
                <li>Renal Function Test</li>
              </ul>
            </div>
            <div className="book-btn-container">
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Smart Essential Health"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card">
            <div className="image-container">
              <Image src={healthPackageTwo} alt="Smart Total Health package" />
              <div className="price-overlay">249 AED</div>
            </div>
            <div className="health-content">
              <h3>Smart Total Health</h3>
              <ul className="feature-list-simple">
                <li>67 Tests included</li>
                <li>Vitamin Screening</li>
                <li>Iron Deficiency Profile</li>
                <li>Diabetes Screening</li>
                <li>Thyroid Profile</li>
              </ul>
            </div>
            <div className="book-btn-container">
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Smart Total Health"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card">
            <div className="image-container">
              {/* <img
                src="https://i.imgur.com/Ql3aHhQ.jpeg"
                alt="Smart Extra Health package"
              /> */}
              <Image
                src={healthPackageThree}
                alt="Smart Extra Health package"
              />
              <div className="price-overlay">339 AED</div>
            </div>
            <div className="health-content">
              <h3>Smart Extra Health</h3>
              <ul className="feature-list-simple">
                <li>79 Tests included</li>
                <li>Advanced Cardiac Risk</li>
                <li>Hormonal Profile</li>
                <li>Electrolytes</li>
                <li>Urine Analysis</li>
              </ul>
            </div>
            <div className="book-btn-container">
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Smart Extra Health"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
        <h2 className="section-title">Lab Packages</h2>
        <div className="packages-grid">
          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Fatigue Panel</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Identify nutritional and metabolic causes of chronic tiredness and
              fatigue.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Vitamin B12</div>
              <div className="test-item">Vitamin D</div>
              <div className="test-item">Ferritin</div>
              <div className="test-item">Magnesium</div>
              <div className="test-item">Iron</div>
              <div className="test-item">HbA1c</div>
              <div className="test-item">TIBC</div>
              <div className="test-item">TSH</div>
            </div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Fatigue Panel"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Diabetic Panel</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Assess blood sugar regulation and monitor diabetes risk factors
              effectively.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Lipid Panel</div>
              <div className="test-item">Urinalysis</div>
              <div className="test-item">Glucose</div>
              <div className="test-item">HbA1c</div>
              <div className="test-item">CBC (Complete Blood Count)</div>
            </div>
            <div style={{ flexGrow: 1 }}></div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Diabetic Panel"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Hair Loss Panel</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Investigate deficiencies and hormonal imbalances affecting hair
              health.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Vitamin D</div>
              <div className="test-item">Vitamin B12</div>
              <div className="test-item">Ferritin</div>
              <div className="test-item">Iron</div>
              <div className="test-item">Zinc</div>
              <div className="test-item">Testosterone</div>
              <div className="test-item">Thyroid Profile</div>
            </div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Hair Loss Panel"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Well Man Panel</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Comprehensive health assessment tailored for men's general
              wellness.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Consultation</div>
              <div className="test-item">Lipid Panel</div>
              <div className="test-item">Vitamin D</div>
              <div className="test-item">PSA (Prostate)</div>
              <div className="test-item">Testosterone</div>
              <div className="test-item">Uric Acid</div>
              <div className="test-item">HbA1c</div>
            </div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Well Man Panel"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Well Woman Panel</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Comprehensive health assessment tailored for women's specific
              needs.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Consultation</div>
              <div className="test-item">Vitamin C</div>
              <div className="test-item">Vitamin D</div>
              <div className="test-item">Ferritin</div>
              <div className="test-item">Iron</div>
              <div className="test-item">TSH</div>
              <div className="test-item">Pap Smear</div>
            </div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Well Woman Panel"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Essential Vitamins</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Check levels of key vitamins vital for immunity and energy.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Vitamin D</div>
              <div className="test-item">Vitamin B12</div>
              <div className="test-item">CBC (Complete Blood Count)</div>
            </div>
            <div style={{ flexGrow: 1 }}></div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Essential Vitamins"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Obstetrics Panel</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Essential screening to monitor maternal and fetal health during
              pregnancy.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">CBC &amp; Blood</div>
              <div className="test-item">HBsAg</div>
              <div className="test-item">HIV 1/2</div>
              <div className="test-item">Rubella</div>
              <div className="test-item">Coombs Test</div>
              <div className="test-item">Syphilis Test</div>
              <div className="test-item">Urinalysis</div>
            </div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Obstetrics Panel"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Stress Burnout</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Evaluate the body's physiological response to chronic stress.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Cortisol</div>
              <div className="test-item">Vitamin B12</div>
              <div className="test-item">HbA1c</div>
              <div className="test-item">Magnesium</div>
              <div className="test-item">Thyroid Profile (T3, T4, TSH)</div>
              <div className="test-item">CBC</div>
            </div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Stress Burnout"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="card lab-card">
            <div className="lab-card-header">
              <h3 className="lab-title">Cardiac Panel</h3>
              <span className="price-badge">100 AED</span>
            </div>
            <p className="lab-description">
              Analyze heart health and risk factors for cardiovascular disease.
            </p>
            <div className="lab-tests-grid">
              <div className="test-item">Lipid Panel</div>
              <div className="test-item">LFT &amp; Renal</div>
              <div className="test-item">HbA1c</div>
              <div className="test-item">Magnesium</div>
              <div className="test-item">ECG</div>
              <div className="test-item">ESR &amp; hs-CRP</div>
              <div className="test-item">CBC</div>
            </div>
            <div className="book-btn-container" style={{ margin: "0 -25px" }}>
              <a
                href="/appointments/book"
                className="book-btn"
                rel="noopener"
                aria-label="Book Cardiac Panel"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
