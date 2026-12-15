/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),
/* 2 */
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),
/* 3 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const app_controller_1 = __webpack_require__(5);
const app_service_1 = __webpack_require__(6);
const config_1 = __webpack_require__(7);
const projects_module_1 = __webpack_require__(8);
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: ['apps/api/.env', '.env'],
            }),
            projects_module_1.ProjectsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);


/***/ }),
/* 4 */
/***/ ((module) => {

module.exports = require("tslib");

/***/ }),
/* 5 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const app_service_1 = __webpack_require__(6);
let AppController = class AppController {
    constructor(appService) {
        this.appService = appService;
    }
    getData() {
        return this.appService.getData();
    }
};
exports.AppController = AppController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", void 0)
], AppController.prototype, "getData", null);
exports.AppController = AppController = tslib_1.__decorate([
    (0, common_1.Controller)(),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof app_service_1.AppService !== "undefined" && app_service_1.AppService) === "function" ? _a : Object])
], AppController);


/***/ }),
/* 6 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppService = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
let AppService = class AppService {
    getData() {
        return ({ message: 'Hello API' });
    }
};
exports.AppService = AppService;
exports.AppService = AppService = tslib_1.__decorate([
    (0, common_1.Injectable)()
], AppService);


/***/ }),
/* 7 */
/***/ ((module) => {

module.exports = require("@nestjs/config");

/***/ }),
/* 8 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProjectsModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const projects_service_1 = __webpack_require__(9);
const prisma_module_1 = __webpack_require__(17);
const projects_controller_1 = __webpack_require__(18);
let ProjectsModule = class ProjectsModule {
};
exports.ProjectsModule = ProjectsModule;
exports.ProjectsModule = ProjectsModule = tslib_1.__decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [projects_controller_1.ProjectsController],
        providers: [projects_service_1.ProjectsService],
    })
], ProjectsModule);


/***/ }),
/* 9 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProjectsService = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const prisma_service_1 = __webpack_require__(10);
const client_1 = __webpack_require__(12);
let ProjectsService = class ProjectsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll({ search, status, sort = 'asc' }) {
        return this.prisma.project.findMany({
            where: {
                ...(search && {
                    name: {
                        contains: search,
                        mode: 'insensitive',
                    },
                }),
                ...(status && { status }),
            },
            orderBy: [
                { name: sort },
                { id: 'asc' },
            ],
        });
    }
    async findOne(id) {
        const project = await this.prisma.project.findUnique({
            where: { id }
        });
        if (!project) {
            throw new common_1.NotFoundException('Проект не найден');
        }
        return project;
    }
    async create(dto) {
        try {
            return await this.prisma.project.create({
                data: {
                    name: dto.name,
                    description: dto.description,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.ConflictException({
                    message: 'Проект с таким названием уже существует',
                    fieldErrors: {
                        name: 'Проект с таким названием уже существует',
                    },
                });
            }
            throw error;
        }
    }
    async delete(id) {
        try {
            await this.prisma.project.delete({
                where: { id }
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException('Проект не найден');
            }
            throw error;
        }
    }
    async update(id, dto) {
        if (dto.name === undefined &&
            dto.description === undefined &&
            dto.status === undefined) {
            throw new common_1.BadRequestException('Не переданы поля для обновления');
        }
        try {
            return await this.prisma.project.update({
                where: { id },
                data: {
                    ...(dto.name !== undefined && { name: dto.name }),
                    ...(dto.description !== undefined && {
                        description: dto.description,
                    }),
                    ...(dto.status !== undefined && { status: dto.status }),
                    version: { increment: 1 },
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException('Проект не найден');
            }
            throw error;
        }
    }
    async archiveMany(ids) {
        if (ids.length === 0)
            return;
        await this.prisma.$transaction(async (tx) => {
            await tx.project.updateMany({
                where: {
                    id: { in: ids },
                    status: 'active',
                },
                data: {
                    status: 'archived',
                    version: { increment: 1 },
                },
            });
            const existingCount = await tx.project.count({
                where: {
                    id: { in: ids },
                },
            });
            if (existingCount !== ids.length) {
                throw new common_1.NotFoundException('Один из проектов не найден');
            }
        });
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof prisma_service_1.PrismaService !== "undefined" && prisma_service_1.PrismaService) === "function" ? _a : Object])
], ProjectsService);


/***/ }),
/* 10 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PrismaService = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const config_1 = __webpack_require__(7);
const adapter_pg_1 = __webpack_require__(11);
const client_1 = __webpack_require__(12);
let PrismaService = class PrismaService extends client_1.PrismaClient {
    constructor(config) {
        const connectionString = config.getOrThrow('DATABASE_URL');
        super({
            adapter: new adapter_pg_1.PrismaPg({ connectionString }),
        });
    }
    async onModuleInit() {
        await this.$connect();
    }
    async onModuleDestroy() {
        await this.$disconnect();
    }
};
exports.PrismaService = PrismaService;
exports.PrismaService = PrismaService = tslib_1.__decorate([
    (0, common_1.Injectable)(),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], PrismaService);


/***/ }),
/* 11 */
/***/ ((module) => {

module.exports = require("@prisma/adapter-pg");

/***/ }),
/* 12 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


/* !!! This is code generated by Prisma. Do not edit directly. !!! */
/* eslint-disable */
// biome-ignore-all lint: generated file
// @ts-nocheck 
/*
 * This file should be your main import to use Prisma. Through it you get access to all the models, enums, and input types.
 * If you're looking for something you can import in the client-side of your application, please refer to the `browser.ts` file instead.
 *
 * 🟢 You can import this file directly.
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Prisma = exports.PrismaClient = exports.$Enums = void 0;
const tslib_1 = __webpack_require__(4);
const $Class = tslib_1.__importStar(__webpack_require__(13));
const Prisma = tslib_1.__importStar(__webpack_require__(15));
exports.Prisma = Prisma;
exports.$Enums = tslib_1.__importStar(__webpack_require__(16));
tslib_1.__exportStar(__webpack_require__(16), exports);
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Projects
 * const projects = await prisma.project.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
exports.PrismaClient = $Class.getPrismaClientClass();


/***/ }),
/* 13 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


/* !!! This is code generated by Prisma. Do not edit directly. !!! */
/* eslint-disable */
// biome-ignore-all lint: generated file
// @ts-nocheck 
/*
 * WARNING: This is an internal file that is subject to change!
 *
 * 🛑 Under no circumstances should you import this file directly! 🛑
 *
 * Please import the `PrismaClient` class from the `client.ts` file instead.
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.getPrismaClientClass = getPrismaClientClass;
const tslib_1 = __webpack_require__(4);
const runtime = tslib_1.__importStar(__webpack_require__(14));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.1",
    "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
    "activeProvider": "postgresql",
    "inlineSchema": "// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Get a free hosted Postgres database in seconds: `npx create-db`\n\ngenerator client {\n  provider     = \"prisma-client\"\n  output       = \"../src/generated/prisma\"\n  moduleFormat = \"cjs\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nenum ProjectStatus {\n  active\n  archived\n}\n\nmodel Project {\n  id          String        @id @default(uuid())\n  name        String        @unique @db.Citext\n  description String        @default(\"\") @db.VarChar(1000)\n  status      ProjectStatus @default(active)\n  tasksCount  Int           @default(0)\n  version     Int           @default(1)\n  createdAt   DateTime      @default(now())\n  updatedAt   DateTime      @updatedAt\n\n  @@index([status])\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Project\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"status\",\"kind\":\"enum\",\"type\":\"ProjectStatus\"},{\"name\":\"tasksCount\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"version\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"Project.findUnique\",\"Project.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"Project.findFirst\",\"Project.findFirstOrThrow\",\"Project.findMany\",\"data\",\"Project.createOne\",\"Project.createMany\",\"Project.createManyAndReturn\",\"Project.updateOne\",\"Project.updateMany\",\"Project.updateManyAndReturn\",\"create\",\"update\",\"Project.upsertOne\",\"Project.deleteOne\",\"Project.deleteMany\",\"having\",\"_count\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Project.groupBy\",\"Project.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"name\",\"description\",\"ProjectStatus\",\"status\",\"tasksCount\",\"version\",\"createdAt\",\"updatedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"set\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "NQsQCxwAACgAMB0AAAQAEB4AACgAMB8BAAAAASABAAAAASEBACkAISMAACojIiQCACsAISUCACsAISZAACwAISdAACwAIQEAAAABACABAAAAAQAgCxwAACgAMB0AAAQAEB4AACgAMB8BACkAISABACkAISEBACkAISMAACojIiQCACsAISUCACsAISZAACwAISdAACwAIQADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAIHwEAAAABIAEAAAABIQEAAAABIwAAACMCJAIAAAABJQIAAAABJkAAAAABJ0AAAAABAQgAAAkAIAgfAQAAAAEgAQAAAAEhAQAAAAEjAAAAIwIkAgAAAAElAgAAAAEmQAAAAAEnQAAAAAEBCAAACwAwAQgAAAsAMAgfAQAyACEgAQAyACEhAQAyACEjAAAzIyIkAgA0ACElAgA0ACEmQAA1ACEnQAA1ACECAAAAAQAgCAAADgAgCB8BADIAISABADIAISEBADIAISMAADMjIiQCADQAISUCADQAISZAADUAISdAADUAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgBRUAAC0AIBYAAC4AIBcAADEAIBgAADAAIBkAAC8AIAscAAAaADAdAAAXABAeAAAaADAfAQAbACEgAQAbACEhAQAbACEjAAAcIyIkAgAdACElAgAdACEmQAAeACEnQAAeACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIAscAAAaADAdAAAXABAeAAAaADAfAQAbACEgAQAbACEhAQAbACEjAAAcIyIkAgAdACElAgAdACEmQAAeACEnQAAeACEOFQAAIAAgGAAAJwAgGQAAJwAgKAEAAAABKQEAAAAEKgEAAAAEKwEAAAABLAEAAAABLQEAAAABLgEAAAABLwEAJgAhMAEAAAABMQEAAAABMgEAAAABBxUAACAAIBgAACUAIBkAACUAICgAAAAjAikAAAAjCCoAAAAjCC8AACQjIg0VAAAgACAWAAAjACAXAAAgACAYAAAgACAZAAAgACAoAgAAAAEpAgAAAAQqAgAAAAQrAgAAAAEsAgAAAAEtAgAAAAEuAgAAAAEvAgAiACELFQAAIAAgGAAAIQAgGQAAIQAgKEAAAAABKUAAAAAEKkAAAAAEK0AAAAABLEAAAAABLUAAAAABLkAAAAABL0AAHwAhCxUAACAAIBgAACEAIBkAACEAIChAAAAAASlAAAAABCpAAAAABCtAAAAAASxAAAAAAS1AAAAAAS5AAAAAAS9AAB8AIQgoAgAAAAEpAgAAAAQqAgAAAAQrAgAAAAEsAgAAAAEtAgAAAAEuAgAAAAEvAgAgACEIKEAAAAABKUAAAAAEKkAAAAAEK0AAAAABLEAAAAABLUAAAAABLkAAAAABL0AAIQAhDRUAACAAIBYAACMAIBcAACAAIBgAACAAIBkAACAAICgCAAAAASkCAAAABCoCAAAABCsCAAAAASwCAAAAAS0CAAAAAS4CAAAAAS8CACIAIQgoCAAAAAEpCAAAAAQqCAAAAAQrCAAAAAEsCAAAAAEtCAAAAAEuCAAAAAEvCAAjACEHFQAAIAAgGAAAJQAgGQAAJQAgKAAAACMCKQAAACMIKgAAACMILwAAJCMiBCgAAAAjAikAAAAjCCoAAAAjCC8AACUjIg4VAAAgACAYAAAnACAZAAAnACAoAQAAAAEpAQAAAAQqAQAAAAQrAQAAAAEsAQAAAAEtAQAAAAEuAQAAAAEvAQAmACEwAQAAAAExAQAAAAEyAQAAAAELKAEAAAABKQEAAAAEKgEAAAAEKwEAAAABLAEAAAABLQEAAAABLgEAAAABLwEAJwAhMAEAAAABMQEAAAABMgEAAAABCxwAACgAMB0AAAQAEB4AACgAMB8BACkAISABACkAISEBACkAISMAACojIiQCACsAISUCACsAISZAACwAISdAACwAIQsoAQAAAAEpAQAAAAQqAQAAAAQrAQAAAAEsAQAAAAEtAQAAAAEuAQAAAAEvAQAnACEwAQAAAAExAQAAAAEyAQAAAAEEKAAAACMCKQAAACMIKgAAACMILwAAJSMiCCgCAAAAASkCAAAABCoCAAAABCsCAAAAASwCAAAAAS0CAAAAAS4CAAAAAS8CACAAIQgoQAAAAAEpQAAAAAQqQAAAAAQrQAAAAAEsQAAAAAEtQAAAAAEuQAAAAAEvQAAhACEAAAAAAAEzAQAAAAEBMwAAACMCBTMCAAAAATQCAAAAATUCAAAAATYCAAAAATcCAAAAAQEzQAAAAAEAAAAABRUABhYABxcACBgACRkACgAAAAAABRUABhYABxcACBgACRkACgECAQIDAQUGAQYHAQcIAQkKAQoMAgsNAwwPAQ0RAg4SBBETARIUARMVAhoYBRsZCw"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await Promise.resolve(/* import() */).then(() => (__webpack_require__.t(27, 23)));
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await Promise.resolve(/* import() */).then(() => (__webpack_require__.t(28, 23))),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await Promise.resolve(/* import() */).then(() => (__webpack_require__.t(29, 23)));
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}


/***/ }),
/* 14 */
/***/ ((module) => {

module.exports = require("@prisma/client/runtime/client");

/***/ }),
/* 15 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


/* !!! This is code generated by Prisma. Do not edit directly. !!! */
/* eslint-disable */
// biome-ignore-all lint: generated file
// @ts-nocheck 
/*
 * WARNING: This is an internal file that is subject to change!
 *
 * 🛑 Under no circumstances should you import this file directly! 🛑
 *
 * All exports from this file are wrapped under a `Prisma` namespace object in the client.ts file.
 * While this enables partial backward compatibility, it is not part of the stable public API.
 *
 * If you are looking for your Models, Enums, and Input Types, please import them from the respective
 * model files in the `model` directory!
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.defineExtension = exports.QueryMode = exports.SortOrder = exports.ProjectScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const tslib_1 = __webpack_require__(4);
const runtime = tslib_1.__importStar(__webpack_require__(14));
/**
 * Prisma Errors
 */
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
/**
 * Re-export of sql-template-tag
 */
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
/**
 * Decimal.js
 */
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
/**
 * Prisma Client JS version: 7.10.1
 * Query Engine version: d1b3f377ca835d73fd50954a5e22128b9ebdd6b8
 */
exports.prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
exports.DbNull = runtime.DbNull;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
exports.JsonNull = runtime.JsonNull;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    Project: 'Project'
};
/**
 * Enums
 */
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.ProjectScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    status: 'status',
    tasksCount: 'tasksCount',
    version: 'version',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.defineExtension = runtime.Extensions.defineExtension;


/***/ }),
/* 16 */
/***/ ((__unused_webpack_module, exports) => {


/* !!! This is code generated by Prisma. Do not edit directly. !!! */
/* eslint-disable */
// biome-ignore-all lint: generated file
// @ts-nocheck 
/*
* This file exports all enum related types from the schema.
*
* 🟢 You can import this file directly.
*/
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProjectStatus = void 0;
exports.ProjectStatus = {
    active: 'active',
    archived: 'archived'
};


/***/ }),
/* 17 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PrismaModule = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const prisma_service_1 = __webpack_require__(10);
let PrismaModule = class PrismaModule {
};
exports.PrismaModule = PrismaModule;
exports.PrismaModule = PrismaModule = tslib_1.__decorate([
    (0, common_1.Module)({
        providers: [prisma_service_1.PrismaService],
        exports: [prisma_service_1.PrismaService],
    })
], PrismaModule);


/***/ }),
/* 18 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c, _d, _e, _f;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProjectsController = void 0;
const tslib_1 = __webpack_require__(4);
const common_1 = __webpack_require__(1);
const swagger_1 = __webpack_require__(19);
const projects_service_1 = __webpack_require__(9);
const create_project_dto_1 = __webpack_require__(20);
const update_project_dto_1 = __webpack_require__(23);
const bulk_archive_project_dto_1 = __webpack_require__(24);
const project_response_dto_1 = __webpack_require__(25);
const get_projects_dto_1 = __webpack_require__(26);
let ProjectsController = class ProjectsController {
    constructor(projectsService) {
        this.projectsService = projectsService;
    }
    findAll(query) {
        return this.projectsService.findAll(query);
    }
    findOne(id) {
        return this.projectsService.findOne(id);
    }
    create(dto) {
        return this.projectsService.create(dto);
    }
    update(id, dto) {
        return this.projectsService.update(id, dto);
    }
    async delete(id) {
        await this.projectsService.delete(id);
    }
    async archiveMany(dto) {
        await this.projectsService.archiveMany(dto.ids);
    }
};
exports.ProjectsController = ProjectsController;
tslib_1.__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Получить проекты' }),
    (0, swagger_1.ApiOkResponse)({ type: project_response_dto_1.ProjectResponseDto, isArray: true }),
    tslib_1.__param(0, (0, common_1.Query)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_b = typeof get_projects_dto_1.GetProjectsQueryDto !== "undefined" && get_projects_dto_1.GetProjectsQueryDto) === "function" ? _b : Object]),
    tslib_1.__metadata("design:returntype", void 0)
], ProjectsController.prototype, "findAll", null);
tslib_1.__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiParam)({ name: 'id', type: String, format: 'uuid' }),
    (0, swagger_1.ApiOkResponse)({ type: project_response_dto_1.ProjectResponseDto }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Проект не найден' }),
    tslib_1.__param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe())),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", void 0)
], ProjectsController.prototype, "findOne", null);
tslib_1.__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiCreatedResponse)({ type: project_response_dto_1.ProjectResponseDto }),
    (0, swagger_1.ApiBadRequestResponse)({ description: 'Ошибка валидации' }),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_c = typeof create_project_dto_1.CreateProjectDto !== "undefined" && create_project_dto_1.CreateProjectDto) === "function" ? _c : Object]),
    tslib_1.__metadata("design:returntype", void 0)
], ProjectsController.prototype, "create", null);
tslib_1.__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiParam)({ name: 'id', type: String, format: 'uuid' }),
    (0, swagger_1.ApiOkResponse)({ type: project_response_dto_1.ProjectResponseDto }),
    (0, swagger_1.ApiBadRequestResponse)({ description: 'Ошибка валидации' }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Проект не найден' }),
    tslib_1.__param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe())),
    tslib_1.__param(1, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, typeof (_d = typeof update_project_dto_1.UpdateProjectDto !== "undefined" && update_project_dto_1.UpdateProjectDto) === "function" ? _d : Object]),
    tslib_1.__metadata("design:returntype", void 0)
], ProjectsController.prototype, "update", null);
tslib_1.__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiParam)({ name: 'id', type: String, format: 'uuid' }),
    (0, common_1.HttpCode)(204),
    (0, swagger_1.ApiNoContentResponse)({ description: 'Операция выполнена' }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Проект не найден' }),
    tslib_1.__param(0, (0, common_1.Param)('id', new common_1.ParseUUIDPipe())),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", Promise)
], ProjectsController.prototype, "delete", null);
tslib_1.__decorate([
    (0, common_1.Post)('bulk-archive'),
    (0, common_1.HttpCode)(204),
    (0, swagger_1.ApiNoContentResponse)({ description: 'Операция выполнена' }),
    (0, swagger_1.ApiNotFoundResponse)({ description: 'Проект не найден' }),
    tslib_1.__param(0, (0, common_1.Body)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [typeof (_e = typeof bulk_archive_project_dto_1.BulkArchiveProjectsDto !== "undefined" && bulk_archive_project_dto_1.BulkArchiveProjectsDto) === "function" ? _e : Object]),
    tslib_1.__metadata("design:returntype", typeof (_f = typeof Promise !== "undefined" && Promise) === "function" ? _f : Object)
], ProjectsController.prototype, "archiveMany", null);
exports.ProjectsController = ProjectsController = tslib_1.__decorate([
    (0, swagger_1.ApiTags)('Projects'),
    (0, common_1.Controller)('projects'),
    tslib_1.__metadata("design:paramtypes", [typeof (_a = typeof projects_service_1.ProjectsService !== "undefined" && projects_service_1.ProjectsService) === "function" ? _a : Object])
], ProjectsController);


/***/ }),
/* 19 */
/***/ ((module) => {

module.exports = require("@nestjs/swagger");

/***/ }),
/* 20 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreateProjectDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_transformer_1 = __webpack_require__(21);
const class_validator_1 = __webpack_require__(22);
const swagger_1 = __webpack_require__(19);
class CreateProjectDto {
}
exports.CreateProjectDto = CreateProjectDto;
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Website redesign',
        minLength: 1,
        maxLength: 100,
    }),
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim() : value),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 100),
    tslib_1.__metadata("design:type", String)
], CreateProjectDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Обновление сайта компании',
        maxLength: 1000,
    }),
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim() : value),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    tslib_1.__metadata("design:type", String)
], CreateProjectDto.prototype, "description", void 0);


/***/ }),
/* 21 */
/***/ ((module) => {

module.exports = require("class-transformer");

/***/ }),
/* 22 */
/***/ ((module) => {

module.exports = require("class-validator");

/***/ }),
/* 23 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.UpdateProjectDto = void 0;
const tslib_1 = __webpack_require__(4);
const swagger_1 = __webpack_require__(19);
const class_validator_1 = __webpack_require__(22);
const enums_1 = __webpack_require__(16);
const create_project_dto_1 = __webpack_require__(20);
class UpdateProjectDto extends (0, swagger_1.PartialType)(create_project_dto_1.CreateProjectDto, { skipNullProperties: false }) {
}
exports.UpdateProjectDto = UpdateProjectDto;
tslib_1.__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: enums_1.ProjectStatus }),
    (0, class_validator_1.ValidateIf)((_object, value) => value !== undefined),
    (0, class_validator_1.IsEnum)(enums_1.ProjectStatus),
    tslib_1.__metadata("design:type", typeof (_a = typeof enums_1.ProjectStatus !== "undefined" && enums_1.ProjectStatus) === "function" ? _a : Object)
], UpdateProjectDto.prototype, "status", void 0);


/***/ }),
/* 24 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.BulkArchiveProjectsDto = void 0;
const tslib_1 = __webpack_require__(4);
const swagger_1 = __webpack_require__(19);
const class_validator_1 = __webpack_require__(22);
class BulkArchiveProjectsDto {
}
exports.BulkArchiveProjectsDto = BulkArchiveProjectsDto;
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({
        type: [String],
        maxItems: 100,
        example: ['11111111-1111-4111-8111-111111111111'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(100),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsUUID)('4', { each: true }),
    tslib_1.__metadata("design:type", Array)
], BulkArchiveProjectsDto.prototype, "ids", void 0);


/***/ }),
/* 25 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a, _b, _c;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.ProjectResponseDto = void 0;
const tslib_1 = __webpack_require__(4);
const swagger_1 = __webpack_require__(19);
const client_1 = __webpack_require__(12);
class ProjectResponseDto {
}
exports.ProjectResponseDto = ProjectResponseDto;
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    tslib_1.__metadata("design:type", String)
], ProjectResponseDto.prototype, "id", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)(),
    tslib_1.__metadata("design:type", String)
], ProjectResponseDto.prototype, "name", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)(),
    tslib_1.__metadata("design:type", String)
], ProjectResponseDto.prototype, "description", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.ProjectStatus }),
    tslib_1.__metadata("design:type", typeof (_a = typeof client_1.ProjectStatus !== "undefined" && client_1.ProjectStatus) === "function" ? _a : Object)
], ProjectResponseDto.prototype, "status", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({ minimum: 0, type: 'integer' }),
    tslib_1.__metadata("design:type", Number)
], ProjectResponseDto.prototype, "tasksCount", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({ minimum: 1, type: 'integer' }),
    tslib_1.__metadata("design:type", Number)
], ProjectResponseDto.prototype, "version", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    tslib_1.__metadata("design:type", typeof (_b = typeof Date !== "undefined" && Date) === "function" ? _b : Object)
], ProjectResponseDto.prototype, "createdAt", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    tslib_1.__metadata("design:type", typeof (_c = typeof Date !== "undefined" && Date) === "function" ? _c : Object)
], ProjectResponseDto.prototype, "updatedAt", void 0);


/***/ }),
/* 26 */
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.GetProjectsQueryDto = void 0;
const tslib_1 = __webpack_require__(4);
const class_transformer_1 = __webpack_require__(21);
const class_validator_1 = __webpack_require__(22);
const swagger_1 = __webpack_require__(19);
const class_validator_2 = __webpack_require__(22);
const enums_1 = __webpack_require__(16);
class GetProjectsQueryDto {
}
exports.GetProjectsQueryDto = GetProjectsQueryDto;
tslib_1.__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Поиск по части названия',
        maxLength: 100,
        example: 'website',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => typeof value === 'string' ? value.trim() : value),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    tslib_1.__metadata("design:type", String)
], GetProjectsQueryDto.prototype, "search", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        enum: ['asc', 'desc'],
        default: 'asc',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_2.IsIn)(['asc', 'desc']),
    tslib_1.__metadata("design:type", String)
], GetProjectsQueryDto.prototype, "sort", void 0);
tslib_1.__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: enums_1.ProjectStatus }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_2.IsEnum)(enums_1.ProjectStatus),
    tslib_1.__metadata("design:type", typeof (_a = typeof enums_1.ProjectStatus !== "undefined" && enums_1.ProjectStatus) === "function" ? _a : Object)
], GetProjectsQueryDto.prototype, "status", void 0);


/***/ }),
/* 27 */
/***/ ((module) => {

module.exports = require("node:buffer");

/***/ }),
/* 28 */
/***/ ((module) => {

module.exports = require("@prisma/client/runtime/query_compiler_fast_bg.postgresql.js");

/***/ }),
/* 29 */
/***/ ((module) => {

module.exports = require("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.js");

/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		const getProto = Object.getPrototypeOf;
/******/ 		let leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			const ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			const def = {};
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
let exports = __webpack_exports__;

/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */
Object.defineProperty(exports, "__esModule", ({ value: true }));
const common_1 = __webpack_require__(1);
const core_1 = __webpack_require__(2);
const app_module_1 = __webpack_require__(3);
const swagger_1 = __webpack_require__(19);
async function bootstrap() {
    const globalPrefix = 'api';
    const port = process.env.PORT || 3001;
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableShutdownHooks();
    app.setGlobalPrefix(globalPrefix);
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
    }));
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('TaskFlow API')
        .setDescription('Управление проектами и задачами')
        .setVersion('1.0')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('api/docs', app, document, {
        jsonDocumentUrl: 'api/docs-json',
    });
    await app.listen(port);
    // Set when Nx waits for this server to be ready
    if (process.env.NX_READY_SIGNAL_SOCKET) {
        try {
            // Function keeps TypeScript and bundlers from rewriting or bundling the import
            const load = new Function('s', 'return import(s)');
            (await load('@nx/js/ready-signal')).emitReadySignal(app.getHttpServer());
        }
        catch {
            // @nx/js isn't installed
        }
    }
    common_1.Logger.log(`🚀 Application is running on: http://localhost:${port}/${globalPrefix}`);
}
bootstrap();

})();

/******/ })()
;
//# sourceMappingURL=main.js.map