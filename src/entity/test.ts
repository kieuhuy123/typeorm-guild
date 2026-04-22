import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({
  name: "test",
})
export class Test {
  @PrimaryGeneratedColumn({
    comment: "id of test",
  })
  id: number;
  @Column({
    name: "x_1",
    type: "text",
  })
  x1: string;

  @Column({
    unique: true,
    nullable: false,
    default: "x_2",
    type: "varchar",
    length: 15,
  })
  x2: string;

  @Column()
  y: string

  
  // @Column({
  //   type: "double",
  // })
  // x3: number;
}
