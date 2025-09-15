"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar, Dropdown, MenuProps, Modal, Button } from "antd";
import { UserOutlined } from "@ant-design/icons";
import ProfileModal from "./ProfileModal";

export default function Header() {
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
      router.push("/login");
    }
  };

  const items: MenuProps["items"] = [
    {
      key: "profile",
      label: <span onClick={() => setProfileOpen(true)}>Profile</span>,
    },
    {
      key: "logout",
      label: <span onClick={handleLogout}>Logout</span>,
    },
  ];

  return (
    <>
      <header className="w-full bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-blue-600 text-white flex items-center justify-center rounded">
                <strong>LD</strong>
              </div>
              <div className="text-lg font-semibold">My Dashboard</div>
            </div>

            <div>
              <Dropdown
                menu={{ items }}
                placement="bottomRight"
                trigger={["click"]}
              >
                <div className="cursor-pointer flex items-center gap-2">
                  <Avatar icon={<UserOutlined />} />
                  <span className="hidden sm:inline-block">Account</span>
                </div>
              </Dropdown>
            </div>
          </div>
        </div>
      </header>

      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
