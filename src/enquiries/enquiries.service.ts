import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enquiry } from '../entities/enquiry.entity';
import { ResendEmailService } from '../orders/resend-email.service';

export interface CreateEnquiryDto {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  customerAddress?: string;
  productId: number;
  productName: string;
  productPrice: number;
  productSku?: string;
  vehicleLink?: string;
}

@Injectable()
export class EnquiriesService {
  private readonly logger = new Logger(EnquiriesService.name);

  constructor(
    @InjectRepository(Enquiry)
    private readonly enquiryRepository: Repository<Enquiry>,
    private readonly emailService: ResendEmailService,
  ) {}

  async createEnquiry(dto: CreateEnquiryDto): Promise<Enquiry> {
    const enquiry = this.enquiryRepository.create(dto);
    const saved = await this.enquiryRepository.save(enquiry);

    // Send notification email to dealership
    this.sendDealershipEmail(saved).catch((err) =>
      this.logger.error('Failed to send enquiry email', err),
    );

    // Send confirmation email to client (email is required)
    this.sendClientEmail(saved).catch((err) =>
      this.logger.error('Failed to send client confirmation email', err),
    );

    return saved;
  }

  async getAllEnquiries(): Promise<Enquiry[]> {
    return this.enquiryRepository.find({ order: { createdAt: 'DESC' } });
  }

  async updateStatus(id: number, status: string): Promise<Enquiry> {
    await this.enquiryRepository.update(id, { status: status as any });
    return this.enquiryRepository.findOne({ where: { id } }) as Promise<Enquiry>;
  }

  private async sendDealershipEmail(enquiry: Enquiry): Promise<void> {
    const skuLine = enquiry.productSku ? `<p><b>Variant:</b> ${enquiry.productSku}</p>` : '';
    const emailLine = enquiry.customerEmail ? `<p><b>Email:</b> ${enquiry.customerEmail}</p>` : '';
    const addressLine = enquiry.customerAddress ? `<p><b>Address:</b> ${enquiry.customerAddress}</p>` : '';
    const linkLine = enquiry.vehicleLink
      ? `<p><b>Vehicle link:</b> <a href="${enquiry.vehicleLink}">${enquiry.vehicleLink}</a></p>`
      : '';

    await this.emailService.sendEmail({
      to: 'goldstandardcars2000@gmail.com',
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

  private async sendClientEmail(enquiry: Enquiry): Promise<void> {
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
}
