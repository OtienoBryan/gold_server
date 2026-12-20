import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ViewingRequest, ViewingStatus } from '../entities/viewing-request.entity';
import { ResendEmailService } from '../orders/resend-email.service';

export interface CreateViewingRequestDto {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  productId: number;
  productName: string;
  vehicleLink?: string;
  preferredDate: string;
  preferredTime?: string;
  notes?: string;
}

export interface UpdateViewingStatusDto {
  status: ViewingStatus;
  rescheduledDate?: string;
  rescheduledTime?: string;
  adminNote?: string;
}

@Injectable()
export class ViewingRequestsService {
  private readonly logger = new Logger(ViewingRequestsService.name);

  constructor(
    @InjectRepository(ViewingRequest)
    private readonly repo: Repository<ViewingRequest>,
    private readonly emailService: ResendEmailService,
  ) {}

  async create(dto: CreateViewingRequestDto): Promise<ViewingRequest> {
    const entity = this.repo.create(dto);
    const saved = await this.repo.save(entity);

    this.sendDealershipEmail(saved).catch((err) =>
      this.logger.error('Failed to send viewing request email to dealership', err),
    );

    if (saved.customerEmail) {
      this.sendClientEmail(saved).catch((err) =>
        this.logger.error('Failed to send viewing confirmation email to client', err),
      );
    }

    return saved;
  }

  async findAll(): Promise<ViewingRequest[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async updateStatus(id: number, dto: UpdateViewingStatusDto): Promise<ViewingRequest> {
    await this.repo.update(id, {
      status: dto.status,
      rescheduledDate: dto.rescheduledDate ?? null,
      rescheduledTime: dto.rescheduledTime ?? null,
      adminNote: dto.adminNote ?? null,
    } as any);

    const updated = await this.repo.findOne({ where: { id } });

    if (updated && updated.customerEmail) {
      this.sendStatusEmail(updated).catch((err) =>
        this.logger.error('Failed to send viewing status email', err),
      );
    }

    return updated!;
  }

  private async sendDealershipEmail(r: ViewingRequest): Promise<void> {
    const timeStr = r.preferredTime ? ` at ${r.preferredTime}` : '';
    const notesLine = r.notes ? `<p style="margin:0 0 6px;"><b>Notes:</b> ${r.notes}</p>` : '';
    const emailLine = r.customerEmail ? `<p style="margin:0 0 6px;"><b>Email:</b> ${r.customerEmail}</p>` : '';

    await this.emailService.sendEmail({
      to: 'goldstandardcars2000@gmail.com',
      subject: `New Viewing Request — ${r.productName} (#${r.id})`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
          <div style="background: #1a1a1a; padding: 20px 24px;">
            <h2 style="color: #EAB308; margin: 0;">Gold Standard Cars</h2>
            <p style="color: #aaa; margin: 4px 0 0;">New Viewing Request</p>
          </div>
          <div style="padding: 24px;">
            <h3 style="margin-top: 0;">Viewing Request #${r.id}</h3>

            <h4 style="color: #555; border-bottom: 1px solid #eee; padding-bottom: 6px;">Vehicle</h4>
            <p style="margin: 0 0 6px;"><b>Name:</b> ${r.productName}</p>
            ${r.vehicleLink ? `<p style="margin: 0 0 6px;"><b>Link:</b> <a href="${r.vehicleLink}" style="color:#2563eb;">${r.vehicleLink}</a></p>` : ''}

            <h4 style="color: #555; border-bottom: 1px solid #eee; padding-bottom: 6px; margin-top: 20px;">Preferred Schedule</h4>
            <p style="margin: 0 0 6px;"><b>Date:</b> ${new Date(r.preferredDate).toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}${timeStr}</p>

            <h4 style="color: #555; border-bottom: 1px solid #eee; padding-bottom: 6px; margin-top: 20px;">Customer</h4>
            <p style="margin: 0 0 6px;"><b>Name:</b> ${r.customerName}</p>
            <p style="margin: 0 0 6px;"><b>Phone:</b> <a href="tel:${r.customerPhone}" style="color:#2563eb;">${r.customerPhone}</a></p>
            ${emailLine}
            ${notesLine}

            <div style="margin-top: 24px; background: #f9f9f9; border-radius: 8px; padding: 14px;">
              <p style="margin: 0; font-size: 13px; color: #555;">
                Received: ${new Date(r.createdAt).toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' })}
              </p>
            </div>
          </div>
        </div>
      `,
    });
  }

  private async sendClientEmail(r: ViewingRequest): Promise<void> {
    const timeStr = r.preferredTime ? ` at ${r.preferredTime}` : '';
    await this.emailService.sendEmail({
      to: r.customerEmail,
      subject: `Viewing request received — ${r.productName} | Gold Standard Cars`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
          <div style="background: #1a1a1a; padding: 20px 24px;">
            <h2 style="color: #EAB308; margin: 0;">Gold Standard Cars</h2>
          </div>
          <div style="padding: 24px;">
            <p>Hi ${r.customerName},</p>
            <p>Thank you for requesting a viewing of the <b>${r.productName}</b>. We've received your request and will confirm your appointment shortly.</p>

            <div style="background: #f9f9f9; border-left: 4px solid #EAB308; padding: 14px 18px; border-radius: 4px; margin: 20px 0;">
              <p style="margin: 0 0 6px;"><b>Vehicle:</b> ${r.productName}</p>
              <p style="margin: 0 0 6px;"><b>Requested date:</b> ${new Date(r.preferredDate).toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}${timeStr}</p>
              <p style="margin: 0;"><b>Reference:</b> VW-${r.id}</p>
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

  private async sendStatusEmail(r: ViewingRequest): Promise<void> {
    let subject = '';
    let bodyHtml = '';

    if (r.status === ViewingStatus.APPROVED) {
      const timeStr = r.preferredTime ? ` at ${r.preferredTime}` : '';
      subject = `Viewing confirmed — ${r.productName} | Gold Standard Cars`;
      bodyHtml = `
        <p>Hi ${r.customerName},</p>
        <p>Great news! Your viewing of the <b>${r.productName}</b> has been <b style="color: #16a34a;">confirmed</b>.</p>
        <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 14px 18px; border-radius: 4px; margin: 20px 0;">
          <p style="margin: 0 0 6px;"><b>Date:</b> ${new Date(r.preferredDate).toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}${timeStr}</p>
          <p style="margin: 0 0 6px;"><b>Location:</b> Ngong Road, Nairobi</p>
          <p style="margin: 0;"><b>Reference:</b> VW-${r.id}</p>
        </div>
        ${r.adminNote ? `<p><b>Note from us:</b> ${r.adminNote}</p>` : ''}
        <p>Please arrive on time. Call us if you need to make any changes.</p>
      `;
    } else if (r.status === ViewingStatus.RESCHEDULED) {
      const newDate = r.rescheduledDate
        ? new Date(r.rescheduledDate).toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
        : '—';
      const newTime = r.rescheduledTime ? ` at ${r.rescheduledTime}` : '';
      subject = `Viewing rescheduled — ${r.productName} | Gold Standard Cars`;
      bodyHtml = `
        <p>Hi ${r.customerName},</p>
        <p>We'd like to suggest a new time for your viewing of the <b>${r.productName}</b>.</p>
        <div style="background: #fffbeb; border-left: 4px solid #d97706; padding: 14px 18px; border-radius: 4px; margin: 20px 0;">
          <p style="margin: 0 0 6px;"><b>New proposed date:</b> ${newDate}${newTime}</p>
          <p style="margin: 0;"><b>Reference:</b> VW-${r.id}</p>
        </div>
        ${r.adminNote ? `<p><b>Note:</b> ${r.adminNote}</p>` : ''}
        <p>Please confirm by calling or WhatsApping us: <b>0725 069988</b></p>
      `;
    } else if (r.status === ViewingStatus.CANCELLED) {
      subject = `Viewing cancelled — ${r.productName} | Gold Standard Cars`;
      bodyHtml = `
        <p>Hi ${r.customerName},</p>
        <p>Unfortunately your viewing request for the <b>${r.productName}</b> has been cancelled.</p>
        ${r.adminNote ? `<p><b>Reason:</b> ${r.adminNote}</p>` : ''}
        <p>Feel free to book another viewing at any time. We're sorry for the inconvenience.</p>
      `;
    } else {
      return;
    }

    await this.emailService.sendEmail({
      to: r.customerEmail,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
          <div style="background: #1a1a1a; padding: 20px 24px;">
            <h2 style="color: #EAB308; margin: 0;">Gold Standard Cars</h2>
          </div>
          <div style="padding: 24px;">
            ${bodyHtml}
            <p>📞 <b>0725 069988</b> &nbsp;|&nbsp; 📞 <b>0727 309518</b></p>
            <p>📍 Ngong Road, Nairobi</p>
            <p style="color: #888; font-size: 12px; margin-top: 32px;">Gold Standard Cars · goldstandardcars.co.ke</p>
          </div>
        </div>
      `,
    });
  }
}
