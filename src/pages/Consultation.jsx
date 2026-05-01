import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Card,
  Input,
  Button,
  Typography,
  Avatar,
  Spin,
  Alert,
  Row,
  Col,
  Tag,
  Space,
} from 'antd'
import {
  UserOutlined,
  RobotOutlined,
  SendOutlined,
  MedicineBoxOutlined,
  HomeOutlined,
  ArrowLeftOutlined,
  FormOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const { Title, Text, Paragraph } = Typography
const { TextArea } = Input

const Consultation = () => {
  const navigate = useNavigate()
  const { userData, addConsultationMessage, setHealthPlan, clearConsultationHistory } = useUser()
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [canGeneratePlan, setCanGeneratePlan] = useState(false)
  const hasInitializedRef = useRef(false)
  const messagesEndRef = useRef(null)
  const chatContainerRef = useRef(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [userData.consultationHistory, scrollToBottom])

  const getGreetingMessage = useCallback(() => {
    const userInfo = userData.basicInfo
    const hasInfo = userInfo && (userInfo.age || userInfo.gender || userInfo.province)
    
    if (hasInfo) {
      return `您好！我是您的健康顾问AI。根据您填写的基本信息：

- 地区：${userInfo?.province || '未填写'} ${userInfo?.city || ''}
- 年龄：${userInfo?.age || '未填写'}岁
- 性别：${userInfo?.gender === 'male' ? '男' : userInfo?.gender === 'female' ? '女' : '未填写'}
${userInfo?.height ? `- 身高：${userInfo.height}cm` : ''}
${userInfo?.weight ? `- 体重：${userInfo.weight}kg` : ''}

为了给您提供更精准的体检方案，我想再了解一些细节。请问：

1. 您最近是否有感到任何身体不适的症状？
2. 您是否有特定担心的健康问题？
3. 您之前的体检中，是否有需要特别关注或复查的项目？

请告诉我您想聊的内容，或者直接告诉我您的健康状况。`
    } else {
      return `您好！我是您的健康顾问AI。

我注意到您还没有填写基本健康信息。为了给您提供更精准的体检方案，建议您先完成健康问卷。

您可以：
1. 点击上方"填写健康问卷"按钮，先完成基本信息填写
2. 或者直接在这里告诉我您的健康状况，我也可以为您提供建议

请问您想先了解哪方面的健康问题？`
    }
  }, [userData.basicInfo])

  useEffect(() => {
    if (!hasInitializedRef.current && userData.consultationHistory.length === 0) {
      hasInitializedRef.current = true
      const greeting = getGreetingMessage()
      addConsultationMessage({
        role: 'assistant',
        content: greeting,
        timestamp: Date.now(),
      })
    }
  }, [])

  const handleSend = () => {
    if (!inputValue.trim() || isLoading) return

    addConsultationMessage({
      role: 'user',
      content: inputValue.trim(),
      timestamp: Date.now(),
    })

    const userMessage = inputValue.trim()
    setInputValue('')
    setIsLoading(true)

    setTimeout(() => {
      const responses = [
        `非常感谢您提供的信息！基于您的描述，我注意到了一些需要关注的点。

请问还有其他想补充的健康信息吗？比如：
• 您的直系亲属中是否有60岁前确诊的重大疾病？
• 您是否有过敏史？
• 您近期是否有手术或住院史？

您可以继续告诉我，或者如果觉得信息已经足够，也可以直接让我为您生成体检方案。`,
        `了解了，这些信息对生成您的体检方案很有帮助。

我想再确认一下：
• 您是否每年定期体检？
• 您对某些特定检查项目有顾虑吗？（比如CT辐射、有创检查等）
• 您希望体检的预算大概是多少？

如果您觉得问题已经回答得差不多了，我可以随时为您生成详细的体检建议方案。`,
        `好的，我已经收集了不少关于您健康状况的信息。

在生成最终的体检方案之前，请问：
• 您这次体检的主要目的是什么？（常规体检/入职体检/针对性检查/复查等）
• 您希望在什么时间范围内完成体检？
• 有没有特别想检查的项目？

您可以继续补充信息，或者直接让我为您生成方案。`,
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      addConsultationMessage({
        role: 'assistant',
        content: randomResponse,
        timestamp: Date.now(),
      })

      setIsLoading(false)
      setCanGeneratePlan(true)
    }, 1500 + Math.random() * 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const generatePlan = () => {
    setIsLoading(true)
    addConsultationMessage({
      role: 'assistant',
      content: '好的！我正在根据您提供的所有信息，为您生成专属的体检方案。请稍候...',
      timestamp: Date.now(),
    })

    setTimeout(() => {
      const userInfo = userData.basicInfo
      const age = userInfo?.age || 30
      const gender = userInfo?.gender || 'male'
      const workType = userInfo?.workType
      const familyDiseases = userInfo?.familyDiseases || []
      const smoking = userInfo?.smoking
      const drinking = userInfo?.drinking

      const basicExams = [
        {
          id: 1,
          name: '一般检查',
          description: '身高、体重、血压、脉搏、体重指数（BMI）、体脂率等基础指标测量',
          reason: '评估基础健康状况，了解体重是否正常，筛查高血压风险',
          price: 30,
          importance: 'normal',
          attention: '测量血压前请休息5-10分钟，避免吸烟、喝咖啡',
        },
        {
          id: 2,
          name: '血常规',
          description: '白细胞、红细胞、血红蛋白、血小板等血液成分分析',
          reason: '筛查贫血、感染、炎症、血液系统疾病等',
          price: 25,
          importance: 'normal',
          attention: '一般无需空腹，但建议早晨空腹检查以保证结果准确性',
        },
        {
          id: 3,
          name: '尿常规',
          description: '尿液酸碱度、尿糖、尿蛋白、尿潜血、尿白细胞等检测',
          reason: '筛查泌尿系统感染、肾脏疾病、糖尿病等',
          price: 15,
          importance: 'normal',
          attention: '采集中段尿，避免月经期检查',
        },
        {
          id: 4,
          name: '肝功能检查',
          description: '谷丙转氨酶（ALT）、谷草转氨酶（AST）、胆红素、白蛋白等',
          reason: '评估肝脏功能，筛查肝炎、脂肪肝、肝硬化等肝脏疾病',
          price: 80,
          importance: 'normal',
          attention: '必须空腹8-12小时，检查前一天避免饮酒、油腻食物',
        },
        {
          id: 5,
          name: '肾功能检查',
          description: '肌酐、尿素氮、尿酸等指标检测',
          reason: '评估肾脏功能，筛查慢性肾病、高尿酸血症等',
          price: 60,
          importance: 'normal',
          attention: '建议空腹检查，检查前避免剧烈运动',
        },
        {
          id: 6,
          name: '血脂检查',
          description: '总胆固醇、甘油三酯、高密度脂蛋白（HDL）、低密度脂蛋白（LDL）',
          reason: '筛查高血脂，评估心血管疾病风险',
          price: 60,
          importance: 'normal',
          attention: '必须空腹8-12小时，前三天避免高脂饮食',
        },
        {
          id: 7,
          name: '空腹血糖',
          description: '空腹静脉血糖检测',
          reason: '筛查糖尿病及糖尿病前期',
          price: 10,
          importance: 'normal',
          attention: '必须空腹8-12小时',
        },
        {
          id: 8,
          name: '心电图',
          description: '静态12导联心电图检查',
          reason: '筛查心律失常、心肌缺血、心肌梗死等心脏问题',
          price: 25,
          importance: 'normal',
          attention: '检查时请放松，避免紧张影响结果',
        },
        {
          id: 9,
          name: '胸部X光（DR）',
          description: '胸部正位片或正侧位片',
          reason: '筛查肺部疾病（肺炎、结核、肿瘤等）、心脏大小异常',
          price: 100,
          importance: 'normal',
          attention: '检查时需去除胸部金属物品，孕妇禁止检查',
        },
        {
          id: 10,
          name: '腹部超声',
          description: '肝、胆、胰、脾、双肾超声检查',
          reason: '筛查脂肪肝、肝硬化、胆囊结石、肾囊肿、肾结石等',
          price: 180,
          importance: 'normal',
          attention: '必须空腹8-12小时，检查前一天晚餐清淡',
        },
      ]

      const additionalExams = []

      if (age >= 40) {
        additionalExams.push({
          id: 101,
          name: '糖化血红蛋白',
          description: '反映近2-3个月平均血糖水平',
          reason: '40岁以上人群糖尿病风险增加，更准确地评估血糖控制情况',
          price: 80,
          importance: 'important',
          attention: '无需空腹，可随时检查',
        })
      }

      if (age >= 45 || smoking !== 'no') {
        additionalExams.push({
          id: 102,
          name: '胸部低剂量CT',
          description: '低剂量螺旋CT胸部扫描，辐射量约为普通CT的1/5',
          reason: `${age >= 45 ? '45岁以上' : ''}${smoking !== 'no' ? '吸烟人群' : ''}肺癌风险显著增加，CT比X光更敏感地发现早期肺癌`,
          price: 400,
          importance: 'warning',
          attention: '检查时需去除胸部金属物品，孕妇禁止检查。虽然是低剂量，仍有一定辐射暴露',
        })
      }

      if (gender === 'female') {
        additionalExams.push({
          id: 201,
          name: '乳腺检查',
          description: '乳腺超声检查，40岁以上可加做钼靶',
          reason: '乳腺癌是女性最常见的恶性肿瘤，定期筛查可早期发现',
          price: age >= 40 ? 280 : 120,
          importance: 'important',
          attention: '月经结束后7-10天检查最佳',
        })
        additionalExams.push({
          id: 202,
          name: '妇科检查',
          description: '妇科常规检查、白带常规、TCT（液基薄层细胞学检查）、HPV检测',
          reason: '筛查宫颈癌、妇科炎症等疾病。宫颈癌是唯一可通过筛查预防的癌症',
          price: 350,
          importance: 'warning',
          attention: '避开月经期，检查前24小时避免性生活、阴道冲洗及上药',
        })
        additionalExams.push({
          id: 203,
          name: '盆腔超声',
          description: '子宫、附件超声检查（经腹或经阴道）',
          reason: '筛查子宫肌瘤、卵巢囊肿、盆腔炎症等妇科疾病',
          price: 150,
          importance: 'normal',
          attention: '经腹超声需要憋尿，经阴道超声无需憋尿',
        })
      }

      if (gender === 'male') {
        additionalExams.push({
          id: 301,
          name: '前列腺特异性抗原（PSA）',
          description: '血液PSA检测，筛查前列腺癌',
          reason: '男性50岁以上前列腺癌风险增加，如有家族史可提前至45岁',
          price: 100,
          importance: age >= 50 ? 'warning' : 'important',
          attention: '检查前避免性生活、前列腺按摩、导尿等操作',
        })
        additionalExams.push({
          id: 302,
          name: '前列腺超声',
          description: '经腹或经直肠前列腺超声检查',
          reason: '筛查前列腺增生、前列腺癌等疾病',
          price: 120,
          importance: 'normal',
          attention: '经直肠超声检查前需排便',
        })
      }

      if (familyDiseases.includes('高血压') || age >= 40) {
        additionalExams.push({
          id: 401,
          name: '颈动脉超声',
          description: '颈动脉内膜厚度及斑块检查',
          reason: '评估动脉硬化程度，预测脑卒中风险',
          price: 180,
          importance: 'important',
          attention: '一般无需特殊准备',
        })
      }

      if (familyDiseases.includes('糖尿病') || age >= 45) {
        additionalExams.push({
          id: 402,
          name: '口服葡萄糖耐量试验（OGTT）',
          description: '空腹及服糖后2小时血糖检测',
          reason: '比空腹血糖更敏感地发现糖尿病前期和糖尿病',
          price: 50,
          importance: 'important',
          attention: '必须空腹8-12小时，试验前3天正常饮食，试验过程中不能进食、吸烟、剧烈运动',
        })
      }

      if (familyDiseases.includes('冠心病') || age >= 40 || smoking !== 'no') {
        additionalExams.push({
          id: 403,
          name: '血脂全套',
          description: '除基础血脂外，增加载脂蛋白A、载脂蛋白B、脂蛋白a等',
          reason: '更全面评估心血管疾病风险',
          price: 150,
          importance: 'important',
          attention: '必须空腹8-12小时',
        })
      }

      if (drinking !== 'no' || workType === 'sedentary') {
        additionalExams.push({
          id: 404,
          name: '肝脏瞬时弹性成像（FibroScan）',
          description: '无创评估肝纤维化和脂肪肝程度',
          reason: `${drinking !== 'no' ? '饮酒人群' : ''}${workType === 'sedentary' ? '久坐人群' : ''}脂肪肝风险高，可评估脂肪肝程度`,
          price: 300,
          importance: 'important',
          attention: '建议空腹检查',
        })
      }

      const allExams = [...basicExams, ...additionalExams]

      const summary = {
        totalItems: allExams.length,
        estimatedTotalPrice: allExams.reduce((sum, exam) => sum + exam.price, 0),
        keyRecommendations: additionalExams.map(exam => exam.name).slice(0, 5),
        mainRiskFactors: [],
      }

      if (age >= 40) summary.mainRiskFactors.push('年龄40岁以上')
      if (smoking !== 'no') summary.mainRiskFactors.push('吸烟')
      if (drinking !== 'no') summary.mainRiskFactors.push('饮酒')
      if (workType === 'sedentary') summary.mainRiskFactors.push('久坐工作')
      if (familyDiseases.length > 0) summary.mainRiskFactors.push(`家族病史：${familyDiseases.slice(0, 3).join('、')}`)

      const healthPlan = {
        summary,
        exams: allExams,
        generatedAt: Date.now(),
        userInfo: userInfo,
      }

      setHealthPlan(healthPlan)
      setIsLoading(false)
      navigate('/result')
    }, 3000)
  }

  const handleStartOver = () => {
    hasInitializedRef.current = false
    clearConsultationHistory()
    setCanGeneratePlan(false)
  }

  const hasBasicInfo = userData.basicInfo && (userData.basicInfo.age || userData.basicInfo.gender)

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '16px' }}>
        <Row gutter={[16, 12]} align="middle">
          <Col flex="auto">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Avatar
                size={48}
                style={{
                  background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
                }}
                icon={<RobotOutlined style={{ fontSize: '24px' }} />}
              />
              <div>
                <Title level={4} style={{ margin: 0 }}>AI健康问诊</Title>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  AI将根据您填写的信息进行深入问诊
                </Text>
              </div>
            </div>
          </Col>
          <Col>
            <Space>
              <Button
                icon={<HomeOutlined />}
                onClick={() => navigate('/')}
              >
                首页
              </Button>
              {!hasBasicInfo ? (
                <Button
                  type="primary"
                  icon={<FormOutlined />}
                  onClick={() => navigate('/questionnaire')}
                >
                  填写问卷
                </Button>
              ) : (
                <Button
                  icon={<ArrowLeftOutlined />}
                  onClick={() => navigate('/questionnaire')}
                >
                  修改信息
                </Button>
              )}
            </Space>
          </Col>
        </Row>

        {hasBasicInfo && (
          <div style={{ marginTop: '12px', padding: '12px 16px', background: '#f0f7ff', borderRadius: '8px' }}>
            <Text type="secondary" style={{ marginRight: '12px', fontSize: '12px' }}>
              已收集信息：
            </Text>
            <Space size={[4, 4]} wrap>
              <Tag color="blue" style={{ margin: 0, fontSize: '12px' }}>
                年龄：{userData.basicInfo?.age || '未填写'}岁
              </Tag>
              <Tag color="green" style={{ margin: 0, fontSize: '12px' }}>
                性别：{userData.basicInfo?.gender === 'male' ? '男' : userData.basicInfo?.gender === 'female' ? '女' : '未填写'}
              </Tag>
              <Tag color="purple" style={{ margin: 0, fontSize: '12px' }}>
                地区：{userData.basicInfo?.province || '未填写'}
              </Tag>
              {userData.basicInfo?.workType && (
                <Tag color="orange" style={{ margin: 0, fontSize: '12px' }}>工作类型</Tag>
              )}
              {userData.basicInfo?.smoking !== 'no' && userData.basicInfo?.smoking && (
                <Tag color="red" style={{ margin: 0, fontSize: '12px' }}>吸烟</Tag>
              )}
              {userData.basicInfo?.drinking !== 'no' && userData.basicInfo?.drinking && (
                <Tag color="gold" style={{ margin: 0, fontSize: '12px' }}>饮酒</Tag>
              )}
            </Space>
          </div>
        )}

        {!hasBasicInfo && (
          <Alert
            message="您还没有填写基本健康信息"
            description="建议先填写健康问卷，这样AI可以为您提供更精准的问诊服务。"
            type="warning"
            showIcon
            style={{ marginTop: '12px' }}
            size="small"
          />
        )}
      </div>

      <Row gutter={[16, 16]} style={{ flex: 1, minHeight: 0 }}>
        <Col xs={24} lg={17} style={{ display: 'flex', flexDirection: 'column' }}>
          <Card
            className="card-shadow"
            bordered={false}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
            bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '16px' }}
          >
            <div
              ref={chatContainerRef}
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '12px',
                marginBottom: '12px',
                background: '#fafafa',
                borderRadius: '12px',
                minHeight: '300px',
              }}
            >
              {userData.consultationHistory.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px' }}>
                  <Spin size="large" />
                  <Paragraph style={{ marginTop: '16px', color: '#8c8c8c' }}>
                    正在初始化问诊...
                  </Paragraph>
                </div>
              ) : (
                userData.consultationHistory.map((msg, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      marginBottom: '16px',
                      justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    {msg.role === 'assistant' && (
                      <Avatar
                        size={36}
                        style={{
                          background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
                          flexShrink: 0,
                        }}
                        icon={<RobotOutlined />}
                      />
                    )}

                    <div
                      style={{
                        maxWidth: '80%',
                        minWidth: '100px',
                      }}
                    >
                      <div
                        className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}
                        style={{ whiteSpace: 'pre-line' }}
                      >
                        {msg.content}
                      </div>
                      <div
                        style={{
                          fontSize: '11px',
                          color: '#bfbfbf',
                          marginTop: '4px',
                          textAlign: msg.role === 'user' ? 'right' : 'left',
                        }}
                      >
                        {new Date(msg.timestamp).toLocaleTimeString('zh-CN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>

                    {msg.role === 'user' && (
                      <Avatar
                        size={36}
                        style={{ background: '#1890ff', flexShrink: 0 }}
                        icon={<UserOutlined />}
                      />
                    )}
                  </div>
                ))
              )}

              {isLoading && (
                <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                  <Avatar
                    size={36}
                    style={{
                      background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
                    }}
                    icon={<RobotOutlined />}
                  />
                  <div className="chat-bubble-ai">
                    <div className="loading-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '12px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <TextArea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入您的健康状况或问题，按Enter发送..."
                  size="large"
                  rows={2}
                  disabled={isLoading}
                  style={{ resize: 'none' }}
                />
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isLoading}
                  style={{ height: 'auto', alignSelf: 'flex-end', padding: '8px 16px' }}
                />
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={7} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Card
            className="card-shadow"
            bordered={false}
            size="small"
            title={
              <span>
                <MedicineBoxOutlined style={{ marginRight: '8px' }} />
                快捷操作
              </span>
            }
          >
            <Button
              type="primary"
              block
              icon={<MedicineBoxOutlined />}
              onClick={generatePlan}
              loading={isLoading}
              style={{ marginBottom: '8px', height: '44px' }}
            >
              直接生成体检方案
            </Button>
            <Text type="secondary" style={{ fontSize: '11px', display: 'block' }}>
              基于已填写的信息，立即生成专属体检方案
            </Text>
          </Card>

          <Card
            className="card-shadow"
            bordered={false}
            size="small"
            title="问诊贴士"
          >
            <Alert
              message="信息越详细，方案越精准"
              type="info"
              showIcon
              style={{ marginBottom: '12px', fontSize: '12px' }}
              size="small"
            />

            <div style={{ marginBottom: '12px' }}>
              <Text strong style={{ display: 'block', marginBottom: '6px', fontSize: '12px' }}>
                您可以告诉AI：
              </Text>
              <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '12px' }}>
                <li style={{ marginBottom: '2px', color: '#595959' }}>近期身体不适症状</li>
                <li style={{ marginBottom: '2px', color: '#595959' }}>特定担心的健康问题</li>
                <li style={{ marginBottom: '2px', color: '#595959' }}>以前体检异常项目</li>
                <li style={{ color: '#595959' }}>体检预算范围</li>
              </ul>
            </div>

            <div>
              <Text strong style={{ display: 'block', marginBottom: '6px', fontSize: '12px' }}>
                快捷问题：
              </Text>
              <Space size={[4, 4]} wrap>
                <Button
                  size="small"
                  onClick={() => setInputValue('我最近经常感到疲劳，需要检查什么？')}
                >
                  经常疲劳
                </Button>
                <Button
                  size="small"
                  onClick={() => setInputValue('我想做一个全面的体检，建议检查哪些项目？')}
                >
                  全面体检
                </Button>
                <Button
                  size="small"
                  onClick={() => setInputValue('我的家族有高血压病史，需要特别注意什么？')}
                >
                  家族病史
                </Button>
                <Button
                  size="small"
                  onClick={() => setInputValue('我是40岁女性，应该做哪些妇科检查？')}
                >
                  女性检查
                </Button>
              </Space>
            </div>
          </Card>

          {canGeneratePlan && (
            <Card
              className="card-shadow"
              bordered={false}
              size="small"
            >
              <Alert
                message="信息已足够"
                description="建议生成体检方案"
                type="success"
                showIcon
                style={{ marginBottom: '12px' }}
                size="small"
              />
              <Button
                block
                size="small"
                onClick={handleStartOver}
              >
                重新问诊
              </Button>
            </Card>
          )}
        </Col>
      </Row>
    </div>
  )
}

export default Consultation
