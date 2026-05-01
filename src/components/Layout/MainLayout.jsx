import { Layout, Button, Typography, Space } from 'antd'
import { MedicineBoxOutlined, HomeOutlined, FileTextOutlined, ShopOutlined } from '@ant-design/icons'
import { Link, useLocation } from 'react-router-dom'

const { Header, Content, Footer } = Layout
const { Title, Text } = Typography

const MainLayout = ({ children }) => {
  const location = useLocation()

  const isHome = location.pathname === '/'

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      <Header
        style={{
          background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
          padding: '0 24px',
          height: '72px',
          lineHeight: '72px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '1200px',
            margin: '0 auto',
            width: '100%',
          }}
        >
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'white',
            }}
          >
            <MedicineBoxOutlined
              style={{ fontSize: '32px', marginRight: '12px', color: 'white' }}
            />
            <div>
              <Title
                level={4}
                style={{
                  margin: 0,
                  color: 'white',
                  lineHeight: '1.2',
                  fontWeight: 700,
                }}
              >
                AI体检方案平台
              </Title>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>
                智能健康管理助手
              </Text>
            </div>
          </Link>

          {!isHome && (
            <Space size="middle">
              <Link to="/">
                <Button
                  type="text"
                  style={{ color: 'white' }}
                  icon={<HomeOutlined />}
                >
                  首页
                </Button>
              </Link>
              <Link to="/questionnaire">
                <Button
                  type="text"
                  style={{ color: 'white' }}
                  icon={<FileTextOutlined />}
                >
                  健康评估
                </Button>
              </Link>
              <Link to="/hospital">
                <Button
                  type="text"
                  style={{ color: 'white' }}
                  icon={<ShopOutlined />}
                >
                  医院推荐
                </Button>
              </Link>
            </Space>
          )}
        </div>
      </Header>

      <Content
        style={{
          padding: '32px 24px',
          maxWidth: '1200px',
          margin: '0 auto',
          width: '100%',
          flex: 1,
        }}
      >
        {children}
      </Content>

      <Footer
        style={{
          textAlign: 'center',
          background: '#fff',
          borderTop: '1px solid #f0f0f0',
          padding: '24px',
        }}
      >
        <Text style={{ color: '#8c8c8c', fontSize: '14px' }}>
          AI体检方案平台 ©2026 Created by Trae AI
        </Text>
        <br />
        <Text style={{ color: '#bfbfbf', fontSize: '12px' }}>
          免责声明：本平台提供的体检建议仅供参考，具体检查项目请咨询专业医生
        </Text>
      </Footer>
    </Layout>
  )
}

export default MainLayout
