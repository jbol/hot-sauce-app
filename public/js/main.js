// --- Interactive Star Picker ---
document.querySelectorAll('.star-picker').forEach(picker => {
  const stars = picker.querySelectorAll('.star-pick');
  const input = picker.querySelector('input[type="hidden"]');

  stars.forEach(star => {
    star.addEventListener('click', () => {
      const value = parseInt(star.dataset.value);
      input.value = value;
      updateStars(stars, value);
    });

    star.addEventListener('mouseenter', () => {
      const value = parseInt(star.dataset.value);
      previewStars(stars, value);
    });
  });

  picker.addEventListener('mouseleave', () => {
    const currentValue = parseInt(input.value) || 0;
    updateStars(stars, currentValue);
  });
});

function updateStars(stars, value) {
  stars.forEach(s => {
    s.classList.toggle('active', parseInt(s.dataset.value) <= value);
    s.classList.remove('hover');
  });
}

function previewStars(stars, value) {
  stars.forEach(s => {
    const v = parseInt(s.dataset.value);
    s.classList.toggle('hover', v <= value);
    s.classList.toggle('active', false);
  });
}

// --- Image Upload Preview ---
const imageInput = document.getElementById('image');
if (imageInput) {
  imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Remove existing preview
    const existing = document.querySelector('.image-preview');
    if (existing) existing.remove();

    const reader = new FileReader();
    reader.onload = (ev) => {
      const preview = document.createElement('div');
      preview.className = 'image-preview';
      preview.innerHTML = `<img src="${ev.target.result}" alt="Preview">`;
      imageInput.parentElement.appendChild(preview);
    };
    reader.readAsDataURL(file);
  });
}

// --- Auto-submit filters on change ---
document.querySelectorAll('.filter-select').forEach(select => {
  select.addEventListener('change', () => {
    select.closest('form').submit();
  });
});
