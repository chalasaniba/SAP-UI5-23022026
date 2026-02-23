sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    return Controller.extend("project1.controller.productList", {
        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
        },

         onSelectItem: function(oEvent) {
          var selItm = oEvent.getParameter("listItem").getBindingContext().getProperty("ProductID");
          debugger;
            this.oRouter.navTo("RouteProductDetails", { 
                ProductID: selItm
           
            });
        }
    });
});