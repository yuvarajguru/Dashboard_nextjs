"use client";

import React from "react";
import { Layout } from "antd";
import Header from "./Header";
import Sidebar from "./Sidebar";


const { Content } = Layout;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout>
      <Sidebar />
      <Layout style={{ minHeight: "100vh" }}>
        <Header />
        <Content style={{ margin: "24px 16px 0" }}>
          <div className="p-6 bg-gray-50 min-h-[80vh]">{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
}
