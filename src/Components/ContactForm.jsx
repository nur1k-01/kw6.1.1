import React, { useState } from 'react';
import { useContactStore } from '../store/useContactStore';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const addContact = useContactStore((state) => state.addContact);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    addContact(name, phone);
    setName('');
    setPhone('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Добавить новый контакт</h3>
      <input
        type="text"
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="tel"
        placeholder="Телефон"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />
      <button type="submit">Добавить</button>
    </form>
  );
}