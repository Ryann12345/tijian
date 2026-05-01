import { useState } from 'react'
import {
  Card,
  Form,
  Input,
  InputNumber,
  Select,
  Radio,
  Checkbox,
  Slider,
  Button,
  Row,
  Col,
  Steps,
  Typography,
  Divider,
  Alert,
} from 'antd'
import {
  EnvironmentOutlined,
  UserOutlined,
  ManOutlined,
  WomanOutlined,
  CoffeeOutlined,
  MoonOutlined,
  FireOutlined,
  TeamOutlined,
  MedicineBoxOutlined,
  ArrowRightOutlined,
  ArrowLeftOutlined,
  BulbOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const { Title, Text, Paragraph } = Typography
const { Step } = Steps
const { TextArea } = Input

const Questionnaire = () => {
  const navigate = useNavigate()
  const { updateBasicInfo, userData } = useUser()
  const [currentStep, setCurrentStep] = useState(0)
  const [form] = Form.useForm()

  const steps = [
    {
      title: '基本信息',
      icon: <UserOutlined />,
      description: '了解您的基本情况',
    },
    {
      title: '生活习惯',
      icon: <CoffeeOutlined />,
      description: '工作与日常习惯',
    },
    {
      title: '健康史',
      icon: <MedicineBoxOutlined />,
      description: '家族病史与既往史',
    },
  ]

  const provinces = [
    '北京市', '天津市', '河北省', '山西省', '内蒙古自治区',
    '辽宁省', '吉林省', '黑龙江省', '上海市', '江苏省',
    '浙江省', '安徽省', '福建省', '江西省', '山东省',
    '河南省', '湖北省', '湖南省', '广东省', '广西壮族自治区',
    '海南省', '重庆市', '四川省', '贵州省', '云南省',
    '西藏自治区', '陕西省', '甘肃省', '青海省', '宁夏回族自治区',
    '新疆维吾尔自治区', '台湾省', '香港特别行政区', '澳门特别行政区',
  ]

  const workTypes = [
    { label: '办公室工作（久坐）', value: 'sedentary' },
    { label: '轻度体力劳动', value: 'light' },
    { label: '中度体力劳动', value: 'moderate' },
    { label: '重度体力劳动', value: 'heavy' },
    { label: '轮班工作', value: 'shift' },
  ]

  const sleepQualityOptions = [
    { label: '很好，一觉到天亮', value: 'excellent' },
    { label: '一般，偶尔失眠', value: 'good' },
    { label: '较差，经常失眠或多梦', value: 'poor' },
    { label: '很差，睡眠障碍', value: 'very_poor' },
  ]

  const exerciseFrequencyOptions = [
    { label: '几乎不运动', value: 'never' },
    { label: '每周1-2次', value: 'rarely' },
    { label: '每周3-4次', value: 'sometimes' },
    { label: '每周5次以上', value: 'often' },
  ]

  const familyDiseases = [
    '高血压', '糖尿病', '冠心病', '脑卒中（中风）', '高血脂',
    '肥胖症', '哮喘', '慢性阻塞性肺病', '消化性溃疡',
    '甲状腺疾病', '骨质疏松', '痛风', '精神疾病',
    '乳腺癌', '肺癌', '胃癌', '肝癌', '结直肠癌',
    '前列腺癌', '卵巢癌', '其他遗传性疾病',
  ]

  const pastAbnormalities = [
    '高血压', '高血脂', '高血糖/糖尿病', '肝功能异常', '肾功能异常',
    '甲状腺功能异常', '心电图异常', '胸片/CT异常', '超声检查异常',
    '肿瘤标志物异常', '贫血', '其他血液异常', '妇科检查异常',
    '前列腺检查异常', '眼部检查异常', '其他',
  ]

  const next = () => {
    form.validateFields().then((values) => {
      updateBasicInfo(values)
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
      } else {
        navigate('/consultation')
      }
    })
  }

  const prev = () => {
    setCurrentStep(currentStep - 1)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div>
            <Alert
              icon={<BulbOutlined />}
              message="为了给您提供更精准的体检建议，请如实填写以下信息"
              type="info"
              showIcon
              style={{ marginBottom: '24px' }}
            />

            <Row gutter={[24, 16]}>
              <Col xs={24} lg={12}>
                <Form.Item
                  name="province"
                  label={
                    <span>
                      <EnvironmentOutlined style={{ marginRight: '8px' }} />
                      所在地区
                    </span>
                  }
                  rules={[{ required: true, message: '请选择所在地区' }]}
                >
                  <Select placeholder="请选择省份/直辖市" size="large">
                    {provinces.map((p) => (
                      <Select.Option key={p} value={p}>
                        {p}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} lg={12}>
                <Form.Item
                  name="city"
                  label="城市"
                  rules={[{ required: true, message: '请输入城市' }]}
                >
                  <Input placeholder="请输入城市名称" size="large" />
                </Form.Item>
              </Col>
            </Row>

            <Divider />

            <Row gutter={[24, 16]}>
              <Col xs={24} lg={12}>
                <Form.Item
                  name="age"
                  label={
                    <span>
                      <UserOutlined style={{ marginRight: '8px' }} />
                      年龄
                    </span>
                  }
                  rules={[{ required: true, message: '请输入年龄' }]}
                >
                  <InputNumber
                    min={1}
                    max={120}
                    placeholder="请输入年龄"
                    size="large"
                    style={{ width: '100%' }}
                    addonAfter="岁"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} lg={12}>
                <Form.Item
                  name="gender"
                  label="性别"
                  rules={[{ required: true, message: '请选择性别' }]}
                >
                  <Radio.Group size="large" style={{ display: 'flex', gap: '16px' }}>
                    <Radio.Button value="male">
                      <ManOutlined style={{ marginRight: '4px' }} />
                      男
                    </Radio.Button>
                    <Radio.Button value="female">
                      <WomanOutlined style={{ marginRight: '4px' }} />
                      女
                    </Radio.Button>
                  </Radio.Group>
                </Form.Item>
              </Col>
            </Row>

            <Divider />

            <Row gutter={[24, 16]}>
              <Col xs={24} lg={12}>
                <Form.Item
                  name="height"
                  label="身高"
                >
                  <InputNumber
                    min={50}
                    max={250}
                    placeholder="请输入身高"
                    size="large"
                    style={{ width: '100%' }}
                    addonAfter="cm"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} lg={12}>
                <Form.Item
                  name="weight"
                  label="体重"
                >
                  <InputNumber
                    min={10}
                    max={300}
                    placeholder="请输入体重"
                    size="large"
                    style={{ width: '100%' }}
                    addonAfter="kg"
                  />
                </Form.Item>
              </Col>
            </Row>
          </div>
        )

      case 1:
        return (
          <div>
            <Form.Item
              name="workType"
              label={
                <span>
                  <CoffeeOutlined style={{ marginRight: '8px' }} />
                  工作性质
                </span>
              }
              rules={[{ required: true, message: '请选择工作性质' }]}
            >
              <Radio.Group size="large">
                {workTypes.map((item) => (
                  <Radio key={item.value} value={item.value}>
                    {item.label}
                  </Radio>
                ))}
              </Radio.Group>
            </Form.Item>

            <Divider />

            <Form.Item
              name="workHoursPerDay"
              label="每日工作时长"
            >
              <Slider
                min={4}
                max={16}
                marks={{
                  4: '4小时',
                  8: '8小时',
                  12: '12小时',
                  16: '16小时',
                }}
                defaultValue={8}
              />
            </Form.Item>

            <Divider />

            <Form.Item
              name="sleepHours"
              label={
                <span>
                  <MoonOutlined style={{ marginRight: '8px' }} />
                  每日平均睡眠时长
                </span>
              }
            >
              <Slider
                min={3}
                max={12}
                step={0.5}
                marks={{
                  3: '3小时',
                  6: '6小时',
                  8: '8小时',
                  12: '12小时',
                }}
                defaultValue={7}
              />
            </Form.Item>

            <Form.Item
              name="sleepQuality"
              label="睡眠质量"
            >
              <Radio.Group size="large">
                {sleepQualityOptions.map((item) => (
                  <Radio key={item.value} value={item.value}>
                    {item.label}
                  </Radio>
                ))}
              </Radio.Group>
            </Form.Item>

            <Divider />

            <Form.Item
              name="exerciseFrequency"
              label={
                <span>
                  <FireOutlined style={{ marginRight: '8px' }} />
                  运动频率
                </span>
              }
            >
              <Radio.Group size="large">
                {exerciseFrequencyOptions.map((item) => (
                  <Radio key={item.value} value={item.value}>
                    {item.label}
                  </Radio>
                ))}
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="smoking"
              label="是否吸烟"
              rules={[{ required: true, message: '请选择' }]}
            >
              <Radio.Group size="large">
                <Radio value="no">不吸烟</Radio>
                <Radio value="occasional">偶尔（每月少于10支）</Radio>
                <Radio value="light">轻度（每日少于10支）</Radio>
                <Radio value="moderate">中度（每日10-20支）</Radio>
                <Radio value="heavy">重度（每日20支以上）</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="drinking"
              label="饮酒情况"
              rules={[{ required: true, message: '请选择' }]}
            >
              <Radio.Group size="large">
                <Radio value="no">不饮酒</Radio>
                <Radio value="occasional">偶尔（每月少于4次）</Radio>
                <Radio value="weekly">每周几次</Radio>
                <Radio value="daily">几乎每天</Radio>
              </Radio.Group>
            </Form.Item>
          </div>
        )

      case 2:
        return (
          <div>
            <Alert
              message="家族病史信息"
              description="了解家族病史可以帮助评估您的遗传风险，推荐更有针对性的检查项目"
              type="warning"
              showIcon
              style={{ marginBottom: '24px' }}
            />

            <Form.Item
              name="familyDiseases"
              label={
                <span>
                  <TeamOutlined style={{ marginRight: '8px' }} />
                  家族病史（直系亲属）
                </span>
              }
            >
              <Checkbox.Group style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {familyDiseases.map((disease) => (
                  <Checkbox key={disease} value={disease}>
                    {disease}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </Form.Item>

            <Form.Item
              name="familyDiseasesOther"
              label="其他家族病史"
            >
              <TextArea
                rows={2}
                placeholder="请补充其他家族病史信息（如有）"
              />
            </Form.Item>

            <Divider />

            <Alert
              message="既往体检异常"
              description="如果您以前体检中有异常结果，AI会重点关注相关项目"
              type="info"
              showIcon
              style={{ marginBottom: '24px' }}
            />

            <Form.Item
              name="pastAbnormalities"
              label={
                <span>
                  <MedicineBoxOutlined style={{ marginRight: '8px' }} />
                  既往体检异常项目
                </span>
              }
            >
              <Checkbox.Group style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {pastAbnormalities.map((item) => (
                  <Checkbox key={item} value={item}>
                    {item}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </Form.Item>

            <Form.Item
              name="pastAbnormalitiesDetail"
              label="详细描述（可选）"
            >
              <TextArea
                rows={3}
                placeholder="请详细描述以前体检中发现的异常情况，包括时间、项目名称、具体数值等（如有）"
              />
            </Form.Item>

            <Form.Item
              name="symptoms"
              label="近期不适症状（可选）"
            >
              <TextArea
                rows={3}
                placeholder="如果您近期有任何不适症状，请在此描述，这将帮助AI为您推荐更合适的检查项目"
              />
            </Form.Item>

            <Divider />

            <Form.Item
              name="hasChronicDisease"
              label="是否有慢性疾病或长期服药"
              rules={[{ required: true, message: '请选择' }]}
            >
              <Radio.Group size="large">
                <Radio value="no">没有</Radio>
                <Radio value="yes">有</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              noStyle
              shouldUpdate={(prevValues, currentValues) =>
                prevValues.hasChronicDisease !== currentValues.hasChronicDisease
              }
            >
              {({ getFieldValue }) =>
                getFieldValue('hasChronicDisease') === 'yes' ? (
                  <Form.Item
                    name="chronicDiseaseDetail"
                    label="请描述慢性疾病或服药情况"
                    rules={[{ required: true, message: '请描述' }]}
                  >
                    <TextArea
                      rows={3}
                      placeholder="请描述您的慢性疾病情况或正在服用的药物"
                    />
                  </Form.Item>
                ) : null
              }
            </Form.Item>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <Title level={2}>健康评估问卷</Title>
        <Paragraph style={{ color: '#8c8c8c' }}>
          请花几分钟时间完成这份健康问卷，AI将基于您的回答生成专属体检方案
        </Paragraph>
      </div>

      <Steps
        current={currentStep}
        onChange={setCurrentStep}
        items={steps.map((step, index) => ({
          title: step.title,
          icon: step.icon,
          description: step.description,
        }))}
        style={{ marginBottom: '48px' }}
        size="small"
      />

      <Card className="card-shadow" bordered={false}>
        <Form
          form={form}
          layout="vertical"
          size="large"
          initialValues={userData.basicInfo || {
            sleepHours: 7,
            workHoursPerDay: 8,
            smoking: 'no',
            drinking: 'no',
            hasChronicDisease: 'no',
          }}
        >
          {renderStepContent()}

          <Divider />

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              size="large"
              onClick={prev}
              disabled={currentStep === 0}
              icon={<ArrowLeftOutlined />}
              style={{ padding: '0 24px', height: '48px' }}
            >
              上一步
            </Button>

            <Button
              type="primary"
              size="large"
              onClick={next}
              icon={currentStep === steps.length - 1 ? <ArrowRightOutlined /> : null}
              style={{ padding: '0 32px', height: '48px' }}
            >
              {currentStep === steps.length - 1 ? '开始AI问诊' : '下一步'}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  )
}

export default Questionnaire
