const API_URL = 'https://jsonplaceholder.typicode.com/users';
const userGrid = document.getElementById('user-grid');
const statusMessage = document.getElementById('status-message');


function getInitials(fullName) {
  const words = fullName.trim().split(' ');
  if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}


function createUserCard(user) {
  const card = document.createElement('article');
  card.classList.add('user-card');


  const avatar = document.createElement('div');
  avatar.classList.add('avatar');
  avatar.textContent = getInitials(user.name);

 
  const nameEl = document.createElement('h2');
  nameEl.classList.add('user-name');
  nameEl.textContent = user.name;

 
  const emailGroup = document.createElement('div');
  emailGroup.classList.add('info-group');

  const emailLabel = document.createElement('span');
  emailLabel.classList.add('info-label');
  emailLabel.textContent = 'EMAIL';

  const emailValue = document.createElement('p');
  emailValue.classList.add('info-value');
  emailValue.textContent = user.email;

  emailGroup.appendChild(emailLabel);
  emailGroup.appendChild(emailValue);

 
  const companyGroup = document.createElement('div');
  companyGroup.classList.add('info-group');

  const companyLabel = document.createElement('span');
  companyLabel.classList.add('info-label');
  companyLabel.textContent = 'PERUSAHAAN';

  const companyValue = document.createElement('p');
  companyValue.classList.add('info-value');
  companyValue.textContent = user.company.name;

  companyGroup.appendChild(companyLabel);
  companyGroup.appendChild(companyValue);

 
  card.appendChild(avatar);
  card.appendChild(nameEl);
  card.appendChild(emailGroup);
  card.appendChild(companyGroup);

  return card;
}


async function fetchUsers() {
  statusMessage.textContent = 'Memuat data...';

  try {
    const response = await fetch(API_URL);


    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

   
    const users = await response.json();


    statusMessage.textContent = '';

  
    const displayedUsers = users.slice(0, 6);

    displayedUsers.forEach((user) => {
      const cardElement = createUserCard(user);
      userGrid.appendChild(cardElement);
    });

  } catch (error) {
    console.error('Terjadi kesalahan saat mengambil data:', error);

    statusMessage.textContent = 'Maaf, data gagal dimuat';
  }
}


fetchUsers();