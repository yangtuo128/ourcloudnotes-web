// 注册路由
export default {
  path: '/register',
  name: 'register',
  title: "注册",
  component: () => import('@/views/register'),
  sort: 2,
  hidden: true,
}