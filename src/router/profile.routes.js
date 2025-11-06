// 个人中心路由
export default {
  path: '/profile',
  name: 'profile',
  title: "个人中心",
  component: () => import('@/views/profile'),
  sort: 3,
  hidden: true,
}