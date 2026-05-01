import { Row, Col, Card, Button, Typography, Statistic, Space, Divider } from 'antd'
import {
  UserOutlined,
  CommentOutlined,
  FileTextOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
  DownloadOutlined,
  ArrowRightOutlined,
  HeartOutlined,
  SmileOutlined,
  MedicineBoxOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Title, Text, Paragraph } = Typography

const Home = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: <UserOutlined style={{ fontSize: '40px', color: '#1890ff' }} />,
      title: '个性化评估',
      desc: '根据您的年龄、性别、地域、生活习惯等因素，进行全方位健康评估',
    },
    {
      icon: <CommentOutlined style={{ fontSize: '40px', color: '#52c41a' }} />,
      title: 'AI智能问诊',
      desc: '像专业医生一样与您对话，深入了解您的健康状况和潜在风险',
    },
    {
      icon: <FileTextOutlined style={{ fontSize: '40px', color: '#722ed1' }} />,
      title: '定制体检方案',
      desc: '生成详细的体检方案，包含推荐项目、检查原因、费用预估和注意事项',
    },
    {
      icon: <ShopOutlined style={{ fontSize: '40px', color: '#fa8c16' }} />,
      title: '医院推荐',
      desc: '基于您的位置，推荐附近的优质体检机构和优惠套餐',
    },
    {
      icon: <DownloadOutlined style={{ fontSize: '40px', color: '#13c2c2' }} />,
      title: '方案导出',
      desc: '支持导出PDF格式，方便保存、打印和分享给医生参考',
    },
    {
      icon: <SafetyCertificateOutlined style={{ fontSize: '40px', color: '#eb2f96' }} />,
      title: '隐私保护',
      desc: '您的健康数据严格保密，只用于生成个性化体检建议',
    },
  ]

  const steps = [
    {
      number: '01',
      title: '填写基本信息',
      desc: '告诉我们您的年龄、性别、地域、生活习惯和家族病史',
    },
    {
      number: '02',
      title: 'AI智能问诊',
      desc: 'AI会像医生一样问您一些问题，深入了解您的健康状况',
    },
    {
      number: '03',
      title: '获取体检方案',
      desc: '获得专属的体检方案，包含项目推荐、原因、费用和注意事项',
    },
    {
      number: '04',
      title: '预约体检',
      desc: '查看附近的体检机构和套餐，选择合适的进行预约',
    },
  ]

  const stats = [
    {
      icon: <HeartOutlined style={{ fontSize: '36px', color: '#ff4d4f' }} />,
      value: '10000+',
      label: '已服务用户',
    },
    {
      icon: <SmileOutlined style={{ fontSize: '36px', color: '#1890ff' }} />,
      value: '98%',
      label: '用户满意度',
    },
    {
      icon: <MedicineBoxOutlined style={{ fontSize: '36px', color: '#52c41a' }} />,
      value: '500+',
      label: '体检项目库',
    },
    {
      icon: <ShopOutlined style={{ fontSize: '36px', color: '#fa8c16' }} />,
      value: '2000+',
      label: '合作医院',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <Row gutter={[32, 32]} align="middle" style={{ marginBottom: '64px' }}>
        <Col xs={24} lg={12}>
          <Title level={1} style={{ fontSize: '42px', marginBottom: '16px' }}>
            智能AI体检
            <br />
            <Text type="success">个性化健康管理</Text>
          </Title>
          <Paragraph
            style={{ fontSize: '18px', color: '#595959', lineHeight: '1.8', marginBottom: '32px' }}
          >
            基于先进AI技术，结合您的年龄、性别、生活习惯和家族病史，为您量身定制专属体检方案。
            让体检更有针对性，让健康管理更科学高效。
          </Paragraph>
          <Space size="middle">
            <Button
              type="primary"
              size="large"
              icon={<ArrowRightOutlined />}
              onClick={() => navigate('/questionnaire')}
              style={{ height: '48px', fontSize: '16px', padding: '0 32px', borderRadius: '24px' }}
            >
              开始健康评估
            </Button>
            <Button
              size="large"
              onClick={() => navigate('/hospital')}
              style={{ height: '48px', fontSize: '16px', padding: '0 32px', borderRadius: '24px' }}
            >
              查看附近医院
            </Button>
          </Space>
        </Col>
        <Col xs={24} lg={12}>
          <div
            style={{
              background: 'linear-gradient(135deg, #e6f7ff 0%, #f6ffed 100%)',
              borderRadius: '24px',
              padding: '48px 32px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '24px 32px',
                  flex: 1,
                  minWidth: '140px',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
                }}
              >
                <div style={{ marginBottom: '12px' }}>{stat.icon}</div>
                <Text style={{ fontSize: '28px', fontWeight: 700, color: '#262626' }}>
                  {stat.value}
                </Text>
                <br />
                <Text style={{ color: '#8c8c8c', fontSize: '14px' }}>{stat.label}</Text>
              </div>
            ))}
          </div>
        </Col>
      </Row>

      {/* How it works */}
      <div style={{ marginBottom: '64px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <Title level={2}>如何获取您的专属体检方案</Title>
          <Paragraph style={{ fontSize: '16px', color: '#8c8c8c' }}>
            简单四步，轻松获取专业体检建议
          </Paragraph>
        </div>
        <Row gutter={[24, 24]}>
          {steps.map((step, index) => (
            <Col xs={24} sm={12} lg={6} key={index}>
              <Card
                className="card-shadow"
                style={{ height: '100%' }}
                bordered={false}
              >
                <div
                  style={{
                    fontSize: '48px',
                    fontWeight: 700,
                    color: '#1890ff',
                    opacity: 0.2,
                    marginBottom: '16px',
                  }}
                >
                  {step.number}
                </div>
                <Title level={4} style={{ marginBottom: '8px' }}>
                  {step.title}
                </Title>
                <Text style={{ color: '#8c8c8c' }}>{step.desc}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Features */}
      <div style={{ marginBottom: '64px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <Title level={2}>为什么选择我们</Title>
          <Paragraph style={{ fontSize: '16px', color: '#8c8c8c' }}>
            六大核心优势，为您的健康保驾护航
          </Paragraph>
        </div>
        <Row gutter={[24, 24]}>
          {features.map((feature, index) => (
            <Col xs={24} sm={12} lg={8} key={index}>
              <Card
                className="card-shadow"
                style={{ height: '100%' }}
                bordered={false}
                hoverable
              >
                <div style={{ marginBottom: '16px' }}>{feature.icon}</div>
                <Title level={4} style={{ marginBottom: '8px' }}>
                  {feature.title}
                </Title>
                <Text style={{ color: '#8c8c8c' }}>{feature.desc}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* CTA Section */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
          borderRadius: '24px',
          padding: '64px 48px',
          textAlign: 'center',
        }}
      >
        <Title level={2} style={{ color: 'white', marginBottom: '16px' }}>
          准备好开始了吗？
        </Title>
        <Paragraph
          style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px', marginBottom: '32px' }}
        >
          立即开始健康评估，获取您的专属体检方案
        </Paragraph>
        <Button
          type="primary"
          size="large"
          onClick={() => navigate('/questionnaire')}
          style={{
            height: '52px',
            fontSize: '18px',
            padding: '0 48px',
            borderRadius: '26px',
            background: 'white',
            color: '#1890ff',
            border: 'none',
            fontWeight: 600,
          }}
        >
          立即开始健康评估
        </Button>
      </div>
    </div>
  )
}

export default Home
