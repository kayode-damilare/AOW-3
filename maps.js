const autumnBtn = document.getElementById("autumn");
const winterBtn = document.getElementById("winter");
const desertBtn = document.getElementById("desert");
const jungleBtn = document.getElementById("jungle");
const midlandBtn = document.getElementById("midland");
const showallBtn = document.getElementById("showall");

const autumnMap = document.getElementById("autumn-maps");
const winterMap = document.getElementById("winter-maps");
const desertMap = document.getElementById("desert-maps");
const jungleMap = document.getElementById("jungle-maps");
const midlandMap = document.getElementById("midland-maps");

const mapInfo = document.getElementById("mapInfo");
const mapName = document.getElementById("mapName");
const mapImage = document.getElementById("mapImg");
const allMaps = document.querySelectorAll("#map-grid img");
const hideMap = document.getElementById("hideMapBtn");
const previousButton = document.querySelector("#previous");
const forwardButton = document.querySelector("#forward");

// SHOW ALL BOTTON
showallBtn.addEventListener('click', ()=>{
  autumnMap.classList.remove('hidden');
  autumnMap.classList.add('grid');
  
  winterMap.classList.remove('hidden');
  winterMap.classList.add('grid');

  desertMap.classList.remove('hidden');
  desertMap.classList.add('grid');

  jungleMap.classList.remove('hidden');
  jungleMap.classList.add('grid');

  midlandMap.classList.remove('hidden');
  midlandMap.classList.add('grid');
})

// AUTUMN BOTTON
autumnBtn.addEventListener('click', ()=>{
  autumnMap.classList.remove('hidden');
  autumnMap.classList.add('grid');
  winterMap.classList.add('hidden');
  desertMap.classList.add('hidden');
  jungleMap.classList.add('hidden');
  midlandMap.classList.add('hidden');
});

// WINTER BOTTON
winterBtn.addEventListener('click', ()=>{
  winterMap.classList.remove('hidden');
  winterMap.classList.add('grid');
  autumnMap.classList.add('hidden');
  desertMap.classList.add('hidden');
  jungleMap.classList.add('hidden');
  midlandMap.classList.add('hidden');
});

// DESERT BOTTON
desertBtn.addEventListener('click', ()=>{
  desertMap.classList.remove('hidden');
  desertMap.classList.add('grid');
  winterMap.classList.add('hidden');
  autumnMap.classList.add('hidden');
  jungleMap.classList.add('hidden');
  midlandMap.classList.add('hidden');
});

// JUNGLE BOTTON 
jungleBtn.addEventListener('click', ()=>{
  jungleMap.classList.remove('hidden');
  jungleMap.classList.add('grid');
  winterMap.classList.add('hidden');
  desertMap.classList.add('hidden');
  autumnMap.classList.add('hidden');
  midlandMap.classList.add('hidden');
});

// MIDLAND BOTTON 
midlandBtn.addEventListener('click', ()=>{
  midlandMap.classList.remove('hidden');
  midlandMap.classList.add('grid');
  winterMap.classList.add('hidden');
  desertMap.classList.add('hidden');
  jungleMap.classList.add('hidden');
  autumnMap.classList.add('hidden');
});

// NEXT AND FORWARD BUTTON 
function showMap(index) {
  const selectedMap = allMaps[index];

  mapImage.src = selectedMap.src
  mapName.textContent = selectedMap.alt

  currentIndex = index;
};

// FORWARD BUTTON 
  forwardButton.addEventListener('click', ()=>{
    if (currentIndex < allMaps.length - 1) {
      showMap(currentIndex + 1);
    }
  });

  // PREVIOUS BUTTON 
  previousButton.addEventListener('click', ()=>{
    if (currentIndex > 0) {
      showMap(currentIndex - 1);
    }
    
  })

//LIGHTBOX
let currentIndex = 0;
allMaps.forEach((map, index)=>{
  map.addEventListener('click', ()=>{
    currentIndex = index;
    mapImage.src = map.src;
    mapInfo.classList.replace('hidden', 'flex');
    mapName.textContent = map.alt;
  })
});

//HIDE LIGHTBOX
hideMap.addEventListener('click', ()=>{
  mapInfo.classList.add('hidden');
  mapInfo.classList.remove('flex');
});

document.addEventListener('keydown', (event)=>{
  if (event.key === "Escape") {
    mapInfo.classList.add('hidden');
    mapInfo.classList.remove('flex');
  }
});


