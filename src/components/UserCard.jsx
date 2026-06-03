import { Avatar, Card, Space, Tag, Typography } from 'antd'

const { Text, Title } = Typography

function UserCard({ user }) {
  if (user.Active !== true) {
    return null
  }

  return (
    <Card className="user-card" hoverable>
      <Space direction="vertical" size={14} align="center" className="user-card__content">
        <Avatar size={110} src={user.img} alt={user.name} />

        <div>
          <Title level={3} className="user-card__name">
            {user.name}
          </Title>
          <Tag color="green">Active</Tag>
        </div>

        <Space direction="vertical" size={4} className="user-card__info">
          <Text>
            <b>Возраст:</b> {user.age}
          </Text>
          <Text>
            <b>Город:</b> {user.city}
          </Text>
        </Space>
      </Space>
    </Card>
  )
}

export default UserCard
