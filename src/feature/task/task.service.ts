import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskEntity } from 'src/core/db/entities/task.entity';
import { Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
    constructor(
        @InjectRepository(TaskEntity)
        private readonly taskRepository: Repository<TaskEntity>,
    ) { }

    async create(user_id: string, createTaskDto: CreateTaskDto) {
        const task = this.taskRepository.create({
            ...createTaskDto,
            user_id,
        });
        return this.taskRepository.save(task);
    }

    async findAll() {
        return this.taskRepository.find({
            order: { created_at: 'DESC' },
            relations: ['user', 'comments'],
        });
    }

    async findOne(id: string) {
        const task = await this.taskRepository.findOne({
            where: { id },
            relations: ['user', 'comments'],
        });
        if (!task) throw new NotFoundException('Task not found');
        return task;
    }

    async update(id: string, user_id: string, updateTaskDto: UpdateTaskDto) {
        const task = await this.findOne(id);
        if (task.user_id !== user_id) {
            throw new ForbiddenException('You can only edit your own tasks');
        }
        Object.assign(task, updateTaskDto);
        return this.taskRepository.save(task);
    }

    async remove(id: string, user_id: string) {
        const task = await this.findOne(id);
        if (task.user_id !== user_id) {
            throw new ForbiddenException('You can only delete your own tasks');
        }
        return this.taskRepository.remove(task);
    }
}
