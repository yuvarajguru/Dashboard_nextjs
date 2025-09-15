
"use client";

import { useEffect, useState } from "react";
import { Modal, Descriptions, Spin, message } from "antd";

type User = {
  id?: number;
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  phone?: string;
  image?: string;
};

export default function ProfileModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!open) return;

    async function fetchProfile() {
      setLoading(true);
      try {
        if (typeof window === "undefined") return;

        const token = localStorage.getItem("auth_token");
        if (!token) {
          message.error("No token found. Please login again.");
          onClose();
          return;
        }

  
        const res = await fetch("https://dummyjson.com/user/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          
        });

        if (!res.ok) {
         
          const text = await res.text().catch(() => "");
          throw new Error(
            `Failed to fetch profile (status ${res.status}) ${text ? "- " + text : ""}`
          );
        }

        const data = await res.json();
        setUser(data);
      } catch (err: any) {
        console.error("Profile fetch error", err);
        message.error(err?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [open, onClose]);

  return (
    <Modal
      title="Profile"
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      {loading ? (
        <div className="flex justify-center py-8">
          <Spin />
        </div>
      ) : user ? (
        <div>
          <div className="flex items-center gap-4 mb-4">
            {user.image ? (
           
              <img src={user.image} alt="avatar" className="w-16 h-16 rounded-full" />
            ) : null}
            <div>
              <div className="text-lg font-semibold">{`${user.firstName ?? ""} ${user.lastName ?? ""}`}</div>
              <div className="text-sm text-gray-500">@{user.username}</div>
            </div>
          </div>

          <Descriptions column={1} bordered size="small">
            <Descriptions.Item label="Username">{user.username}</Descriptions.Item>
            <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
            <Descriptions.Item label="Phone">{user.phone}</Descriptions.Item>
            <Descriptions.Item label="Gender">{user.gender}</Descriptions.Item>
            <Descriptions.Item label="User ID">{user.id}</Descriptions.Item>
          </Descriptions>
        </div>
      ) : (
        <div>No profile data</div>
      )}
    </Modal>
  );
}
