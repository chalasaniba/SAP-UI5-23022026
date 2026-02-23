

sap.ui.define([
    "sap/ui/core/mvc/Controller", 
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    	"sap/m/Dialog",
    "sap/ui/core/Fragment"
], function(Controller,Filter, FilterOperator, model, Fragment, Dialog) { 
    "use strict";

    return Controller.extend("project1.controller.productDetails", {
        onInit() {      
            this.oRouter = this.getOwnerComponent().getRouter();      
            this.oRouter.getRoute("RouteProductDetails").attachMatched(this.herculis, this);
        },
//-----------start order per product  
     _openOrdPerDetDialog: null,
     prodId:null,
     oTable:null,
		onOrdPerProd: function (oEvent) {
              debugger;
            // get the clicked ProductID
            this.prodId = oEvent.getSource().getText();
             var selProdPath = '/Order_Details';
            this.oPTable = this.getView().byId("idTable");
            this._openOrdPerDetDialog( selProdPath );
        },

        _openOrdPerDetDialog: function ( selProdPath ) {
            debugger;
            var oView = this.getView();
            var that = this;
            if (!this._oDialog) {
              this._oDialog = sap.ui.xmlfragment(
                    oView.getId(),
                    "project1.fragments.ordersPerProduct",
                    this
                );
            oView.addDependent(this._oDialog);
            }         
            // Bind dialog to Supplier path
                var oModel = this.getView().getModel();
                //    var oTable = this.getView().byId("idTable");
                    var oFilter = new Filter("ProductID", FilterOperator.EQ, this.prodId);
                       this.oTable = sap.ui.getCore().byId("idOrdTable");
                var that = this;
                  debugger;
                oModel.read( selProdPath, that, {
                        success: function (oData) {     
                              debugger;
                    content: [
                            new sap.m.Table({
                                
                                columns: [
                                    new sap.m.Column({ header: new sap.m.Label({ text: "OrderID" }) }),
                                    new sap.m.Column({ header: new sap.m.Label({ text: "Quantity" }) })
                                ],
                               
                                items: {
                                    path: "/Order_Details",
                                    filters: [oFilter],  
                                    parameters: {
                                     //   $filter: "ProductID eq " + that.prodId,
                                        $select: "OrderID,Quantity"
                                    },
                                      
                                    template: new sap.m.ColumnListItem({
                                        cells: [
                                            new sap.m.Text({ text: "{OrderID}" }),
                                            new sap.m.Text({ text: "{Quantity}" })
                                        ]
                                    })
                                }
                            })
                    ],
                                    this.getView().addDependent(this.oDialog);
                       //   ---
                                //    that.oTable = sap.ui.getCore().byId("idTable");
                                
                                //     that.oTable.bindItems({
                                //     path: "/Order_Details",
                                //     filters: [oFilter],            // 
                                //     parameters: {
                                //         $select: "OrderID,Quantity"
                                //     },
                                //     template: new sap.m.ColumnListItem({
                                //         cells: [
                                //             new sap.m.Text({ text: "{OrderID}" }),
                                //             new sap.m.Text({ text: "{Quantity}" })
                                //         ]
                                //     })
                                // });
                                // --

                    }
                });
           // Open dialog
            that._oDialog.open();
            },
              onOrdCloseDialog: function(oEvent) {
                this._oDialog.close();
        },
//--------- end of Order Per product 

        herculis: function(oEvent) {   
             var oForm = this.getView().byId("ProductForm");
            var oModel = this.getView().getModel();
           
            var sIndex = oEvent.getParameter("arguments").ProductID;
            var sPath = decodeURIComponent(oEvent.getParameter("arguments").ProductID);
            var oPathoData = '/Products('+ sIndex +')';
            var that = this;
           oModel.read(oPathoData,{
            success: function (oData){           
                that.getView().bindElement({
                            path: oPathoData,
 
                        });  
            }
           })
        },
          SupplierID:null,
          sId:null,
        onClick: function(oEvent) {
            this.SupplierID = oEvent.getSource("text").getText();
            var srevUrl = oEvent.getSource().getModel().getServiceUrl();
               var sSupplierPath1 = srevUrl + "/Suppliers"; 
            var sSupplierPath =  "/Suppliers" + "(" + this.SupplierID  + ")"; 
            this._openSupplierDialog( sSupplierPath);
        },
        _openSupplierDialog: function ( sSupplierPath ) {
            debugger;
            var oView = this.getView();
            var that = this;
            if (!this._oSupplierDialog) {
              this._oSupplierDialog = sap.ui.xmlfragment(
                    oView.getId(),
                    "project1.fragments.suppliers",
                    this
                );
            oView.addDependent(this._oSupplierDialog);
            }         
            // Bind dialog to Supplier path
                var oModel = this.getView().getModel();
                    var oVBox = this.getView().byId("idVbox");
                var that = this;
                oModel.read( sSupplierPath, {
                        success: function (oData) {     
                            that.sId = oData.SupplierID;
                        oVBox.bindElement({
                            path: sSupplierPath,
 
                        });
                    }
                });
           // Open dialog
            that._oSupplierDialog.open();
            },
            onCloseDialog: function(oEvent) {
                this._oSupplierDialog.close();
        }
    });
});