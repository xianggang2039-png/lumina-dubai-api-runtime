"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConnectModule", {
    enumerable: true,
    get: function() {
        return ConnectModule;
    }
});
const _common = require("@nestjs/common");
const _connectcontroller = require("./connect.controller");
const _connectservice = require("./connect.service");
const _authmodule = require("../auth/auth.module");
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
let ConnectModule = class ConnectModule {
};
ConnectModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _authmodule.AuthModule
        ],
        controllers: [
            _connectcontroller.ConnectController
        ],
        providers: [
            _connectservice.ConnectService
        ],
        exports: [
            _connectservice.ConnectService
        ]
    })
], ConnectModule);

//# sourceMappingURL=connect.module.js.map