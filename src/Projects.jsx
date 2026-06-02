import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import {
  Layout,
  Menu,
  Card,
  Button,
  Table,
  Input,
  Form,
  message,
  DatePicker,
  Tag
} from 'antd'
import { LogoutOutlined } from '@ant-design/icons'

const { Sider, Content } = Layout

function Projects() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState([])
  const [form] = Form.useForm()

  useEffect(() => {
    fetchProjects()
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

  async function fetchProjects() {
    try {
      const response = await axios.get(
        "https://project-management-backend-ao3o.onrender.com/employee/projects"
      )
      setProjects(response.data)
    } catch (error) {
      message.error("Failed to fetch projects")
    }
  }

  async function createProject(values) {
    try {
      const response = await axios.post(
        "https://project-management-backend-ao3o.onrender.com/employee/project",
        {
          projectName: values.projectName,
          description: values.description,
          status: "ACTIVE",
          endDate: values.endDate
            ? values.endDate.format("YYYY-MM-DD")
            : null
        }
      )

      message.success(response.data)
      fetchProjects()
      form.resetFields()

    } catch (error) {
      message.error("Project creation failed")
    }
  }

  const columns = [
    {
      title: "Project Name",
      dataIndex: "projectName"
    },
    {
      title: "Status",
      render: (_, record) => (
        <Tag color="green">{record.status}</Tag>
      )
    },
    {
      title: "Deadline",
      dataIndex: "endDate"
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
          defaultSelectedKeys={['2']}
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

        <Card title="Create Project">
          <Form
            form={form}
            layout="vertical"
            onFinish={createProject}
          >
            <Form.Item
              label="Project Name"
              name="projectName"
              rules={[
                {
                  required: true,
                  message: "Enter project name"
                }
              ]}
            >
              <Input placeholder="Enter project name" />
            </Form.Item>

            <Form.Item
              label="Description"
              name="description"
            >
              <Input placeholder="Enter description" />
            </Form.Item>

            <Form.Item
              label="Deadline"
              name="endDate"
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
            >
              Create Project
            </Button>
          </Form>
        </Card>

        <Card
          title="Project List"
          style={{ marginTop: 20 }}
        >
          <Table
            columns={columns}
            dataSource={projects}
            rowKey="id"
          />
        </Card>

      </Content>

    </Layout>
  )
}

export default Projects