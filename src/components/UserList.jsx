import { Col, Row, Typography } from 'antd'
import UserCard from './UserCard'

const { Title, Paragraph } = Typography

const users = [
  {
    id: 1,
    name: 'Мухамед',
    age: 14,
    city: 'Каракол',
    Active: true,
    img: 'https://i.pravatar.cc/300?img=12',
  },
  {
    id: 2,
    name: 'Алина',
    age: 16,
    city: 'Бишкек',
    Active: true,
    img: 'https://i.pravatar.cc/300?img=32',
  },
  {
    id: 3,
    name: 'Тимур',
    age: 17,
    city: 'Каракол',
    Active: false,
    img: 'https://i.pravatar.cc/300?img=15',
  },
  {
    id: 4,
    name: 'Айдана',
    age: 15,
    city: 'Ош',
    Active: true,
    img: 'https://i.pravatar.cc/300?img=47',
  },
]

function UserList() {
  return (
    <section className="user-list">
      <Title className="user-list__title">Карточки пользователей</Title>
      <Paragraph className="user-list__text">
        На странице отображаются только пользователи у которых Active === true.
      </Paragraph>

      <Row gutter={[24, 24]} justify="center">
        {users.map((user) => (
          <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
            <UserCard user={user} />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default UserList
