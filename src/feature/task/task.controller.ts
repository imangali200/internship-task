import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRoles } from '../../core/db/enum/user-roles.enum';

@ApiTags('tasks')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tasks')
export class TaskController {
    constructor(private readonly taskService: TaskService) { }

    @Post()
    @Roles(UserRoles.USER)
    @ApiOperation({ summary: 'Create task (Only User)' })
    create(@Req() req: any, @Body() createTaskDto: CreateTaskDto) {
        return this.taskService.create(req.user.id, createTaskDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all tasks (Sorted by Date)' })
    findAll() {
        return this.taskService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get task by id' })
    findOne(@Param('id') id: string) {
        return this.taskService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRoles.USER)
    @ApiOperation({ summary: 'Update task (Only Creator)' })
    update(@Req() req: any, @Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
        return this.taskService.update(id, req.user.id, updateTaskDto);
    }

    @Delete(':id')
    @Roles(UserRoles.USER)
    @ApiOperation({ summary: 'Delete task (Only Creator)' })
    remove(@Req() req: any, @Param('id') id: string) {
        return this.taskService.remove(id, req.user.id);
    }
}
