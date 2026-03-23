sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "demo/manageproducts/model/formatter",
    "sap/m/FeedListItem",
    "sap/ui/core/format/DateFormat",
    "sap/ui/core/date/UI5Date"

], (Controller,formatter,FeedListItem,DateFormat,UI5Date) => {
    "use strict";

    return Controller.extend("demo.manageproducts.controller.detail", {
       formatter:formatter, 
        onInit() {
            var oModel=new sap.ui.model.json.JSONModel();
            oModel.loadData("/model/mockData/productData.json");
            this.getView().setModel(oModel);
              var oRouter=this.getOwnerComponent().getRouter();
            oRouter.getRoute("RouteDetail").attachPatternMatched(this._onRouteMatched, this);

        },
          _onRouteMatched:function(oEvent){
            var sIndex = oEvent.getParameter("arguments").productId;
            var sPath = "/products/" + sIndex;
         // Bind the view to the selected item
            this.getView().bindElement({
            path: sPath,
             });
 
        },
        onNavBack:function(){
          var oRouter=this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteView1")
        },
        
 onPost: function (oEvent) {

            // Get user comment text
            var sValue = oEvent.getParameter("value");

            if (!sValue) return;

            // Generate runtime date & time
            var oFormat = DateFormat.getDateTimeInstance({ style: "medium" });
            var sDate = oFormat.format(UI5Date.getInstance());

            // Create a comment item manually
            var oFeedItem = new FeedListItem({
                text: sValue,
                info: "Comment",
                timestamp: sDate
            });

            // Add to the list directly (NO MODEL)
            var oList = this.getView().byId("idCommentsList");
            oList.addItem(oFeedItem);
        }

        
    });
});