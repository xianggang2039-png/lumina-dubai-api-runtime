"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AppModule", {
    enumerable: true,
    get: function() {
        return AppModule;
    }
});
const _core = require("@nestjs/core");
const _common = require("@nestjs/common");
const _databasemodule = require("./database/database.module");
const _exceptionfilter = require("./common/filters/exception.filter");
const _categoriesmodule = require("./modules/categories/categories.module");
const _productsmodule = require("./modules/products/products.module");
const _ordersmodule = require("./modules/orders/orders.module");
const _dashboardmodule = require("./modules/dashboard/dashboard.module");
const _authmodule = require("./modules/auth/auth.module");
const _adminauthmodule = require("./modules/admin-auth/admin-auth.module");
const _adminstaffmodule = require("./modules/admin-staff/admin-staff.module");
const _settingsmodule = require("./modules/settings/settings.module");
const _couponsmodule = require("./modules/coupons/coupons.module");
const _reviewsmodule = require("./modules/reviews/reviews.module");
const _inventorymodule = require("./modules/inventory/inventory.module");
const _auditlogsmodule = require("./modules/audit-logs/audit-logs.module");
const _servicecentermodule = require("./modules/service-center/service-center.module");
const _membershipmodule = require("./modules/membership/membership.module");
const _uploadmodule = require("./modules/upload/upload.module");
const _marketmodule = require("./modules/market/market.module");
const _prelovedmodule = require("./modules/preloved/preloved.module");
const _connectmodule = require("./modules/connect/connect.module");
const _auramodule = require("./modules/aura/aura.module");
const _viewmodule = require("./modules/view/view.module");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let AppModule = class AppModule {
};
AppModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            // 数据库模块，提供 DRIZZLE_DATABASE 连接
            _databasemodule.DatabaseModule,
            // ====== @route-section: business-modules START ======
            // Place all business modules here.Do NOT add fallback modules here.
            _categoriesmodule.CategoriesModule,
            _productsmodule.ProductsModule,
            _ordersmodule.OrdersModule,
            _dashboardmodule.DashboardModule,
            _authmodule.AuthModule,
            _adminauthmodule.AdminAuthModule,
            _adminstaffmodule.AdminStaffModule,
            _settingsmodule.SettingsModule,
            _couponsmodule.CouponsModule,
            _reviewsmodule.ReviewsModule,
            _inventorymodule.InventoryModule,
            _auditlogsmodule.AuditLogsModule,
            _servicecentermodule.ServiceCenterModule,
            _membershipmodule.MembershipModule,
            _uploadmodule.UploadModule,
            _marketmodule.MarketModule,
            _prelovedmodule.PrelovedModule,
            _connectmodule.ConnectModule,
            _auramodule.AuraModule,
            // ====== @route-section: business-modules END ======
            // ⚠️ @route-order: last
            // ViewModule is the fallback route module, must be registered last.
            _viewmodule.ViewModule
        ],
        providers: [
            {
                provide: _core.APP_FILTER,
                useClass: _exceptionfilter.GlobalExceptionFilter
            }
        ]
    })
], AppModule);

//# sourceMappingURL=app.module.js.map