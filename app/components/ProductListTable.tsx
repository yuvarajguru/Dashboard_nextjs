"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Table, Input, Space, Button, Popconfirm, message } from "antd";
import axios from "axios";
import { useRouter } from "next/navigation";
import { SearchOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

type Product = {
  id: number;
  title: string;
  description?: string;
  price: number;
  rating?: number;
  category?: string;
  brand?: string;
  thumbnail?: string;
  discountPercentage?: number;
  stock?: number;
  tags?: string[]; // optional
  meta?: { updatedAt?: string };
};

type ApiResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export default function ProductListTable() {
  const router = useRouter();

  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);
  const [current, setCurrent] = useState<number>(1);
  const [search, setSearch] = useState<string>("");

  const fetchProducts = async (page = 1, limit = 10, q = "") => {
    setLoading(true);
    try {
      const skip = (page - 1) * limit;
      const url = q
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(
            q
          )}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      const resp = await axios.get<ApiResponse>(url);
      setData(resp.data.products ?? []);
      setTotal(resp.data.total ?? resp.data.products?.length ?? 0);
    } catch (err: any) {
      console.error("Failed to fetch products", err);
      message.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(current, pageSize, search);
  }, [current, pageSize, search]);

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`https://dummyjson.com/products/${id}`);
      message.success("Deleted");

      setData((prev) => prev.filter((p) => p.id !== id));
      setTotal((t) => Math.max(0, t - 1));
    } catch (err) {
      console.error(err);
      message.error("Failed to delete");
    }
  };

  const columns: ColumnsType<Product> = useMemo(
    () => [
      {
        title: "Title",
        dataIndex: "title",
        key: "title",
        render: (text: string, record) => (
          <a onClick={() => router.push(`/products/${record.id}`)}>{text}</a>
        ),
      },
      {
        title: "Brand",
        dataIndex: "brand",
        key: "brand",
      },
      {
        title: "Category",
        dataIndex: "category",
        key: "category",
      },
      {
        title: "Price",
        dataIndex: "price",
        key: "price",
        render: (p: number, r) => {
          if (r.discountPercentage) {
            const discounted = (p * (100 - r.discountPercentage)) / 100;
            return (
              <span>
                <span className="line-through mr-2">${p}</span>
                <span className="font-semibold">${discounted.toFixed(2)}</span>
              </span>
            );
          }
          return `$${p}`;
        },
      },
      {
        title: "Rating",
        dataIndex: "rating",
        key: "rating",
      },
      {
        title: "Tags",
        dataIndex: "tags",
        key: "tags",
        render: (tags: string[] | undefined) => (tags ? tags.join(", ") : "-"),
      },
      {
        title: "Updated",
        dataIndex: ["meta", "updatedAt"],
        key: "updatedAt",
        render: (v) => v ?? "-",
      },
      {
        title: "Actions",
        key: "actions",
        render: (_: any, record: Product) => (
          <Space>
            <Button
              size="small"
              onClick={() => router.push(`/products/${record.id}`)}
            >
              View
            </Button>
            <Popconfirm
              title="Delete product?"
              onConfirm={() => handleDelete(record.id)}
              okText="Yes"
              cancelText="No"
            >
              <Button danger size="small">
                Delete
              </Button>
            </Popconfirm>
          </Space>
        ),
      },
    ],
    [router]
  );

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex items-center justify-between mb-4">
        <Input
          placeholder="Search by title..."
          allowClear
          prefix={<SearchOutlined />}
          style={{ width: 320 }}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrent(1);
          }}
          onPressEnter={() => fetchProducts(1, pageSize, search)}
        />
        <div>
          <Button
            onClick={() => {
              setSearch("");
              setCurrent(1);
            }}
          >
            Reset
          </Button>
        </div>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          current,
          pageSize,
          total,
          onChange: (page, size) => {
            setCurrent(page);
            setPageSize(size ?? pageSize);
          },
        }}
      />
    </div>
  );
}
