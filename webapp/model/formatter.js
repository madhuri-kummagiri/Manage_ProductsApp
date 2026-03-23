sap.ui.define([], function () {
    "use strict";

    return {
        /**
         * Returns semantic state based on stock.
         *  - 0 => Error (red)
         *  - <50 => Warning (orange)
         *  - else => Success (green)
         */
        stockState: function (stock) {
            if (stock === 0) {
                return "Error";
            }
            if (stock < 10) {
                return "Warning";
            }
            return "Success";
        }
    };
});