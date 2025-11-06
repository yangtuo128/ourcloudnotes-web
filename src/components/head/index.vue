<template>
  <div id="head" class="head">
    <div class="title"><img src="../../assets/logo.png" width="25"/>云笔记</div>
    <div class="menu">
      <el-button type="text" @click="$router.push('/login')" v-if="!isLogin">登录</el-button>
      <el-button type="text" @click="$router.push('/register')" v-if="!isLogin">注册</el-button>
      <el-button type="text" @click="$router.push('/profile')" v-if="isLogin">个人中心</el-button>
      <el-button type="text" @click="logout" v-if="isLogin">退出</el-button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isLogin: false
    }
  },
  mounted() {
    this.checkLoginStatus();
  },
  methods: {
    checkLoginStatus() {
      // 检查登录状态
      this.isLogin = !!localStorage.getItem('token');
    },
    logout() {
      // 退出登录
      localStorage.removeItem('token');
      localStorage.removeItem('userInfo');
      this.isLogin = false;
      this.$router.push('/');
    }
  }
};
</script>


<style>
.head {
  position: relative;
  width: 100%;
  height: 50px;
  z-index: 100;
  background: #398dee;
  min-width: 950px;
}
.title {
  width: 218px;
  height: 48px;
  text-align: center;
  line-height: 50px;
  border: 1px solid cornflowerblue;
  color:#fff;
  font-size: 20px;
  font-weight: bold;
  float: left;
}
.menu {
  float: right;
  height: 50px;
  line-height: 50px;
  margin-right: 20px;
}
.menu .el-button {
  color: #fff;
  margin-left: 10px;
}
.title img{vertical-align:middle;
 margin-right: 10px;}
</style>