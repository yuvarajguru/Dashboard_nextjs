"use client";


import { Card, Typography, Button } from "antd";
import { useRouter } from "next/navigation";

const { Title, Paragraph } = Typography;

export default function DashboardView() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    router.replace("/login");
  };

  return (

      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-3xl mx-auto">
          <Card>
            <div className="flex items-start justify-between gap-6">
              <div>
                <Title level={3}>Dashboard</Title>
                <Paragraph>Welcome to your dashboard. You're logged in.</Paragraph>
              </div>
              <div>
                <Button onClick={handleLogout}>Logout</Button>
              </div>
            </div>


          </Card>
        </div>
      </div>

  );
}
