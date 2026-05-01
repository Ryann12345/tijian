import { useRef, useState } from 'react'
import {
  Card,
  Row,
  Col,
  Typography,
  Statistic,
  Tag,
  Button,
  Divider,
  List,
  Badge,
  Space,
  Alert,
  Collapse,
  Empty,
  message,
} from 'antd'
import {
  MedicineBoxOutlined,
  InfoCircleOutlined,
  SafetyCertificateOutlined,
  WarningOutlined,
  DownloadOutlined,
  FilePdfOutlined,
  CopyOutlined,
  ShopOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const { Title, Text, Paragraph } = Typography
const { Panel } = Collapse

const Result = () => {
  const navigate = useNavigate()
  const { userData } = useUser()
  const [isExporting, setIsExporting] = useState(false)
  const pdfContentRef = useRef(null)

  const healthPlan = userData.healthPlan

  if (!healthPlan) {
    return (
      <div style={{ textAlign: 'center', padding: '64px' }}>
        <Empty
          description="暂无体检方案数据"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
        <Button
          type="primary"
          onClick={() => navigate('/questionnaire')}
          style={{ marginTop: '24px' }}
        >
          开始健康评估
        </Button>
      </div>
    )
  }

  const { summary, exams, userInfo } = healthPlan

  const getImportanceTag = (importance) => {
    switch (importance) {
      case 'warning':
        return <Tag color="red" icon={<WarningOutlined />}>重点关注</Tag>
      case 'important':
        return <Tag color="orange" icon={<InfoCircleOutlined />}>推荐检查</Tag>
      default:
        return <Tag color="blue">常规检查</Tag>
    }
  }

  const getExamCardClass = (importance) => {
    switch (importance) {
      case 'warning':
        return 'result-card warning'
      case 'important':
        return 'result-card important'
      default:
        return 'result-card'
    }
  }

  const exportToPDF = async () => {
    if (!pdfContentRef.current) return

    setIsExporting(true)
    message.loading('正在生成PDF...', 0)

    try {
      const canvas = await html2canvas(pdfContentRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = canvas.width
      const imgHeight = canvas.height
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
      const imgX = (pdfWidth - imgWidth * ratio) / 2
      const imgY = 0

      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio)

      let heightLeft = imgHeight * ratio - pdfHeight
      let position = -pdfHeight

      while (heightLeft >= 0) {
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', imgX, position, imgWidth * ratio, imgHeight * ratio)
        heightLeft -= pdfHeight
        position -= pdfHeight
      }

      pdf.save(`体检方案_${new Date().toISOString().split('T')[0]}.pdf`)
      message.success('PDF导出成功！')
    } catch (error) {
      console.error('PDF导出错误:', error)
      message.error('PDF导出失败，请重试')
    } finally {
      setIsExporting(false)
    }
  }

  const copyToClipboard = () => {
    const text = `
AI体检方案 - 生成时间：${new Date(healthPlan.generatedAt).toLocaleString('zh-CN')}

【用户信息】
年龄：${userInfo?.age || '未填写'}岁
性别：${userInfo?.gender === 'male' ? '男' : userInfo?.gender === 'female' ? '女' : '未填写'}
地区：${userInfo?.province || '未填写'} ${userInfo?.city || ''}

【方案摘要】
推荐检查项目：${summary.totalItems}项
预估总费用：约 ¥${summary.estimatedTotalPrice}
主要风险因素：${summary.mainRiskFactors.length > 0 ? summary.mainRiskFactors.join('、') : '无特殊风险因素'}

【检查项目列表】
${exams.map((exam, index) => `
${index + 1}. ${exam.name}
   项目描述：${exam.description}
   推荐原因：${exam.reason}
   预估费用：¥${exam.price}
   注意事项：${exam.attention}
`).join('')}

【温馨提示】
本方案由AI根据您提供的信息生成，仅供参考。实际检查项目请咨询专业医生，以医生建议为准。
`.trim()

    navigator.clipboard.writeText(text).then(() => {
      message.success('已复制到剪贴板')
    }).catch(() => {
      message.error('复制失败，请手动复制')
    })
  }

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <Title level={2}>
          <MedicineBoxOutlined style={{ marginRight: '12px' }} />
          您的专属体检方案
        </Title>
        <Paragraph style={{ color: '#8c8c8c' }}>
          方案已根据您的年龄、性别、生活习惯和健康风险因素定制
        </Paragraph>
      </div>

      {/* 操作按钮 */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
        <Button
          type="primary"
          icon={<FilePdfOutlined />}
          onClick={exportToPDF}
          loading={isExporting}
          size="large"
        >
          导出PDF
        </Button>
        <Button
          icon={<CopyOutlined />}
          onClick={copyToClipboard}
          size="large"
        >
          复制方案
        </Button>
        <Button
          icon={<ShopOutlined />}
          onClick={() => navigate('/hospital')}
          size="large"
        >
          查看附近医院
        </Button>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/consultation')}
          size="large"
        >
          返回问诊
        </Button>
      </div>

      <div ref={pdfContentRef}>
        {/* 方案摘要卡片 */}
        <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
          <Col xs={24} sm={12} lg={6}>
            <Card className="card-shadow" bordered={false}>
              <Statistic
                title="推荐检查项目"
                value={summary.totalItems}
                suffix="项"
                prefix={<MedicineBoxOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="card-shadow" bordered={false}>
              <Statistic
                title="预估总费用"
                value={summary.estimatedTotalPrice}
                prefix="¥"
                suffix="起"
                valueStyle={{ color: '#fa8c16' }}
              />
              <Text type="secondary" style={{ fontSize: '12px' }}>
                具体费用以医院实际收费为准
              </Text>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="card-shadow" bordered={false}>
              <Statistic
                title="重点关注项目"
                value={exams.filter(e => e.importance === 'warning' || e.importance === 'important').length}
                suffix="项"
                valueStyle={{ color: '#ff4d4f' }}
              />
              <div style={{ marginTop: '8px' }}>
                {exams.filter(e => e.importance === 'warning').length > 0 && (
                  <Tag color="red" style={{ marginRight: '8px' }}>
                    高优先 {exams.filter(e => e.importance === 'warning').length}
                  </Tag>
                )}
                {exams.filter(e => e.importance === 'important').length > 0 && (
                  <Tag color="orange">
                    中优先 {exams.filter(e => e.importance === 'important').length}
                  </Tag>
                )}
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="card-shadow" bordered={false}>
              <Statistic
                title="方案生成时间"
                valueStyle={{ fontSize: '16px', color: '#52c41a' }}
              />
              <Text style={{ color: '#52c41a', fontSize: '14px' }}>
                {new Date(healthPlan.generatedAt).toLocaleString('zh-CN')}
              </Text>
            </Card>
          </Col>
        </Row>

        {/* 用户信息和风险因素 */}
        <Card className="card-shadow" bordered={false} style={{ marginBottom: '24px' }}>
          <Title level={4} style={{ marginBottom: '16px' }}>
            <SafetyCertificateOutlined style={{ marginRight: '8px', color: '#52c41a' }} />
            个人健康风险评估
          </Title>

          <Row gutter={[32, 16]}>
            <Col xs={24} lg={12}>
              <div>
                <Text strong style={{ display: 'block', marginBottom: '12px' }}>
                  基本信息
                </Text>
                <Row gutter={[16, 8]}>
                  <Col span={12}>
                    <Text type="secondary">年龄：</Text>
                    <Text strong>{userInfo?.age || '未填写'}岁</Text>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary">性别：</Text>
                    <Text strong>
                      {userInfo?.gender === 'male' ? '男' : userInfo?.gender === 'female' ? '女' : '未填写'}
                    </Text>
                  </Col>
                  <Col span={12}>
                    <Text type="secondary">地区：</Text>
                    <Text strong>{userInfo?.province || '未填写'}</Text>
                  </Col>
                  {userInfo?.height && userInfo?.weight && (
                    <Col span={12}>
                      <Text type="secondary">BMI：</Text>
                      <Text strong>
                        {(userInfo.weight / Math.pow(userInfo.height / 100, 2)).toFixed(1)}
                      </Text>
                    </Col>
                  )}
                </Row>
              </div>
            </Col>

            <Col xs={24} lg={12}>
              <div>
                <Text strong style={{ display: 'block', marginBottom: '12px' }}>
                  风险因素分析
                </Text>
                {summary.mainRiskFactors && summary.mainRiskFactors.length > 0 ? (
                  <Space wrap>
                    {summary.mainRiskFactors.map((factor, index) => (
                      <Tag key={index} color="orange" style={{ fontSize: '14px', padding: '4px 12px' }}>
                        <WarningOutlined style={{ marginRight: '4px' }} />
                        {factor}
                      </Tag>
                    ))}
                  </Space>
                ) : (
                  <Text type="secondary">暂无特殊风险因素，继续保持健康生活方式！</Text>
                )}
              </div>
            </Col>
          </Row>
        </Card>

        {/* 检查项目详情 */}
        <Card className="card-shadow" bordered={false}>
          <Title level={4} style={{ marginBottom: '16px' }}>
            <MedicineBoxOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
            推荐检查项目详情
          </Title>

          <Alert
            message="温馨提示"
            description="以下检查项目仅供参考，具体项目和时间安排请咨询专业医生。不同医院的检查费用可能有所差异。"
            type="info"
            showIcon
            style={{ marginBottom: '24px' }}
          />

          {/* 优先显示重点关注项目 */}
          {exams.filter(e => e.importance === 'warning').length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <Title level={5} style={{ color: '#ff4d4f', marginBottom: '16px' }}>
                <Badge status="error" /> 重点关注项目
                <Text type="secondary" style={{ fontSize: '14px', fontWeight: 'normal', marginLeft: '8px' }}>
                  强烈建议优先考虑
                </Text>
              </Title>
              {exams
                .filter(e => e.importance === 'warning')
                .map((exam) => (
                  <div key={exam.id} className={getExamCardClass(exam.importance)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <Text strong style={{ fontSize: '16px' }}>
                          {exam.name}
                        </Text>
                        <div style={{ marginTop: '4px' }}>
                          {getImportanceTag(exam.importance)}
                          <span className="price-tag" style={{ marginLeft: '8px' }}>
                            约 ¥{exam.price}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Paragraph style={{ marginBottom: '8px', color: '#595959' }}>
                      <Text strong>项目描述：</Text>
                      {exam.description}
                    </Paragraph>

                    <Paragraph style={{ marginBottom: '8px', color: '#595959' }}>
                      <Text strong style={{ color: '#1890ff' }}>推荐原因：</Text>
                      {exam.reason}
                    </Paragraph>

                    <div className="attention-box">
                      <WarningOutlined />
                      <Text strong>检查前注意事项：</Text>
                      <Text style={{ marginLeft: '4px' }}>{exam.attention}</Text>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 推荐检查项目 */}
          {exams.filter(e => e.importance === 'important').length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <Title level={5} style={{ color: '#fa8c16', marginBottom: '16px' }}>
                <Badge status="warning" /> 推荐检查项目
                <Text type="secondary" style={{ fontSize: '14px', fontWeight: 'normal', marginLeft: '8px' }}>
                  建议根据预算考虑
                </Text>
              </Title>
              {exams
                .filter(e => e.importance === 'important')
                .map((exam) => (
                  <div key={exam.id} className={getExamCardClass(exam.importance)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <Text strong style={{ fontSize: '16px' }}>
                          {exam.name}
                        </Text>
                        <div style={{ marginTop: '4px' }}>
                          {getImportanceTag(exam.importance)}
                          <span className="price-tag" style={{ marginLeft: '8px' }}>
                            约 ¥{exam.price}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Paragraph style={{ marginBottom: '8px', color: '#595959' }}>
                      <Text strong>项目描述：</Text>
                      {exam.description}
                    </Paragraph>

                    <Paragraph style={{ marginBottom: '8px', color: '#595959' }}>
                      <Text strong style={{ color: '#fa8c16' }}>推荐原因：</Text>
                      {exam.reason}
                    </Paragraph>

                    <div className="attention-box" style={{ background: '#fffbe6', borderColor: '#ffe58f' }}>
                      <InfoCircleOutlined style={{ color: '#faad14' }} />
                      <Text strong>注意事项：</Text>
                      <Text style={{ marginLeft: '4px' }}>{exam.attention}</Text>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* 常规检查项目 - 使用折叠面板 */}
          {exams.filter(e => e.importance === 'normal').length > 0 && (
            <div>
              <Collapse
                defaultActiveKey={['1']}
                expandIconPosition="end"
                style={{ background: 'transparent', border: 'none' }}
              >
                <Panel
                  header={
                    <span style={{ fontSize: '16px', fontWeight: 500 }}>
                      <Badge status="processing" /> 常规基础检查
                      <Text type="secondary" style={{ fontSize: '14px', marginLeft: '8px' }}>
                        ({exams.filter(e => e.importance === 'normal').length}项)
                      </Text>
                    </span>
                  }
                  key="1"
                >
                  {exams
                    .filter(e => e.importance === 'normal')
                    .map((exam) => (
                      <div
                        key={exam.id}
                        style={{
                          background: '#fafafa',
                          borderRadius: '8px',
                          padding: '16px',
                          marginBottom: '12px',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <Text strong>{exam.name}</Text>
                          <span className="price-tag" style={{ fontSize: '12px' }}>
                            约 ¥{exam.price}
                          </span>
                        </div>
                        <Paragraph style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#595959' }}>
                          {exam.description}
                        </Paragraph>
                        <Text type="secondary" style={{ fontSize: '13px' }}>
                          <InfoCircleOutlined style={{ marginRight: '4px' }} />
                          {exam.attention}
                        </Text>
                      </div>
                    ))}
                </Panel>
              </Collapse>
            </div>
          )}
        </Card>

        {/* 费用汇总 */}
        <Card className="card-shadow" bordered={false} style={{ marginTop: '24px' }}>
          <Title level={4}>费用预估汇总</Title>
          <Row gutter={[24, 16]} style={{ marginTop: '16px' }}>
            <Col xs={12} sm={8}>
              <Card size="small" bordered={false} style={{ background: '#fff2f0' }}>
                <Text type="secondary">重点关注项目</Text>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#ff4d4f', marginTop: '4px' }}>
                  ¥{exams.filter(e => e.importance === 'warning').reduce((s, e) => s + e.price, 0)}
                </div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  {exams.filter(e => e.importance === 'warning').length}项
                </Text>
              </Card>
            </Col>
            <Col xs={12} sm={8}>
              <Card size="small" bordered={false} style={{ background: '#fff7e6' }}>
                <Text type="secondary">推荐检查项目</Text>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#fa8c16', marginTop: '4px' }}>
                  ¥{exams.filter(e => e.importance === 'important').reduce((s, e) => s + e.price, 0)}
                </div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  {exams.filter(e => e.importance === 'important').length}项
                </Text>
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card size="small" bordered={false} style={{ background: '#e6f7ff' }}>
                <Text type="secondary">常规基础项目</Text>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#1890ff', marginTop: '4px' }}>
                  ¥{exams.filter(e => e.importance === 'normal').reduce((s, e) => s + e.price, 0)}
                </div>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  {exams.filter(e => e.importance === 'normal').length}项
                </Text>
              </Card>
            </Col>
          </Row>

          <Divider />

          <div style={{ textAlign: 'center', padding: '16px', background: 'linear-gradient(135deg, #f6ffed 0%, #e6f7ff 100%)', borderRadius: '8px' }}>
            <Text type="secondary" style={{ display: 'block' }}>整体预估总费用</Text>
            <div style={{ fontSize: '36px', fontWeight: 700, color: '#1890ff', marginTop: '8px' }}>
              ¥{summary.estimatedTotalPrice}
              <Text type="secondary" style={{ fontSize: '14px', fontWeight: 'normal', marginLeft: '8px' }}>
                起
              </Text>
            </div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              * 以上价格为预估参考，实际费用以医院收费为准
            </Text>
          </div>
        </Card>
      </div>

      {/* 底部操作区 */}
      <div style={{ textAlign: 'center', marginTop: '32px', padding: '24px', background: 'white', borderRadius: '12px' }}>
        <Title level={4}>下一步建议</Title>
        <Paragraph style={{ color: '#8c8c8c', marginBottom: '24px' }}>
          您可以查看附近的医院体检套餐，或者重新调整您的健康信息
        </Paragraph>
        <Space size="middle" wrap>
          <Button
            type="primary"
            size="large"
            icon={<ShopOutlined />}
            onClick={() => navigate('/hospital')}
          >
            查看附近医院
          </Button>
          <Button
            size="large"
            icon={<FilePdfOutlined />}
            onClick={exportToPDF}
            loading={isExporting}
          >
            导出PDF
          </Button>
          <Button
            size="large"
            onClick={() => navigate('/questionnaire')}
          >
            重新评估
          </Button>
        </Space>
      </div>

      <Divider />

      <Alert
        message="免责声明"
        description="本体检方案由AI系统根据您提供的信息生成，仅供参考，不能替代专业医生的诊断和建议。如有任何健康问题，请及时就医。检查前请务必咨询医生，特别是如果您有慢性疾病或正在服用药物。"
        type="warning"
        showIcon
      />
    </div>
  )
}

export default Result
