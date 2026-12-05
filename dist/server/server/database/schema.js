/* eslint-disable */ /** auto generated, do not edit */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get adminRoles () {
        return adminRoles;
    },
    get adminRolesTable () {
        return adminRolesTable;
    },
    get admins () {
        return admins;
    },
    get adminsTable () {
        return adminsTable;
    },
    get appSettings () {
        return appSettings;
    },
    get appSettingsTable () {
        return appSettingsTable;
    },
    get auditLogs () {
        return auditLogs;
    },
    get auditLogsTable () {
        return auditLogsTable;
    },
    get categories () {
        return categories;
    },
    get categoriesTable () {
        return categoriesTable;
    },
    get commissionLedger () {
        return commissionLedger;
    },
    get commissionLedgerTable () {
        return commissionLedgerTable;
    },
    get couponGrants () {
        return couponGrants;
    },
    get coupons () {
        return coupons;
    },
    get couponsTable () {
        return couponsTable;
    },
    get customTimestamptz () {
        return customTimestamptz;
    },
    get customerAddresses () {
        return customerAddresses;
    },
    get customerAddressesTable () {
        return customerAddressesTable;
    },
    get customerOrders () {
        return customerOrders;
    },
    get customerOrdersTable () {
        return customerOrdersTable;
    },
    get customers () {
        return customers;
    },
    get customersTable () {
        return customersTable;
    },
    get escapeLiteral () {
        return escapeLiteral;
    },
    get escrowDisputes () {
        return escrowDisputes;
    },
    get escrowDisputesTable () {
        return escrowDisputesTable;
    },
    get escrowEvents () {
        return escrowEvents;
    },
    get escrowEventsTable () {
        return escrowEventsTable;
    },
    get escrowOrders () {
        return escrowOrders;
    },
    get escrowOrdersTable () {
        return escrowOrdersTable;
    },
    get fileAttachment () {
        return fileAttachment;
    },
    get fileAttachmentArray () {
        return fileAttachmentArray;
    },
    get inventoryLogs () {
        return inventoryLogs;
    },
    get inventoryLogsTable () {
        return inventoryLogsTable;
    },
    get logistics () {
        return logistics;
    },
    get marketCategories () {
        return marketCategories;
    },
    get marketCategoriesTable () {
        return marketCategoriesTable;
    },
    get marketPosts () {
        return marketPosts;
    },
    get marketPostsTable () {
        return marketPostsTable;
    },
    get marketQuotes () {
        return marketQuotes;
    },
    get marketQuotesTable () {
        return marketQuotesTable;
    },
    get memberLevels () {
        return memberLevels;
    },
    get orderItems () {
        return orderItems;
    },
    get orderItemsTable () {
        return orderItemsTable;
    },
    get phoneOtps () {
        return phoneOtps;
    },
    get phoneOtpsTable () {
        return phoneOtpsTable;
    },
    get productReviews () {
        return productReviews;
    },
    get productReviewsTable () {
        return productReviewsTable;
    },
    get products () {
        return products;
    },
    get productsTable () {
        return productsTable;
    },
    get userProfile () {
        return userProfile;
    },
    get userProfileArray () {
        return userProfileArray;
    }
});
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const customTimestamptz = (0, _pgcore.customType)({
    dataType (config) {
        const precision = typeof config?.precision !== 'undefined' ? ` (${config.precision})` : '';
        return `timestamptz${precision}`;
    },
    toDriver (value) {
        if (value == null) return value;
        if (typeof value === 'number') return new Date(value).toISOString();
        if (typeof value === 'string') return value;
        if (value instanceof Date) return value.toISOString();
        throw new Error('Invalid timestamp value');
    },
    fromDriver (value) {
        if (value instanceof Date) return value;
        return new Date(value);
    }
});
const userProfile = (0, _pgcore.customType)({
    dataType () {
        return 'uuid';
    },
    toDriver (value) {
        return value;
    },
    fromDriver (value) {
        return value;
    }
});
const fileAttachment = (0, _pgcore.customType)({
    dataType () {
        return 'jsonb';
    },
    toDriver (value) {
        return JSON.stringify(value);
    },
    fromDriver (value) {
        try {
            return JSON.parse(value);
        } catch  {
            return {
                bucket_id: '',
                file_path: value
            };
        }
    }
});
function escapeLiteral(str) {
    return "'" + str.replace(/'/g, "''") + "'";
}
const userProfileArray = (0, _pgcore.customType)({
    dataType () {
        return 'uuid[]';
    },
    toDriver (value) {
        if (!value || value.length === 0) {
            return (0, _drizzleorm.sql)`'{}'::uuid[]`;
        }
        const elements = value.map((id)=>escapeLiteral(id)).join(',');
        return _drizzleorm.sql.raw(`ARRAY[${elements}]::uuid[]`);
    },
    fromDriver (value) {
        if (!value || value === '{}') return [];
        const inner = value.slice(1, -1);
        const matches = inner.match(/\([^)]*\)/g) || [];
        return matches.map((m)=>m.slice(1, -1).split(',')[0].trim());
    }
});
const fileAttachmentArray = (0, _pgcore.customType)({
    dataType () {
        return 'jsonb[]';
    },
    toDriver (value) {
        if (!value || value.length === 0) {
            return (0, _drizzleorm.sql)`'{}'::jsonb[]`;
        }
        const elements = value.map((f)=>escapeLiteral(JSON.stringify(f))).join(',');
        return _drizzleorm.sql.raw(`ARRAY[${elements}]::jsonb[]`);
    },
    fromDriver (value) {
        if (!value || value === '{}') return [];
        const inner = value.slice(1, -1);
        const matches = inner.match(/\([^)]*\)/g) || [];
        return matches.map((m)=>{
            const [bucketId, filePath] = m.slice(1, -1).split(',');
            return {
                bucket_id: bucketId.trim(),
                file_path: filePath.trim()
            };
        });
    }
});
const customerAddresses = (0, _pgcore.pgTable)("customer_addresses", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    customerId: (0, _pgcore.uuid)("customer_id").notNull(),
    fullName: (0, _pgcore.varchar)("full_name", {
        length: 255
    }).notNull(),
    phone: (0, _pgcore.varchar)("phone", {
        length: 50
    }).notNull(),
    address: (0, _pgcore.text)("address").notNull(),
    city: (0, _pgcore.varchar)("city", {
        length: 100
    }).notNull(),
    emirate: (0, _pgcore.varchar)("emirate", {
        length: 50
    }).notNull(),
    isDefault: (0, _pgcore.boolean)("is_default").notNull().default(false),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_addresses_customer").on(table.customerId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.customerId
            ],
            foreignColumns: [
                customers.id
            ],
            name: "customer_addresses_customer_id_fkey"
        }).onDelete("cascade")
    ]);
const auditLogs = (0, _pgcore.pgTable)("audit_logs", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    adminId: (0, _pgcore.uuid)("admin_id"),
    adminName: (0, _pgcore.varchar)("admin_name", {
        length: 255
    }),
    action: (0, _pgcore.varchar)("action", {
        length: 100
    }).notNull(),
    module: (0, _pgcore.varchar)("module", {
        length: 50
    }).notNull(),
    targetType: (0, _pgcore.varchar)("target_type", {
        length: 50
    }),
    targetId: (0, _pgcore.varchar)("target_id", {
        length: 100
    }),
    ipAddress: (0, _pgcore.varchar)("ip_address", {
        length: 50
    }),
    userAgent: (0, _pgcore.text)("user_agent"),
    details: (0, _pgcore.text)("details"),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_audit_admin").on(table.adminId),
        (0, _pgcore.index)("idx_audit_action").on(table.action),
        (0, _pgcore.index)("idx_audit_module").on(table.module),
        (0, _pgcore.index)("idx_audit_created").on(table.createdAt),
        (0, _pgcore.index)("idx_audit_target").on(table.targetType, table.targetId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.adminId
            ],
            foreignColumns: [
                admins.id
            ],
            name: "audit_logs_admin_id_fkey"
        }).onDelete("set null")
    ]);
const inventoryLogs = (0, _pgcore.pgTable)("inventory_logs", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    productId: (0, _pgcore.uuid)("product_id").notNull(),
    changeType: (0, _pgcore.varchar)("change_type", {
        length: 20
    }).notNull(),
    quantityChange: (0, _pgcore.integer)("quantity_change").notNull().default(0),
    quantityBefore: (0, _pgcore.integer)("quantity_before").notNull().default(0),
    quantityAfter: (0, _pgcore.integer)("quantity_after").notNull().default(0),
    reason: (0, _pgcore.varchar)("reason", {
        length: 255
    }),
    referenceNo: (0, _pgcore.varchar)("reference_no", {
        length: 100
    }),
    operatorName: (0, _pgcore.varchar)("operator_name", {
        length: 255
    }),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_inventory_product").on(table.productId),
        (0, _pgcore.index)("idx_inventory_type").on(table.changeType),
        (0, _pgcore.index)("idx_inventory_created").on(table.createdAt),
        (0, _pgcore.foreignKey)({
            columns: [
                table.productId
            ],
            foreignColumns: [
                products.id
            ],
            name: "inventory_logs_product_id_fkey"
        }).onDelete("cascade")
    ]);
const productReviews = (0, _pgcore.pgTable)("product_reviews", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    productId: (0, _pgcore.uuid)("product_id").notNull(),
    customerId: (0, _pgcore.uuid)("customer_id"),
    customerName: (0, _pgcore.varchar)("customer_name", {
        length: 255
    }),
    rating: (0, _pgcore.integer)("rating").notNull().default(5),
    title: (0, _pgcore.varchar)("title", {
        length: 255
    }),
    content: (0, _pgcore.text)("content"),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('pending'),
    isVerified: (0, _pgcore.boolean)("is_verified").notNull().default(false),
    helpfulCount: (0, _pgcore.integer)("helpful_count").notNull().default(0),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_reviews_product").on(table.productId),
        (0, _pgcore.index)("idx_reviews_customer").on(table.customerId),
        (0, _pgcore.index)("idx_reviews_status").on(table.status),
        (0, _pgcore.index)("idx_reviews_rating").on(table.rating),
        (0, _pgcore.foreignKey)({
            columns: [
                table.productId
            ],
            foreignColumns: [
                products.id
            ],
            name: "product_reviews_product_id_fkey"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.customerId
            ],
            foreignColumns: [
                customers.id
            ],
            name: "product_reviews_customer_id_fkey"
        }).onDelete("set null")
    ]);
const coupons = (0, _pgcore.pgTable)("coupons", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    code: (0, _pgcore.varchar)("code", {
        length: 50
    }).notNull().unique(),
    nameEn: (0, _pgcore.varchar)("name_en", {
        length: 255
    }).notNull(),
    nameZh: (0, _pgcore.varchar)("name_zh", {
        length: 255
    }).notNull(),
    nameAr: (0, _pgcore.varchar)("name_ar", {
        length: 255
    }).notNull(),
    type: (0, _pgcore.varchar)("type", {
        length: 20
    }).notNull().default('fixed'),
    value: (0, _pgcore.numeric)("value").notNull().default('0'),
    minSpendAed: (0, _pgcore.numeric)("min_spend_aed").notNull().default('0'),
    maxDiscountAed: (0, _pgcore.numeric)("max_discount_aed"),
    totalUsageLimit: (0, _pgcore.integer)("total_usage_limit"),
    perCustomerLimit: (0, _pgcore.integer)("per_customer_limit").default(1),
    validFrom: customTimestamptz("valid_from", {
        precision: 6
    }),
    validTo: customTimestamptz("valid_to", {
        precision: 6
    }),
    isActive: (0, _pgcore.boolean)("is_active").notNull().default(true),
    usedCount: (0, _pgcore.integer)("used_count").notNull().default(0),
    descriptionEn: (0, _pgcore.text)("description_en"),
    descriptionZh: (0, _pgcore.text)("description_zh"),
    descriptionAr: (0, _pgcore.text)("description_ar"),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("coupons_code_key").on(table.code),
        (0, _pgcore.index)("idx_coupons_code").on(table.code),
        (0, _pgcore.index)("idx_coupons_active").on(table.isActive)
    ]);
const appSettings = (0, _pgcore.pgTable)("app_settings", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    settingKey: (0, _pgcore.varchar)("setting_key", {
        length: 100
    }).notNull().unique(),
    settingValue: (0, _pgcore.text)("setting_value").notNull(),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("app_settings_setting_key_key").on(table.settingKey)
    ]);
const admins = (0, _pgcore.pgTable)("admins", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    username: (0, _pgcore.varchar)("username", {
        length: 100
    }).notNull().unique(),
    email: (0, _pgcore.varchar)("email", {
        length: 255
    }).unique(),
    passwordHash: (0, _pgcore.varchar)("password_hash", {
        length: 255
    }).notNull(),
    fullName: (0, _pgcore.varchar)("full_name", {
        length: 255
    }).notNull(),
    roleId: (0, _pgcore.uuid)("role_id").notNull(),
    isActive: (0, _pgcore.boolean)("is_active").notNull().default(true),
    lastLoginAt: customTimestamptz("last_login_at", {
        precision: 3
    }),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("admins_username_key").on(table.username),
        (0, _pgcore.uniqueIndex)("admins_email_key").on(table.email),
        (0, _pgcore.index)("idx_admins_role").on(table.roleId),
        (0, _pgcore.index)("idx_admins_active").on(table.isActive),
        (0, _pgcore.foreignKey)({
            columns: [
                table.roleId
            ],
            foreignColumns: [
                adminRoles.id
            ],
            name: "admins_role_id_fkey"
        })
    ]);
const adminRoles = (0, _pgcore.pgTable)("admin_roles", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    name: (0, _pgcore.varchar)("name", {
        length: 100
    }).notNull().unique(),
    nameAr: (0, _pgcore.varchar)("name_ar", {
        length: 100
    }),
    nameZh: (0, _pgcore.varchar)("name_zh", {
        length: 100
    }),
    description: (0, _pgcore.text)("description"),
    permissions: (0, _pgcore.text)("permissions").array().notNull().default([]),
    isSystem: (0, _pgcore.boolean)("is_system").notNull().default(false),
    isActive: (0, _pgcore.boolean)("is_active").notNull().default(true),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("admin_roles_name_key").on(table.name)
    ]);
const customers = (0, _pgcore.pgTable)("customers", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    // 手机验证建号后邮箱可空；唯一约束由部分唯一索引兜底（WHERE email IS NOT NULL）
    email: (0, _pgcore.varchar)("email", {
        length: 255
    }),
    phone: (0, _pgcore.varchar)("phone", {
        length: 50
    }),
    passwordHash: (0, _pgcore.varchar)("password_hash", {
        length: 255
    }).notNull(),
    fullName: (0, _pgcore.varchar)("full_name", {
        length: 255
    }).notNull(),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('active'),
    totalSpentAed: (0, _pgcore.numeric)("total_spent_aed").notNull().default('0'),
    orderCount: (0, _pgcore.integer)("order_count").notNull().default(0),
    countryCode: (0, _pgcore.varchar)("country_code", {
        length: 10
    }).notNull().default('971'),
    memberLevelId: (0, _pgcore.uuid)("member_level_id"),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("customers_email_key").on(table.email),
        (0, _pgcore.uniqueIndex)("customers_phone_partial_key").on(table.phone).where((0, _drizzleorm.sql)`${table.phone} IS NOT NULL AND ${table.phone} <> ''`)
    ]);
const memberLevels = (0, _pgcore.pgTable)("member_levels", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    name: (0, _pgcore.varchar)("name", {
        length: 50
    }).notNull(),
    nameZh: (0, _pgcore.varchar)("name_zh", {
        length: 50
    }).notNull(),
    nameAr: (0, _pgcore.varchar)("name_ar", {
        length: 50
    }).notNull(),
    minSpendAed: (0, _pgcore.numeric)("min_spend_aed").notNull().default('0'),
    discountPercent: (0, _pgcore.numeric)("discount_percent").notNull().default('0'),
    badgeColor: (0, _pgcore.varchar)("badge_color", {
        length: 20
    }),
    descriptionEn: (0, _pgcore.text)("description_en"),
    descriptionZh: (0, _pgcore.text)("description_zh"),
    descriptionAr: (0, _pgcore.text)("description_ar"),
    isActive: (0, _pgcore.boolean)("is_active").notNull().default(true),
    sortOrder: (0, _pgcore.integer)("sort_order").notNull().default(0),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_member_levels_active").on(table.isActive)
    ]);
const couponGrants = (0, _pgcore.pgTable)("coupon_grants", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    couponId: (0, _pgcore.uuid)("coupon_id").notNull(),
    customerId: (0, _pgcore.uuid)("customer_id"),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('granted'),
    usedAt: customTimestamptz("used_at", {
        precision: 3
    }),
    orderId: (0, _pgcore.uuid)("order_id"),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_coupon_grants_coupon").on(table.couponId),
        (0, _pgcore.index)("idx_coupon_grants_customer").on(table.customerId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.couponId
            ],
            foreignColumns: [
                coupons.id
            ],
            name: "coupon_grants_coupon_id_fkey"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.customerId
            ],
            foreignColumns: [
                customers.id
            ],
            name: "coupon_grants_customer_id_fkey"
        }).onDelete("cascade")
    ]);
const logistics = (0, _pgcore.pgTable)("logistics", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    orderId: (0, _pgcore.uuid)("order_id").notNull().unique(),
    carrier: (0, _pgcore.varchar)("carrier", {
        length: 100
    }),
    trackingNo: (0, _pgcore.varchar)("tracking_no", {
        length: 100
    }),
    status: (0, _pgcore.varchar)("status", {
        length: 50
    }).notNull().default('processing'),
    note: (0, _pgcore.text)("note"),
    events: (0, _pgcore.jsonb)("events").notNull().default([]),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_logistics_order").on(table.orderId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.orderId
            ],
            foreignColumns: [
                customerOrders.id
            ],
            name: "logistics_order_id_fkey"
        }).onDelete("cascade")
    ]);
const orderItems = (0, _pgcore.pgTable)("order_items", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    orderId: (0, _pgcore.uuid)("order_id").notNull(),
    productId: (0, _pgcore.uuid)("product_id"),
    productNameEn: (0, _pgcore.varchar)("product_name_en", {
        length: 255
    }).notNull(),
    productNameZh: (0, _pgcore.varchar)("product_name_zh", {
        length: 255
    }).notNull(),
    productNameAr: (0, _pgcore.varchar)("product_name_ar", {
        length: 255
    }).notNull(),
    unitPriceAed: (0, _pgcore.numeric)("unit_price_aed").notNull(),
    quantity: (0, _pgcore.integer)("quantity").notNull().default(1),
    subtotalAed: (0, _pgcore.numeric)("subtotal_aed").notNull(),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_order_items_order").on(table.orderId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.orderId
            ],
            foreignColumns: [
                customerOrders.id
            ],
            name: "order_items_order_id_fkey"
        }).onDelete("cascade"),
        (0, _pgcore.foreignKey)({
            columns: [
                table.productId
            ],
            foreignColumns: [
                products.id
            ],
            name: "order_items_product_id_fkey"
        }).onDelete("set null")
    ]);
const customerOrders = (0, _pgcore.pgTable)("customer_orders", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    orderNo: (0, _pgcore.varchar)("order_no", {
        length: 50
    }).notNull().unique(),
    customerName: (0, _pgcore.varchar)("customer_name", {
        length: 255
    }).notNull(),
    customerEmail: (0, _pgcore.varchar)("customer_email", {
        length: 255
    }).notNull(),
    customerPhone: (0, _pgcore.varchar)("customer_phone", {
        length: 50
    }).notNull(),
    shippingAddress: (0, _pgcore.text)("shipping_address").notNull(),
    city: (0, _pgcore.varchar)("city", {
        length: 100
    }).notNull(),
    emirate: (0, _pgcore.varchar)("emirate", {
        length: 50
    }).notNull(),
    totalAmountAed: (0, _pgcore.numeric)("total_amount_aed").notNull().default('0'),
    status: (0, _pgcore.varchar)("status", {
        length: 50
    }).notNull().default('pending'),
    paymentMethod: (0, _pgcore.varchar)("payment_method", {
        length: 50
    }).notNull().default('card'),
    paymentStatus: (0, _pgcore.varchar)("payment_status", {
        length: 50
    }).notNull().default('pending'),
    transactionId: (0, _pgcore.varchar)("transaction_id", {
        length: 255
    }).notNull(),
    paymentReference: (0, _pgcore.varchar)("payment_reference", {
        length: 255
    }),
    paymentNote: (0, _pgcore.text)("payment_note"),
    paymentProofUrl: (0, _pgcore.text)("payment_proof_url"),
    paymentIntentId: (0, _pgcore.text)("payment_intent_id"),
    refundedAed: (0, _pgcore.numeric)("refunded_aed").notNull().default('0'),
    refundStatus: (0, _pgcore.varchar)("refund_status", {
        length: 20
    }),
    paidAt: customTimestamptz("paid_at", {
        precision: 3
    }),
    couponId: (0, _pgcore.uuid)("coupon_id"),
    couponCode: (0, _pgcore.varchar)("coupon_code", {
        length: 50
    }),
    discountAmountAed: (0, _pgcore.numeric)("discount_amount_aed").notNull().default('0'),
    countryCode: (0, _pgcore.varchar)("country_code", {
        length: 10
    }).notNull().default('971'),
    customerId: (0, _pgcore.uuid)("customer_id"),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("customer_orders_order_no_key").on(table.orderNo),
        (0, _pgcore.index)("idx_orders_status").on(table.status),
        (0, _pgcore.index)("idx_orders_email").on(table.customerEmail),
        (0, _pgcore.index)("idx_orders_customer").on(table.customerId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.customerId
            ],
            foreignColumns: [
                customers.id
            ],
            name: "customer_orders_customer_id_fkey"
        }).onDelete("set null")
    ]);
const products = (0, _pgcore.pgTable)("products", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    categoryId: (0, _pgcore.uuid)("category_id"),
    nameEn: (0, _pgcore.varchar)("name_en", {
        length: 255
    }).notNull(),
    nameZh: (0, _pgcore.varchar)("name_zh", {
        length: 255
    }).notNull(),
    nameAr: (0, _pgcore.varchar)("name_ar", {
        length: 255
    }).notNull(),
    descriptionEn: (0, _pgcore.text)("description_en").notNull(),
    descriptionZh: (0, _pgcore.text)("description_zh").notNull(),
    descriptionAr: (0, _pgcore.text)("description_ar").notNull(),
    purchasePriceCny: (0, _pgcore.numeric)("purchase_price_cny").notNull().default('0'),
    salePriceAed: (0, _pgcore.numeric)("sale_price_aed").notNull().default('0'),
    discountPercent: (0, _pgcore.numeric)("discount_percent").notNull().default('0'),
    stock: (0, _pgcore.integer)("stock").notNull().default(0),
    imageUrl: (0, _pgcore.text)("image_url").notNull(),
    isActive: (0, _pgcore.boolean)("is_active").notNull().default(true),
    isFeatured: (0, _pgcore.boolean)("is_featured").notNull().default(false),
    // 首页精选排序：值越大越靠前（后台“首页内容 → 热门精选”可调整）
    sortOrder: (0, _pgcore.integer)("sort_order").notNull().default(0),
    pddUrl: (0, _pgcore.text)("pdd_url"),
    detailImages: (0, _pgcore.text)("detail_images").array().notNull().default([]),
    tags: (0, _pgcore.text)("tags").array().notNull().default([]),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.index)("idx_products_category").on(table.categoryId),
        (0, _pgcore.index)("idx_products_active").on(table.isActive),
        (0, _pgcore.foreignKey)({
            columns: [
                table.categoryId
            ],
            foreignColumns: [
                categories.id
            ],
            name: "products_category_id_fkey"
        }).onDelete("set null")
    ]);
const categories = (0, _pgcore.pgTable)("categories", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    nameEn: (0, _pgcore.varchar)("name_en", {
        length: 255
    }).notNull(),
    nameZh: (0, _pgcore.varchar)("name_zh", {
        length: 255
    }).notNull(),
    nameAr: (0, _pgcore.varchar)("name_ar", {
        length: 255
    }).notNull(),
    slug: (0, _pgcore.varchar)("slug", {
        length: 100
    }).notNull().unique(),
    sortOrder: (0, _pgcore.integer)("sort_order").notNull().default(0),
    isActive: (0, _pgcore.boolean)("is_active").notNull().default(true),
    // System field: Creation time (auto-filled, do not modify)
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Creator (auto-filled, do not modify)
    createdBy: userProfile("_created_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`),
    // System field: Update time (auto-filled, do not modify)
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    // System field: Updater (auto-filled, do not modify)
    updatedBy: userProfile("_updated_by").default((0, _drizzleorm.sql)`CASE
    WHEN (current_setting('app.user_id'::text, true) = ''::text) THEN NULL`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("categories_slug_key").on(table.slug)
    ]);
const marketCategories = (0, _pgcore.pgTable)("market_categories", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    slug: (0, _pgcore.varchar)("slug", {
        length: 100
    }).notNull().unique(),
    nameEn: (0, _pgcore.varchar)("name_en", {
        length: 255
    }).notNull(),
    nameZh: (0, _pgcore.varchar)("name_zh", {
        length: 255
    }).notNull(),
    nameAr: (0, _pgcore.varchar)("name_ar", {
        length: 255
    }).notNull(),
    icon: (0, _pgcore.varchar)("icon", {
        length: 100
    }),
    sortOrder: (0, _pgcore.integer)("sort_order").notNull().default(0),
    isActive: (0, _pgcore.boolean)("is_active").notNull().default(true),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("market_categories_slug_key").on(table.slug)
    ]);
const marketPosts = (0, _pgcore.pgTable)("market_posts", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    postNo: (0, _pgcore.varchar)("post_no", {
        length: 50
    }).notNull().unique(),
    type: (0, _pgcore.varchar)("type", {
        length: 10
    }).notNull().default('supply'),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('pending'),
    categoryId: (0, _pgcore.uuid)("category_id"),
    titleEn: (0, _pgcore.varchar)("title_en", {
        length: 255
    }).notNull().default(''),
    titleZh: (0, _pgcore.varchar)("title_zh", {
        length: 255
    }).notNull(),
    titleAr: (0, _pgcore.varchar)("title_ar", {
        length: 255
    }).notNull().default(''),
    summaryEn: (0, _pgcore.text)("summary_en"),
    summaryZh: (0, _pgcore.text)("summary_zh"),
    summaryAr: (0, _pgcore.text)("summary_ar"),
    descriptionEn: (0, _pgcore.text)("description_en"),
    descriptionZh: (0, _pgcore.text)("description_zh"),
    descriptionAr: (0, _pgcore.text)("description_ar"),
    moq: (0, _pgcore.integer)("moq"),
    unit: (0, _pgcore.varchar)("unit", {
        length: 20
    }),
    priceCny: (0, _pgcore.numeric)("price_cny"),
    priceMinAed: (0, _pgcore.numeric)("price_min_aed"),
    priceMaxAed: (0, _pgcore.numeric)("price_max_aed"),
    sampleAvailable: (0, _pgcore.boolean)("sample_available").notNull().default(false),
    leadTimeDays: (0, _pgcore.integer)("lead_time_days"),
    originCity: (0, _pgcore.varchar)("origin_city", {
        length: 100
    }),
    targetQty: (0, _pgcore.integer)("target_qty"),
    targetBudgetAed: (0, _pgcore.numeric)("target_budget_aed"),
    targetDeliveryDate: (0, _pgcore.varchar)("target_delivery_date", {
        length: 50
    }),
    images: (0, _pgcore.text)("images").array().notNull().default([]),
    tags: (0, _pgcore.text)("tags").array().notNull().default([]),
    isEscrowEligible: (0, _pgcore.boolean)("is_escrow_eligible").notNull().default(false),
    commissionRateBps: (0, _pgcore.integer)("commission_rate_bps").notNull().default(500),
    contactName: (0, _pgcore.varchar)("contact_name", {
        length: 255
    }).notNull().default(''),
    contactPhone: (0, _pgcore.varchar)("contact_phone", {
        length: 50
    }).notNull(),
    contactWhatsapp: (0, _pgcore.varchar)("contact_whatsapp", {
        length: 50
    }),
    contactWechat: (0, _pgcore.varchar)("contact_wechat", {
        length: 100
    }),
    companyName: (0, _pgcore.varchar)("company_name", {
        length: 255
    }),
    phoneVerified: (0, _pgcore.boolean)("phone_verified").notNull().default(false),
    viewCount: (0, _pgcore.integer)("view_count").notNull().default(0),
    quoteCount: (0, _pgcore.integer)("quote_count").notNull().default(0),
    submittedIp: (0, _pgcore.varchar)("submitted_ip", {
        length: 50
    }),
    publishedAt: customTimestamptz("published_at", {
        precision: 3
    }),
    expiresAt: customTimestamptz("expires_at", {
        precision: 3
    }),
    rejectReason: (0, _pgcore.text)("reject_reason"),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.index)("idx_market_posts_status").on(table.status),
        (0, _pgcore.index)("idx_market_posts_type").on(table.type),
        (0, _pgcore.index)("idx_market_posts_category").on(table.categoryId),
        (0, _pgcore.index)("idx_market_posts_city").on(table.originCity),
        (0, _pgcore.foreignKey)({
            columns: [
                table.categoryId
            ],
            foreignColumns: [
                marketCategories.id
            ],
            name: "market_posts_category_id_fkey"
        }).onDelete("set null")
    ]);
const marketQuotes = (0, _pgcore.pgTable)("market_quotes", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    quoteNo: (0, _pgcore.varchar)("quote_no", {
        length: 50
    }).notNull().unique(),
    postId: (0, _pgcore.uuid)("post_id").notNull(),
    supplierName: (0, _pgcore.varchar)("supplier_name", {
        length: 255
    }).notNull(),
    supplierPhone: (0, _pgcore.varchar)("supplier_phone", {
        length: 50
    }).notNull(),
    supplierWhatsapp: (0, _pgcore.varchar)("supplier_whatsapp", {
        length: 50
    }),
    unitPriceAed: (0, _pgcore.numeric)("unit_price_aed").notNull().default('0'),
    moq: (0, _pgcore.integer)("moq"),
    leadTimeDays: (0, _pgcore.integer)("lead_time_days"),
    message: (0, _pgcore.text)("message"),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('pending'),
    escrowOrderNo: (0, _pgcore.varchar)("escrow_order_no", {
        length: 50
    }),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.index)("idx_market_quotes_post").on(table.postId),
        (0, _pgcore.index)("idx_market_quotes_status").on(table.status),
        (0, _pgcore.foreignKey)({
            columns: [
                table.postId
            ],
            foreignColumns: [
                marketPosts.id
            ],
            name: "market_quotes_post_id_fkey"
        }).onDelete("cascade")
    ]);
const escrowOrders = (0, _pgcore.pgTable)("escrow_orders", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    orderNo: (0, _pgcore.varchar)("order_no", {
        length: 50
    }).notNull().unique(),
    postId: (0, _pgcore.uuid)("post_id"),
    postNo: (0, _pgcore.varchar)("post_no", {
        length: 50
    }),
    type: (0, _pgcore.varchar)("type", {
        length: 10
    }).notNull().default('supply'),
    buyerName: (0, _pgcore.varchar)("buyer_name", {
        length: 255
    }).notNull(),
    buyerPhone: (0, _pgcore.varchar)("buyer_phone", {
        length: 50
    }).notNull(),
    buyerWhatsapp: (0, _pgcore.varchar)("buyer_whatsapp", {
        length: 50
    }),
    sellerName: (0, _pgcore.varchar)("seller_name", {
        length: 255
    }).notNull(),
    sellerPhone: (0, _pgcore.varchar)("seller_phone", {
        length: 50
    }).notNull(),
    sellerCompany: (0, _pgcore.varchar)("seller_company", {
        length: 255
    }),
    goodsTitleZh: (0, _pgcore.varchar)("goods_title_zh", {
        length: 255
    }).notNull(),
    goodsTitleEn: (0, _pgcore.varchar)("goods_title_en", {
        length: 255
    }),
    goodsTitleAr: (0, _pgcore.varchar)("goods_title_ar", {
        length: 255
    }),
    quantity: (0, _pgcore.integer)("quantity").notNull().default(1),
    unit: (0, _pgcore.varchar)("unit", {
        length: 20
    }),
    unitPriceAed: (0, _pgcore.numeric)("unit_price_aed").notNull().default('0'),
    goodsAmountAed: (0, _pgcore.numeric)("goods_amount_aed").notNull().default('0'),
    shippingFeeAed: (0, _pgcore.numeric)("shipping_fee_aed").notNull().default('0'),
    escrowFeeAed: (0, _pgcore.numeric)("escrow_fee_aed").notNull().default('0'),
    escrowAmountAed: (0, _pgcore.numeric)("escrow_amount_aed").notNull().default('0'),
    commissionRateBps: (0, _pgcore.integer)("commission_rate_bps").notNull().default(500),
    commissionAed: (0, _pgcore.numeric)("commission_aed").notNull().default('0'),
    sellerPayoutAed: (0, _pgcore.numeric)("seller_payout_aed").notNull().default('0'),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('created'),
    paymentStatus: (0, _pgcore.varchar)("payment_status", {
        length: 20
    }).notNull().default('unpaid'),
    paymentProvider: (0, _pgcore.varchar)("payment_provider", {
        length: 50
    }),
    paymentRef: (0, _pgcore.varchar)("payment_ref", {
        length: 255
    }),
    carrier: (0, _pgcore.varchar)("carrier", {
        length: 100
    }),
    trackingNo: (0, _pgcore.varchar)("tracking_no", {
        length: 100
    }),
    inspectionDays: (0, _pgcore.integer)("inspection_days").notNull().default(7),
    autoReleaseAt: customTimestamptz("auto_release_at", {
        precision: 3
    }),
    releasedAt: customTimestamptz("released_at", {
        precision: 3
    }),
    refundedAt: customTimestamptz("refunded_at", {
        precision: 3
    }),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("escrow_orders_order_no_key").on(table.orderNo),
        (0, _pgcore.index)("idx_escrow_orders_status").on(table.status),
        (0, _pgcore.index)("idx_escrow_orders_buyer").on(table.buyerPhone),
        (0, _pgcore.index)("idx_escrow_orders_seller").on(table.sellerPhone),
        (0, _pgcore.foreignKey)({
            columns: [
                table.postId
            ],
            foreignColumns: [
                marketPosts.id
            ],
            name: "escrow_orders_post_id_fkey"
        }).onDelete("set null")
    ]);
const escrowEvents = (0, _pgcore.pgTable)("escrow_events", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    orderId: (0, _pgcore.uuid)("order_id").notNull(),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull(),
    actor: (0, _pgcore.varchar)("actor", {
        length: 10
    }).notNull().default('platform'),
    note: (0, _pgcore.text)("note"),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.index)("idx_escrow_events_order").on(table.orderId),
        (0, _pgcore.foreignKey)({
            columns: [
                table.orderId
            ],
            foreignColumns: [
                escrowOrders.id
            ],
            name: "escrow_events_order_id_fkey"
        }).onDelete("cascade")
    ]);
const escrowDisputes = (0, _pgcore.pgTable)("escrow_disputes", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    orderId: (0, _pgcore.uuid)("order_id").notNull(),
    reason: (0, _pgcore.text)("reason").notNull(),
    evidence: (0, _pgcore.text)("evidence").array().notNull().default([]),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('open'),
    resolutionNote: (0, _pgcore.text)("resolution_note"),
    refundAmountAed: (0, _pgcore.numeric)("refund_amount_aed"),
    resolvedAt: customTimestamptz("resolved_at", {
        precision: 3
    }),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`),
    updatedAt: customTimestamptz("_updated_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.index)("idx_escrow_disputes_order").on(table.orderId),
        (0, _pgcore.index)("idx_escrow_disputes_status").on(table.status),
        (0, _pgcore.foreignKey)({
            columns: [
                table.orderId
            ],
            foreignColumns: [
                escrowOrders.id
            ],
            name: "escrow_disputes_order_id_fkey"
        }).onDelete("cascade")
    ]);
const commissionLedger = (0, _pgcore.pgTable)("commission_ledger", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    orderId: (0, _pgcore.uuid)("order_id"),
    orderNo: (0, _pgcore.varchar)("order_no", {
        length: 50
    }),
    entryType: (0, _pgcore.varchar)("entry_type", {
        length: 30
    }).notNull(),
    amountAed: (0, _pgcore.numeric)("amount_aed").notNull().default('0'),
    rateBps: (0, _pgcore.integer)("rate_bps").notNull().default(0),
    status: (0, _pgcore.varchar)("status", {
        length: 20
    }).notNull().default('pending'),
    note: (0, _pgcore.text)("note"),
    settledAt: customTimestamptz("settled_at", {
        precision: 3
    }),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.index)("idx_ledger_order").on(table.orderId),
        (0, _pgcore.index)("idx_ledger_type").on(table.entryType),
        (0, _pgcore.index)("idx_ledger_status").on(table.status),
        (0, _pgcore.foreignKey)({
            columns: [
                table.orderId
            ],
            foreignColumns: [
                escrowOrders.id
            ],
            name: "commission_ledger_order_id_fkey"
        }).onDelete("set null")
    ]);
const phoneOtps = (0, _pgcore.pgTable)("phone_otps", {
    id: (0, _pgcore.uuid)("id").primaryKey().defaultRandom(),
    requestId: (0, _pgcore.varchar)("request_id", {
        length: 64
    }).notNull().unique(),
    phone: (0, _pgcore.varchar)("phone", {
        length: 50
    }).notNull(),
    codeHash: (0, _pgcore.varchar)("code_hash", {
        length: 128
    }).notNull(),
    purpose: (0, _pgcore.varchar)("purpose", {
        length: 20
    }).notNull().default('publish'),
    channel: (0, _pgcore.varchar)("channel", {
        length: 10
    }).notNull().default('whatsapp'),
    attempts: (0, _pgcore.integer)("attempts").notNull().default(0),
    delivered: (0, _pgcore.boolean)("delivered").notNull().default(false),
    fallback: (0, _pgcore.varchar)("fallback", {
        length: 30
    }),
    expiresAt: customTimestamptz("expires_at", {
        precision: 3
    }).notNull(),
    consumedAt: customTimestamptz("consumed_at", {
        precision: 3
    }),
    createdAt: customTimestamptz("_created_at", {
        precision: 3
    }).notNull().default((0, _drizzleorm.sql)`CURRENT_TIMESTAMP`)
}, (table)=>[
        (0, _pgcore.uniqueIndex)("phone_otps_request_id_key").on(table.requestId),
        (0, _pgcore.index)("idx_phone_otps_phone").on(table.phone)
    ]);
const adminRolesTable = adminRoles;
const adminsTable = admins;
const appSettingsTable = appSettings;
const auditLogsTable = auditLogs;
const categoriesTable = categories;
const couponsTable = coupons;
const customerAddressesTable = customerAddresses;
const customerOrdersTable = customerOrders;
const customersTable = customers;
const inventoryLogsTable = inventoryLogs;
const orderItemsTable = orderItems;
const productReviewsTable = productReviews;
const productsTable = products;
const marketCategoriesTable = marketCategories;
const marketPostsTable = marketPosts;
const marketQuotesTable = marketQuotes;
const escrowOrdersTable = escrowOrders;
const escrowEventsTable = escrowEvents;
const escrowDisputesTable = escrowDisputes;
const commissionLedgerTable = commissionLedger;
const phoneOtpsTable = phoneOtps;

//# sourceMappingURL=schema.js.map