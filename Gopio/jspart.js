// Select all gallery cards
const galleryCards = document.querySelectorAll('.gallery div');

// Get modal elements
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeBtn = document.querySelector('.close');

// Loop through each gallery card
galleryCards.forEach(card => {
  card.addEventListener('click', () => {
    // Get the background image from the card
    const bg = window.getComputedStyle(card).backgroundImage;
    const imageUrl = bg.slice(5, -2); // remove url(" and ")
    
    // Set modal image
    modalImg.src = imageUrl;
    
    // Display modal
    modal.style.display = 'block';
  });
});

// Close modal when clicking the close button
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close modal when clicking outside the image
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});