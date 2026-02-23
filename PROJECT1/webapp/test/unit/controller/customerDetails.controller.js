/*global QUnit*/

sap.ui.define([
	"project1/controller/customerDetails.controller"
], function (Controller) {
	"use strict";

	QUnit.module("customerDetails Controller");

	QUnit.test("I should test the customerDetails controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
