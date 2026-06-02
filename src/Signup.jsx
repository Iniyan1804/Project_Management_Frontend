import 'antd/dist/reset.css'
import { Button, Input, Form, Card, Typography ,message} from 'antd'
import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const { Title } = Typography

function Signup() {
    const navigate = useNavigate()

    async function onFinish(values) {
        try {
            const response =await axios.post(
                "https://project-management-backend-ao3o.onrender.com/employee/signup",
                values
            )

            if (response.data === "Signup successful") {
                message.success("Account created successfully")
                navigate("/login")
            } else {
                message.error(response.data)
            }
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
                    Sign Up
                </Title>

                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="Name"
                        name="name"
                        rules={[{ required: true, message: "Enter name" }]}
                    >
                        <Input placeholder="Enter name" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[{ required: true, message: "Enter email" }]}
                    >
                        <Input placeholder="Enter email" />
                    </Form.Item>

                    <Form.Item
    label="Password"
    name="password"
    rules={[
        {
            required: true,
            message: "Enter password"
        }
    ]}
>
    <Input.Password placeholder="Enter password" />
</Form.Item>

<Form.Item
    label="Confirm Password"
    name="confirmPassword"
    dependencies={['password']}
    rules={[
        {
            required: true,
            message: "Confirm your password"
        },
        ({ getFieldValue }) => ({
            validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                    return Promise.resolve()
                }
                return Promise.reject(
                    new Error("Passwords do not match")
                )
            }
        })
    ]}
>
    <Input.Password placeholder="Confirm password" />
</Form.Item>
                    <Button type="primary" htmlType="submit" block>
                        Sign Up
                    </Button>
                </Form>
            </Card>
        </div>
    )
}

export default Signup