import React from 'react';
import { useContactStore } from '../store/useContactStore';

export default function ContactList() {
  const contacts = useContactStore((state) => state.contacts);
  const deleteContact = useContactStore((state) => state.deleteContact);

  if (contacts.length === 0) {
    return <p>Список контактов пуст.</p>;
  }

  return (
    <div>
      <h3>Список контактов ({contacts.length})</h3>
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            <div>
              <strong>{contact.name}</strong>
              <p>{contact.phone}</p>
            </div>
            <button onClick={() => deleteContact(contact.id)}>
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}