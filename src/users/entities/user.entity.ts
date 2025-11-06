import { Role } from '../../common/enums/rol.enum';
import { DeleteDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Column } from 'typeorm';

@Entity()
export class User {

  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column({unique: true, nullable: false})
  email: string;

  @Column({nullable: false, select: false})
  password: string;

  @Column({ type: 'enum', default: Role.USER, enum: Role})
  role: Role;

  @DeleteDateColumn()
  deleteAt: Date;
  
}
