import React, { useCallback } from 'react';
import { Button, Form, Input } from 'antd';
import { LoginDto } from '../../types/auth.ts';
import { authStore } from '../../stores/auth-store.ts';

const Login = () => {
  const handleSubmit = useCallback((dto: LoginDto) => {
    authStore.login(dto);
  }, []);

  return (
    <div className="p-3">
      <div className="mb-2">
        Enter the credentials
      </div>
      <Form onFinish={handleSubmit}>
        <Form.Item
          label="Username"
          name="username"
          rules={[
            {
              required: true,
              message: 'Please input your username!',
            },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            {
              required: true,
              message: 'Please input your password!',
            },
          ]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Login
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Login;
