import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Query } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRoles } from '../../core/db/enum/user-roles.enum';

@ApiTags('comments')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('comments')
export class CommentController {
    constructor(private readonly commentService: CommentService) { }

    @Post()
    @Roles(UserRoles.AUTHOR)
    @ApiOperation({ summary: 'Create comment (Only Author)' })
    create(@Req() req: any, @Body() createCommentDto: CreateCommentDto) {
        return this.commentService.create(req.user.id, createCommentDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get comments by task_id' })
    @ApiQuery({ name: 'task_id', required: true })
    findByTaskId(@Query('task_id') task_id: string) {
        return this.commentService.findByTaskId(task_id);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get comment by id' })
    findOne(@Param('id') id: string) {
        return this.commentService.findOne(id);
    }

    @Patch(':id')
    @Roles(UserRoles.AUTHOR)
    @ApiOperation({ summary: 'Update comment (Only Creator)' })
    update(@Req() req: any, @Param('id') id: string, @Body() updateCommentDto: UpdateCommentDto) {
        return this.commentService.update(id, req.user.id, updateCommentDto);
    }

    @Delete(':id')
    @Roles(UserRoles.AUTHOR)
    @ApiOperation({ summary: 'Delete comment (Only Creator)' })
    remove(@Req() req: any, @Param('id') id: string) {
        return this.commentService.remove(id, req.user.id);
    }
}
