import { useState, useEffect } from 'react'
import {
  Card,
  Row,
  Col,
  Typography,
  Input,
  Select,
  Button,
  Tag,
  Space,
  Rate,
  Empty,
  Alert,
  Divider,
  Statistic,
  Spin,
  Tabs,
  List,
  Avatar,
  Descriptions,
  Badge,
  message,
} from 'antd'
import {
  EnvironmentOutlined,
  SearchOutlined,
  StarOutlined,
  CarOutlined,
  ClockCircleOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  MedicineBoxOutlined,
  HeartOutlined,
  HomeOutlined,
  ShopOutlined,
  FireOutlined,
} from '@ant-design/icons'
import { useUser } from '../context/UserContext'

const { Title, Text, Paragraph } = Typography
const { Search } = Input
const { Option } = Select
const { TabPane } = Tabs

// 模拟医院数据
const mockHospitals = [
  {
    id: 1,
    name: '北京协和医院体检中心',
    level: '三甲',
    rating: 4.9,
    reviewCount: 12580,
    distance: '2.3km',
    address: '北京市东城区帅府园一号',
    phone: '010-69156114',
    tags: ['三甲医院', '知名专家', '设备先进'],
    workTime: '周一至周六 7:30-12:00',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    packages: [
      {
        id: 101,
        name: '青年基础体检套餐',
        price: 880,
        originalPrice: 1200,
        description: '适合35岁以下年轻人的基础体检',
        items: 28,
        tags: ['基础检查', '青年推荐'],
      },
      {
        id: 102,
        name: '中年全面体检套餐',
        price: 1680,
        originalPrice: 2200,
        description: '适合35-55岁中年人的全面体检',
        items: 45,
        tags: ['全面检查', '中年推荐'],
      },
      {
        id: 103,
        name: '精英深度体检套餐',
        price: 3580,
        originalPrice: 4800,
        description: '高端深度检查，包含肿瘤筛查',
        items: 68,
        tags: ['深度检查', '肿瘤筛查', '高端'],
      },
    ],
  },
  {
    id: 2,
    name: '首都医科大学附属北京天坛医院',
    level: '三甲',
    rating: 4.8,
    reviewCount: 8956,
    distance: '5.6km',
    address: '北京市丰台区南四环西路119号',
    phone: '010-59976611',
    tags: ['三甲医院', '神外特色', '神经科权威'],
    workTime: '周一至周五 7:30-12:00',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    packages: [
      {
        id: 201,
        name: '神经系统专项体检',
        price: 2180,
        originalPrice: 2800,
        description: '针对神经系统的专项检查',
        items: 38,
        tags: ['神经系统', '专项检查'],
      },
      {
        id: 202,
        name: '心脑血管健康套餐',
        price: 1580,
        originalPrice: 2000,
        description: '心脑血管风险评估',
        items: 35,
        tags: ['心脑血管', '风险评估'],
      },
    ],
  },
  {
    id: 3,
    name: '爱康国宾体检中心（国贸店）',
    level: '专业体检机构',
    rating: 4.7,
    reviewCount: 5680,
    distance: '1.2km',
    address: '北京市朝阳区建国门外大街甲6号SK大厦',
    phone: '400-810-0120',
    tags: ['专业机构', '服务好', '预约便捷', '周末可约'],
    workTime: '周一至周日 7:30-12:00',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    packages: [
      {
        id: 301,
        name: '入职体检套餐',
        price: 299,
        originalPrice: 399,
        description: '快速入职体检，当日出报告',
        items: 15,
        tags: ['入职体检', '快速出报告'],
      },
      {
        id: 302,
        name: '白领健康套餐',
        price: 688,
        originalPrice: 988,
        description: '适合办公室白领的健康检查',
        items: 32,
        tags: ['白领推荐', '基础全面'],
      },
      {
        id: 303,
        name: '关爱父母孝心套餐',
        price: 1288,
        originalPrice: 1888,
        description: '专为中老年人设计',
        items: 42,
        tags: ['中老年', '孝心推荐'],
      },
      {
        id: 304,
        name: '高端尊享体检套餐',
        price: 2988,
        originalPrice: 3988,
        description: 'VIP尊享，一站式服务',
        items: 58,
        tags: ['VIP', '高端', '一站式'],
      },
    ],
  },
  {
    id: 4,
    name: '美年大健康体检中心（朝阳门店）',
    level: '专业体检机构',
    rating: 4.6,
    reviewCount: 4320,
    distance: '3.1km',
    address: '北京市东城区朝阳门北大街8号',
    phone: '400-100-0000',
    tags: ['专业机构', '性价比高', '连锁品牌'],
    workTime: '周一至周六 7:30-12:00',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    packages: [
      {
        id: 401,
        name: '基础健康筛查',
        price: 399,
        originalPrice: 599,
        description: '基础健康检查项目',
        items: 20,
        tags: ['基础筛查', '性价比高'],
      },
      {
        id: 402,
        name: '全面健康体检',
        price: 999,
        originalPrice: 1399,
        description: '全面健康评估',
        items: 38,
        tags: ['全面检查', '推荐'],
      },
      {
        id: 403,
        name: '肿瘤筛查专项',
        price: 1999,
        originalPrice: 2699,
        description: '常见肿瘤标志物筛查',
        items: 45,
        tags: ['肿瘤筛查', '专项检查'],
      },
    ],
  },
  {
    id: 5,
    name: '北京大学第一医院体检中心',
    level: '三甲',
    rating: 4.8,
    reviewCount: 7890,
    distance: '4.5km',
    address: '北京市西城区西什库大街8号',
    phone: '010-83572211',
    tags: ['三甲医院', '综合实力强', '教学医院'],
    workTime: '周一至周五 7:30-11:30',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    packages: [
      {
        id: 501,
        name: '标准体检套餐A',
        price: 1200,
        originalPrice: 1500,
        description: '常规健康体检',
        items: 35,
        tags: ['标准套餐', '常规检查'],
      },
      {
        id: 502,
        name: '标准体检套餐B',
        price: 2000,
        originalPrice: 2500,
        description: '增加肿瘤标志物和心脑血管检查',
        items: 48,
        tags: ['标准套餐', '肿瘤筛查'],
      },
    ],
  },
]

// 热门套餐数据
const hotPackages = [
  {
    id: 'h1',
    name: '青年基础体检',
    price: 399,
    originalPrice: 599,
    sales: 12580,
    hospital: '美年大健康',
    tags: ['青年推荐', '基础检查'],
  },
  {
    id: 'h2',
    name: '中年全面体检',
    price: 999,
    originalPrice: 1399,
    sales: 8960,
    hospital: '爱康国宾',
    tags: ['中年推荐', '全面检查'],
  },
  {
    id: 'h3',
    name: '精英深度体检',
    price: 1999,
    originalPrice: 2888,
    sales: 5320,
    hospital: '北京协和',
    tags: ['深度检查', '肿瘤筛查'],
  },
  {
    id: 'h4',
    name: '孝心父母套餐',
    price: 1288,
    originalPrice: 1888,
    sales: 7650,
    hospital: '爱康国宾',
    tags: ['中老年', '孝心推荐'],
  },
  {
    id: 'h5',
    name: '入职快速体检',
    price: 199,
    originalPrice: 299,
    sales: 25680,
    hospital: '美年大健康',
    tags: ['入职体检', '快速出报告'],
  },
  {
    id: 'h6',
    name: '女性专项体检',
    price: 688,
    originalPrice: 988,
    sales: 9870,
    hospital: '美年大健康',
    tags: ['女性健康', '乳腺筛查'],
  },
]

const HospitalRecommend = () => {
  const { userData } = useUser()
  const [loading, setLoading] = useState(false)
  const [searchKeyword, setSearchKeyword] = useState('')
  const [selectedCity, setSelectedCity] = useState(userData.basicInfo?.city || '北京市')
  const [selectedLevel, setSelectedLevel] = useState(undefined)
  const [selectedHospital, setSelectedHospital] = useState(null)
  const [activeTab, setActiveTab] = useState('hospitals')

  const cities = [
    '北京市', '上海市', '广州市', '深圳市', '杭州市',
    '南京市', '成都市', '武汉市', '西安市', '重庆市',
    '天津市', '苏州市', '郑州市', '长沙市', '东莞市',
  ]

  const hospitalLevels = [
    { value: '三甲', label: '三甲医院' },
    { value: '专业体检机构', label: '专业机构' },
  ]

  const filteredHospitals = mockHospitals.filter((hospital) => {
    const matchesKeyword = !searchKeyword ||
      hospital.name.includes(searchKeyword) ||
      hospital.tags.some(tag => tag.includes(searchKeyword))
    const matchesLevel = !selectedLevel || hospital.level === selectedLevel
    return matchesKeyword && matchesLevel
  })

  const handleSearch = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      message.success(`已为您找到 ${filteredHospitals.length} 家体检机构`)
    }, 800)
  }

  const handleHospitalClick = (hospital) => {
    setSelectedHospital(hospital)
  }

  const handleBackToList = () => {
    setSelectedHospital(null)
  }

  const handleBookPackage = (pkg, hospital) => {
    message.success(`已为您跳转至预约页面：${hospital.name} - ${pkg.name}`)
  }

  // 渲染医院列表
  const renderHospitalList = () => (
    <div>
      <Row gutter={[16, 16]}>
        {filteredHospitals.map((hospital) => (
          <Col xs={24} key={hospital.id}>
            <Card
              className="card-shadow"
              hoverable
              onClick={() => handleHospitalClick(hospital)}
            >
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={6}>
                  <div
                    style={{
                      width: '100%',
                      height: '160px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      background: hospital.gradient || '#f5f5f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0,0,0,0.2)',
                      }}
                    />
                    <div
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        textAlign: 'center',
                        color: 'white',
                      }}
                    >
                      <MedicineBoxOutlined style={{ fontSize: '48px', marginBottom: '8px' }} />
                      <div
                        style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          textShadow: '0 1px 3px rgba(0,0,0,0.3)',
                        }}
                      >
                        {hospital.name.length > 10 ? hospital.name.slice(0, 10) + '...' : hospital.name}
                      </div>
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={14}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <Title level={4} style={{ margin: 0 }}>
                        {hospital.name}
                      </Title>
                      <Tag color="blue">{hospital.level}</Tag>
                    </div>

                    <div style={{ marginBottom: '8px' }}>
                      <Rate
                        disabled
                        defaultValue={hospital.rating}
                        style={{ fontSize: '14px' }}
                      />
                      <Text type="secondary" style={{ marginLeft: '8px' }}>
                        {hospital.rating}
                      </Text>
                      <Text type="secondary" style={{ marginLeft: '8px' }}>
                        ({hospital.reviewCount.toLocaleString()}条评价)
                      </Text>
                    </div>

                    <div style={{ marginBottom: '8px' }}>
                      <Space wrap size="small">
                        {hospital.tags.map((tag, index) => (
                          <Tag key={index}>{tag}</Tag>
                        ))}
                      </Space>
                    </div>

                    <div style={{ color: '#8c8c8c', fontSize: '14px' }}>
                      <div style={{ marginBottom: '4px' }}>
                        <EnvironmentOutlined style={{ marginRight: '4px' }} />
                        {hospital.address}
                        <Tag color="green" style={{ marginLeft: '8px' }}>
                          {hospital.distance}
                        </Tag>
                      </div>
                      <div>
                        <ClockCircleOutlined style={{ marginRight: '4px' }} />
                        {hospital.workTime}
                      </div>
                    </div>
                  </div>
                </Col>
                <Col xs={24} sm={4} style={{ textAlign: 'center' }}>
                  <div style={{ marginBottom: '8px' }}>
                    <Text type="secondary">体检套餐</Text>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#1890ff' }}>
                      {hospital.packages.length}
                      <Text type="secondary" style={{ fontSize: '14px', fontWeight: 'normal' }}>
                        个
                      </Text>
                    </div>
                  </div>
                  <div style={{ marginBottom: '12px' }}>
                    <Text type="secondary">最低</Text>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#ff4d4f' }}>
                      ¥{Math.min(...hospital.packages.map(p => p.price))}
                      <Text type="secondary" style={{ fontSize: '12px', fontWeight: 'normal' }}>
                        起
                      </Text>
                    </div>
                  </div>
                  <Button type="primary" block>
                    查看详情
                  </Button>
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredHospitals.length === 0 && (
        <Empty description="未找到符合条件的体检机构" style={{ marginTop: '48px' }} />
      )}
    </div>
  )

  // 渲染医院详情
  const renderHospitalDetail = () => {
    if (!selectedHospital) return null

    return (
      <div>
        <Button
          icon={<HomeOutlined />}
          onClick={handleBackToList}
          style={{ marginBottom: '16px' }}
        >
          返回医院列表
        </Button>

        <Card className="card-shadow" bordered={false}>
          <Row gutter={[24, 16]}>
            <Col xs={24} md={8}>
              <div
                style={{
                  width: '100%',
                  height: '240px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  background: selectedHospital.gradient || '#f5f5f5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.2)',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    textAlign: 'center',
                    color: 'white',
                  }}
                >
                  <MedicineBoxOutlined style={{ fontSize: '64px', marginBottom: '12px' }} />
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      textShadow: '0 1px 3px rgba(0,0,0,0.3)',
                    }}
                  >
                    {selectedHospital.name.length > 12 ? selectedHospital.name.slice(0, 12) + '...' : selectedHospital.name}
                  </div>
                  <Tag
                    color="blue"
                    style={{
                      marginTop: '8px',
                      background: 'rgba(255,255,255,0.2)',
                      border: 'none',
                      color: 'white',
                    }}
                  >
                    {selectedHospital.level}
                  </Tag>
                </div>
              </div>
            </Col>
            <Col xs={24} md={16}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Title level={2} style={{ margin: 0 }}>
                  {selectedHospital.name}
                </Title>
                <Tag color="blue" style={{ fontSize: '14px', padding: '4px 12px' }}>
                  {selectedHospital.level}
                </Tag>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <Rate
                  disabled
                  defaultValue={selectedHospital.rating}
                  style={{ fontSize: '18px' }}
                />
                <Text strong style={{ fontSize: '18px', marginLeft: '8px' }}>
                  {selectedHospital.rating}
                </Text>
                <Text type="secondary" style={{ marginLeft: '8px' }}>
                  ({selectedHospital.reviewCount.toLocaleString()}条评价)
                </Text>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <Space wrap size="small">
                  {selectedHospital.tags.map((tag, index) => (
                    <Tag key={index} style={{ fontSize: '14px', padding: '4px 12px' }}>
                      {tag}
                    </Tag>
                  ))}
                </Space>
              </div>

              <Descriptions column={1} size="small">
                <Descriptions.Item label={<EnvironmentOutlined style={{ marginRight: '4px' }} /> + '地址'}>
                  {selectedHospital.address}
                  <Tag color="green" style={{ marginLeft: '8px' }}>
                    距您约 {selectedHospital.distance}
                  </Tag>
                </Descriptions.Item>
                <Descriptions.Item label={<PhoneOutlined style={{ marginRight: '4px' }} /> + '电话'}>
                  {selectedHospital.phone}
                </Descriptions.Item>
                <Descriptions.Item label={<ClockCircleOutlined style={{ marginRight: '4px' }} /> + '工作时间'}>
                  {selectedHospital.workTime}
                </Descriptions.Item>
              </Descriptions>
            </Col>
          </Row>
        </Card>

        <Divider orientation="left">
          <MedicineBoxOutlined style={{ marginRight: '8px' }} />
          体检套餐
        </Divider>

        <Row gutter={[16, 16]}>
          {selectedHospital.packages.map((pkg) => (
            <Col xs={24} sm={12} lg={8} key={pkg.id}>
              <Card
                className="card-shadow"
                hoverable
                style={{ height: '100%' }}
                actions={[
                  <Button
                    type="primary"
                    block
                    onClick={() => handleBookPackage(pkg, selectedHospital)}
                  >
                    立即预约
                  </Button>,
                ]}
              >
                <div style={{ marginBottom: '12px' }}>
                  <Space wrap size="small">
                    {pkg.tags.map((tag, index) => (
                      <Tag key={index} color={index === 0 ? 'red' : 'blue'}>
                        {tag}
                      </Tag>
                    ))}
                  </Space>
                </div>

                <Title level={4} style={{ marginBottom: '8px' }}>
                  {pkg.name}
                </Title>

                <Paragraph style={{ color: '#8c8c8c', fontSize: '14px', marginBottom: '12px' }}>
                  {pkg.description}
                </Paragraph>

                <div style={{ marginBottom: '12px' }}>
                  <Text type="secondary">包含</Text>
                  <Text strong style={{ color: '#1890ff', marginLeft: '4px' }}>
                    {pkg.items}项
                  </Text>
                  <Text type="secondary" style={{ marginLeft: '4px' }}>
                    检查
                  </Text>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <Text style={{ fontSize: '28px', fontWeight: 700, color: '#ff4d4f' }}>
                    ¥{pkg.price}
                  </Text>
                  <Text
                    type="secondary"
                    style={{ textDecoration: 'line-through', marginLeft: '8px' }}
                  >
                    ¥{pkg.originalPrice}
                  </Text>
                  <Tag color="red" style={{ marginLeft: '8px' }}>
                    省¥{pkg.originalPrice - pkg.price}
                  </Tag>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    )
  }

  // 渲染热门套餐
  const renderHotPackages = () => (
    <div>
      <Row gutter={[16, 16]}>
        {hotPackages.map((pkg) => (
          <Col xs={24} sm={12} lg={8} key={pkg.id}>
            <Card
              className="card-shadow"
              hoverable
              style={{ height: '100%' }}
            >
              <div style={{ marginBottom: '12px' }}>
                <Space wrap size="small">
                  {pkg.tags.map((tag, index) => (
                    <Tag key={index}>{tag}</Tag>
                  ))}
                </Space>
              </div>

              <Title level={4} style={{ marginBottom: '8px' }}>
                {pkg.name}
              </Title>

              <Text type="secondary" style={{ display: 'block', marginBottom: '12px' }}>
                <SafetyCertificateOutlined style={{ marginRight: '4px' }} />
                {pkg.hospital}
              </Text>

              <div style={{ marginBottom: '12px' }}>
                <Tag color="orange">
                  已售 {pkg.sales.toLocaleString()}
                </Tag>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: '12px' }}>
                <Text style={{ fontSize: '28px', fontWeight: 700, color: '#ff4d4f' }}>
                  ¥{pkg.price}
                </Text>
                <Text
                  type="secondary"
                  style={{ textDecoration: 'line-through', marginLeft: '8px' }}
                >
                  ¥{pkg.originalPrice}
                </Text>
              </div>

              <Button type="primary" block>
                立即预约
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <Title level={2}>
          <ShopOutlined style={{ marginRight: '12px' }} />
          附近体检机构推荐
        </Title>
        <Paragraph style={{ color: '#8c8c8c' }}>
          根据您的位置，为您推荐附近优质的体检机构和优惠套餐
        </Paragraph>
      </div>

      {/* 搜索区域 */}
      {!selectedHospital && (
        <Card className="card-shadow" bordered={false} style={{ marginBottom: '24px' }}>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={6}>
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: '4px' }}>
                  <EnvironmentOutlined style={{ marginRight: '4px' }} />
                  城市
                </Text>
                <Select
                  style={{ width: '100%' }}
                  value={selectedCity}
                  onChange={setSelectedCity}
                  size="large"
                  showSearch
                  placeholder="选择城市"
                >
                  {cities.map((city) => (
                    <Option key={city} value={city}>
                      {city}
                    </Option>
                  ))}
                </Select>
              </div>
            </Col>

            <Col xs={24} sm={6}>
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: '4px' }}>
                  机构类型
                </Text>
                <Select
                  style={{ width: '100%' }}
                  value={selectedLevel}
                  onChange={setSelectedLevel}
                  size="large"
                  allowClear
                  placeholder="全部类型"
                >
                  {hospitalLevels.map((level) => (
                    <Option key={level.value} value={level.value}>
                      {level.label}
                    </Option>
                  ))}
                </Select>
              </div>
            </Col>

            <Col xs={24} sm={8}>
              <div>
                <Text type="secondary" style={{ display: 'block', marginBottom: '4px' }}>
                  搜索关键词
                </Text>
                <Search
                  placeholder="搜索医院、体检中心或套餐"
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  onSearch={handleSearch}
                  size="large"
                />
              </div>
            </Col>

            <Col xs={24} sm={4}>
              <div style={{ paddingTop: '20px' }}>
                <Button
                  type="primary"
                  size="large"
                  block
                  icon={<SearchOutlined />}
                  onClick={handleSearch}
                  loading={loading}
                >
                  搜索
                </Button>
              </div>
            </Col>
          </Row>
        </Card>
      )}

      {/* 统计卡片 */}
      {!selectedHospital && (
        <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
          <Col xs={12} sm={6}>
            <Card className="card-shadow" bordered={false} size="small">
              <Statistic
                title="附近体检机构"
                value={filteredHospitals.length}
                suffix="家"
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="card-shadow" bordered={false} size="small">
              <Statistic
                title="三甲医院"
                value={filteredHospitals.filter(h => h.level === '三甲').length}
                suffix="家"
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="card-shadow" bordered={false} size="small">
              <Statistic
                title="专业机构"
                value={filteredHospitals.filter(h => h.level === '专业体检机构').length}
                suffix="家"
                valueStyle={{ color: '#722ed1' }}
              />
            </Card>
          </Col>
          <Col xs={12} sm={6}>
            <Card className="card-shadow" bordered={false} size="small">
              <Statistic
                title="体检套餐"
                value={filteredHospitals.reduce((sum, h) => sum + h.packages.length, 0)}
                suffix="个"
                valueStyle={{ color: '#fa8c16' }}
              />
            </Card>
          </Col>
        </Row>
      )}

      {/* 内容区域 */}
      {selectedHospital ? (
        renderHospitalDetail()
      ) : (
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          size="large"
          items={[
            {
              key: 'hospitals',
              label: (
                <span>
                  <ShopOutlined style={{ marginRight: '8px' }} />
                  附近机构 ({filteredHospitals.length})
                </span>
              ),
              children: (
                <Spin spinning={loading}>
                  {renderHospitalList()}
                </Spin>
              ),
            },
            {
              key: 'hot',
              label: (
                <span>
                  <FireOutlined style={{ marginRight: '8px' }} />
                  热门套餐
                </span>
              ),
              children: renderHotPackages(),
            },
          ]}
        />
      )}

      <Divider />

      <Alert
        message="地图API集成说明"
        description={
          <div>
            <Paragraph>
              当前显示的是模拟数据。要集成真实的地图搜索功能，您需要：
            </Paragraph>
            <ul style={{ paddingLeft: '20px' }}>
              <li>申请高德地图API密钥或百度地图API密钥</li>
              <li>调用地图搜索API获取附近的体检机构</li>
              <li>集成地图SDK显示地图和导航功能</li>
            </ul>
          </div>
        }
        type="info"
        showIcon
      />
    </div>
  )
}

export default HospitalRecommend
