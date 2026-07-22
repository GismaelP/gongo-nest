import { Entity, Column, PrimaryColumn } from 'typeorm';
import type { UUID } from 'crypto';

@Entity()
export class Profile {
    @PrimaryColumn()
    id: UUID;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column({ default: true })
    isActive: boolean;
}