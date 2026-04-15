"use client";
import { getCounts } from "@/src/services/apiDefinition";
import { api } from "@/src/services/axiosInstance";
import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import { toast } from "react-toastify";
import ManageCertificatePage from "../manage-certificate";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

const CountCard = ({ title, count, color }: any) => (
  <div className="dashboard-card">
    {/* Title */}
    <div className="dashboard-card-title">
      <span
        className="dashboard-card-dot"
        style={{ backgroundColor: color }}
      ></span>
      {title}
    </div>

    {/* Count */}
    <div className="dashboard-card-number">
      <CountUp start={0} end={count} duration={2.5} separator="," delay={0} />
    </div>
  </div>
);

const DashboardPage = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = Cookies.get("wagagaiToken");
    if (!isAuthenticated) {
      router.replace("/");
    }
  }, []);

  const getDashboardCounts = async () => {
    try {
      setLoading(true);
      const response = await api.get<any>(getCounts);
      if (response?.success) {
        const data = response?.data;
        setData(data || null);

        setLoading(false);
      } else {
        toast.error(response?.message || "Something went wrong!!");
        setLoading(false);
      }
    } catch (err: any) {
      console.error("Error is:", err);
      toast.error(
        err?.response?.data?.message || "Failed to certificate counts."
      );
      setLoading(false);
    }
  };

  console.log(data);

  useEffect(() => {
    getDashboardCounts();
  }, []);

  return (
    <>
      <div className="dashboard-wrapper">
        <div className="dashboard-row">
          <div className="dashboard-col">
            <CountCard
              title="All Certificates"
              count={data?.all ? data?.all : 0}
              color="#D4A017"
            />
          </div>
          <div className="dashboard-col">
            <CountCard
              title="Active Certificate"
              count={data?.active ? data?.active : 0}
              color="#00BC00"
            />
          </div>
          <div className="dashboard-col">
            <CountCard
              title="Inactive Certificate"
              count={data?.inactive ? data?.inactive : 0}
              color="#FF6A6A"
            />
          </div>
        </div>
      </div>
      <ManageCertificatePage />
    </>
  );
};

export default DashboardPage;
