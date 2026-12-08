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
    { category: 'challenge', title: 'Polluted stream', caption: 'A stream running through gardens with unnaturally bright blue water.', alt: 'Narrow stone-lined stream with bright blue water flowing between gardens', src: 'assets/images/stream.jpg' },
    { category: 'challenge', title: 'Plastic bottle', caption: 'Water in a single-use plastic bottle.', alt: 'Hand holding a small plastic bottle of spring water next to a snack bag', src: 'assets/images/bottle.jpg' },
    { category: 'challenge', title: 'Dry land', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#7b4b2a', '#d9a066', 'Sample 3') },
    { category: 'solutions', title: 'Rainwater barrel', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#0f766e', '#2dd4bf', 'Sample 4') },
    { category: 'solutions', title: 'Fixing a tap', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#155e75', '#22d3ee', 'Sample 5') },
    { category: 'solutions', title: 'Clean drinking water', caption: 'Replace with your own photo.', alt: 'Sample illustration', src: placeholder('#1e40af', '#60a5fa', 'Sample 6') }
  ];
})();
