"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ViewingRequestsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const viewing_requests_controller_1 = require("./viewing-requests.controller");
const viewing_requests_service_1 = require("./viewing-requests.service");
const viewing_request_entity_1 = require("../entities/viewing-request.entity");
const resend_email_service_1 = require("../orders/resend-email.service");
let ViewingRequestsModule = class ViewingRequestsModule {
};
exports.ViewingRequestsModule = ViewingRequestsModule;
exports.ViewingRequestsModule = ViewingRequestsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([viewing_request_entity_1.ViewingRequest])],
        controllers: [viewing_requests_controller_1.ViewingRequestsController],
        providers: [viewing_requests_service_1.ViewingRequestsService, resend_email_service_1.ResendEmailService],
    })
], ViewingRequestsModule);
//# sourceMappingURL=viewing-requests.module.js.map