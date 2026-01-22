import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { UserRoles } from "../enum/user-roles.enum";
import { TaskEntity } from "./task.entity";
import { CommentEntity } from "./comment.entity";

@Entity('user')
export class UserEntity {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty()
    id: string

    @Column({ unique: true })
    @ApiProperty()
    email: string

    @Column()
    password: string

    @Column({
        type: 'enum',
        enum: UserRoles,
        default: UserRoles.USER
    })
    @ApiProperty({ enum: UserRoles })
    role: UserRoles

    @OneToMany(() => TaskEntity, (task) => task.user)
    tasks: TaskEntity[]

    @OneToMany(() => CommentEntity, (comment) => comment.user)
    comments: CommentEntity[]

    @CreateDateColumn({
        type: 'timestamp',
        nullable: false
    })
    @ApiProperty()
    created_at: Date

    @UpdateDateColumn({
        type: 'timestamp',
    })
    @ApiProperty()
    updated_at: Date
}