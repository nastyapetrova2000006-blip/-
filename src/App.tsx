import { useMemo, useState } from 'react'
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Carousel,
  Col,
  Collapse,
  ConfigProvider,
  Descriptions,
  Divider,
  Drawer,
  Flex,
  Form,
  Input,
  Layout,
  List,
  Menu,
  Modal,
  Progress,
  Rate,
  Result,
  Row,
  Segmented,
  Space,
  Statistic,
  Steps,
  Tabs,
  Tag,
  Timeline,
  Tooltip,
  Typography,
  notification,
  message,
  theme,
} from 'antd'
import {
  ApartmentOutlined,
  BulbOutlined,
  CoffeeOutlined,
  CrownOutlined,
  CustomerServiceOutlined,
  FileTextOutlined,
  FireOutlined,
  FundOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  TrophyOutlined,
  UserOutlined,
} from '@ant-design/icons'
import './App.css'

const { Header, Sider, Content, Footer } = Layout
const { Title, Text, Paragraph } = Typography

type MenuKey = 'profile' | 'experience' | 'skills' | 'contact'

function App() {
  const [selected, setSelected] = useState<MenuKey>('profile')
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [hireModalOpen, setHireModalOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [api, contextHolder] = notification.useNotification()
  const [msgApi, msgContextHolder] = message.useMessage()
  const { token } = theme.useToken()

  const menuItems = useMemo(
    () => [
      { key: 'profile', icon: <UserOutlined />, label: 'Профиль' },
      { key: 'experience', icon: <ApartmentOutlined />, label: 'Опыт' },
      { key: 'skills', icon: <ToolOutlined />, label: 'Навыки' },
      { key: 'contact', icon: <CustomerServiceOutlined />, label: 'Контакты' },
    ],
    [],
  )

  const headline = 'Электрик высшего разряда'
  const subline =
    'Работал на разных заводах, щиты собирал с закрытыми глазами. Скромность — мой главный инструмент после индикаторной отвёртки.'
  const bestBadge = (
    <Badge
      count="самый лучший (по версии мамы)"
      style={{
        backgroundColor: token.colorSuccess,
        boxShadow: `0 0 0 1px ${token.colorSuccessBorder} inset`,
      }}
    />
  )

  const openHire = () => {
    setHireModalOpen(true)
    msgApi.info('Открываю форму: обещаю без искр и приключений (если не просите «наживую под напряжением»).')
  }

  const openDrawer = () => {
    setDrawerOpen(true)
    api.info({
      message: 'Портфолио включено',
      description: 'Тут всё строго: сертификаты, отзывы и “до/после” (без реальных фото, зато с гордостью).',
      placement: 'topRight',
    })
  }

  const onSubmitContact = async (values: {
    name: string
    phone: string
    task: string
    urgency: string
    scope: string
    comment?: string
  }) => {
    setSubmitted(true)

    api.success({
      message: 'Заявка принята',
      description:
        `Имя: ${values.name}. Телефон: ${values.phone}. ` +
        `Задача: ${values.task}. Срочность: ${values.urgency}. Объём: ${values.scope}.`,
      placement: 'topRight',
      icon: <ThunderboltOutlined />,
    })

    msgApi.success('Отлично! Сейчас “включу мозг” и “выключу автомат” — в правильном порядке.')
  }

  const renderProfile = () => (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <div className="hero softShadow">
        <Flex justify="space-between" align="flex-start" wrap="wrap" gap={12}>
          <Space size={14} align="start">
            <Avatar
              size={72}
              icon={<UserOutlined />}
              style={{ background: token.colorPrimary }}
            />
            <div>
              <Space align="center" wrap>
                <Title level={2} style={{ margin: 0 }}>
                  {headline} <CrownOutlined />
                </Title>
                {bestBadge}
              </Space>
              <Text type="secondary">{subline}</Text>
              <div style={{ marginTop: 10 }}>
                <Space wrap>
                  <Tag icon={<SafetyCertificateOutlined />} color="green">
                    Допуск: “почти всё можно”
                  </Tag>
                  <Tag icon={<FireOutlined />} color="volcano">
                    Искорки: только в глазах
                  </Tag>
                  <Tag icon={<BulbOutlined />} color="gold">
                    Освещение: “как в кино”
                  </Tag>
                  <Tag icon={<SettingOutlined />} color="blue">
                    Щиты: красиво и по маркировке
                  </Tag>
                </Space>
              </div>
            </div>
          </Space>

          <Space wrap>
            <Tooltip title="Показать портфолио">
              <Button icon={<FileTextOutlined />} onClick={openDrawer}>
                Портфолио
              </Button>
            </Tooltip>
            <Button type="primary" icon={<ThunderboltOutlined />} onClick={openHire}>
              Нанять “лучшего”
            </Button>
          </Space>
        </Flex>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card className="kpiCard softShadow" title="Статистика (очень научно)">
            <Space direction="vertical" style={{ width: '100%' }} size={12}>
              <Statistic title="Заводов пережито" value={7} prefix={<ApartmentOutlined />} />
              <Statistic title="Щитов укрощено" value={128} prefix={<SettingOutlined />} />
              <Statistic title="Розеток поставлено" value={2048} prefix={<ToolOutlined />} />
              <Divider style={{ margin: '8px 0' }} />
              <Text type="secondary">Уровень “самый лучший”:</Text>
              <Rate allowHalf defaultValue={5} />
            </Space>
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card className="kpiCard softShadow" title="Кто я и что умею (в двух словах, но на 5 экранах)">
            <Descriptions column={1} size="middle" bordered>
              <Descriptions.Item label="Профессия">
                Электрик высшего разряда, “гладит провода взглядом”.
              </Descriptions.Item>
              <Descriptions.Item label="Специализация">
                Щиты, автоматика, освещение, диагностика, “почему снова выбивает”.
              </Descriptions.Item>
              <Descriptions.Item label="Любимая фраза клиента">
                «Да там делов на 5 минут…»
              </Descriptions.Item>
              <Descriptions.Item label="Любимая фраза электрика">
                «Сейчас прозвоню. Потом поговорим.»
              </Descriptions.Item>
            </Descriptions>

            <Divider />

            <Row gutter={[12, 12]}>
              <Col xs={24} sm={12} lg={8}>
                <Card size="small" className="softShadow">
                  <Text type="secondary">Аккуратность</Text>
                  <Progress percent={96} />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={8}>
                <Card size="small" className="softShadow">
                  <Text type="secondary">Скорость</Text>
                  <Progress percent={88} status="active" />
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={8}>
                <Card size="small" className="softShadow">
                  <Text type="secondary">Сдержанность</Text>
                  <Progress percent={42} status="exception" />
                </Card>
              </Col>
            </Row>

            <Divider />

            <Alert
              type="info"
              showIcon
              icon={<CoffeeOutlined />}
              message="Важно!"
              description="Чай/кофе ускоряет диагностику на 17%. Научно не доказано, но на практике — железно."
            />
          </Card>
        </Col>
      </Row>
    </Space>
  )

  const renderExperience = () => (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Card className="softShadow" title="Опыт: заводы, цеха, легенды">
        <Paragraph style={{ marginTop: 0 }}>
          Работал на разных заводах — там, где воздух пахнет металлом, а слова “быстренько подключи” звучат как вызов.
        </Paragraph>

        <Timeline
          mode="left"
          items={[
            {
              label: '2018–2019',
              children: (
                <Space direction="vertical" size={4}>
                  <Text strong>Завод “Сталь и Нервы”</Text>
                  <Text type="secondary">Освещение цехов, замена линий, “почему моргает”.</Text>
                  <Tag color="gold" icon={<BulbOutlined />}>
                    Свет как у режиссёра
                  </Tag>
                </Space>
              ),
            },
            {
              label: '2019–2021',
              children: (
                <Space direction="vertical" size={4}>
                  <Text strong>Комбинат “Автомат и Автомат”</Text>
                  <Text type="secondary">Щиты, автоматы, маркировка, порядок (иногда).</Text>
                  <Tag color="blue" icon={<SettingOutlined />}>
                    Щиты: красиво, ровно
                  </Tag>
                </Space>
              ),
            },
            {
              label: '2021–2023',
              children: (
                <Space direction="vertical" size={4}>
                  <Text strong>Площадка “Искра &amp; Провод”</Text>
                  <Text type="secondary">Диагностика, аварийные выезды, “всё было нормально”.</Text>
                  <Tag color="volcano" icon={<ThunderboltOutlined />}>
                    Аварийка: без паники
                  </Tag>
                </Space>
              ),
            },
            {
              label: '2023–сейчас',
              children: (
                <Space direction="vertical" size={4}>
                  <Text strong>Свободный мастер (уровень: мифический)</Text>
                  <Text type="secondary">Любые объекты: от “одна розетка” до “сделай как на заводе”.</Text>
                  <Tag color="green" icon={<TrophyOutlined />}>
                    Репутация: держится на делах
                  </Tag>
                </Space>
              ),
            },
          ]}
        />
      </Card>

      <Card className="softShadow" title="Как обычно идёт работа">
        <Steps
          current={2}
          items={[
            { title: 'Осмотр', description: 'Смотрю, слушаю, нюхаю “подозрительный запах”' },
            { title: 'Диагностика', description: 'Прозвон, измерения, “а где ноль?”' },
            { title: 'Решение', description: 'Делаю как надо, а не как “дед учил”' },
            { title: 'Сдача', description: 'Проверка, порядок, подпись “без вопросов”' },
          ]}
        />
      </Card>
    </Space>
  )

  const renderSkills = () => (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card className="softShadow" title="Скиллы (без скромности, но с юмором)">
            <List
              bordered
              dataSource={[
                { title: 'Сборка щитов', icon: <SettingOutlined /> },
                { title: 'Автоматика и защита', icon: <SafetyCertificateOutlined /> },
                { title: 'Освещение', icon: <BulbOutlined /> },
                { title: 'Диагностика “почему выбивает”', icon: <FundOutlined /> },
                { title: 'Кабель-менеджмент (да, это важно)', icon: <ToolOutlined /> },
              ]}
              renderItem={(item) => (
                <List.Item>
                  <Space>
                    {item.icon}
                    <Text>{item.title}</Text>
                  </Space>
                </List.Item>
              )}
            />
            <Divider />
            <Space direction="vertical" style={{ width: '100%' }}>
              <Text type="secondary">Самооценка (строго по приборам)</Text>
              <Progress percent={93} status="active" />
              <Text type="secondary">Умение сохранять спокойствие</Text>
              <Progress percent={51} />
              <Text type="secondary">Умение не смеяться над “а давай скруткой”</Text>
              <Progress percent={12} status="exception" />
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card className="softShadow" title="Частые вопросы (и ответы)">
            <Collapse
              accordion
              items={[
                {
                  key: '1',
                  label: 'Сделаешь “по-быстрому”?',
                  children: (
                    <Paragraph style={{ margin: 0 }}>
                      Конечно. По-быстрому составлю смету, отключу питание, сделаю по нормальному и быстро.
                    </Paragraph>
                  ),
                },
                {
                  key: '2',
                  label: 'Можно без автомата, чтобы не выбивало?',
                  children: (
                    <Paragraph style={{ margin: 0 }}>
                      Можно. Но это будет музейный экспонат “как не надо”. Я делаю наоборот.
                    </Paragraph>
                  ),
                },
                {
                  key: '3',
                  label: 'Почему дорого?',
                  children: (
                    <Paragraph style={{ margin: 0 }}>
                      Потому что “дёшево” обычно заканчивается вторым визитом. А у меня — сразу нормально.
                    </Paragraph>
                  ),
                },
              ]}
            />

            <Divider />

            <Tabs
              defaultActiveKey="a"
              items={[
                {
                  key: 'a',
                  label: 'Инструменты',
                  children: (
                    <Space direction="vertical" size={10} style={{ width: '100%' }}>
                      <Alert
                        type="success"
                        showIcon
                        message="Набор мастера"
                        description="Мультиметр, индикатор, пресс-клещи, маркировка, аккуратность."
                      />
                      <Alert
                        type="warning"
                        showIcon
                        message="Запрещённый артефакт"
                        description="Скрутка “на честном слове” — отправлена в изгнание."
                      />
                    </Space>
                  ),
                },
                {
                  key: 'b',
                  label: 'Принципы',
                  children: (
                    <Space direction="vertical" size={8}>
                      <Tag color="green">Безопасность</Tag>
                      <Tag color="blue">Порядок</Tag>
                      <Tag color="gold">Красиво</Tag>
                      <Tag color="volcano">Быстро (если не мешают)</Tag>
                    </Space>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>

      <Card className="softShadow" title="Галерея “до/после” (без фото, зато на Carousel)">
        <Carousel autoplay>
          <div>
            <Card className="softShadow" style={{ borderRadius: 18 }}>
              <Title level={4} style={{ marginTop: 0 }}>До</Title>
              <Text type="secondary">
                “Тут провод был, где-то… кажется…”
              </Text>
              <Divider />
              <Space wrap>
                <Tag color="volcano">хаос</Tag>
                <Tag color="volcano">скрутки</Tag>
                <Tag color="volcano">без маркировки</Tag>
              </Space>
            </Card>
          </div>
          <div>
            <Card className="softShadow" style={{ borderRadius: 18 }}>
              <Title level={4} style={{ marginTop: 0 }}>После</Title>
              <Text type="secondary">
                “Открываешь щит — и душа успокаивается.”
              </Text>
              <Divider />
              <Space wrap>
                <Tag color="green">маркировка</Tag>
                <Tag color="green">порядок</Tag>
                <Tag color="green">логика</Tag>
              </Space>
            </Card>
          </div>
          <div>
            <Card className="softShadow" style={{ borderRadius: 18 }}>
              <Title level={4} style={{ marginTop: 0 }}>Бонус</Title>
              <Text type="secondary">
                Клиент: “Не выбивает!” — Электрик: “Так и задумано.”
              </Text>
              <Divider />
              <Space wrap>
                <Tag color="blue">счастье</Tag>
                <Tag color="gold">чай</Tag>
                <Tag color="purple">уважение</Tag>
              </Space>
            </Card>
          </div>
        </Carousel>
      </Card>
    </Space>
  )

  const renderContact = () => (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Card className="softShadow" title="Связаться со мной (сатирическая заявка)">
        {!submitted ? (
          <>
            <Alert
              type="warning"
              showIcon
              message="Внимание"
              description="Если скажете “там всего на 5 минут” — форма автоматически добавит +25% к срочности."
              icon={<ThunderboltOutlined />}
              style={{ marginBottom: 16 }}
            />

            <Form
              layout="vertical"
              onFinish={onSubmitContact}
              initialValues={{
                urgency: 'Обычно',
                scope: 'Розетки',
              }}
            >
              <Row gutter={[16, 0]}>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="name"
                    label="Ваше имя"
                    rules={[{ required: true, message: 'Введите имя' }]}
                  >
                    <Input prefix={<UserOutlined />} placeholder="Например: Иван" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    name="phone"
                    label="Телефон"
                    rules={[
                      { required: true, message: 'Введите телефон' },
                      { min: 7, message: 'Слишком коротко для телефона 🙂' },
                    ]}
                  >
                    <Input prefix={<CustomerServiceOutlined />} placeholder="+7..." />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="task"
                label="Что нужно сделать"
                rules={[{ required: true, message: 'Опишите задачу' }]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Например: собрать щит, сделать освещение, найти почему выбивает..."
                />
              </Form.Item>

              <Row gutter={[16, 0]}>
                <Col xs={24} md={12}>
                  <Form.Item name="urgency" label="Срочность">
                    <Segmented
                      options={['Обычно', 'Срочно', 'Вчера']}
                      onChange={(v) => {
                        if (v === 'Вчера') {
                          msgApi.warning('Режим “Вчера” активирован: готовлю плащ супергероя.')
                        }
                      }}
                    />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item name="scope" label="Тип работ">
                    <Segmented options={['Розетки', 'Щит', 'Освещение', 'Всё и сразу']} />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="comment" label="Комментарий (необязательно)">
                <Input placeholder="Например: кофе есть, кот не кусается" />
              </Form.Item>

              <Space wrap>
                <Button type="primary" htmlType="submit" icon={<ThunderboltOutlined />}>
                  Отправить заявку
                </Button>
                <Button onClick={openHire} icon={<TrophyOutlined />}>
                  Открыть “Нанять лучшего”
                </Button>
                <Button onClick={openDrawer} icon={<FileTextOutlined />}>
                  Портфолио
                </Button>
              </Space>
            </Form>
          </>
        ) : (
          <Result
            status="success"
            title="Заявка улетела по проводам прямо в щит"
            subTitle="Если что — я на связи. И да, автомат выключу перед работой."
            extra={[
              <Button
                key="again"
                onClick={() => {
                  setSubmitted(false)
                  msgApi.info('Ок! Можно ещё одну — и сделаем ещё лучше.')
                }}
              >
                Отправить ещё одну
              </Button>,
              <Button key="hire" type="primary" onClick={openHire} icon={<ThunderboltOutlined />}>
                Нанять “лучшего”
              </Button>,
            ]}
          />
        )}
      </Card>
    </Space>
  )

  const content = (() => {
    switch (selected) {
      case 'profile':
        return renderProfile()
      case 'experience':
        return renderExperience()
      case 'skills':
        return renderSkills()
      case 'contact':
        return renderContact()
      default:
        return renderProfile()
    }
  })()

  return (
    <ConfigProvider
      theme={{
        token: {
          borderRadius: 16,
          colorPrimary: '#1677ff',
        },
      }}
    >
      {contextHolder}
      {msgContextHolder}

      <Layout style={{ minHeight: '100vh' }}>
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={260}
          style={{
            background: token.colorBgContainer,
            borderRight: `1px solid ${token.colorBorderSecondary}`,
          }}
        >
          <div style={{ padding: 16 }}>
            <Space>
              <Avatar style={{ background: token.colorPrimary }} icon={<ThunderboltOutlined />} />
              {!collapsed && (
                <div>
                  <Text strong>Электрик PRO</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    “высший разряд”
                  </Text>
                </div>
              )}
            </Space>
          </div>

          <Menu
            mode="inline"
            selectedKeys={[selected]}
            items={menuItems}
            onClick={(e) => setSelected(e.key as MenuKey)}
            style={{ borderRight: 0 }}
          />

          <div style={{ padding: 16 }}>
            <Card size="small" className="softShadow" style={{ borderRadius: 16 }}>
              <Space direction="vertical" style={{ width: '100%' }} size={8}>
                <Text type="secondary">Текущая миссия</Text>
                <Text strong>Сделать красиво и безопасно</Text>
                <Progress percent={90} size="small" status="active" />
              </Space>
            </Card>
          </div>
        </Sider>

        <Layout>
          <Header
            style={{
              background: token.colorBgContainer,
              borderBottom: `1px solid ${token.colorBorderSecondary}`,
              padding: '0 16px',
            }}
          >
            <Flex align="center" justify="space-between">
              <Space align="center" wrap>
                <Title level={4} style={{ margin: 0 }}>
                  Визитка (сатирическая) на Ant Design
                </Title>
                <Tag icon={<CrownOutlined />} color="purple">
                  “самый лучший”
                </Tag>
              </Space>

              <Space wrap>
                <Button onClick={openDrawer} icon={<FileTextOutlined />}>
                  Портфолио
                </Button>
                <Button type="primary" onClick={openHire} icon={<ThunderboltOutlined />}>
                  Нанять
                </Button>
              </Space>
            </Flex>
          </Header>

          <Content style={{ padding: 16 }}>
            <div style={{ maxWidth: 1180, margin: '0 auto' }}>{content}</div>
          </Content>

          <Footer style={{ textAlign: 'center' }}>
            <Text type="secondary">
              “Техника безопасности — это не опция”
            </Text>
          </Footer>
        </Layout>

        <Drawer
          title="Портфолио"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          width={520}
        >
          <Tabs
            defaultActiveKey="certs"
            items={[
              {
                key: 'certs',
                label: 'Сертификаты',
                children: (
                  <Space direction="vertical" style={{ width: '100%' }} size={12}>
                    <Alert
                      type="success"
                      showIcon
                      message="Сертификат: “Высший разряд”"
                      description="Подтверждено опытом, заводами и здравым смыслом."
                      icon={<SafetyCertificateOutlined />}
                    />
                    <Alert
                      type="info"
                      showIcon
                      message="Сертификат: “Не делаю на скрутках”"
                      description="Потому что люблю людей и автоматы."
                    />
                    <Alert
                      type="warning"
                      showIcon
                      message="Сертификат: “Клиент всегда прав”"
                      description="…пока не просит соединить фазу с фантазией."
                    />
                  </Space>
                ),
              },
              {
                key: 'reviews',
                label: 'Отзывы',
                children: (
                  <List
                    itemLayout="vertical"
                    dataSource={[
                      {
                        title: 'Цех №3',
                        text: '“После него щит выглядит так, будто его собирал перфекционист.”',
                      },
                      {
                        title: 'Начальник смены',
                        text: '“Сказал ‘сейчас прозвоню’ — и реально нашёл проблему.”',
                      },
                      {
                        title: 'Клиент',
                        text: '“Перестало выбивать. Я даже скучаю.”',
                      },
                    ]}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Avatar icon={<UserOutlined />} />}
                          title={
                            <Space>
                              <Text strong>{item.title}</Text>
                              <Tag color="green" icon={<TrophyOutlined />}>
                                5/5
                              </Tag>
                            </Space>
                          }
                          description={item.text}
                        />
                      </List.Item>
                    )}
                  />
                ),
              },
              {
                key: 'extras',
                label: 'Дополнительно',
                children: (
                  <Space direction="vertical" style={{ width: '100%' }} size={12}>
                    <Card className="softShadow" style={{ borderRadius: 16 }} title="Чек-лист качества">
                      <Space direction="vertical" style={{ width: '100%' }} size={10}>
                        <Space>
                          <Badge status="success" />
                          <Text>Маркировка проводов</Text>
                        </Space>
                        <Space>
                          <Badge status="success" />
                          <Text>Кабель-каналы и порядок</Text>
                        </Space>
                        <Space>
                          <Badge status="success" />
                          <Text>Проверка после работ</Text>
                        </Space>
                        <Space>
                          <Badge status="processing" />
                          <Text>Чай/кофе (опционально, но желательно)</Text>
                        </Space>
                      </Space>
                    </Card>

                    <Card className="softShadow" style={{ borderRadius: 16 }} title="Мотивация">
                      <Paragraph style={{ marginTop: 0 }}>
                        Я не просто чиню электрику. Я возвращаю людям веру в то, что щит может быть красивым.
                      </Paragraph>
                    </Card>
                  </Space>
                ),
              },
            ]}
          />
        </Drawer>

        <Modal
          title="Нанять “самого лучшего”"
          open={hireModalOpen}
          onCancel={() => setHireModalOpen(false)}
          onOk={() => {
            setHireModalOpen(false)
            api.success({
              message: 'Сделка века почти заключена',
              description: 'Дальше только согласовать время, отключить питание и сделать идеально.',
              placement: 'topRight',
              icon: <CrownOutlined />,
            })
          }}
          okText="Забронировать мастера"
          cancelText="Подумаю ещё"
        >
          <Space direction="vertical" size={12} style={{ width: '100%' }}>
            <Alert
              type="info"
              showIcon
              message="Сразу по-честному"
              description="Если нужно “дёшево и быстро” — я сделаю “быстро и нормально”."
            />
            <Card className="softShadow" style={{ borderRadius: 16 }}>
              <Space direction="vertical" size={6} style={{ width: '100%' }}>
                <Text type="secondary">Пакет услуг</Text>
                <Space wrap>
                  <Tag color="blue">Диагностика</Tag>
                  <Tag color="green">Монтаж</Tag>
                  <Tag color="gold">Освещение</Tag>
                  <Tag color="purple">Щиты</Tag>
                </Space>
                <Divider style={{ margin: '10px 0' }} />
                <Text type="secondary">Уровень уверенности</Text>
                <Rate defaultValue={5} />
                <Text type="secondary">
                  *в редких случаях уверенность падает, когда слышу “давай под напряжением”.
                </Text>
              </Space>
            </Card>
          </Space>
        </Modal>
      </Layout>
    </ConfigProvider>
  )
}

export default App
