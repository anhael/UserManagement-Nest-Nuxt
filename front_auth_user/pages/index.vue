<template>
  <v-row justify="center" align="center" class="fill-height">
    <v-col cols="12" sm="8" md="4">
      <v-card>
        <v-card-title class="headline">Login</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="handleSubmit">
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
              Se connecter
            </v-btn>
          </v-form>
          <v-btn color="secondary" @click="goToRegister" block class="mt-4">
            Pas encore enregistré ? S'enregister
          </v-btn>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
<script>
import { loginfunction} from '../api/api.js';
export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    async handleSubmit() {
      // Logic to handle form submission
      const formData = {
        email: this.email,
        password: this.password
      }
      console.log("formData =========>",formData);
        try {
        const token = await loginfunction({
        email: this.email,
        password: this.password
      });
        console.log("Token:", token);
        localStorage.setItem('token', token);
        this.$router.push('/chat');
      } catch (error) {
        console.error("Login error:", error)
      }
    },
    goToRegister() {
      this.$router.push('/register')
    },
    goToChat() {
      this.$router.push('/chat')
    }
  }
}
</script>

<style scoped>
.fill-height {
  height: 100vh;
}
</style>
