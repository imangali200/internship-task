import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn } from "typeorm";
import { UserEntity } from "./user.entity";
import { CommentEntity } from "./comment.entity";

@Entity('task')
export class TaskEntity {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty()
    id: string

    @Column()
    @ApiProperty()
    user_id: string

    @ManyToOne(() => UserEntity, (user) => user.tasks)
    @JoinColumn({ name: 'user_id' })
    user: UserEntity

    @Column({ length: 1000 })
    @ApiProperty()
    description: string

    @Column({ length: 1000, nullable: true })
    @ApiProperty()
    comment: string

    @OneToMany(() => CommentEntity, (comment) => comment.task)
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