"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TranslationService", {
    enumerable: true,
    get: function() {
        return TranslationService;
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
const TRANSLATION_DICT = {
    跳蛋: 'Egg Vibrator',
    遥控跳蛋: 'Remote Control Egg',
    无线跳蛋: 'Wireless Egg Vibrator',
    智能跳蛋: 'Smart Vibrating Egg',
    APP跳蛋: 'APP-Controlled Egg',
    情趣内裤: 'Lingerie Panties',
    开档内裤: 'Crotchless Panties',
    开档: 'Crotchless',
    开裆: 'Crotchless',
    丁字裤: 'Thong',
    蕾丝内裤: 'Lace Panties',
    情趣内衣: 'Sexy Lingerie',
    性感内衣: 'Sexy Lingerie',
    情趣睡衣: 'Babydoll Sleepwear',
    睡裙: 'Nightdress',
    浴袍: 'Bathrobe',
    丝袜: 'Stockings',
    连裤袜: 'Pantyhose',
    网袜: 'Fishnet Stockings',
    肛塞: 'Anal Plug',
    后庭塞: 'Anal Plug',
    金属肛塞: 'Metal Anal Plug',
    硅胶肛塞: 'Silicone Anal Plug',
    狐狸尾巴: 'Fox Tail',
    兔子尾巴: 'Bunny Tail',
    尾巴肛塞: 'Tail Butt Plug',
    拉珠: 'Anal Beads',
    后庭拉珠: 'Anal Beads',
    乳夹: 'Nipple Clamps',
    乳头夹: 'Nipple Clamps',
    震动乳夹: 'Vibrating Nipple Clamps',
    振动棒: 'Vibrator',
    震动棒: 'Vibrator',
    G点振动棒: 'G-Spot Vibrator',
    G点震动棒: 'G-Spot Vibrator',
    兔子振动棒: 'Rabbit Vibrator',
    兔子震动棒: 'Rabbit Vibrator',
    双马达振动棒: 'Dual Motor Vibrator',
    伸缩振动棒: 'Thrusting Vibrator',
    吮吸振动器: 'Suction Vibrator',
    舌舔振动器: 'Licking Tongue Vibrator',
    转珠振动棒: 'Rotating Beads Vibrator',
    双头振动器: 'Dual-Ended Vibrator',
    子弹头振动器: 'Bullet Vibrator',
    迷你振动器: 'Mini Vibrator',
    按摩器: 'Massager',
    按摩棒: 'Massage Wand',
    振动按摩器: 'Vibrating Massager',
    情趣玩具: 'Pleasure Toy',
    成人玩具: 'Adult Toy',
    飞机杯: 'Masturbator Cup',
    名器: 'Pocket Pussy',
    男用自慰器: 'Male Masturbator',
    电动飞机杯: 'Electric Masturbator',
    倒模: 'Realistic Stroker',
    润滑剂: 'Lubricant',
    润滑液: 'Lube',
    人体润滑剂: 'Personal Lubricant',
    护理液: 'Care Gel',
    清洁液: 'Toy Cleaner',
    延时: 'Delay Spray',
    避孕套: 'Condom',
    安全套: 'Condom',
    SM用品: 'BDSM Gear',
    情趣用品: 'Adult Toys',
    束缚: 'Bondage',
    手铐: 'Handcuffs',
    眼罩: 'Blindfold',
    口球: 'Ball Gag',
    皮鞭: 'Floggers',
    绳子: 'Bondage Rope',
    情侣用品: 'Couples Collection',
    共振器: 'Couples Vibrator',
    锁精环: 'Cock Ring',
    振动环: 'Vibrating Ring',
    穿戴振动器: 'Wearable Vibrator',
    蝴蝶振动器: 'Butterfly Vibrator',
    凯格尔球: 'Kegel Balls',
    缩阴球: 'Kegel Balls',
    情趣配饰: 'Intimate Accessories',
    制服: 'Costume',
    女仆装: 'Maid Outfit',
    护士装: 'Nurse Costume',
    学生装: 'Schoolgirl Outfit',
    OL装: 'Office Lady Outfit',
    兔女郎: 'Bunny Girl',
    猫女郎: 'Cat Girl',
    蕾丝: 'Lace',
    透视: 'Sheer',
    网纱: 'Mesh',
    透明: 'Transparent',
    性感: 'Sexy',
    诱惑: 'Seductive',
    激情: 'Passionate',
    情趣: 'Intimate',
    羽毛: 'Feather',
    珍珠: 'Pearl',
    蝴蝶结: 'Bow',
    花朵: 'Floral',
    豹纹: 'Leopard Print',
    条纹: 'Striped',
    纯色: 'Solid Color',
    套装: 'Set',
    三件套: '3-Piece Set',
    两件套: '2-Piece Set',
    黑色: 'Black',
    白色: 'White',
    红色: 'Red',
    粉色: 'Pink',
    紫色: 'Purple',
    蓝色: 'Blue',
    绿色: 'Green',
    金色: 'Gold',
    银色: 'Silver',
    肤色: 'Nude',
    肉色: 'Flesh',
    玫瑰红: 'Rose Red',
    玫红色: 'Rose Pink',
    酒红色: 'Wine Red',
    藏青色: 'Navy Blue',
    薄荷绿: 'Mint Green',
    薰衣草紫: 'Lavender',
    彩虹色: 'Rainbow',
    裸色: 'Nude',
    青蓝色: 'Teal',
    午夜黑: 'Midnight Black',
    腮红粉: 'Blush Pink'
};
const CATEGORY_KEYWORDS = [
    {
        en: 'Egg Vibrator',
        keywords: [
            '跳蛋',
            '遥控蛋',
            '无线蛋'
        ]
    },
    {
        en: 'Vibrator',
        keywords: [
            '振动棒',
            '震动棒',
            '振动器',
            '震动器',
            'vibrator'
        ]
    },
    {
        en: 'Massager',
        keywords: [
            '按摩器',
            '按摩棒',
            'massager'
        ]
    },
    {
        en: 'Anal Plug',
        keywords: [
            '肛塞',
            '后庭塞',
            '拉珠'
        ]
    },
    {
        en: 'Lingerie',
        keywords: [
            '内衣',
            '睡衣',
            '睡裙',
            '浴袍',
            '丝袜',
            '裤袜'
        ]
    },
    {
        en: 'Panties',
        keywords: [
            '内裤',
            '丁字裤',
            '开档',
            '开裆',
            'thong',
            'panty'
        ]
    },
    {
        en: 'Masturbator',
        keywords: [
            '飞机杯',
            '名器',
            '自慰器',
            '倒模'
        ]
    },
    {
        en: 'Bondage',
        keywords: [
            'SM',
            '束缚',
            '手铐',
            '眼罩',
            '皮鞭',
            '绳子',
            '口球'
        ]
    },
    {
        en: 'Lubricant',
        keywords: [
            '润滑',
            '护理液',
            '清洁液'
        ]
    },
    {
        en: 'Nipple Clamps',
        keywords: [
            '乳夹',
            '乳头夹'
        ]
    },
    {
        en: 'Cock Ring',
        keywords: [
            '锁精环',
            '振动环'
        ]
    },
    {
        en: 'Kegel Balls',
        keywords: [
            '凯格尔',
            '缩阴球'
        ]
    }
];
let TranslationService = class TranslationService {
    translateName(nameZh) {
        let result = nameZh;
        const sortedKeys = Object.keys(TRANSLATION_DICT).sort((a, b)=>b.length - a.length);
        for (const key of sortedKeys){
            const value = TRANSLATION_DICT[key];
            if (result.includes(key)) {
                result = result.replace(new RegExp(key, 'g'), value);
            }
        }
        if (result === nameZh) {
            const categoryMatch = this.matchCategory(nameZh);
            const pinyin = this.toPinyinSlug(nameZh);
            result = `${pinyin} ${categoryMatch}`;
        }
        return this.normalizeEnglish(result);
    }
    translateDescription(descZh, nameZh) {
        if (!descZh || descZh.trim().length === 0) {
            return this.generateDescription(nameZh);
        }
        let result = descZh;
        const sortedKeys = Object.keys(TRANSLATION_DICT).sort((a, b)=>b.length - a.length);
        for (const key of sortedKeys){
            const value = TRANSLATION_DICT[key];
            if (result.includes(key)) {
                result = result.replace(new RegExp(key, 'g'), value);
            }
        }
        result = result.replace(/，/g, '. ').replace(/。/g, '. ').replace(/、/g, ', ').replace(/；/g, '; ').replace(/：/g, ': ').replace(/（/g, '(').replace(/）/g, ')').replace(/适合/g, 'Perfect for').replace(/舒适/g, 'comfortable').replace(/柔软/g, 'soft').replace(/优质/g, 'premium').replace(/高品质/g, 'high quality').replace(/安全/g, 'body-safe').replace(/材质/g, 'material').replace(/设计/g, 'design').replace(/使用/g, 'use').replace(/体验/g, 'experience').replace(/增加/g, 'enhance').replace(/提升/g, 'improve').replace(/多种/g, 'multiple').replace(/模式/g, 'modes').replace(/防水/g, 'waterproof').replace(/充电式/g, 'rechargeable').replace(/静音/g, 'quiet').replace(/强力/g, 'powerful').replace(/新手/g, 'beginners').replace(/初学者/g, 'beginners').replace(/进阶/g, 'advanced users').replace(/情侣/g, 'couples').replace(/调情/g, 'foreplay').replace(/情趣/g, 'intimate').replace(/性感/g, 'sexy').replace(/诱惑/g, 'seductive');
        const sentences = result.split(/(?<=[.!?])\s+/).map((s)=>s.trim()).filter((s)=>s.length > 0).map((s)=>s.charAt(0).toUpperCase() + s.slice(1)).slice(0, 3);
        if (sentences.length === 0) {
            return this.generateDescription(nameZh);
        }
        return sentences.join(' ');
    }
    matchCategory(name) {
        for (const cat of CATEGORY_KEYWORDS){
            for (const kw of cat.keywords){
                if (name.includes(kw)) {
                    return cat.en;
                }
            }
        }
        return 'Toy';
    }
    toPinyinSlug(name) {
        const clean = name.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '');
        if (/^[a-zA-Z0-9\s]+$/.test(clean)) {
            return clean.charAt(0).toUpperCase() + clean.slice(1);
        }
        return 'Product';
    }
    normalizeEnglish(text) {
        let result = text.replace(/\s+/g, ' ').trim();
        if (result.length > 0) {
            result = result.charAt(0).toUpperCase() + result.slice(1);
        }
        return result;
    }
    generateDescription(nameZh) {
        const cat = this.matchCategory(nameZh);
        const nameEn = this.translateName(nameZh);
        return `Premium quality ${cat.toLowerCase()}. ${nameEn} crafted with body-safe materials for comfortable use. Elegant design enhances your intimate experience.`;
    }
    translateArabicName(nameZh, nameEn) {
        const arDict = {
            'Egg Vibrator': 'بيضة اهتزازية',
            'Remote Control Egg': 'بيضة بالتحكم عن بعد',
            'Vibrator': 'اهتزاز',
            'G-Spot Vibrator': 'اهتزاز نقطة جي',
            'Rabbit Vibrator': 'اهتزاز أرنبي',
            'Massager': 'جهاز تدليك',
            'Anal Plug': 'قضيب شرجي',
            'Metal Anal Plug': 'قضيب شرجي معدني',
            'Silicone Anal Plug': 'قضيب شرجي سيليكون',
            'Lingerie': 'ملابس داخلية',
            'Panties': 'سراويل داخلية',
            'Crotchless Panties': 'سراويل داخلية بدون فتحة',
            'Thong': 'سروال تي شيرت',
            'Masturbator': 'مستمن',
            'Bondage': 'التقييد',
            'Lubricant': 'مزلق',
            'Nipple Clamps': 'مشاطك الحلمة',
            'Cock Ring': 'حلقة القضيب',
            'Kegel Balls': 'كرات كيجل',
            'Sexy Lingerie': 'ملابس داخلية مثيرة',
            'Lace Panties': 'سراويل داخلية من الدانتيل',
            'Butt Plug': 'قضيب شرجي',
            'Bullet Vibrator': 'اهتزاز رصاصي',
            'Mini Vibrator': 'اهتزاز مصغر',
            'Wearable Vibrator': 'اهتزاز قابل للارتداء'
        };
        for (const [en, ar] of Object.entries(arDict)){
            if (nameEn.includes(en)) {
                return ar;
            }
        }
        return nameEn;
    }
    translateArabicDescription(descEn) {
        return descEn;
    }
};
TranslationService = _ts_decorate([
    (0, _common.Injectable)()
], TranslationService);

//# sourceMappingURL=translation.service.js.map