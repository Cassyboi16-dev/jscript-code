let contactBook = [];


function addContact(name, phone, email) {
  let contact = {
    name,
    phone, 
    email, 
  };

  contactBook.push(contact);
  console.log(`${name} is added`);
  
}

function searchContact(name) {
  const contact = contactBook.find(
    contact => contact.name.toLowerCase() === name.toLowerCase()
  );

  if (contact) {
    console.log("Contact Found:");
    console.log(contact);
    return contact;
  } else {
    console.log("Contact not found.");
    return null;
  }
}
// This function lists all contacts in alphabetical order
function listContacts() {
  const sortedContacts = [...contactBook].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  console.log("All Contacts (Alphabetical Order):");

  sortedContacts.forEach(contact => {
    console.log(
      `Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact.email}`
    );
  });
}

addContact("John Doe", "08012345678", "john@example.com");
addContact("Alice Smith", "08098765432", "alice@example.com");
addContact("Michael Brown", "08123456789", "michael@example.com");
addContact("David Wilson", "07012345678", "david@example.com");
addContact("Sarah Johnson", "09012345678", "sarah@example.com");

// Demonstrating list function
console.log("\n--- Listing Contacts ---");
listContacts();

// Demonstrating search function
console.log("\n--- Searching for Alice Smith ---");
searchContact("Alice Smith");

// Demonstrating add function again
console.log("\n--- Adding Another Contact ---");
addContact("Peter Parker", "08055555555", "peter@example.com");

// Listing contacts again to show the new contact
console.log("\n--- Updated Contact List ---");
listContacts();


