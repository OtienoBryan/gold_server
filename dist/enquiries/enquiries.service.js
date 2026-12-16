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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var EnquiriesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnquiriesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const enquiry_entity_1 = require("../entities/enquiry.entity");
const resend_email_service_1 = require("../orders/resend-email.service");
let EnquiriesService = EnquiriesService_1 = class EnquiriesService {
    enquiryRepository;
    emailService;
    logger = new common_1.Logger(EnquiriesService_1.name);
    constructor(enquiryRepository, emailService) {
        this.enquiryRepository = enquiryRepository;
        this.emailService = emailService;
    }
    async createEnquiry(dto) {
        const enquiry = this.enquiryRepository.create(dto);
        const saved = await this.enquiryRepository.save(enquiry);
        this.sendDealershipEmail(saved).catch((err) => this.logger.error('Failed to send enquiry email', err));
        this.sendClientEmail(saved).catch((err) => this.logger.error('Failed to send client confirmation email', err));
        return saved;
    }
    async getAllEnquiries() {
        return this.enquiryRepository.find({ order: { createdAt: 'DESC' } });
    }
    async updateStatus(id, status) {
        await this.enquiryRepository.update(id, { status: status });
        return this.enquiryRepository.findOne({ where: { id } });
    }
    async sendDealershipEmail(enquiry) {
        const skuLine = enquiry.productSku ? `<p><b>Variant:</b> ${enquiry.productSku}</p>` : '';
        const emailLine = enquiry.customerEmail ? `<p><b>Email:</b> ${enquiry.customerEmail}</p>` : '';
        const addressLine = enquiry.customerAddress ? `<p><b>Address:</b> ${enquiry.customerAddress}</p>` : '';
        const linkLine = enquiry.vehicleLink
            ? `<p><b>Vehicle link:</b> <a href="${enquiry.vehicleLink}">${enquiry.vehicleLink}</a></p>`
            : '';
        await this.emailService.sendEmail({
            to: 'bryanotieno09@gmail.com',
            subject: `New Vehicle Enquiry — ${enquiry.productName} (#${enquiry.id})`,
            html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
          <div style="background: #1a1a1a; padding: 20px 24px;">
            <h2 style="color: #EAB308; margin: 0;">Gold Standard Cars</h2>
            <p style="color: #aaa; margin: 4px 0 0;">New Vehicle Enquiry</p>
          </div>
          <div style="padding: 24px;">
            <h3 style="margin-top: 0;">Enquiry #${enquiry.id}</h3>

            <h4 style="color: #555; border-bottom: 1px solid #eee; padding-bottom: 6px;">Vehicle</h4>
            <p><b>Vehicle:</b> ${enquiry.productName}</p>
            ${skuLine}
            <p><b>Listed Price:</b> KES ${Number(enquiry.productPrice).toLocaleString()}</p>
            ${linkLine}

            <h4 style="color: #555; border-bottom: 1px solid #eee; padding-bottom: 6px; margin-top: 20px;">Customer Details</h4>
            <p><b>Name:</b> ${enquiry.customerName}</p>
            <p><b>Phone:</b> ${enquiry.customerPhone}</p>
            ${emailLine}
            ${addressLine}

            <div style="margin-top: 24px; background: #f9f9f9; border-radius: 8px; padding: 14px;">
              <p style="margin: 0; font-size: 13px; color: #555;">
                Received: ${new Date(enquiry.createdAt).toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' })}
              </p>
            </div>
          </div>
        </div>
      `,
        });
    }
    async sendClientEmail(enquiry) {
        await this.emailService.sendEmail({
            to: enquiry.customerEmail,
            subject: `Your enquiry for ${enquiry.productName} — Gold Standard Cars`,
            html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
          <div style="background: #1a1a1a; padding: 20px 24px;">
            <h2 style="color: #EAB308; margin: 0;">Gold Standard Cars</h2>
          </div>
          <div style="padding: 24px;">
            <p>Hi ${enquiry.customerName},</p>
            <p>Thank you for your enquiry about the <b>${enquiry.productName}</b>. We've received your details and our team will be in touch with you shortly.</p>

            <div style="background: #f9f9f9; border-left: 4px solid #EAB308; padding: 14px 18px; border-radius: 4px; margin: 20px 0;">
              <p style="margin: 0 0 6px;"><b>Vehicle:</b> ${enquiry.productName}</p>
              <p style="margin: 0 0 6px;"><b>Price:</b> KES ${Number(enquiry.productPrice).toLocaleString()}</p>
              <p style="margin: 0;"><b>Reference:</b> ENQ-${enquiry.id}</p>
            </div>

            <p>You can also reach us directly:</p>
            <p>📞 <b>0725 069988</b> &nbsp;|&nbsp; 📞 <b>0727 309518</b></p>
            <p>✉️ goldstandardcars2000@gmail.com</p>
            <p>📍 Ngong Road, Nairobi</p>

            <p style="color: #888; font-size: 12px; margin-top: 32px;">Gold Standard Cars · goldstandardcars.co.ke</p>
          </div>
        </div>
      `,
        });
    }
};
exports.EnquiriesService = EnquiriesService;
exports.EnquiriesService = EnquiriesService = EnquiriesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(enquiry_entity_1.Enquiry)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        resend_email_service_1.ResendEmailService])
], EnquiriesService);
//# sourceMappingURL=enquiries.service.js.map