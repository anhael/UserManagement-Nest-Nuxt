<template>
  <v-row class="fill-height">
    <v-col cols="3" class="pa-2" style="background-color: #f5f5f5;">
      <v-list>
        <v-list-item v-for="contact in contacts" :key="contact.id" @click="selectContact(contact)">
          <v-list-item-content>
            <v-list-item-title>{{ contact.name }}</v-list-item-title>
            <v-list-item-subtitle>{{ contact.email }}</v-list-item-subtitle>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-col>
    <v-col cols="9" class="pa-2">
      <v-card class="fill-height d-flex flex-column">
        <v-card-title v-if="selectedContact">{{ selectedContact.name }}</v-card-title>
        <v-card-text class="flex-grow-1" style="overflow-y: auto;">
          <div v-for="message in messages" :key="message.id" class="mb-2">
            <strong>{{ message.sender }}:</strong> {{ message.text }}
          </div>
        </v-card-text>
        <v-card-actions v-if="selectedContact">
          <v-text-field
            v-model="newMessage"
            label="Type a message"
            @keyup.enter="sendMessage"
            class="flex-grow-1"
          ></v-text-field>
          <v-btn @click="sendMessage" color="primary">Send</v-btn>
        </v-card-actions>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const contacts = ref([
  { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
]);

const selectedContact = ref(null);
const messages = ref([]);
const newMessage = ref('');

const selectContact = (contact) => {
  selectedContact.value = contact;
  // Charger les messages associés au contact sélectionné
  loadMessages(contact.id); // Appel à une fonction de chargement de messages
};

const loadMessages = (contactId) => {
  // Ici vous devriez faire une requête à votre API ou base de données pour charger les messages
  // Simulons le chargement des messages avec des données statiques pour cet exemple
  messages.value = [
    { id: 1, sender: 'John Doe', text: 'Hello Jane' },
    { id: 2, sender: 'Jane Smith', text: 'Hi John, how are you?' },
    // Ajoutez d'autres messages
  ];
};

const sendMessage = () => {
  if (!selectedContact.value || newMessage.value.trim() === '') return;

  const message = {
    id: Date.now(),
    sender: 'You', // Remplacez par le nom ou l'ID du véritable expéditeur
    text: newMessage.value,
  };

  messages.value.push(message);
  newMessage.value = '';

  // Simuler l'envoi du message à votre API ou base de données
  console.log(`Message sent to ${selectedContact.value.name}: ${message.text}`);
};
</script>

<style scoped>
.fill-height {
  height: 100vh;
}
</style>
