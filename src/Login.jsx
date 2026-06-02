import 'antd/dist/reset.css'
import { Button, Input, Form, Card, Typography } from 'antd'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import ForgotPassword from './ForgotPassword'

const { Title } = Typography

function Login() {
    const [res, setRes] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        if (res === true) {
            navigate("/dashboard")
        }
    }, [res])

    async function onFinish(values) {
        try {
            const response = await axios.post(
                "https://project-management-backend-ao3o.onrender.com/employee/login",
                values
            )

            setRes(response.data)
            console.log(response.data)

        } catch (error) {
            console.log(error)
        }
    }
    function ForgotPassword(){
        navigate("/forgotPassword")
    }
    function Signup(){
        navigate("/signup")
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
            <Card
                style={{
                    width:400,
                    borderRadius: 12
                }}
            >
                <Title
                    level={2}
                    style={{ textAlign: "center" }}
                >
                    Login
                </Title>

                <Form
                    layout="vertical"
                    onFinish={onFinish}
                >
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            {
                                required: true,
                                message: "Please enter email"
                            }
                        ]}
                    >
                        <Input placeholder="Enter email" />
                    </Form.Item>

                    <Form.Item
                        label="Password"
                        name="password"
                        rules={[
                            {
                                required: true,
                                message: "Please enter password"
                            }
                        ]}
                    >
                        <Input.Password placeholder="Enter password" />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            block
                        >
                            Login
                        </Button>
                    </Form.Item>
                    <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  }}
>
  <a onClick={()=>{ForgotPassword()}} >Forgot Password?</a>
  <a onClick={()=>{Signup()}}>Sign Up</a>
</div>
                </Form>
            </Card>
        </div>
    )
}

export default Login