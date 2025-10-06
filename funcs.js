let contactsData = { contacts: [] };

fetch('db.json?t=' + Date.now(), {
    cache: 'no-cache',
    headers: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache'
    }
})
    .then(response => response.json())
    .then(data => {
        contactsData = data;
        if (typeof window.onDatabaseLoaded === 'function') {
            window.onDatabaseLoaded();
        }
    })
    .catch(() => {
        contactsData = { contacts: [] };
        if (typeof window.onDatabaseLoaded === 'function') {
            window.onDatabaseLoaded();
        }
    });

function saveToFile() {
    fetch('/save', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactsData)
    }).catch(error => {
        console.error('Ошибка сохранения:', error);
    });
}

function getAllContacts() {
    return contactsData.contacts;
}

function addContact(contactData) {
    const newContact = {
        id: Date.now(),
        name: contactData.name,
        email: contactData.email,
        phone: contactData.phone,
        status: contactData.status
    };
    contactsData.contacts.push(newContact);
    saveToFile();
    return newContact;
}

function editContact(contactData) {
    const index = contactsData.contacts.findIndex(c => c.id === contactData.id);
    if (index !== -1) {
        contactsData.contacts[index] = { ...contactsData.contacts[index], ...contactData };
        saveToFile();
        return contactsData.contacts[index];
    }
    return null;
}

function removeContact(contactId) {
    const index = contactsData.contacts.findIndex(c => c.id === contactId);
    if (index !== -1) {
        contactsData.contacts.splice(index, 1);
        saveToFile();
        return true;
    }
    return false;
}

function findActiveContacts() {
    return contactsData.contacts.filter(c => c.status === 'active');
}

