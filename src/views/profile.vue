<template>
  <div class="profile-container">
    <div class="profile-header">
      <h2>个人中心</h2>
    </div>
    <div class="profile-content">
      <el-card class="user-info-card">
        <div slot="header" class="clearfix">
          <span>用户信息</span>
          <el-button type="primary" size="small" @click="editUserInfo" style="float: right">编辑</el-button>
        </div>
        <el-form :model="userInfo" label-width="100px" v-if="!isEditing">
          <el-form-item label="用户名">
            <span>{{ userInfo.username }}</span>
          </el-form-item>
          <el-form-item label="邮箱">
            <span>{{ userInfo.email }}</span>
          </el-form-item>
          <el-form-item label="手机号">
            <span>{{ userInfo.phone || '未设置' }}</span>
          </el-form-item>
          <el-form-item label="昵称">
            <span>{{ userInfo.nickname || '未设置' }}</span>
          </el-form-item>
          <el-form-item label="性别">
            <span>{{ userInfo.gender === 1 ? '男' : userInfo.gender === 2 ? '女' : '未知' }}</span>
          </el-form-item>
          <el-form-item label="创建时间">
            <span>{{ userInfo.createTime }}</span>
          </el-form-item>
        </el-form>
        <el-form :model="userInfo" :rules="userInfoRules" ref="userInfoForm" label-width="100px" v-else>
          <el-form-item label="用户名" prop="username">
            <el-input v-model="userInfo.username" disabled></el-input>
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input v-model="userInfo.email"></el-input>
          </el-form-item>
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="userInfo.phone" placeholder="请输入手机号"></el-input>
          </el-form-item>
          <el-form-item label="昵称" prop="nickname">
            <el-input v-model="userInfo.nickname" placeholder="请输入昵称"></el-input>
          </el-form-item>
          <el-form-item label="性别">
            <el-radio-group v-model="userInfo.gender">
              <el-radio :label="1">男</el-radio>
              <el-radio :label="2">女</el-radio>
              <el-radio :label="0">未知</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="saveUserInfo">保存</el-button>
            <el-button @click="cancelEdit">取消</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script>
import { getUserInfo, updateUserInfo } from '@/api/index'

export default {
  data() {
    return {
      userInfo: {},
      isEditing: false,
      userInfoRules: {
        email: [
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        phone: [
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
        ]
      }
    }
  },
  mounted() {
    this.getUserInfo()
  },
  methods: {
    getUserInfo() {
      getUserInfo().then(response => {
        if (response.data.success) {
          this.userInfo = response.data.data
        } else {
          this.$message.error(response.data.message)
        }
      }).catch(error => {
        this.$message.error('获取用户信息失败：' + error.message)
      })
    },
    editUserInfo() {
      this.isEditing = true
    },
    cancelEdit() {
      this.isEditing = false
      this.getUserInfo() // 重置表单
    },
    saveUserInfo() {
      this.$refs.userInfoForm.validate((valid) => {
        if (valid) {
          updateUserInfo(this.userInfo).then(response => {
            if (response.data.success) {
              this.$message.success('更新成功')
              this.isEditing = false
              // 更新本地存储的用户信息
              localStorage.setItem('userInfo', JSON.stringify(this.userInfo))
            } else {
              this.$message.error(response.data.message)
            }
          }).catch(error => {
            this.$message.error('更新失败：' + error.message)
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.profile-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 100vh;
}

.profile-header {
  margin-bottom: 20px;
}

.profile-header h2 {
  color: #303133;
  font-size: 24px;
}

.user-info-card {
  max-width: 600px;
}

.clearfix::after {
  content: "";
  display: table;
  clear: both;
}
</style>