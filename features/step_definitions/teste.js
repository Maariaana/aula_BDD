const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');

const soma = require('../../soma');

Given('2 mais 2 é igual a 4', function () {
  this.a = 2;
  this.b = 2;
});

When('passar o valor de a igual a {string} e de b igual a {string}', function (a, b) {
  this.a = parseInt(a);
  this.b = parseInt(b);
  this.result = soma(this.a, this.b);
});

Then('soma deve ser {string}', function (expectedResult) {
  assert.strictEqual(this.result, parseInt(expectedResult));
});