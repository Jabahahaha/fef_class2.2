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
    <div class="bubble bubble-4"></div>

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
/* ── Design tokens (from Figma) ── */
.login-bg {
  /* Colors */
  --color-bg: #4680ff;
  --color-bg-shape: #568aff;
  --color-card-bg: #ffffff;
  --color-card-border: #9b9b89;
  --color-text: #202224;
  --color-text-placeholder: #a6a6a6;
  --color-link: #5a8cff;
  --color-input-bg: #f1f4f9;
  --color-input-border: #d0d8d6;
  --color-checkbox-border: #a3a3a3;
  --color-btn-bg: #4680ff;
  --color-btn-text: #ffffff;

  /* Font sizes */
  --font-size-body: 18px;
  --font-size-btn: 20px;

  /* Font weights */
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Letter spacing */
  --letter-spacing: -0.06px;
  --letter-spacing-btn: -0.07px;

  /* Border radii */
  --radius-card: 24px;
  --radius-input: 8px;
  --radius-btn: 8px;
  --radius-checkbox: 8px;

  /* Sizes */
  --card-width: 630px;
  --card-padding-x: 57px;
  --card-padding-top: 60px;
  --card-padding-bottom: 73px;
  --input-height: 56px;
  --btn-width: 418px;
  --btn-height: 56px;
  --checkbox-size: 24px;

  /* Opacity */
  --label-opacity: 0.8;
  --subtitle-opacity: 0.8;
  --bottom-text-opacity: 0.65;
  --btn-bg-opacity: 0.9;
}

/* ── Layout ── */
.login-bg {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100svh;
  background: var(--color-bg);
  position: relative;
  overflow: hidden;
}

.bubble {
  position: absolute;
  border-radius: 50%;
  background: var(--color-bg-shape);
}

.bubble-1 {
  width: 1150px;
  height: 1050px;
  top: 260px;
  right: -200px;
  transform: rotate(80deg);
}

.bubble-2 {
  width: 895px;
  height: 895px;
  top: -390px;
  left: -200px;
  transform: rotate(-160deg);
  opacity: 0.6;
}

.bubble-3 {
  width: 1042px;
  height: 1042px;
  top: -720px;
  right: -200px;
  transform: rotate(-100deg);
  opacity: 0.54;
}

.bubble-4 {
  width: 895px;
  height: 895px;
  bottom: -300px;
  left: -175px;
}

/* ── Card ── */
.card {
  background: var(--color-card-bg);
  border: 0.3px solid var(--color-card-border);
  border-radius: var(--radius-card);
  padding: var(--card-padding-top) var(--card-padding-x)
    var(--card-padding-bottom);
  width: var(--card-width);
  max-width: 90%;
  position: relative;
  z-index: 1;
}

.title {
  font-size: 28px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  text-align: center;
  letter-spacing: var(--letter-spacing);
  margin-bottom: 8px;
}

.subtitle {
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  opacity: var(--subtitle-opacity);
  text-align: center;
  letter-spacing: var(--letter-spacing);
  margin-bottom: 37px;
}

/* ── Form fields ── */
.field {
  margin-bottom: 40px;
}

.field label {
  display: block;
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  opacity: var(--label-opacity);
  letter-spacing: var(--letter-spacing);
  margin-bottom: 15px;
}

.field input {
  width: 100%;
  height: var(--input-height);
  padding: 0 16px;
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-input);
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--letter-spacing);
  background: var(--color-input-bg);
  color: var(--color-text);
  outline: none;
  transition: border-color 0.2s;
}

.field input:focus {
  border-color: var(--color-btn-bg);
}

.field input::placeholder {
  color: var(--color-text-placeholder);
}

/* ── Password row ── */
.password-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.password-header label {
  margin-bottom: 0;
}

.forgot-link {
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  opacity: var(--label-opacity);
  letter-spacing: var(--letter-spacing);
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

/* ── Checkbox ── */
.checkbox-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 67px;
}

.checkbox-row input[type='checkbox'] {
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--radius-checkbox);
  accent-color: var(--color-btn-bg);
  cursor: pointer;
}

.checkbox-row label {
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  letter-spacing: var(--letter-spacing);
  cursor: pointer;
}

/* ── Button ── */
.btn-signup {
  display: block;
  width: var(--btn-width);
  max-width: 100%;
  height: var(--btn-height);
  margin: 0 auto;
  background: var(--color-btn-bg);
  opacity: var(--btn-bg-opacity);
  color: var(--color-btn-text);
  border: none;
  border-radius: var(--radius-btn);
  font-size: var(--font-size-btn);
  font-weight: var(--font-weight-bold);
  letter-spacing: var(--letter-spacing-btn);
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-signup:hover {
  opacity: 1;
}

/* ── Bottom link ── */
.login-link {
  text-align: center;
  font-size: var(--font-size-body);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
  opacity: var(--bottom-text-opacity);
  letter-spacing: var(--letter-spacing);
  margin-top: 15px;
}

.login-link a {
  color: var(--color-link);
  text-decoration: underline;
  font-weight: var(--font-weight-bold);
}
</style>
