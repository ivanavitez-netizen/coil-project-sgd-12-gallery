(function () {
  function placeholder(color1, color2, label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + color1 + '"/><stop offset="1" stop-color="' + color2 + '"/>' +
      '</linearGradient></defs><rect width="600" height="400" fill="url(#g)"/>' +
      '<path d="M300 90C265 140 235 175 235 215a65 65 0 0 0 130 0c0-40-30-75-65-125z" fill="#fff" opacity=".85"/>' +
      '<text x="300" y="350" text-anchor="middle" font-family="Arial" font-size="26" fill="#fff">' + label + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  window.GALLERY_PHOTOS = [
    { category: 'challenge', title: 'Polluted stream', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#0b3c5d', '#328cc1', 'Sample 1') },
    { category: 'challenge', title: 'Wasted water', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#1d2d44', '#3e5c76', 'Sample 2') },
    { category: 'challenge', title: 'Dry land', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#7b4b2a', '#d9a066', 'Sample 3') },
    { category: 'solutions', title: 'Rainwater barrel', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#0f766e', '#2dd4bf', 'Sample 4') },
    { category: 'solutions', title: 'Fixing a tap', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#155e75', '#22d3ee', 'Sample 5') },
    { category: 'solutions', title: 'Clean drinking water', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#1e40af', '#60a5fa', 'Sample 6') },
    { category: 'behind', title: 'Taking photos', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#4c1d95', '#a78bfa', 'Sample 7') },
    { category: 'behind', title: 'Editing together', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#831843', '#f472b6', 'Sample 8') },
    { category: 'behind', title: 'COIL meeting', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#14532d', '#4ade80', 'Sample 9') }
  ];
})();
