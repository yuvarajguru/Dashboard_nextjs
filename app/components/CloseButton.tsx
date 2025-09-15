"use client";
import { useRouter } from "next/navigation";
import { Button } from "antd";

export default function CloseButton() {
  const router = useRouter();
  return (
    <Button onClick={() => router.push("/products")}>
      Close
    </Button>
    
  );
}
