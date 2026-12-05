"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProductCollectorService", {
    enumerable: true,
    get: function() {
        return ProductCollectorService;
    }
});
const _common = require("@nestjs/common");
const _axios = /*#__PURE__*/ _interop_require_default(require("axios"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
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
let ProductCollectorService = class ProductCollectorService {
    async collectByKeyword(keyword, limit = 20, source = 'auto') {
        const kw = String(keyword || '').trim();
        if (!kw) throw new _common.BadRequestException('请输入要采集的产品名称或类目关键词');
        const take = Math.min(this.maxLimit, Math.max(5, Number(limit) || 20));
        const wanted = this.parseSources(source);
        const perSource = [];
        if (wanted.includes('aliexpress')) {
            perSource.push({
                name: 'AliExpress',
                items: await this.fetchFromAliExpress(kw)
            });
        }
        if (wanted.includes('1688')) {
            perSource.push({
                name: '1688',
                items: await this.fetchFrom1688(kw)
            });
        }
        // 多源时轮流取货（每个源各出一条，循环补齐），名额用完即止，保证两源都能出现在结果里。
        const merged = [];
        const seen = new Set();
        const cursors = perSource.map(()=>0);
        while(merged.length < take){
            let added = false;
            for(let si = 0; si < perSource.length; si++){
                if (merged.length >= take) break;
                const list = perSource[si].items;
                let advanced = false;
                while(cursors[si] < list.length){
                    const item = list[cursors[si]];
                    cursors[si] += 1;
                    advanced = true;
                    const key = `${item.source}:${item.title.toLowerCase().slice(0, 48)}`;
                    if (seen.has(key)) continue;
                    seen.add(key);
                    merged.push(item);
                    added = true;
                    break;
                }
                // 该源已取空时不用它继续占位，其他源自动补足
                void advanced;
            }
            if (!added) break;
        }
        const sources = perSource.map((s)=>({
                name: s.name,
                count: merged.filter((m)=>m.source === s.name).length
            }));
        const items = merged.slice(0, take).map((p)=>{
            const priceCny = Math.round(p.priceCny * 100) / 100;
            const note = p.source === '1688' ? `采集自 1688，参考批发价 ¥${priceCny}` : `采集自 AliExpress，参考价 $${p.priceUsd.toFixed(2)}`;
            return {
                nameEn: p.title.slice(0, 255),
                nameZh: p.title.slice(0, 255),
                descriptionEn: `${p.title}. ${note}.`,
                descriptionZh: `${p.title}。${note}。`,
                priceCny: priceCny > 0 ? priceCny : undefined,
                imageUrl: p.imageUrl,
                detailImages: [],
                sourceUrl: p.link,
                source: p.source
            };
        });
        const sourceLabel = source === 'auto' || !source ? wanted.length > 1 ? 'multi' : wanted[0] || 'aliexpress' : String(source);
        if (items.length === 0) {
            return {
                items: [],
                source: sourceLabel,
                keyword: kw,
                sources,
                warning: '没有采集到商品，请换一个更常见的类目关键词（如 lingerie、vibrator、massage oil、情趣内衣）后重试'
            };
        }
        return {
            items,
            source: sourceLabel,
            keyword: kw,
            sources
        };
    }
    parseSources(source) {
        const s = String(source || 'auto').toLowerCase();
        if (s === 'aliexpress' || s === '1688') return [
            s
        ];
        return [
            'aliexpress',
            '1688'
        ];
    }
    pickUa() {
        return this.uaPool[Math.floor(Math.random() * this.uaPool.length)] || this.ua;
    }
    readCache(key) {
        const hit = this.cache.get(key);
        if (!hit) return null;
        if (Date.now() - hit.at > this.cacheTtlMs) {
            this.cache.delete(key);
            return null;
        }
        return hit.items;
    }
    writeCache(key, items) {
        if (this.cache.size > 200) this.cache.clear();
        this.cache.set(key, {
            at: Date.now(),
            items
        });
    }
    sleep(ms) {
        return new Promise((resolve)=>setTimeout(resolve, ms));
    }
    /** 货源 1：AliExpress 搜索页内嵌 itemList */ async fetchFromAliExpress(kw) {
        const cacheKey = `ali:${kw.toLowerCase()}`;
        const cached = this.readCache(cacheKey);
        if (cached) return cached;
        const items = await this.fetchFromAliExpressOnce(kw);
        if (items.length) this.writeCache(cacheKey, items);
        return items;
    }
    async fetchFromAliExpressOnce(kw) {
        const url = `https://www.aliexpress.com/w/wholesale-${encodeURIComponent(kw)}.html?currency=USD&lang=en`;
        let html = '';
        try {
            const res = await _axios.default.get(url, {
                timeout: 30000,
                responseType: 'text',
                headers: {
                    'User-Agent': this.pickUa(),
                    'Accept-Language': 'en-US,en;q=0.9',
                    accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                    cookie: 'aep_usuc_f=site=glo&province=&city=&c_tp=USD&region=US&b_locale=en_US; intl_locale=en_US'
                },
                validateStatus: ()=>true,
                maxRedirects: 5
            });
            html = typeof res.data === 'string' ? res.data : String(res.data || '');
            if (res.status >= 400) return [];
        } catch  {
            return [];
        }
        const list = this.extractAliItemList(html);
        if (!list || !Array.isArray(list.content)) return [];
        const out = [];
        const seen = new Set();
        for (const raw of list.content){
            const id = String(raw?.productId || '').trim();
            const title = this.cleanTitle(raw?.title?.displayTitle || raw?.title?.seoTitle || '');
            if (!id || title.length < 6) continue;
            const prices = raw?.prices || {};
            const code = String(prices?.salePrice?.currencyCode || prices?.originalPrice?.currencyCode || 'USD');
            const rate = this.toUsd[code.toUpperCase()] ?? 1;
            const original = Number(prices?.originalPrice?.minPrice);
            const sale = Number(prices?.salePrice?.minPrice);
            const discount = Number(prices?.salePrice?.discount);
            let local = original > 0 ? original : sale;
            if (!(original > 0) && sale > 0 && discount > 0 && discount < 100) {
                local = Math.round(sale / (1 - discount / 100) * 100) / 100;
            }
            if (!(local > 0)) continue;
            const priceUsd = Math.round(local * rate * 100) / 100;
            const img = String(raw?.image?.imgUrl || raw?.image?.imgUrlBig || '');
            if (!img) continue;
            const imageUrl = this.normalizeImage(img);
            const key = title.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            out.push({
                title,
                priceCny: Math.round(priceUsd * this.usdToCny * 100) / 100,
                priceUsd,
                imageUrl,
                link: `https://www.aliexpress.com/item/${id}.html`,
                source: 'AliExpress'
            });
        }
        return out;
    }
    /** 货源 2：1688 p4p 搜索页内嵌 pageConfig.listOffer（人民币批发价） */ async fetchFrom1688(kw) {
        const cacheKey = `1688:${kw.toLowerCase()}`;
        const cached = this.readCache(cacheKey);
        if (cached) return cached;
        // 站点偶发 x5sec 人机校验，换 UA 间隔重试一次；拿到结果即缓存 10 分钟
        for(let attempt = 0; attempt < 2; attempt++){
            const items = await this.fetchFrom1688Once(kw, attempt);
            if (items.length) {
                this.writeCache(cacheKey, items);
                return items;
            }
            if (attempt === 0) await this.sleep(2500);
        }
        return [];
    }
    async fetchFrom1688Once(kw, attempt) {
        // 第二次换一个入口参数，命中不同缓存节点
        const url = attempt === 0 ? `https://p4psearch.1688.com/p4p114/p4psearch/offer.htm?keywords=${encodeURIComponent(kw)}` : `https://p4psearch.1688.com/p4p114/p4psearch/offer.htm?keywords=${encodeURIComponent(kw)}&beginPage=1&async=true`;
        let html = '';
        try {
            const res = await _axios.default.get(url, {
                timeout: 30000,
                responseType: 'text',
                headers: {
                    'User-Agent': this.pickUa(),
                    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6',
                    accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
                    referer: 'https://www.1688.com/'
                },
                validateStatus: ()=>true,
                maxRedirects: 5
            });
            html = typeof res.data === 'string' ? res.data : String(res.data || '');
            if (res.status >= 400) return [];
        } catch  {
            return [];
        }
        if (html.includes('_____tmd_____') || html.includes('x5secdata')) return [];
        const cfg = this.extractJsObject(html, 'var pageConfig = ');
        if (!cfg || !Array.isArray(cfg.listOffer)) return [];
        const out = [];
        const seen = new Set();
        for (const raw of cfg.listOffer){
            const id = String(raw?.offerid || raw?.attr?.id || '').trim();
            const title = this.cleanTitle(String(raw?.title || '').replace(/<font[^>]*>/g, '').replace(/<\/font>/g, ''));
            if (!id || title.length < 4) continue;
            const amount = Number(raw?.priceMoney?.amount);
            const strPrice = Number(String(raw?.strPriceMoney || '').replace(/[^0-9.]/g, ''));
            const price = amount > 0 ? amount : strPrice;
            if (!(price > 0)) continue;
            const img = String(raw?.imgUrl || '');
            if (!img) continue;
            const imageUrl = this.normalizeImage(img);
            const key = title.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            out.push({
                title,
                priceCny: price,
                priceUsd: Math.round(price / this.usdToCny * 100) / 100,
                imageUrl,
                link: `https://detail.1688.com/offer/${id}.html`,
                source: '1688'
            });
        }
        return out;
    }
    /** 从 HTML 里取出 `"itemList":{...}` 的完整 JSON（括号配对，跳过字符串内括号） */ extractAliItemList(html) {
        const k = html.indexOf('"itemList":');
        if (k < 0) return null;
        const start = html.indexOf('{', k);
        if (start < 0) return null;
        const slice = this.matchBrace(html, start);
        if (!slice) return null;
        try {
            return JSON.parse(slice);
        } catch  {
            return null;
        }
    }
    /** 取出 `prefix = {…}` 这种内嵌 JS 对象，返回解析后的值 */ extractJsObject(html, prefix) {
        const idx = html.indexOf(prefix);
        if (idx < 0) return null;
        const start = html.indexOf('{', idx + prefix.length);
        if (start < 0) return null;
        const slice = this.matchBrace(html, start);
        if (!slice) return null;
        try {
            return JSON.parse(slice);
        } catch  {
            return null;
        }
    }
    matchBrace(text, start) {
        let depth = 0;
        let inStr = false;
        let esc = false;
        for(let i = start; i < text.length; i++){
            const c = text[i];
            if (inStr) {
                if (esc) esc = false;
                else if (c === '\\') esc = true;
                else if (c === '"') inStr = false;
                continue;
            }
            if (c === '"') inStr = true;
            else if (c === '{') depth++;
            else if (c === '}') {
                depth--;
                if (depth === 0) return text.slice(start, i + 1);
            }
        }
        return null;
    }
    cleanTitle(raw) {
        return String(raw || '').replace(/<[^>]+>/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, 200);
    }
    normalizeImage(url) {
        let u = url.trim();
        if (u.startsWith('//')) u = `https:${u}`;
        return u.replace(/\.(\d+)x(\d+)\.(jpg|jpeg|png|webp)/i, '.$3').replace(/_(\d+)x(\d+)[^/]*$/i, '').replace(/\.avif$/i, '');
    }
    constructor(){
        this.usdToCny = 7.1;
        this.maxLimit = 40;
        this.ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
        /** 轮换 UA，降低同一出口 IP 连续请求的识别率 */ this.uaPool = [
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:127.0) Gecko/20100101 Firefox/127.0'
        ];
        /** 采集结果短时缓存：同一关键词 10 分钟内复用，避免反复打站点触发限流 */ this.cache = new Map();
        this.cacheTtlMs = 10 * 60 * 1000;
        /** 少数情况站点仍按本地币种返回时，折算回美元 */ this.toUsd = {
            USD: 1,
            OMR: 2.6,
            AED: 0.272,
            SAR: 0.267,
            QAR: 0.275,
            KWD: 3.25,
            BHD: 2.65,
            EUR: 1.08,
            GBP: 1.27,
            EGP: 0.021
        };
    }
};
ProductCollectorService = _ts_decorate([
    (0, _common.Injectable)()
], ProductCollectorService);

//# sourceMappingURL=product-collector.service.js.map