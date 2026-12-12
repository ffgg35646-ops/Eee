'use strict';

const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/i);

if (!match) {
  console.error('FAIL: application script is missing.');
  process.exit(1);
}

try {
  new Function(match[1]);
} catch (error) {
  console.error('FAIL: application JavaScript syntax:', error.stack || error);
  process.exit(1);
}

const required = [
  'function renderDashboard',
  'function renderPOS',
  'function renderSales',
  'function renderShipments',
  'function renderCashbox',
  'function renderProducts',
  'function renderStock',
  'function renderWarehouses',
  'function renderPurchaseReturns',
  'function renderCategories',
  'function renderSuppliers',
  'function renderCustomers',
  'function renderFinance',
  'function renderReports',
  'function renderActivity',
  'function renderStaff',
  'function backup',
  'function returnItem',
  'function checkout'
];

const missing = required.filter((name) => !match[1].includes(name));
if (missing.length) {
  console.error('FAIL: required modules missing:', missing.join(', '));
  process.exit(1);
}

if (/https?:\/\//i.test(match[1])) {
  console.error('FAIL: the offline application script contains external URLs.');
  process.exit(1);
}

console.log('PASS: inline JavaScript syntax is valid.');
console.log('PASS: all required POS modules are present.');
console.log('PASS: application logic has no external network URLs.');
