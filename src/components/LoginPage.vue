<script setup>
import { ref } from 'vue';

const email = ref('');
const username = ref('');
const password = ref('');
const acceptTerms = ref(false);
</script>

<template>
  <div class="login-bg">
    <div class="bubble bubble-1"></div>
    <div class="bubble bubble-2"></div>
    <div class="bubble bubble-3"></div>

    <div class="card">
      <h1 class="title">Create an Account</h1>
      <p class="subtitle">Create a account to continue</p>

      <form @submit.prevent>
        <div class="field">
          <label for="email">Email address:</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="esteban_schiller@gmail.com"
          />
        </div>

        <div class="field">
          <label for="username">Username</label>
          <input
            id="username"
            v-model="username"
            type="text"
            placeholder="Username"
          />
        </div>

        <div class="field">
          <div class="password-header">
            <label for="password">Password</label>
            <a href="#" class="forgot-link">Forget Password?</a>
          </div>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter password"
          />
        </div>

        <div class="checkbox-row">
          <input id="terms" v-model="acceptTerms" type="checkbox" />
          <label for="terms">I accept terms and conditions</label>
        </div>

        <button type="submit" class="btn-signup">Sign Up</button>

        <p class="login-link">Already have an account? <a href="#">Login</a></p>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-bg {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100svh;
  background: linear-gradient(135deg, #7b9ef5 0%, #a8c0f7 50%, #7ba4f7 100%);
  position: relative;
  overflow: hidden;
}

.bubble {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
}

.bubble-1 {
  width: 400px;
  height: 400px;
  top: -100px;
  left: -100px;
}

.bubble-2 {
  width: 500px;
  height: 500px;
  bottom: -150px;
  right: -100px;
}

.bubble-3 {
  width: 300px;
  height: 300px;
  top: 50%;
  left: 60%;
  transform: translate(-50%, -50%);
}

.card {
  background: #fff;
  border-radius: 16px;
  padding: 40px 48px;
  width: 420px;
  max-width: 90%;
  position: relative;
  z-index: 1;
}

.title {
  font-size: 24px;
  font-weight: 700;
  color: #1a1a2e;
  text-align: center;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 14px;
  color: #888;
  text-align: center;
  margin-bottom: 28px;
}

.field {
  margin-bottom: 20px;
}

.field label {
  display: block;
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
}

.field input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  background: #f8f8fa;
  color: #333;
  outline: none;
  transition: border-color 0.2s;
}

.field input:focus {
  border-color: #7b9ef5;
}

.field input::placeholder {
  color: #aaa;
}

.password-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.password-header label {
  margin-bottom: 0;
}

.forgot-link {
  font-size: 13px;
  color: #555;
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 24px;
}

.checkbox-row input[type='checkbox'] {
  width: 18px;
  height: 18px;
  accent-color: #7b9ef5;
  cursor: pointer;
}

.checkbox-row label {
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.btn-signup {
  width: 100%;
  padding: 14px;
  background: #7b9ef5;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-signup:hover {
  background: #6a8de0;
}

.login-link {
  text-align: center;
  font-size: 14px;
  color: #666;
  margin-top: 20px;
}

.login-link a {
  color: #7b9ef5;
  text-decoration: none;
  font-weight: 600;
}

.login-link a:hover {
  text-decoration: underline;
}
</style>
