import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";


@Entity("driver")
export class Driver {
  @PrimaryGeneratedColumn()
  driverId!: number;


  @Column()
  driverName!: string;


  @Column({ unique: true })
  email!: string;


  @Column()
  phone!: string;


  @Column()
  city!: string;


  @Column()
  vehicleType!: string;


  @Column()
  experienceYears!: number;


  @Column()
  rating!: number;
}
