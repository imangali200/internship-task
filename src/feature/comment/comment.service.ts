import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CommentEntity } from 'src/core/db/entities/comment.entity';
import { Repository } from 'typeorm';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentService {
    constructor(
        @InjectRepository(CommentEntity)
        private readonly commentRepository: Repository<CommentEntity>,
    ) { }

    async create(user_id: string, createCommentDto: CreateCommentDto) {
        const comment = this.commentRepository.create({
            ...createCommentDto,
            user_id,
        });
        return this.commentRepository.save(comment);
    }

    async findByTaskId(task_id: string) {
        return this.commentRepository.find({
            where: { task_id },
            order: { created_at: 'DESC' },
            relations: ['user'],
        });
    }

    async findOne(id: string) {
        const comment = await this.commentRepository.findOne({
            where: { id },
            relations: ['user', 'task'],
        });
        if (!comment) throw new NotFoundException('Comment not found');
        return comment;
    }

    async update(id: string, user_id: string, updateCommentDto: UpdateCommentDto) {
        const comment = await this.findOne(id);
        if (comment.user_id !== user_id) {
            throw new ForbiddenException('You can only edit your own comments');
        }
        Object.assign(comment, updateCommentDto);
        return this.commentRepository.save(comment);
    }

    async remove(id: string, user_id: string) {
        const comment = await this.findOne(id);
        if (comment.user_id !== user_id) {
            throw new ForbiddenException('You can only delete your own comments');
        }
        return this.commentRepository.remove(comment);
    }
}
