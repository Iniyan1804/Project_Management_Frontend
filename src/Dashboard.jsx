import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Layout,
  Menu,
  Typography,
  Row,
  Col,
  Card,
  Statistic,
  Progress,
  Table,
  Button,
  message
} from 'antd'
import { LogoutOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Header, Sider, Content } = Layout
const { Title } = Typography

function Dashboard() {
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    employees: 0,
    projects: 0,
    tasks: 0,
    completed: 0
  })

  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])

  const progressPercent =
    stats.tasks === 0
      ? 0
      : Math.round((stats.completed / stats.tasks) * 100)

  useEffect(() => {
    fetchDashboard()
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

  async function fetchDashboard() {
    try {
      const statsResponse = await axios.get(
        "https://project-management-backend-ao3o.onrender.com/employee/dashboard"
      )

      const projectsResponse = await axios.get(
        "https://project-management-backend-ao3o.onrender.com/employee/projects"
      )

      const tasksResponse = await axios.get(
        "https://project-management-backend-ao3o.onrender.com/employee/tasks"
      )

      setStats(statsResponse.data)
      setProjects(projectsResponse.data)
      setTasks(tasksResponse.data)

    } catch (error) {
      message.error("Failed to load dashboard")
    }
  }

  const todoTasks = tasks.filter(
    task => task.status === "TODO"
  )

  const progressTasks = tasks.filter(
    task => task.status === "IN_PROGRESS"
  )

  const completedTasks = tasks.filter(
    task => task.status === "DONE"
  )

  const columns = [
    {
      title: "Project",
      dataIndex: "projectName"
    },
    {
      title: "Status",
      dataIndex: "status"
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
          defaultSelectedKeys={['1']}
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

      <Layout>

        <Header
          style={{
            background: "#fff",
            display: "flex",
            alignItems: "center"
          }}
        >
          <Title level={3} style={{ margin: 0 }}>
            Project Management System
          </Title>
        </Header>

        <Content style={{ padding: "20px" }}>

          {/* Statistics */}
          <Row gutter={16}>

            <Col span={6}>
              <Card>
                <Statistic
                  title="Employees"
                  value={stats.employees}
                />
              </Card>
            </Col>

            <Col span={6}>
              <Card>
                <Statistic
                  title="Projects"
                  value={stats.projects}
                />
              </Card>
            </Col>

            <Col span={6}>
              <Card>
                <Statistic
                  title="Tasks"
                  value={stats.tasks}
                />
              </Card>
            </Col>

            <Col span={6}>
              <Card>
                <Statistic
                  title="Completed"
                  value={stats.completed}
                />
              </Card>
            </Col>

          </Row>

          {/* Quick Navigation */}
          <Row gutter={16} style={{ marginTop: "20px" }}>

            <Col span={12}>
              <Card title="Quick Navigation">

                <Button
                  type="primary"
                  style={{ marginRight: 10 }}
                  onClick={() => navigate('/projects')}
                >
                  Go to Projects
                </Button>

                <Button
                  type="primary"
                  style={{ marginRight: 10 }}
                  onClick={() => navigate('/tasks')}
                >
                  Go to Tasks
                </Button>

                <Button
                  onClick={() => navigate('/team')}
                >
                  Manage Team
                </Button>

              </Card>
            </Col>

            <Col span={12}>
              <Card title="Overall Progress">

                <Progress
                  percent={progressPercent}
                  status="active"
                />

              </Card>
            </Col>

          </Row>

          {/* Projects Table */}
          <Row style={{ marginTop: "20px" }}>
            <Col span={24}>
              <Card title="Projects">
                <Table
                  columns={columns}
                  dataSource={projects}
                  rowKey="id"
                />
              </Card>
            </Col>
          </Row>

          {/* Real Kanban Board */}
          <Row gutter={16} style={{ marginTop: "20px" }}>

            <Col span={8}>
              <Card title={`To Do (${todoTasks.length})`}>
                {todoTasks.map(task => (
                  <p key={task.id}>{task.taskTitle}</p>
                ))}
              </Card>
            </Col>

            <Col span={8}>
              <Card title={`In Progress (${progressTasks.length})`}>
                {progressTasks.map(task => (
                  <p key={task.id}>{task.taskTitle}</p>
                ))}
              </Card>
            </Col>

            <Col span={8}>
              <Card title={`Completed (${completedTasks.length})`}>
                {completedTasks.map(task => (
                  <p key={task.id}>{task.taskTitle}</p>
                ))}
              </Card>
            </Col>

          </Row>

        </Content>

      </Layout>
    </Layout>
  )
}

export default Dashboard