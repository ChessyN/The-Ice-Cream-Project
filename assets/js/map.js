const cards = document.querySelectorAll('.card');
const areas = document.querySelectorAll('area');
const mapContainer = document.querySelector('.map');

function updateActiveState(mapName) {
  mapContainer.style.backgroundImage = `url(assets/images/maps/map_${mapName}.png)`;

  cards.forEach(card => {
    if (card.dataset.map === mapName) {
      card.classList.add('active');
      // アクティブになったカードまでスクロールさせる場合は以下を追加
      // card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      card.classList.remove('active');
    }
  });
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    const mapName = card.dataset.map;
    updateActiveState(mapName);
  });
});

areas.forEach(area => {
  area.addEventListener('click', (e) => {
    e.preventDefault();
    const mapName = area.dataset.map;

    if (mapName) {
      updateActiveState(mapName);
    }
  });
});