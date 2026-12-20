"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ViewingRequest = exports.ViewingStatus = void 0;
const typeorm_1 = require("typeorm");
var ViewingStatus;
(function (ViewingStatus) {
    ViewingStatus["PENDING"] = "pending";
    ViewingStatus["APPROVED"] = "approved";
    ViewingStatus["RESCHEDULED"] = "rescheduled";
    ViewingStatus["CANCELLED"] = "cancelled";
})(ViewingStatus || (exports.ViewingStatus = ViewingStatus = {}));
let ViewingRequest = class ViewingRequest {
    id;
    customerName;
    customerEmail;
    customerPhone;
    productId;
    productName;
    vehicleLink;
    preferredDate;
    preferredTime;
    notes;
    status;
    rescheduledDate;
    rescheduledTime;
    adminNote;
    createdAt;
    updatedAt;
};
exports.ViewingRequest = ViewingRequest;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ViewingRequest.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ViewingRequest.prototype, "customerName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "customerEmail", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ViewingRequest.prototype, "customerPhone", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ViewingRequest.prototype, "productId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ViewingRequest.prototype, "productName", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "vehicleLink", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "preferredDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "preferredTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ViewingStatus, default: ViewingStatus.PENDING }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "rescheduledDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "rescheduledTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], ViewingRequest.prototype, "adminNote", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], ViewingRequest.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], ViewingRequest.prototype, "updatedAt", void 0);
exports.ViewingRequest = ViewingRequest = __decorate([
    (0, typeorm_1.Entity)('viewing_requests')
], ViewingRequest);
//# sourceMappingURL=viewing-request.entity.js.map