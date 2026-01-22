import { ApiProperty } from "@nestjs/swagger";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn } from "typeorm";
import { UserEntity } from "./user.entity";
import { TaskEntity } from "./task.entity";

@Entity('comment')
export class CommentEntity {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty()
    id: string

    @Column()
    @ApiProperty()
    task_id: string

    @ManyToOne(() => TaskEntity, (task) => task.comments)
    @JoinColumn({ name: 'task_id' })
    task: TaskEntity

    @Column()
    @ApiProperty()
    user_id: string

    @ManyToOne(() => UserEntity, (user) => user.comments)
    @JoinColumn({ name: 'user_id' })
    user: UserEntity

    @Column({ length: 1000 })
    @ApiProperty()
    text: string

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
