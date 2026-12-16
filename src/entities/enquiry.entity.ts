import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum EnquiryStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  CLOSED = 'closed',
}

@Entity('enquiries')
export class Enquiry {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  customerName: string;

  @Column({ nullable: true })
  customerEmail: string;

  @Column()
  customerPhone: string;

  @Column({ nullable: true })
  customerAddress: string;

  @Column()
  productId: number;

  @Column()
  productName: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  productPrice: number;

  @Column({ nullable: true })
  productSku: string;

  @Column({ nullable: true })
  vehicleLink: string;

  @Column({ type: 'enum', enum: EnquiryStatus, default: EnquiryStatus.NEW })
  status: EnquiryStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
