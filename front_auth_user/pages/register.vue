<template>
  <v-row justify="center" align="center" class="fill-height">
    <v-col cols="12" sm="8" md="4">
      <v-card>
        <v-card-title class="headline">Register</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="handleRegister">
            <v-text-field
              v-model="name"
              label="Name"
              type="text"
              required
            ></v-text-field>
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              required
            ></v-text-field>
            <v-text-field
              v-model="password"
              label="Password"
              type="password"
              required
            ></v-text-field>
            <v-btn color="primary" type="submit" block>
              S'inscrire
            </v-btn>
             <v-btn class="mt-2" color="primary" type="submit" @click="goToLogin"  block>
              Se connecter
            </v-btn>
          </v-form>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
import { registerFunction } from '../api/api';

export default {
  name: 'RegisterPage',
  data() {
    return {
      name: '',
      email: '',
      password: ''
    }
  },
  methods: {
    async handleRegister() {
      // Logic to handle registration
      const formData = {
        name: this.name,
        email: this.email,
        password: this.password
      }
      console.log(formData) 
      try {
        const token = await registerFunction({
        name: this.name,
        email: this.email,
        password: this.password
      });
        console.log("Token:", token);
        //localStorage.setItem('token', token);
        this.$router.push('/');
      } catch (error) {
        console.error("Register error:", error)
      }// Replace this with your actual registration logic
    },
    goToLogin() {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.fill-height {
  height: 100vh;
}
</style>
