"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, Form, Input, Button, Typography, message, Spin } from "antd";
import axios from "axios";

const { Title } = Typography;

type LoginFormValues = {
  username: string;
  password: string;
};

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // axios.post('https://dummyjson.com/auth/login', {
  //     // username: 'emilys',
  //     //   password: 'emilyspass',
  //     username: values.username,
  //     password: values.password
  // }, {
  //   headers: { 'Content-Type': 'application/json' }
  // })
  // .then(resp => console.log("response",resp.data))
  // .catch(err => {
  //   if (err.response) {
  //     console.error('status', err.response.status, err.response.data);
  //   } else {
  //     console.error(err.message);
  //   }
  // });

  //     // setError('');
  //     // console.log("values",values);
  //     // const res = await fetch('https://dummyjson.com/auth/login', {
  //     //   method: 'POST',
  //     //   headers: { 'Content-Type': 'application/json' },
  //     //   body: JSON.stringify({
  //     //       username: values.username,
  //     //       password: values.password,
  //     //     }),
  //     // });
  //     // console.log("response",res);

  //     // if (res.token) {
  //     //     // Save token (and optionally user info)
  //     //     localStorage.setItem("auth_token", data.token);
  //     //     localStorage.setItem("auth_user", JSON.stringify(data)); // optional

  //     //     message.success("Logged in successfully");
  //     //     // Redirect to dashboard
  //     //     router.push("/dashboard")
  //     //  } else {
  //     //   const data = await res.json().catch(()=>({message: 'Login failed'}));
  //     //   setError(data.message || 'Login failed');
  //     // }
  //   }

  async function canLogin(values: any) {
    console.log(values);
    const res = await axios.get("https://dummyjson.com/users", {
      params: { limit: 0 },
    });
    // limit=0 returns all users per docs; adjust if large result
    const users: any[] = res.data.users || [];
    return users.some((u) => u.username === values);
  }

  async function handleSubmit(values: LoginFormValues) {
    setLoading(true);
    const exists = await canLogin(values.username);
    if (!exists) {
      console.warn(
        "Username not found in DummyJSON dataset — login will fail."
      );
      return;
    }

    const resp: any = await axios.post(
      "https://dummyjson.com/auth/login",
      {
        username: values.username,
        password: values.password,
      },
      { headers: { "Content-Type": "application/json" } }
    );
    console.log(resp.data.accessToken);
    if (resp?.data?.accessToken) {
      localStorage.setItem("auth_token", resp.data.accessToken);
      localStorage.setItem("auth_user", JSON.stringify(resp));

      message.success("Logged in successfully");
      setLoading(false);

      router.push("/dashboard");
    } else {
      throw new Error("No token returned from authentication API");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md">
        <div className="mb-6 text-center">
          <Title level={3} className="!mb-0">
            Sign in
          </Title>
        </div>

        <Form name="login" layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: "Please enter your username" }]}
          >
            <Input placeholder="e.g. kminchelle" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password placeholder="your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Login
              {loading && (
                <div className="flex justify-center py-8">
                  <Spin />
                </div>
              )}
            </Button>
          </Form.Item>
        </Form>

        <div className="text-xs text-gray-500">
          <p>
            Example:
            <br />
            <strong>username:</strong> emilys,oliviaw,alexanderj
            <br />
            <strong>password:</strong> emilyspass,oliviawpass,alexanderjpass
          </p>
        </div>
      </Card>
    </div>
  );
}
