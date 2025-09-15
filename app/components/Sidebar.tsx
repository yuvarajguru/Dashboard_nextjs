"use client";

import { useState, useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Layout, Menu, Button } from "antd";
import {
  AppstoreOutlined,
  UnorderedListOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname(); 
  const [collapsed, setCollapsed] = useState(false);

  // derive selected key from pathname
  const selectedKey = useMemo(() => {
    if (!pathname) return "/product-boards";
    if (pathname.startsWith("/product-boards")) return "/product-boards";
    if (pathname.startsWith("/products")) return "/products";
    return "/";
  }, [pathname]);

  const items = [
    {
      key: "/product-boards",
      icon: <AppstoreOutlined />,
      label: "Product Boards",
      onClick: () => router.push("/product-boards"),
    },
    {
      key: "/products",
      icon: <UnorderedListOutlined />,
      label: "Product List",
      onClick: () => router.push("/products"),
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null}
      width={240}
      className="h-auto sticky top-0"
    >
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-2">
          {!collapsed ? (
            <div className="text-white font-bold">My Dashboard</div>
          ) : (
            <div className="text-white">MD</div>
          )}
        </div>

        <Button
          type="text"
          onClick={() => setCollapsed((c) => !c)}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        />
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedKey]}
        items={items.map((it) => ({
          key: it.key,
          icon: it.icon,
          label: it.label,
        }))}
        onClick={({ key }) => {
          router.push(String(key));
        }}
      />
    </Sider>
  );
}
