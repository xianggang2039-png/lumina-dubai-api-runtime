"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuraController", {
    enumerable: true,
    get: function() {
        return AuraController;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _authservice = require("../auth/auth.service");
const _adminauthguard = require("../admin-auth/admin-auth.guard");
const _auraservice = require("./aura.service");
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
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let SendMessageDto = class SendMessageDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], SendMessageDto.prototype, "body", void 0);
let PaymentIntentDto = class PaymentIntentDto {
};
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'vip',
        'seller',
        'showcase'
    ]),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "kind", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "tier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "itemId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PaymentIntentDto.prototype, "promoCode", void 0);
let ImportProfilesDto = class ImportProfilesDto {
};
_ts_decorate([
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], ImportProfilesDto.prototype, "profiles", void 0);
let RegisterAuraDto = class RegisterAuraDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(40),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsInt)(),
    _ts_metadata("design:type", Number)
], RegisterAuraDto.prototype, "age", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "gender", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "circle", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "country", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "city", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "contactType", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "contactValue", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "account", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(6),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "password", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegisterAuraDto.prototype, "role", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], RegisterAuraDto.prototype, "photos", void 0);
let UpdateAuraProfileDto = class UpdateAuraProfileDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    _ts_metadata("design:type", Number)
], UpdateAuraProfileDto.prototype, "age", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "gender", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "country", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "city", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "circle", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "contactType", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "contactValue", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "role", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateAuraProfileDto.prototype, "bio", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], UpdateAuraProfileDto.prototype, "photos", void 0);
let LikeAuraDto = class LikeAuraDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        'like',
        'super'
    ]),
    _ts_metadata("design:type", String)
], LikeAuraDto.prototype, "kind", void 0);
let FriendRequestBodyDto = class FriendRequestBodyDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(200),
    _ts_metadata("design:type", String)
], FriendRequestBodyDto.prototype, "note", void 0);
let FriendRespondDto = class FriendRespondDto {
};
_ts_decorate([
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], FriendRespondDto.prototype, "accept", void 0);
let ReportAuraDto = class ReportAuraDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], ReportAuraDto.prototype, "reason", void 0);
let CreatePostDto = class CreatePostDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "text", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CreatePostDto.prototype, "mood", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], CreatePostDto.prototype, "images", void 0);
let CommentDto = class CommentDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CommentDto.prototype, "body", void 0);
let AidRequestDto = class AidRequestDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(120),
    _ts_metadata("design:type", String)
], AidRequestDto.prototype, "title", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], AidRequestDto.prototype, "story", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AidRequestDto.prototype, "kind", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AidRequestDto.prototype, "amount", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], AidRequestDto.prototype, "anonymous", void 0);
let AdminProfilePatchDto = class AdminProfilePatchDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    _ts_metadata("design:type", Number)
], AdminProfilePatchDto.prototype, "age", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "city", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "role", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "circle", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "contactType", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "contactValue", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "bio", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], AdminProfilePatchDto.prototype, "photos", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], AdminProfilePatchDto.prototype, "vip", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], AdminProfilePatchDto.prototype, "verified", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], AdminProfilePatchDto.prototype, "online", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminProfilePatchDto.prototype, "status", void 0);
let AdminReportPatchDto = class AdminReportPatchDto {
};
_ts_decorate([
    (0, _classvalidator.IsIn)([
        'resolved',
        'dismissed'
    ]),
    _ts_metadata("design:type", String)
], AdminReportPatchDto.prototype, "status", void 0);
let AdminCreateMemberDto = class AdminCreateMemberDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "account", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "password", void 0);
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "name", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    _ts_metadata("design:type", Number)
], AdminCreateMemberDto.prototype, "age", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "gender", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "country", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "city", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "role", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "circle", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "bio", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], AdminCreateMemberDto.prototype, "photos", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], AdminCreateMemberDto.prototype, "tags", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminCreateMemberDto.prototype, "heightCm", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "langs", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "contactType", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "contactValue", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], AdminCreateMemberDto.prototype, "verified", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "vipTier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminCreateMemberDto.prototype, "vipDays", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminCreateMemberDto.prototype, "sellerTier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminCreateMemberDto.prototype, "sellerDays", void 0);
let AdminMemberFullPatchDto = class AdminMemberFullPatchDto extends AdminProfilePatchDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "nameZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "gender", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "country", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "bioEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "bioZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], AdminMemberFullPatchDto.prototype, "tagsEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], AdminMemberFullPatchDto.prototype, "tagsZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminMemberFullPatchDto.prototype, "heightCm", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "langs", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "email", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "phone", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "fullName", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "password", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMemberFullPatchDto.prototype, "sellerTier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminMemberFullPatchDto.prototype, "sellerDays", void 0);
let AdminShowcaseDto = class AdminShowcaseDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcaseDto.prototype, "sellerId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcaseDto.prototype, "category", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcaseDto.prototype, "titleEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcaseDto.prototype, "titleZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcaseDto.prototype, "descEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcaseDto.prototype, "descZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminShowcaseDto.prototype, "priceAED", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], AdminShowcaseDto.prototype, "photos", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcaseDto.prototype, "status", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminShowcaseDto.prototype, "sortOrder", void 0);
let AdminShowcasePatchDto = class AdminShowcasePatchDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcasePatchDto.prototype, "sellerId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcasePatchDto.prototype, "category", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcasePatchDto.prototype, "titleEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcasePatchDto.prototype, "titleZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcasePatchDto.prototype, "descEn", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcasePatchDto.prototype, "descZh", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminShowcasePatchDto.prototype, "priceAED", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    _ts_metadata("design:type", Array)
], AdminShowcasePatchDto.prototype, "photos", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminShowcasePatchDto.prototype, "status", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminShowcasePatchDto.prototype, "sortOrder", void 0);
let AdminMembershipDto = class AdminMembershipDto {
};
_ts_decorate([
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], AdminMembershipDto.prototype, "tier", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Number)
], AdminMembershipDto.prototype, "days", void 0);
let AdminSettingsDto = class AdminSettingsDto {
};
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", typeof Record === "undefined" ? Object : Record)
], AdminSettingsDto.prototype, "data", void 0);
let AuraController = class AuraController {
    customerId(req) {
        const token = req.headers['x-customer-auth'];
        if (!token) throw new _common.UnauthorizedException('未登录');
        const id = this.authService.verifyToken(token);
        if (!id) throw new _common.UnauthorizedException('登录已失效');
        return id;
    }
    optionalCustomerId(req) {
        const token = req.headers['x-customer-auth'];
        if (!token) return null;
        return this.authService.verifyToken(token);
    }
    adminId(req) {
        const ctx = req.adminContext;
        return ctx?.admin?.id || ctx?.admin?.username || '';
    }
    async register(dto) {
        return this.aura.registerAccount({
            name: dto.name,
            age: dto.age,
            gender: dto.gender,
            circle: dto.circle || 'both',
            country: dto.country || '',
            city: dto.city || '',
            contactType: dto.contactType || 'wechat',
            contactValue: dto.contactValue || '',
            account: dto.account,
            password: dto.password,
            role: dto.role || 'classic',
            photos: dto.photos
        });
    }
    async updateProfile(req, dto) {
        return this.aura.updateOwnProfile(this.customerId(req), dto);
    }
    async bootstrap(req) {
        return this.aura.bootstrap(this.customerId(req));
    }
    async profiles(req, q, country, city, dynamic, online, verified, vip, saved, sort, page, pageSize) {
        return this.aura.listProfiles(this.optionalCustomerId(req), {
            q,
            country,
            city,
            dynamic,
            online,
            verified,
            vip,
            saved,
            sort,
            page,
            pageSize
        });
    }
    async save(req, id) {
        return this.aura.toggleSave(this.customerId(req), id);
    }
    async block(req, id) {
        return this.aura.toggleBlock(this.customerId(req), id);
    }
    async like(req, id, dto) {
        return this.aura.likeProfile(this.customerId(req), id, dto.kind || 'like');
    }
    async pass(req, id) {
        return this.aura.passProfile(this.customerId(req), id);
    }
    async addFriend(req, id, dto) {
        return this.aura.sendFriendRequest(this.customerId(req), id, dto.note || '');
    }
    async removeFriend(req, id) {
        return this.aura.removeFriend(this.customerId(req), id);
    }
    async respondFriend(req, id, dto) {
        return this.aura.respondFriendRequest(this.customerId(req), id, dto.accept);
    }
    async report(req, id, dto) {
        return this.aura.reportProfile(this.customerId(req), id, dto.reason);
    }
    async posts(req) {
        return this.aura.postsFor(this.optionalCustomerId(req));
    }
    async createPost(req, dto) {
        return this.aura.addPost(this.customerId(req), dto);
    }
    async likePost(req, id) {
        return this.aura.togglePostLike(this.customerId(req), id);
    }
    async comment(req, id, dto) {
        return this.aura.addComment(this.customerId(req), id, dto.body);
    }
    async eventSignup(req, id) {
        return this.aura.toggleEventSignup(this.customerId(req), id);
    }
    async aidRequests(req) {
        return this.aura.listAidRequests(this.optionalCustomerId(req));
    }
    async createAid(req, dto) {
        return this.aura.addAidRequest(this.customerId(req), dto);
    }
    async helpAid(req, id) {
        return this.aura.toggleAidHelp(this.customerId(req), id);
    }
    async threads(req) {
        return this.aura.listThreads(this.customerId(req));
    }
    async openThread(req, profileId) {
        return this.aura.openThread(this.customerId(req), profileId);
    }
    async messages(req, id) {
        return this.aura.listMessages(this.customerId(req), id);
    }
    async send(req, id, dto) {
        return this.aura.sendMessage(this.customerId(req), id, dto.body);
    }
    async paymentIntent(req, dto) {
        return this.aura.createPaymentIntent(this.customerId(req), dto);
    }
    async paymentStatus(req, orderId) {
        return this.aura.paymentStatus(this.customerId(req), orderId);
    }
    async showcase() {
        return this.aura.listShowcase();
    }
    async adminProfiles() {
        return this.aura.adminListProfiles();
    }
    async adminImport(dto) {
        return this.aura.adminImportProfiles(dto.profiles);
    }
    async adminDelete(id) {
        return this.aura.adminDeleteProfile(id);
    }
    async adminOverview() {
        return this.aura.adminOverview();
    }
    async adminMembers(q) {
        return this.aura.adminMembers(q || '');
    }
    async adminUpdateMember(req, id, dto) {
        return this.aura.adminUpdateMember(id, dto, this.adminId(req));
    }
    async adminMemberDetail(id) {
        return this.aura.adminMemberDetail(id);
    }
    async adminCreateMember(req, dto) {
        return this.aura.adminCreateMember(dto, this.adminId(req));
    }
    async adminDeleteMember(req, id) {
        return this.aura.adminDeleteMember(id, this.adminId(req));
    }
    async adminThreads(q) {
        return this.aura.adminThreads(q || '');
    }
    async adminThreadMessages(id) {
        return this.aura.adminThreadMessages(id);
    }
    async adminRisk(limit) {
        return this.aura.adminRiskEvents(Number(limit) || 100);
    }
    async adminShowcases(status) {
        return this.aura.adminShowcases(status || '');
    }
    async adminCreateShowcase(req, dto) {
        return this.aura.adminCreateShowcase(dto, this.adminId(req));
    }
    async adminUpdateShowcase(req, id, dto) {
        return this.aura.adminUpdateShowcase(id, dto, this.adminId(req));
    }
    async adminDeleteShowcase(req, id) {
        return this.aura.adminDeleteShowcase(id, this.adminId(req));
    }
    async adminReports(status) {
        return this.aura.adminReports(status || 'open');
    }
    async adminResolveReport(req, id, dto) {
        return this.aura.adminResolveReport(id, dto.status, this.adminId(req));
    }
    async adminOrders() {
        return this.aura.adminOrders();
    }
    async adminGrantMembership(req, customerId, dto) {
        return this.aura.adminGrantMembership(customerId, dto.tier, Number(dto.days) || 30, this.adminId(req));
    }
    async adminSettings() {
        return this.aura.adminSettings();
    }
    async adminSaveSettings(req, dto) {
        return this.aura.adminSaveSettings(dto.data || dto, this.adminId(req));
    }
    constructor(aura, authService){
        this.aura = aura;
        this.authService = authService;
    }
};
_ts_decorate([
    (0, _common.Post)('register'),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof RegisterAuraDto === "undefined" ? Object : RegisterAuraDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "register", null);
_ts_decorate([
    (0, _common.Patch)('profile'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof UpdateAuraProfileDto === "undefined" ? Object : UpdateAuraProfileDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "updateProfile", null);
_ts_decorate([
    (0, _common.Get)('bootstrap'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "bootstrap", null);
_ts_decorate([
    (0, _common.Get)('profiles'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Query)('q')),
    _ts_param(2, (0, _common.Query)('country')),
    _ts_param(3, (0, _common.Query)('city')),
    _ts_param(4, (0, _common.Query)('dynamic')),
    _ts_param(5, (0, _common.Query)('online')),
    _ts_param(6, (0, _common.Query)('verified')),
    _ts_param(7, (0, _common.Query)('vip')),
    _ts_param(8, (0, _common.Query)('saved')),
    _ts_param(9, (0, _common.Query)('sort')),
    _ts_param(10, (0, _common.Query)('page')),
    _ts_param(11, (0, _common.Query)('pageSize')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "profiles", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/save'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "save", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/block'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "block", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/like'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof LikeAuraDto === "undefined" ? Object : LikeAuraDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "like", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/pass'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "pass", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/friend'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof FriendRequestBodyDto === "undefined" ? Object : FriendRequestBodyDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "addFriend", null);
_ts_decorate([
    (0, _common.Delete)('profiles/:id/friend'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "removeFriend", null);
_ts_decorate([
    (0, _common.Post)('friends/requests/:id/respond'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof FriendRespondDto === "undefined" ? Object : FriendRespondDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "respondFriend", null);
_ts_decorate([
    (0, _common.Post)('profiles/:id/report'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof ReportAuraDto === "undefined" ? Object : ReportAuraDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "report", null);
_ts_decorate([
    (0, _common.Get)('posts'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "posts", null);
_ts_decorate([
    (0, _common.Post)('posts'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof CreatePostDto === "undefined" ? Object : CreatePostDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "createPost", null);
_ts_decorate([
    (0, _common.Post)('posts/:id/like'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "likePost", null);
_ts_decorate([
    (0, _common.Post)('posts/:id/comments'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof CommentDto === "undefined" ? Object : CommentDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "comment", null);
_ts_decorate([
    (0, _common.Post)('events/:id/signup'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "eventSignup", null);
_ts_decorate([
    (0, _common.Get)('aid'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "aidRequests", null);
_ts_decorate([
    (0, _common.Post)('aid'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof AidRequestDto === "undefined" ? Object : AidRequestDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "createAid", null);
_ts_decorate([
    (0, _common.Post)('aid/:id/help'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "helpAid", null);
_ts_decorate([
    (0, _common.Get)('threads'),
    _ts_param(0, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "threads", null);
_ts_decorate([
    (0, _common.Post)('threads/with/:profileId'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('profileId')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "openThread", null);
_ts_decorate([
    (0, _common.Get)('threads/:id/messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "messages", null);
_ts_decorate([
    (0, _common.Post)('threads/:id/messages'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof SendMessageDto === "undefined" ? Object : SendMessageDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "send", null);
_ts_decorate([
    (0, _common.Post)('payments/intent'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof PaymentIntentDto === "undefined" ? Object : PaymentIntentDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "paymentIntent", null);
_ts_decorate([
    (0, _common.Get)('payments/status'),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Query)('orderId')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "paymentStatus", null);
_ts_decorate([
    (0, _common.Get)('showcase'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "showcase", null);
_ts_decorate([
    (0, _common.Get)('admin/profiles'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminProfiles", null);
_ts_decorate([
    (0, _common.Post)('admin/profiles/import'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof ImportProfilesDto === "undefined" ? Object : ImportProfilesDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminImport", null);
_ts_decorate([
    (0, _common.Delete)('admin/profiles/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminDelete", null);
_ts_decorate([
    (0, _common.Get)('admin/overview'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminOverview", null);
_ts_decorate([
    (0, _common.Get)('admin/members'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Query)('q')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminMembers", null);
_ts_decorate([
    (0, _common.Patch)('admin/members/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof AdminMemberFullPatchDto === "undefined" ? Object : AdminMemberFullPatchDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminUpdateMember", null);
_ts_decorate([
    (0, _common.Get)('admin/members/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminMemberDetail", null);
_ts_decorate([
    (0, _common.Post)('admin/members'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof AdminCreateMemberDto === "undefined" ? Object : AdminCreateMemberDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminCreateMember", null);
_ts_decorate([
    (0, _common.Delete)('admin/members/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminDeleteMember", null);
_ts_decorate([
    (0, _common.Get)('admin/threads'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Query)('q')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminThreads", null);
_ts_decorate([
    (0, _common.Get)('admin/threads/:id/messages'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminThreadMessages", null);
_ts_decorate([
    (0, _common.Get)('admin/risk'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Query)('limit')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminRisk", null);
_ts_decorate([
    (0, _common.Get)('admin/showcases'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminShowcases", null);
_ts_decorate([
    (0, _common.Post)('admin/showcases'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof AdminShowcaseDto === "undefined" ? Object : AdminShowcaseDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminCreateShowcase", null);
_ts_decorate([
    (0, _common.Patch)('admin/showcases/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof AdminShowcasePatchDto === "undefined" ? Object : AdminShowcasePatchDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminUpdateShowcase", null);
_ts_decorate([
    (0, _common.Delete)('admin/showcases/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminDeleteShowcase", null);
_ts_decorate([
    (0, _common.Get)('admin/reports'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Query)('status')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminReports", null);
_ts_decorate([
    (0, _common.Patch)('admin/reports/:id'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('id')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof AdminReportPatchDto === "undefined" ? Object : AdminReportPatchDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminResolveReport", null);
_ts_decorate([
    (0, _common.Get)('admin/orders'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminOrders", null);
_ts_decorate([
    (0, _common.Patch)('admin/memberships/:customerId'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Param)('customerId')),
    _ts_param(2, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        String,
        typeof AdminMembershipDto === "undefined" ? Object : AdminMembershipDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminGrantMembership", null);
_ts_decorate([
    (0, _common.Get)('admin/settings'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminSettings", null);
_ts_decorate([
    (0, _common.Patch)('admin/settings'),
    (0, _common.UseGuards)(_adminauthguard.AdminAuthGuard),
    _ts_param(0, (0, _common.Req)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Request === "undefined" ? Object : Request,
        typeof AdminSettingsDto === "undefined" ? Object : AdminSettingsDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AuraController.prototype, "adminSaveSettings", null);
AuraController = _ts_decorate([
    (0, _common.Controller)('api/aura'),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auraservice.AuraService === "undefined" ? Object : _auraservice.AuraService,
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], AuraController);

//# sourceMappingURL=aura.controller.js.map