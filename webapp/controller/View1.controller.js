sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "demo/manageproducts/model/formatter",
    "sap/ui/model/Filter",
      "sap/ui/model/FilterOperator",
     "sap/m/MessageToast" ,
     "sap/m/MessageBox"
], (Controller,formatter,Filter,FilterOperator,MessageToast,MessageBox) => {
    "use strict";

    return Controller.extend("demo.manageproducts.controller.View1", {
         formatter:formatter, 
        onInit() {
            var oModel=new sap.ui.model.json.JSONModel();
            oModel.loadData("/model/mockData/productData.json");
            this.getView().setModel(oModel);
        },
        onItemPress:function(oEvent){
            var oSelectedItem = oEvent.getParameter("listItem");
            var oContext = oSelectedItem.getBindingContext(); // it contains metadata and that row path
            var sPath = oContext.getPath(); // e.g., "/Form/0"
            var sIndex = sPath.split("/")[2];  // geting the path index ex"["","Form","0"]
            var oRouter=this.getOwnerComponent().getRouter();
            oRouter.navTo("RouteDetail",{
                productId:sIndex
            })
        },
       onFilterSelect:function(oEvent){
            var sKey=oEvent.getParameter("key"); // getting the selected tab key
            var oList=this.byId("productTable"); // getting the table by using the id
            var oBinding=oList.getBinding("items"); // geting the binding
            var aFilters=[];

            if (sKey === "outOfStock"){
              //  aFilters.push(new Filter("stock", "LT",0));
              //  aFilters.push(new Filter("stock", "EQ",0));
                aFilters.push(new Filter([
                    new Filter("stock", "EQ" , 0),
                    new Filter("stock", "LT" , 0)],true));

            }else if (sKey === "shortage"){
               
                aFilters.push(new Filter([
                    new Filter("stock", "GT",0),
                    new Filter("stock", "LT" , 10)],true));
            }else if (sKey === "inStock"){
                aFilters.push(new Filter("stock", "GT",10));
               
            }
            
            oBinding.filter(aFilters)

   
        },
        onSearch:function(oEvent){
            var searchString=oEvent.getParameter("query") || oEvent.getParameter("newValue");
            var filterName=new Filter("name",FilterOperator.Contains,searchString);
            var filterId=new Filter("productId",FilterOperator.EQ,searchString);
            var aFilters=[filterName,filterId]
            var mainFilter=new Filter({
                filters:aFilters,
                and:false
            });
            var oTable=this.getView().byId("productTable");
            var oBindingItems=oTable.getBinding("items");
            oBindingItems.filter(mainFilter);

        },
        onOrder:function(){
            var oTable= this.byId("productTable");
            var aSelected = oTable.getSelectedItems();
            if(aSelected.length === 0){
               // MessageToast.show("Please select items to order");
                MessageBox.error("Please select items to Order");
                return ;
            }
            MessageBox.success("Ordered Successfully!");
        },
        onRemove:function(){
            
            var oTable = this.byId("productTable");
            var aSelected = oTable.getSelectedItems();

            if (aSelected.length === 0) {
                MessageBox.error("Please select items to delete.");
                return;
            }
            
            var oModel = this.getView().getModel();
            var aProducts = oModel.getProperty("/products");
            MessageBox.confirm("Delete selected items?" ,{
                onClose:function(sAction){
                    if(sAction == "OK")
                    //get indices of selected rows
                    var aIndexes=aSelected.map(function(item){
                    var sPath=item.getBindingContext().getPath();
                    return Number(sPath.split("/").pop());

                    })
                    aIndexes.sort(function (a, b) { return b - a; });
                    aIndexes.forEach(function(i) {
                        aProducts.splice(i,1);

                    })
                    oModel.setProperty("/products", aProducts);
                    MessageBox.success("Items deleted successfully!")
                }
            })

        }
        
    });
});