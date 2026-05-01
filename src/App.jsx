import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import MainLayout from './components/Layout/MainLayout'
import Home from './pages/Home'
import Questionnaire from './pages/Questionnaire'
import Consultation from './pages/Consultation'
import Result from './pages/Result'
import HospitalRecommend from './pages/HospitalRecommend'
import { UserProvider } from './context/UserContext'

function App() {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: '#1890ff',
          borderRadius: 8,
        },
      }}
    >
      <UserProvider>
        <BrowserRouter>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/questionnaire" element={<Questionnaire />} />
              <Route path="/consultation" element={<Consultation />} />
              <Route path="/result" element={<Result />} />
              <Route path="/hospital" element={<HospitalRecommend />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </UserProvider>
    </ConfigProvider>
  )
}

export default App
