<template>
  <v-row justify="center" align="center" class="fill-height">
    <v-col cols="12" sm="8" md="4">
      <v-card>
        <v-card-title class="headline">Mon compte</v-card-title>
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
            :disabled="true"
            ></v-text-field>
            <v-btn color="primary" type="submit" block>
              Modifier
            </v-btn>
             <v-btn class="mt-2" color="primary" type="submit" @click="goToChat"  block>
              Pade d'accueil
            </v-btn>
          </v-form>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script>
import { getUserById, editUser } from '../api/api';
import { ref, mounted, watch } from "vue";

export default {
  name: 'AccountPage',
  data() {
    return {
      name: '',
      email: '',
      password: '',
      idUser:0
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
        const response = await editUser({
          id: this.id,
          name: this.name,
        });
        console.log("response:", response);
        //localStorage.setItem('token', token);
        this.$router.push('/');
      } catch (error) {
        console.error("Register error:", error)
      }// Replace this with your actual registration logic
    },    
    goToChat() {
      this.$router.push('/chat');
    },
    async onMountedFunction() {
      const auth_token = localStorage.getItem('token');
      const response = await getUserById(auth_token);
      console.log('User info:', response);
      // Assign retrieved data to component's state
       this.name = response.name;
       this.email = response.email;
       this.id = response.id;
    }
  },
  mounted() {
    this.onMountedFunction();
  },
}


</script>

<style scoped>
.fill-height {
  height: 100vh;
}
</style>
