import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import {
  Layout,
  Menu,
  Card,
  Table,
  Select,
  Button,
  message
} from 'antd'
import { LogoutOutlined } from '@ant-design/icons'

const { Sider, Content } = Layout

function Team() {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [roles, setRoles] = useState({})

  useEffect(() => {
    fetchEmployees()
  }, [])

  function handleMenuClick({ key }) {
    if (key === '1') navigate('/dashboard')
    if (key === '2') navigate('/projects')
    if (key === '3') navigate('/tasks')
    if (key === '4') navigate('/team')
      if (key === '5') {
        localStorage.removeItem("token")
        message.success("Logged out successfully")
        navigate('/login')
      }
  }

  async function fetchEmployees() {
    try {
      const response = await axios.get(
        "https://project-management-backend-ao3o.onrender.com/employee/users"
      )

      setEmployees(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  function handleRoleChange(id, value) {
    setRoles({
      ...roles,
      [id]: value
    })
  }

  async function saveRole(id) {
    try {
      await axios.put(
        `https://project-management-backend-ao3o.onrender.com/employee/user/${id}?role=${roles[id]}`
      )

      message.success("Role Updated")
      fetchEmployees()

    } catch (error) {
      message.error("Update failed")
    }
  }

  const columns = [
    {
      title: "Employee",
      dataIndex: "name"
    },
    {
      title: "Role",
      render: (_, record) => (
        <Select
          style={{ width: 220 }}
          value={roles[record.id] || record.role}
          onChange={(value) =>
            handleRoleChange(record.id, value)
          }
          options={[
            {
              label: "Frontend Developer",
              value: "Frontend Developer"
            },
            {
              label: "Backend Developer",
              value: "Backend Developer"
            },
            {
              label: "Full Stack Developer",
              value: "Full Stack Developer"
            },
            {
              label: "Tester",
              value: "Tester"
            }
          ]}
        />
      )
    },
    {
      title: "Action",
      render: (_, record) => (
        <Button
          type="primary"
          onClick={() => saveRole(record.id)}
        >
          Save
        </Button>
      )
    }
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>

      <Sider theme="dark">

        <div
          style={{
            color: "white",
            textAlign: "center",
            padding: "20px",
            fontSize: "22px",
            fontWeight: "bold"
          }}
        >
          Project App
        </div>

        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['4']}
          onClick={handleMenuClick}
          items={[
            { key: '1', label: 'Dashboard' },
            { key: '2', label: 'Projects' },
            { key: '3', label: 'Tasks' },
            { key: '4', label: 'Team' },
            {
              key: '5',
              label: 'Logout',
              icon: <LogoutOutlined />
            }
          ]}
        />

      </Sider>

      <Content style={{ padding: "20px" }}>

        <Card title="Team Management">
          <Table
            columns={columns}
            dataSource={employees}
            rowKey="id"
          />
        </Card>

      </Content>

    </Layout>
  )
}

export default Team