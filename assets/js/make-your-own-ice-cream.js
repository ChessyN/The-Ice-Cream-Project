/* ============================================================
  1. Constants / DOM Element Selection
============================================================ */
const scoopRange = document.getElementById('scoop_range');
const stylePreview = document.getElementById('preview_style');

// Ice cream scoop preview images (layers)
const scoopPreviews = [
  document.getElementById('preview_scoop1'),
  document.getElementById('preview_scoop2'),
  document.getElementById('preview_scoop3')
];

// Flavor selection sections in the form
const flavorSections = [
  document.querySelector('.ice-cream_flavor1'),
  document.querySelector('.ice-cream_flavor2'),
  document.querySelector('.ice-cream_flavor3')
];

/* ============================================================
  2. Function Definitions
============================================================ */

/**
 * Updates the visibility of scoop images and flavor form sections
 * based on the current slider value.
 */
function updateByScoop() {
  const value = Number(scoopRange.value);

  // Loop through 3 possible scoops to toggle their visibility
  for (let i = 0; i < 3; i++) {
    const isVisible = (i < value);

    // Update scoop image preview
    if (scoopPreviews[i]) {
      scoopPreviews[i].style.display = isVisible ? 'block' : 'none';
    }

    // Update corresponding flavor section in the form
    if (flavorSections[i]) {
      flavorSections[i].style.display = isVisible ? 'block' : 'none';
    }
  }
}

/**
 * Syncs radio button selection with its corresponding preview image
 * @param {string} inputName - The 'name' attribute of the radio inputs
 * @param {HTMLElement} previewElement - The img element to update
 */
function setupImageChange(inputName, previewElement) {
  const radios = document.querySelectorAll(`input[name="${inputName}"]`);
  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      previewElement.src = `assets/images/ice-cream/${radio.value}.png`;
    });
  });
}

/* ============================================================
  3. Event Listeners & Initialization
============================================================ */

// Listen for slider movements
scoopRange.addEventListener('input', updateByScoop);

// Initialize style (cone/cup) preview listener
setupImageChange('style', stylePreview);

// Initialize listeners for each flavor selection
setupImageChange('flavor1', scoopPreviews[0]);
setupImageChange('flavor2', scoopPreviews[1]);
setupImageChange('flavor3', scoopPreviews[2]);

// Set initial state on page load
updateByScoop();