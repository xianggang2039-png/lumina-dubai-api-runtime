"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarketModule", {
    enumerable: true,
    get: function() {
        return MarketModule;
    }
});
const _common = require("@nestjs/common");
const _marketmigrationservice = require("./market.migration.service");
const _marketseedservice = require("./market-seed.service");
const _notifyservice = require("./notify.service");
const _otpservice = require("./otp.service");
const _marketcategoriesservice = require("./market-categories.service");
const _marketpostsservice = require("./market-posts.service");
const _marketquotesservice = require("./market-quotes.service");
const _escrowservice = require("./escrow.service");
const _marketadminservice = require("./market-admin.service");
const _marketcontroller = require("./market.controller");
const _otpcontroller = require("./otp.controller");
const _marketadmincontroller = require("./market-admin.controller");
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
let MarketModule = class MarketModule {
};
MarketModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _marketcontroller.MarketController,
            _otpcontroller.OtpController,
            _marketadmincontroller.MarketAdminController
        ],
        providers: [
            // 先迁移建表，再写种子
            _marketmigrationservice.MarketMigrationService,
            _marketseedservice.MarketSeedService,
            _notifyservice.NotifyService,
            _otpservice.OtpService,
            _marketcategoriesservice.MarketCategoriesService,
            _marketpostsservice.MarketPostsService,
            _marketquotesservice.MarketQuotesService,
            _escrowservice.EscrowService,
            _marketadminservice.MarketAdminService
        ],
        exports: [
            _otpservice.OtpService,
            _escrowservice.EscrowService,
            _marketpostsservice.MarketPostsService
        ]
    })
], MarketModule);

//# sourceMappingURL=market.module.js.map