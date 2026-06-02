import 'antd/dist/reset.css'
import { Button, Input, Form, Card, Typography } from 'antd'
import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const { Title } = Typography

function ForgotPassword() {
    const navigate = useNavigate()

    async function onFinish(values) {
        try {
            await axios.post(
                "https://project-management-backend-ao3o.onrender.com/employee/forgotPassword",
                values
            )

            alert("Password reset link sent")
            navigate("/login")

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div
            style={{
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#f5f5f5"
            }}
        >
            <Card style={{ width: 400, borderRadius: 12 }}>
                <Title level={2} style={{ textAlign: "center" }}>
                    Forgot Password
                </Title>

                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: "Enter email" }]}
                    >
                        <Input placeholder="Enter email" />
                    </Form.Item>

                    <Button type="primary" htmlType="submit" block>
                        Send Reset Link
                    </Button>
                </Form>
            </Card>
        </div>
    )
}

export default ForgotPassword