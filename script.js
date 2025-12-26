
let form = document.querySelector("form");
let usernameInput = document.querySelector("#name");
let roleInput = document.querySelector("#role");
let bioInput = document.querySelector("#bio");
let photoInput = document.querySelector("#photo");
let usersBox = document.querySelector(".users");


const userManager = {
  users: [],

  init: function () {
    form.addEventListener("submit", this.submitForm.bind(this));
  },

  submitForm: function (e) {
    e.preventDefault();
    this.addUser();
  },

  addUser: function () {
    this.users.push({
      id: Date.now(),
      username: usernameInput.value,
      role: roleInput.value,
      bio: bioInput.value,
      photo: photoInput.value,
    });

    form.reset();
    this.renderUi();
  },

  renderUi: function () {
  usersBox.innerHTML = "";

  this.users.forEach((user) => {
    const card = document.createElement("div");
    card.className =
      "bg-white/90 backdrop-blur rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:scale-105 transition cursor-pointer";

    // Image
    const img = document.createElement("img");
    img.src = user.photo;
    img.className =
      "w-28 h-28 rounded-full object-cover mb-5 border-4 border-blue-200 shadow";
    card.appendChild(img);

    // Name
    const name = document.createElement("h2");
    name.textContent = user.username;
    name.className = "text-2xl font-bold mb-1 text-blue-700";
    card.appendChild(name);

    // Role
    const role = document.createElement("p");
    role.textContent = user.role;
    role.className = "text-purple-500 mb-2 font-medium";
    card.appendChild(role);

    // Bio
    const desc = document.createElement("p");
    desc.textContent = user.bio;
    desc.className = "text-gray-700 text-center";
    card.appendChild(desc);

  
    card.addEventListener("click", () => {
      this.removeUser(user.id);
    });

    usersBox.appendChild(card);
  });
  },
 removeUser: function (id) {
    // sirf wahi user hatao jiska id match kare
    this.users = this.users.filter((user) => user.id !== id);
    this.renderUi();
  },
};


userManager.init();
