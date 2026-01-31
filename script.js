// script.js

// Helper to swap the image shown in #image-container
function showImage(src, alt) {
  var imageContainer = document.getElementById('image-container');
  imageContainer.innerHTML = '';

  var img = new Image();
  img.src = src;
  img.alt = alt || '';
  img.onload = function () {
    imageContainer.appendChild(img);
  };
}

// Function to handle button click events
function selectOption(option) {
  if (option === 'yes') {
    // Flash rainbow colors, then show the "happy" image
    flashRainbowColors(function () {
      document.getElementById('question').style.display = 'none'; // Hide the question
      document.getElementById('options').style.display = 'none';  // Hide buttons
      showImage('yay.png', 'Yay'); // Show happy image after "Yes"
    });
  } else if (option === 'no') {
    // Change text on the "No" button to "You sure?"
    document.getElementById('no-button').innerText = 'You sure?';

    // Increase font size of "Yes" button
    var yesButton = document.getElementById('yes-button');
    var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
    var newSize = parseFloat(currentFontSize) * 2;
    yesButton.style.fontSize = newSize + 'px';
  } else {
    alert('Invalid option!');
  }
}

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
  var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
  var i = 0;

  var interval = setInterval(function () {
    document.body.style.backgroundColor = colors[i];
    i = (i + 1) % colors.length;
  }, 200);

  setTimeout(function () {
    clearInterval(interval);
    document.body.style.backgroundColor = ''; // Reset background color
    if (callback) callback();
  }, 2000);
}

// Show the hamster image while the question is on-screen
showImage('hamster.png', 'Hamster');
