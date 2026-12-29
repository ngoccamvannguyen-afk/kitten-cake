/*! Kitten Charm - Lightweight Inline SVG Icon System (replaces Font Awesome 6 CDN) */
(function (w) {
  'use strict';

  // Map of icon name -> [viewBox, pathD] (or array of pathD)
  // Using 24x24 crisp vector icons for UI elements, matching Font Awesome Free silhouette
  var D = {
    'arrow-right': ['0 0 24 24', 'M5 12h14m-6-6 6 6-6 6', 1],
    'award': ['0 0 24 24', 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.79-.11L7 22l5-3 5 3-1.21-7.12', 1],
    'ban': ['0 0 24 24', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM4.93 4.93l14.14 14.14', 1],
    'bars': ['0 0 24 24', 'M3 6h18M3 12h18M3 18h18', 1],
    'bolt': ['0 0 24 24', 'M13 2L4 14h7l-1 8 10-12h-7l1-8z'],
    'book-open': ['0 0 24 24', 'M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22V5.5Zm20 0A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2V5.5Z'],
    'box-open': ['0 0 24 24', 'M3 8l9-5 9 5v8l-9 5-9-5V8zm0 0l9 5 9-5m-9 5v8', 1],
    'calendar-alt': ['0 0 24 24', 'M7 2v3M17 2v3M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm3 8h2v2H8v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z', 1],
    'calendar-check': ['0 0 24 24', 'M7 2v3M17 2v3M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm4 9.5 2 2 4-4', 1],
    'calendar-plus': ['0 0 24 24', 'M7 2v3M17 2v3M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm7 7v6m-3-3h6', 1],
    'camera': ['0 0 24 24', 'M9 3L7 6H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3l-2-3H9zm3 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8z'],
    'check': ['0 0 24 24', 'M4.5 12.5 9.5 17.5 19.5 6.5', 1],
    'check-circle': ['0 0 24 24', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.9-4.9 1.4 1.4-6.3 6.3z'],
    'chevron-right': ['0 0 24 24', 'M9 6l6 6-6 6', 1],
    'circle': ['0 0 24 24', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z'],
    'city': ['0 0 24 24', 'M3 21V9l6-3v15m0-9h6v9m0-15 6 3v12H3m4-11h1m-1 4h1m5-2h1m-1 4h1m5-2h1m-1 4h1', 1],
    'clock': ['0 0 24 24', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4 3.7 2.2-1 1.7L11 13.5V7h2v5.4z'],
    'comment-dots': ['0 0 24 24', 'M20 4H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3v3.5l4.5-3.5H20a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM8 12.2a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4zm4 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4z'],
    'copy': ['0 0 24 24', 'M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1', 1],
    'credit-card': ['0 0 24 24', 'M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm-2 5h22m-18 5h4', 1],
    'crown': ['0 0 24 24', 'M3 7l4.5 4L12 5l4.5 6L21 7l-2 11H5L3 7zm2 13h14v2H5v-2z'],
    'dot-circle': ['0 0 24 24', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
    'envelope': ['0 0 24 24', 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 8L3.5 7.2h17L12 13z'],
    'exclamation-triangle': ['0 0 24 24', 'M12 3L1.5 20.5h21L12 3zm1 14h-2v-2h2v2zm0-4h-2V9h2v4z'],
    'expand-alt': ['0 0 24 24', 'M15 3h6v6m-6-6 6 6m-12 12H3v-6m6 6-6-6', 1],
    'eye': ['0 0 24 24', 'M12 5c5 0 9.27 3.11 11 7-1.73 3.89-6 7-11 7S2.73 15.89 1 12c1.73-3.89 6-7 11-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'],
    'facebook-f': ['0 0 24 24', 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4v-8.5z'],
    'facebook-messenger': ['0 0 24 24', 'M12 2C6.48 2 2 6.15 2 11.27c0 2.91 1.45 5.5 3.72 7.2V22l3.4-1.87c.91.25 1.87.39 2.88.39 5.52 0 10-4.15 10-9.25C22 6.15 17.52 2 12 2zm1 12.46-2.55-2.72-4.97 2.72 5.47-5.81 2.61 2.72 4.91-2.72-5.47 5.81z'],
    'font': ['0 0 24 24', 'M4 20h4m8 0h4M6 20L12 4l6 16M8.5 14h7', 1],
    'gem': ['0 0 24 24', 'M6.5 3h11l4.5 6-10 12L2 9l4.5-6zm.9 2L4.6 9h14.8l-2.8-4H7.4zm.3 6 4.3 6.2L16.3 11H7.7z'],
    'gift': ['0 0 24 24', 'M20 12v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9m-2-4h20v4H2V8zm10 0v14m0-14H8.5a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8zm0 0h3.5a2.5 2.5 0 1 0 0-5C13 3 12 8 12 8z', 1],
    'heart': ['0 0 24 24', 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'],
    'home': ['0 0 24 24', 'M12 3L2 12h3v9h5v-6h4v6h5v-9h3L12 3z'],
    'info-circle': ['0 0 24 24', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z'],
    'instagram': ['0 0 24 24', 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
    'lightbulb': ['0 0 24 24', 'M9 21h6m-5-3h4m-2-16a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z', 1],
    'link': ['0 0 24 24', 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71', 1],
    'map-marker-alt': ['0 0 24 24', 'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z'],
    'minus': ['0 0 24 24', 'M5 12h14', 1],
    'money-bill-wave': ['0 0 24 24', 'M2 6h20v12H2V6zm10 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-6 3h.01M18 12h.01', 1],
    'palette': ['0 0 24 24', 'M12 2a10 10 0 0 0 0 20c1.38 0 2.5-1.12 2.5-2.5 0-.64-.24-1.22-.64-1.67a1.5 1.5 0 0 1 1.11-2.5h1.53A5.5 5.5 0 0 0 22 9.83C22 5.47 17.52 2 12 2zM6.5 12a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z'],
    'paper-plane': ['0 0 24 24', 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z', 1],
    'paypal': ['0 0 24 24', 'M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 2.72A.77.77 0 0 1 5.704 2h6.893c2.87 0 4.864 1.304 5.222 3.854.212 1.515-.126 3.058-.953 4.35-.935 1.46-2.517 2.345-4.534 2.495h-1.88a.77.77 0 0 0-.76.65l-.886 5.62-.252 1.6a.64.64 0 0 1-.633.54h-.845v.228zm10.892-12.16c-.62 2.95-2.75 4.92-6.1 4.92h-1.26l-1.08 6.85h2.96a.64.64 0 0 0 .63-.54l.56-3.54a.77.77 0 0 1 .76-.65h1.07c2.98 0 5.31-1.21 6-4.71.28-1.42.15-2.62-.54-3.55-.18.42-.43.84-1 1.22z'],
    'phone-alt': ['0 0 24 24', 'M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z'],
    'plus': ['0 0 24 24', 'M12 5v14M5 12h14', 1],
    'qrcode': ['0 0 24 24', 'M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm9-2h3v3h-3v-3zm4 0h3v3h-3v-3zm-4 4h3v3h-3v-3zm4 0h3v3h-3v-3z'],
    'receipt': ['0 0 24 24', 'M5 3l2 1.5L9 3l2 1.5L13 3l2 1.5L17 3l2 1.5V21l-2-1.5L15 21l-2-1.5L11 21l-2-1.5L7 21l-2-1.5V3zm3 6h8m-8 4h8m-8 4h5', 1],
    'redo': ['0 0 24 24', 'M21 12a9 9 0 1 1-2.64-6.36L21 8m0-5v5h-5', 1],
    'ribbon': ['0 0 24 24', 'M12 10.5c-2.5-3.2-6-5-7.5-3s-.5 5 2 5.5c1.5.3 3.8-.5 5.5-2.5zm0 0c2.5-3.2 6-5 7.5-3s.5 5-2 5.5c-1.5.3-3.8-.5-5.5-2.5zm0 0L7 20l2.5-1L12 15l2.5 4L17 20l-5-9.5z', 1],
    'ruler-horizontal': ['0 0 24 24', 'M2 8h20v8H2V8zm4 0v3m4-3v5m4-5v3m4-3v5', 1],
    'search': ['0 0 24 24', 'M11 3a8 8 0 1 0 4.9 14.32l4.39 4.39 1.42-1.42-4.39-4.39A8 8 0 0 0 11 3zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z'],
    'search-location': ['0 0 24 24', 'M11 3a8 8 0 1 0 4.9 14.32l4.39 4.39 1.42-1.42-4.39-4.39A8 8 0 0 0 11 3zm0 3.2a3.3 3.3 0 0 1 3.3 3.3c0 2.35-3.3 5.7-3.3 5.7S7.7 11.85 7.7 9.5A3.3 3.3 0 0 1 11 6.2zm0 2.1a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z'],
    'shield-alt': ['0 0 24 24', 'M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.2 13.7-3.3-3.3 1.4-1.4 1.9 1.9 4.3-4.3 1.4 1.4-5.7 5.7z'],
    'shipping-fast': ['0 0 24 24', 'M1 9h4m-2 4h3m1-7h9v11H7V6zm9 4h4l3 3v4h-7v-7zm-6 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm9 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 1],
    'shopping-bag': ['0 0 24 24', 'M6 7V6a6 6 0 1 1 12 0v1h3l-1 14H4L3 7h3zm2 0h8V6a4 4 0 0 0-8 0v1z'],
    'sort-numeric-up': ['0 0 24 24', 'M7 4v16m0-16L4 7m3-3 3 3m4 11h5m-3 0v-6l-2 1.5m2-8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', 1],
    'sort-numeric-up-alt': ['0 0 24 24', 'M7 4v16m0-16L4 7m3-3 3 3m4 11h5m-3 0v-6l-2 1.5m2-8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', 1],
    'spinner': ['0 0 24 24', 'M12 3a9 9 0 1 0 9 9', 1],
    'star': ['0 0 24 24', 'M12 2.5l2.9 6.08 6.6.96-4.78 4.66 1.13 6.6L12 17.65 6.15 20.8l1.13-6.6-4.78-4.66 6.6-.96L12 2.5z'],
    'sticky-note': ['0 0 24 24', 'M4 3h16a1 1 0 0 1 1 1v11l-6 6H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm11 18v-5h5', 1],
    'sun': ['0 0 24 24', 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41', 1],
    'tag': ['0 0 24 24', 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01', 1],
    'th-large': ['0 0 24 24', 'M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z'],
    'ticket-alt': ['0 0 24 24', 'M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7zm11 1v8', 1],
    'tiktok': ['0 0 24 24', 'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.82-2.48V9.77a5.65 5.65 0 1 0 4.91 5.6V9.01a7.35 7.35 0 0 0 4.29 1.38V7.3a4.29 4.29 0 0 1-3.23-1.48z'],
    'times': ['0 0 24 24', 'M6 6l12 12M18 6L6 18', 1],
    'times-circle': ['0 0 24 24', 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.3 12.9-1.4 1.4L12 13.4l-2.9 2.9-1.4-1.4 2.9-2.9-2.9-2.9 1.4-1.4 2.9 2.9 2.9-2.9 1.4 1.4-2.9 2.9 2.9 2.9z'],
    'trash-alt': ['0 0 24 24', 'M3 6h18M8 6V4h8v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14zm-9 4v7m4-7v7', 1],
    'truck': ['0 0 24 24', 'M1 5h14v12H1V5zm14 4h4l4 4v4h-8V9zM6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 1],
    'truck-moving': ['0 0 24 24', 'M1 5h14v12H1V5zm14 4h4l4 4v4h-8V9zM6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm12 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 1],
    'user': ['0 0 24 24', 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5z'],
    'user-edit': ['0 0 24 24', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 8c0-2.5 3.1-4.5 7-4.5m5.5.5 3-3 2 2-3 3-3.5 1 .5-3.5z', 1]
  };

  var IGNORE = {
    'fa-solid': 1, 'fa-regular': 1, 'fa-brands': 1, 'fa-spin': 1,
    'fa-fw': 1, 'fa-lg': 1, 'fa-2x': 1, 'fa-3x': 1, 'fa-pulse': 1
  };

  function getIconName(el) {
    if (!el || !el.classList) return null;
    for (var i = 0; i < el.classList.length; i++) {
      var cls = el.classList[i];
      if (cls.indexOf('fa-') === 0 && !IGNORE[cls] && D[cls.slice(3)]) {
        return cls.slice(3);
      }
    }
    return null;
  }

  function renderOne(el) {
    var name = getIconName(el);
    if (!name) return;
    if (el.getAttribute('data-kc-icon') === name && el.firstChild) return;
    var def = D[name];
    var isStroke = def[2] === 1;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', def[0]);
    svg.setAttribute('class', 'kc-icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', def[1]);
    if (isStroke) {
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', 'currentColor');
      p.setAttribute('stroke-width', '2');
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('stroke-linejoin', 'round');
    } else {
      p.setAttribute('fill', 'currentColor');
    }
    svg.appendChild(p);
    el.textContent = '';
    el.appendChild(svg);
    el.setAttribute('data-kc-icon', name);
    el.setAttribute('aria-hidden', 'true');
  }

  function replaceIcons(root) {
    var scope = root && root.querySelectorAll ? root : document;
    if (scope.matches && scope.matches('i[class*="fa-"]')) {
      renderOne(scope);
    }
    var list = scope.querySelectorAll('i[class*="fa-"]');
    for (var i = 0; i < list.length; i++) renderOne(list[i]);
  }

  function boot() {
    replaceIcons(document);
    if (typeof MutationObserver === 'function' && document.body) {
      var mo = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          var m = mutations[i];
          if (m.type === 'attributes') {
            if (m.target && m.target.tagName === 'I') renderOne(m.target);
          } else if (m.addedNodes) {
            for (var j = 0; j < m.addedNodes.length; j++) {
              var n = m.addedNodes[j];
              if (n.nodeType === 1) replaceIcons(n);
            }
          }
        }
      });
      mo.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class']
      });
    }
  }

  w.KittenIcons = { replace: replaceIcons };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
