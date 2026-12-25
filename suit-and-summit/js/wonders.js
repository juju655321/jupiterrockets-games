/* Suit & Summit — Seven Wonders Registry */
(function (root) {
  'use strict';

  var WONDERS = [
    {
      index: 0,
      id: 'great-wall',
      name: 'Great Wall of China',
      country: 'China',
      image: 'assets/wonders/great-wall.webp',
      subtitle: 'Misty emerald ridges & watchtower lanterns',
      accent: '#e5ba70',
      tint: 'rgba(13, 35, 25, 0.56)',
      tintBottom: 'rgba(8, 22, 16, 0.86)'
    },
    {
      index: 1,
      id: 'petra',
      name: 'Petra',
      country: 'Jordan',
      image: 'assets/wonders/petra.webp',
      subtitle: 'Rose-red canyon carved in twilight',
      accent: '#f0b181',
      tint: 'rgba(34, 17, 16, 0.54)',
      tintBottom: 'rgba(18, 10, 11, 0.86)'
    },
    {
      index: 2,
      id: 'colosseum',
      name: 'Colosseum',
      country: 'Italy',
      image: 'assets/wonders/colosseum.webp',
      subtitle: 'Golden travertine arches at dusk',
      accent: '#ebd089',
      tint: 'rgba(26, 22, 15, 0.54)',
      tintBottom: 'rgba(14, 13, 10, 0.86)'
    },
    {
      index: 3,
      id: 'chichen-itza',
      name: 'Chichén Itzá',
      country: 'Mexico',
      image: 'assets/wonders/chichen-itza.webp',
      subtitle: 'Mayan pyramid rising above jade jungle',
      accent: '#e6c675',
      tint: 'rgba(11, 31, 26, 0.55)',
      tintBottom: 'rgba(7, 20, 17, 0.86)'
    },
    {
      index: 4,
      id: 'machu-picchu',
      name: 'Machu Picchu',
      country: 'Peru',
      image: 'assets/wonders/machu-picchu.webp',
      subtitle: 'Cloud-draped Andean summit terraces',
      accent: '#edd07c',
      tint: 'rgba(13, 34, 24, 0.52)',
      tintBottom: 'rgba(8, 21, 15, 0.86)'
    },
    {
      index: 5,
      id: 'taj-mahal',
      name: 'Taj Mahal',
      country: 'India',
      image: 'assets/wonders/taj-mahal.webp',
      subtitle: 'Ivory marble mirrored in twilight pools',
      accent: '#f2d391',
      tint: 'rgba(14, 28, 36, 0.52)',
      tintBottom: 'rgba(8, 17, 24, 0.86)'
    },
    {
      index: 6,
      id: 'christ-redeemer',
      name: 'Christ the Redeemer',
      country: 'Brazil',
      image: 'assets/wonders/christ-redeemer.webp',
      subtitle: 'Corcovado overlooking golden Rio bay',
      accent: '#f4c772',
      tint: 'rgba(13, 30, 30, 0.52)',
      tintBottom: 'rgba(8, 19, 20, 0.86)'
    }
  ];

  function getWonderById(id) {
    for (var i = 0; i < WONDERS.length; i++) {
      if (WONDERS[i].id === id) return WONDERS[i];
    }
    return WONDERS[0];
  }

  var api = {
    WONDERS: WONDERS,
    getWonderById: getWonderById
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SuitSummit = root.SuitSummit || {};
    root.SuitSummit.Wonders = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
