// ==UserScript==
// @name         Mis alquileres · sin aviso de Google
// @description  Esconde la franja «Esta aplicación la ha creado un usuario de Google Apps Script» en la app Mis alquileres.
// @version      1.0
// @match        https://script.google.com/macros/s/AKfycbxOroSv88rPYcYlRIicRbZKrtpbXjgYU3eUsveqAc5WRMSa3nFuzXg2vvfNkGryxKXyWw/*
// @run-at       document-start
// @grant        none
// ==/UserScript==
(function () {
  var css = '#warning, #warning-bar-table tr:has(#warning){display:none!important}';
  var s = document.createElement('style');
  s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();
