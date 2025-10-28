const contacts = [
    { 
      name:"Aaron",
     number:"9150862780", 
     group:"Friends", 
     email:"aaron@email.com",
     image:"https://randomuser.me/api/portraits/men/1.jpg"
     },
  { 
    name:"Alexa", 
    number:"+61 2803 050 179",
   group:"Office",
    email:"alexa@email.com", 
    image:"https://randomuser.me/api/portraits/women/2.jpg"
   },
  { 
    name:"Burnard", 
    number:"9715706546", 
    group:"Family",
     email:"burnard@email.com",
     image:"https://randomuser.me/api/portraits/men/3.jpg"
     },
  {
     name:"Altha", 
     number:"+61 2803 050 183",
      group:"Office", 
      email:"altha@email.com", 
      image:"https://randomuser.me/api/portraits/women/4.jpg"
     },
  { 
    name:"Britoma", 
    number:"9095790826",
     group:"Friends",
     email:"britoma@email.com",
     image:"https://randomuser.me/api/portraits/women/5.jpg"
     },
  { 
    name:"Ajin", 
    number:"+61 2803 050 183",
     group:"Office", 
     email:"ajin@email.com", 
     image:"https://randomuser.me/api/portraits/men/6.jpg"
     }
];

const contactList = document.getElementById("contactList");
const detail = document.getElementById("contactDetail");

function renderContacts(list = contacts) {
  contactList.innerHTML = "";
  list.forEach((c, i) => {
    const div = document.createElement("div");
    div.className = "contact";
    div.innerHTML = `
      <img src="${c.image}" alt="">
      <div class="contact-info">
        <div class="contact-name">${c.name}</div>
        <div class="contact-number">${c.number}</div>
      </div>`;
    div.onclick = () => showDetail(c);
    contactList.appendChild(div);
  });
}

function showDetail(c) {
  detail.innerHTML = `
    <div class="detail-header">
      <img src="${c.image}" alt="">
      <h3>${c.name}</h3>
      <p>${c.number}</p>
    </div>

    <div class="icon-row">
      <div class="icon"><span>💬</span>Message</div>
      <div class="icon"><span>📞</span>Call</div>
      <div class="icon"><span>🎥</span>Video</div>
      <div class="icon"><span>✉️</span>Mail</div>
    </div>

    <div class="detail-body">
      <div class="detail-item"><span class="label">Mobile:</span><span class="value">${c.number}</span></div>
      <div class="detail-item"><span class="label">Group:</span><span class="value">${c.group}</span></div>
      <div class="detail-item"><span class="label">Link Numbers:</span><span class="value">WhatsApp, Telegram</span></div>
      <div class="detail-item"><span class="label">Share Contact:</span><span class="value">Enabled</span></div>
      <div class="detail-item"><span class="label">Add to Favorites:</span><span class="value">Yes</span></div>
      <div class="detail-item"><span class="label">Share My Location:</span><span class="value">Off</span></div>
    </div>
  `;
}

document.getElementById("addContact").onclick = () => {
  contacts.push({
    name: "New Contact " + (contacts.length + 1),
    number: "+61 0000 000 000",
    group: "General",
    email: "new@email.com",
    image: "https://randomuser.me/api/portraits/lego/1.jpg"
  });
  renderContacts();
};

document.getElementById("deleteContact").onclick = () => {
  contacts.pop();
  renderContacts();
};

document.getElementById("searchInput").addEventListener("input", (e) => {
  const search = e.target.value.toLowerCase();
  const filtered = contacts.filter(c => c.name.toLowerCase().includes(search) || c.number.includes(search));
  renderContacts(filtered);
});

renderContacts();