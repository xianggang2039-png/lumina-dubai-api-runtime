"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotifyService", {
    enumerable: true,
    get: function() {
        return NotifyService;
    }
});
const _common = require("@nestjs/common");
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
let NotifyService = class NotifyService {
    get whatsappConfig() {
        const token = process.env.WHATSAPP_TOKEN;
        const phoneId = process.env.WHATSAPP_PHONE_ID;
        return token && phoneId ? {
            token,
            phoneId
        } : null;
    }
    get twilioConfig() {
        const sid = process.env.TWILIO_ACCOUNT_SID;
        const authToken = process.env.TWILIO_AUTH_TOKEN;
        const from = process.env.TWILIO_PHONE_NUMBER;
        return sid && authToken && from ? {
            sid,
            authToken,
            from
        } : null;
    }
    async sendOtp(phone, code, purpose) {
        const body = `[Lumina] 您的验证码是 ${code}，10 分钟内有效。 purpose=${purpose}`;
        if (this.whatsappConfig) {
            try {
                const ok = await this.sendViaWhatsApp(phone, body);
                if (ok) return {
                    channel: 'whatsapp',
                    delivered: true,
                    fallback: null
                };
                this.logger.warn('WhatsApp OTP send failed, falling back to next channel');
            } catch (e) {
                this.logger.warn(`WhatsApp OTP channel error: ${e instanceof Error ? e.message : String(e)}`);
            }
        }
        if (this.twilioConfig) {
            try {
                const ok = await this.sendViaTwilio(phone, body);
                if (ok) return {
                    channel: 'sms',
                    delivered: true,
                    fallback: null
                };
                this.logger.warn('Twilio OTP send failed, manual review fallback');
            } catch (e) {
                this.logger.warn(`Twilio OTP channel error: ${e instanceof Error ? e.message : String(e)}`);
            }
        }
        return {
            channel: this.whatsappConfig ? 'whatsapp' : 'sms',
            delivered: false,
            fallback: 'manual_review'
        };
    }
    async sendViaWhatsApp(phone, body) {
        const cfg = this.whatsappConfig;
        const res = await fetch(`https://graph.facebook.com/v19.0/${cfg.phoneId}/messages`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${cfg.token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messaging_product: 'whatsapp',
                to: phone,
                type: 'text',
                text: {
                    body
                }
            }),
            signal: AbortSignal.timeout(8000)
        });
        if (!res.ok) return false;
        const data = await res.json().catch(()=>null);
        return Boolean(data && Array.isArray(data.messages) && data.messages.length > 0 && !data.error);
    }
    async sendViaTwilio(phone, body) {
        const cfg = this.twilioConfig;
        const form = new URLSearchParams({
            To: phone,
            From: cfg.from,
            Body: body
        });
        const basic = Buffer.from(`${cfg.sid}:${cfg.authToken}`).toString('base64');
        const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${cfg.sid}/Messages.json`, {
            method: 'POST',
            headers: {
                Authorization: `Basic ${basic}`,
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: form.toString(),
            signal: AbortSignal.timeout(8000)
        });
        if (!res.ok) return false;
        const data = await res.json().catch(()=>null);
        return Boolean(data && data.sid);
    }
    constructor(){
        this.logger = new _common.Logger(NotifyService.name);
    }
};
NotifyService = _ts_decorate([
    (0, _common.Injectable)()
], NotifyService);

//# sourceMappingURL=notify.service.js.map