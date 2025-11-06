// 登录路由
export default {
  path: '/login',
  name: 'login',
  title: "登录",
  component: () => import('@/views/login'),
  sort: 1,
  hidden: true,
}