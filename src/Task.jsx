import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import {
  Layout,
  Menu,
  Card,
  Form,
  Input,
  Select,
  Button,
  Table,
  message,
  Tag
} from 'antd'
import { LogoutOutlined } from '@ant-design/icons'

const { Sider, Content } = Layout

function Tasks() {
  const navigate = useNavigate()

  const [tasks, setTasks] = useState([])
  const [employees, setEmployees] = useState([])
  const [form] = Form.useForm()

  useEffect(() => {
    fetchTasks()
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

  async function fetchTasks() {
    try {
      const response = await axios.get(
        "https://project-management-backend-ao3o.onrender.com/employee/tasks"
      )
      setTasks(response.data)
    } catch (error) {
      message.error("Failed to fetch tasks")
    }
  }

  async function fetchEmployees() {
    try {
      const response = await axios.get(
        "https://project-management-backend-ao3o.onrender.com/employee/users"
      )
      setEmployees(response.data)
    } catch (error) {
      message.error("Failed to fetch employees")
    }
  }

  async function createTask(values) {
    try {
      await axios.post(
        "https://project-management-backend-ao3o.onrender.com/employee/task",
        {
          taskTitle: values.taskTitle,
          assignedTo: values.assignedTo,
          status: "TODO"
        }
      )

      message.success("Task Created Successfully")
      fetchTasks()
      form.resetFields()

    } catch (error) {
      message.error("Task creation failed")
    }
  }

  async function updateTaskStatus(id, status) {
    try {
      await axios.put(
        `https://project-management-backend-ao3o.onrender.com/employee/task/${id}?status=${status}`
      )

      message.success("Status Updated")
      fetchTasks()

    } catch (error) {
      message.error("Status update failed")
    }
  }

  const columns = [
    {
      title: "Task",
      dataIndex: "taskTitle"
    },
    {
      title: "Status",
      render: (_, record) => {
        let color = "blue"

        if (record.status === "DONE") color = "green"
        if (record.status === "IN_PROGRESS") color = "orange"

        return <Tag color={color}>{record.status}</Tag>
      }
    },
    {
      title: "Assigned To",
      render: (_, record) => {
        const employee = employees.find(
          emp => emp.id === record.assignedTo
        )
        return employee ? employee.name : "N/A"
      }
    },
    {
      title: "Update Status",
      render: (_, record) => (
        <Select
          value={record.status}
          style={{ width: 170 }}
          onChange={(value) =>
            updateTaskStatus(record.id, value)
          }
          options={[
            { value: "TODO", label: "TODO" },
            {
              value: "IN_PROGRESS",
              label: "IN PROGRESS"
            },
            { value: "DONE", label: "DONE" }
          ]}
        />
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
          defaultSelectedKeys={['3']}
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

        <Card title="Create Task">
          <Form
            form={form}
            layout="vertical"
            onFinish={createTask}
          >
            <Form.Item
              label="Task Title"
              name="taskTitle"
              rules={[
                {
                  required: true,
                  message: "Enter task title"
                }
              ]}
            >
              <Input placeholder="Enter task title" />
            </Form.Item>

            <Form.Item
              label="Assign To"
              name="assignedTo"
              rules={[
                {
                  required: true,
                  message: "Select employee"
                }
              ]}
            >
              <Select
                placeholder="Select employee"
                options={employees.map(emp => ({
                  value: emp.id,
                  label: emp.name
                }))}
              />
            </Form.Item>

            <Button type="primary" htmlType="submit">
              Create Task
            </Button>
          </Form>
        </Card>

        <Card title="Task List" style={{ marginTop: 20 }}>
          <Table
            columns={columns}
            dataSource={tasks}
            rowKey="id"
          />
        </Card>

      </Content>
    </Layout>
  )
}

export default Tasks