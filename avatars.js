const fedBtn = document.getElementById("confederation-btn");
const sopraBtn = document.getElementById("resistance-btn");
const othersBtn = document.getElementById("others-btn");
const fed = document.getElementById("confederation-avatars");
const sopra = document.getElementById("resistance-avatars");
const others = document.getElementById("others-avatars");

const avatarInfo = document.getElementById("avatarInfo");
const avatarImage = document.getElementById("avatarImg");
const hideAvatarButton = document.getElementById("hideAvatarBtn");
const previousButton = document.getElementById("previous");
const forwardButton = document.getElementById("forward");
const fedAvatar = document.querySelectorAll("#confederation-avatars img");
const sopraAvatar = document.querySelectorAll("#resistance-avatars img");
const otherAvatar = document.querySelectorAll("#others-avatars img")


// SOPRA BOTTON CLICK 

sopraBtn.addEventListener('click', () => {
  fed.classList.add('hidden');
  others.classList.add('hidden');
  sopra.classList.remove('hidden');
  sopra.classList.add('grid');
});

// FED BUTTON CLICK 

fedBtn.addEventListener('click', () => {
  sopra.classList.add('hidden');
  others.classList.add('hidden');
  fed.classList.remove('hidden');
  fed.classList.add('grid');
});

// OTHERS BUTTON CLICK 

othersBtn.addEventListener('click', () => {
  sopra.classList.add('hidden');
  fed.classList.add('hidden');
  others.classList.remove('hidden');
  others.classList.add('grid');
});

let currentIndex = 0;
let currentAvatar = fedAvatar ;
// NEXT AND FORWARD BUTTON 
function showAvatar(index) {
  const selectedAvatar = currentAvatar[index];

  avatarImage.src = selectedAvatar.src

  currentIndex = index;

};

// FORWARD BUTTON  
  forwardButton.addEventListener('click', ()=>{
    if (currentIndex < currentAvatar.length - 1) {
      showAvatar(currentIndex + 1);
    }
  });

  // PREVIOUS BUTTON 
  previousButton.addEventListener('click', ()=>{
    if (currentIndex > 0) {
      showAvatar(currentIndex - 1);
    }
    
  });

//CONFED LIGHTBOX

fedAvatar.forEach((avatar, index)=>{
  avatar.addEventListener('click', ()=>{
    currentIndex = index;
    currentAvatar = fedAvatar;
    avatarImage.src = avatar.src;
    avatarInfo.classList.replace('hidden', 'flex');
  })
});

//HIDE AVATAR
hideAvatarButton.addEventListener('click', ()=>{
  avatarInfo.classList.add('hidden');
  avatarInfo.classList.remove('flex');
});

document.addEventListener('keydown', (event)=>{
  if (event.key === "Escape") {
    avatarInfo.classList.add('hidden');
    avatarInfo.classList.remove('flex');
  }
});


// SOPRA LIGHTBOX

sopraAvatar.forEach((avatar, index)=>{
  avatar.addEventListener('click', ()=>{
    currentIndex = index;
    currentAvatar = sopraAvatar;
    avatarImage.src = avatar.src;
    avatarInfo.classList.replace('hidden', 'flex');
  })
});

// OTHER LIGHTBOX

otherAvatar.forEach((avatar, index)=>{
  avatar.addEventListener('click', ()=>{
    currentIndex = index;
    currentAvatar = otherAvatar;
    avatarImage.src = avatar.src;
    avatarInfo.classList.replace('hidden', 'flex');
  })
});
