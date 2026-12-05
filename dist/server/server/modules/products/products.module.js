"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProductsModule", {
    enumerable: true,
    get: function() {
        return ProductsModule;
    }
});
const _common = require("@nestjs/common");
const _productscontroller = require("./products.controller");
const _productsservice = require("./products.service");
const _translationservice = require("./translation.service");
const _productcollectorservice = require("./product-collector.service");
const _adminauthmodule = require("../admin-auth/admin-auth.module");
const _settingsmodule = require("../settings/settings.module");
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
let ProductsModule = class ProductsModule {
};
ProductsModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _adminauthmodule.AdminAuthModule,
            _settingsmodule.SettingsModule
        ],
        controllers: [
            _productscontroller.ProductsController
        ],
        providers: [
            _productsservice.ProductsService,
            _translationservice.TranslationService,
            _productcollectorservice.ProductCollectorService
        ]
    })
], ProductsModule);

//# sourceMappingURL=products.module.js.map