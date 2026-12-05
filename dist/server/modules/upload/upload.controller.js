"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UploadController", {
    enumerable: true,
    get: function() {
        return UploadController;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _databasemodule = require("../../database/database.module");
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
const CATBOX_API = 'https://catbox.moe/user/api.php';
const MAX_BYTES = 8 * 1024 * 1024; // 图片 8MB 上限
const MAX_VIDEO_BYTES = 25 * 1024 * 1024; // 认证视频 25MB 上限（约 20–40 秒手机视频）
let UploadController = class UploadController {
    publicBase(req) {
        if (process.env.PUBLIC_API_URL) return process.env.PUBLIC_API_URL.replace(/\/$/, '');
        const proto = req?.headers?.['x-forwarded-proto'] || req?.protocol || 'https';
        const host = req?.headers?.['x-forwarded-host'] || req?.headers?.host || 'localhost';
        return `${proto}://${host}`;
    }
    async tryCatbox(buf, filename, mime) {
        // 图床整站 503 时不要每次都白等超时：失败后熔断 10 分钟，直接落库
        if (Date.now() < UploadController.catboxDownUntil) return null;
        try {
            const controller = new AbortController();
            const timer = setTimeout(()=>controller.abort(), 5000);
            const fd = new FormData();
            fd.append('reqtype', 'fileupload');
            fd.append('fileToUpload', new Blob([
                buf
            ], {
                type: mime
            }), filename);
            const res = await fetch(CATBOX_API, {
                method: 'POST',
                body: fd,
                signal: controller.signal
            });
            clearTimeout(timer);
            const text = (await res.text()).trim();
            if (res.ok && /^https?:\/\/\S+$/.test(text)) return text;
            UploadController.catboxDownUntil = Date.now() + 10 * 60 * 1000;
            return null;
        } catch  {
            UploadController.catboxDownUntil = Date.now() + 10 * 60 * 1000;
            return null;
        }
    }
    async storeInDb(buf, filename, mime) {
        const rows = await this.db.execute((0, _drizzleorm.sql)`INSERT INTO media_blobs (mime, filename, data, size)
          VALUES (${mime}, ${filename}, ${buf.toString('base64')}, ${buf.length})
          RETURNING id`);
        return String(rows[0].id);
    }
    async upload(dto, req) {
        // 兼容 data:image/jpeg;base64,xxx 直接传入
        const raw = dto?.data || '';
        const data = raw.includes(',') && raw.startsWith('data:') ? raw.split(',')[1] : raw;
        if (!data || !/^[A-Za-z0-9+/=\s]+$/.test(data.slice(0, 100))) {
            throw new _common.BadRequestException('缺少图片数据（base64）');
        }
        const buf = Buffer.from(data, 'base64');
        if (buf.length === 0) throw new _common.BadRequestException('图片数据为空');
        if (buf.length > MAX_BYTES) {
            throw new _common.BadRequestException(`图片不能超过 8MB（当前 ${(buf.length / 1024 / 1024).toFixed(1)}MB）`);
        }
        const filename = (dto?.filename || 'upload.jpg').replace(/[^\w.\-]/g, '_').slice(0, 80);
        const mime = dto?.type || 'image/jpeg';
        const catboxUrl = await this.tryCatbox(buf, filename, mime);
        if (catboxUrl) return {
            url: catboxUrl,
            storage: 'catbox'
        };
        // 图床不可达 → 落库自托管，保证一定能拿到可用 URL
        const id = await this.storeInDb(buf, filename, mime);
        return {
            url: `${this.publicBase(req)}/api/media/${id}`,
            storage: 'db'
        };
    }
    async uploadVideo(dto, req) {
        const raw = dto?.data || '';
        const data = raw.includes(',') && raw.startsWith('data:') ? raw.split(',')[1] : raw;
        if (!data) throw new _common.BadRequestException('缺少视频数据（base64）');
        const buf = Buffer.from(data, 'base64');
        if (buf.length === 0) throw new _common.BadRequestException('视频数据为空');
        if (buf.length > MAX_VIDEO_BYTES) {
            throw new _common.BadRequestException(`视频不能超过 25MB（当前 ${(buf.length / 1024 / 1024).toFixed(1)}MB），请压缩或拍 20–30 秒`);
        }
        const filename = (dto?.filename || 'verify.mp4').replace(/[^\w.\-]/g, '_').slice(0, 80);
        const mime = dto?.type && String(dto.type).startsWith('video/') ? dto.type : 'video/mp4';
        const catboxUrl = await this.tryCatbox(buf, filename, mime);
        if (catboxUrl) return {
            url: catboxUrl,
            storage: 'catbox'
        };
        const id = await this.storeInDb(buf, filename, mime);
        return {
            url: `${this.publicBase(req)}/api/media/${id}`,
            storage: 'db'
        };
    }
    async media(id, res) {
        if (!/^[0-9a-fA-F-]{36}$/.test(id)) throw new _common.NotFoundException('图片不存在');
        const rows = await this.db.execute((0, _drizzleorm.sql)`SELECT mime, filename, data FROM media_blobs WHERE id = ${id}`);
        if (rows.length === 0) throw new _common.NotFoundException('图片不存在');
        const row = rows[0];
        const buf = Buffer.from(row.data, 'base64');
        res.setHeader('Content-Type', row.mime || 'image/jpeg');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        res.setHeader('Content-Length', String(buf.length));
        res.end(buf);
        return undefined;
    }
    constructor(db){
        this.db = db;
    }
};
UploadController.catboxDownUntil = 0;
_ts_decorate([
    (0, _common.Post)('upload'),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], UploadController.prototype, "upload", null);
_ts_decorate([
    (0, _common.Post)('upload/video'),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _common.Req)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], UploadController.prototype, "uploadVideo", null);
_ts_decorate([
    (0, _common.Get)('media/:id'),
    _ts_param(0, (0, _common.Param)('id')),
    _ts_param(1, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], UploadController.prototype, "media", null);
UploadController = _ts_decorate([
    (0, _common.Controller)('api'),
    _ts_param(0, (0, _common.Inject)(_databasemodule.DRIZZLE_DATABASE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof PostgresJsDatabase === "undefined" ? Object : PostgresJsDatabase
    ])
], UploadController);

//# sourceMappingURL=upload.controller.js.map