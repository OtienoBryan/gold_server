import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum ViewingStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  RESCHEDULED = 'rescheduled',
  CANCELLED = 'cancelled',
}

@Entity('viewing_requests')
export class ViewingRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  customerName: string;

  @Column({ nullable: true })
  customerEmail: string;

  @Column()
  customerPhone: string;

  @Column()
  productId: number;

  @Column()
  productName: string;

  @Column({ nullable: true })
  vehicleLink: string;

  @Column({ type: 'date' })
  preferredDate: string;

  @Column({ nullable: true })
  preferredTime: string;

  @Column({ nullable: true })
  notes: string;

  @Column({ type: 'enum', enum: ViewingStatus, default: ViewingStatus.PENDING })
  status: ViewingStatus;

  @Column({ nullable: true })
  rescheduledDate: string;

  @Column({ nullable: true })
  rescheduledTime: string;

  @Column({ nullable: true })
  adminNote: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
