import React from 'react';
import ContactForm from './Components/ContactForm';
import ContactList from './Components/ContactList';

export default function App() {
  return (
    <div>
      <h1>Менеджер контактов</h1>
      <ContactForm />
      <ContactList />
    </div>
  );
}