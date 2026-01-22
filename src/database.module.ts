import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "./core/db/entities/user.entity";
import { TaskEntity } from "./core/db/entities/task.entity";
import { CommentEntity } from "./core/db/entities/comment.entity";

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.get<string>('DB_HOST'),
                port: configService.get<number>('DB_PORT'),
                username: configService.get<string>('DB_USERNAME'),
                password: configService.get<string>('DB_PASSWORD'),
                database: configService.get<string>('DB_DATABASE'),
                entities: [UserEntity, TaskEntity, CommentEntity],
                synchronize: true,
                ssl: {
                    rejectUnauthorized: false
                },
                autoLoadEntities: true
            }),
            inject: [ConfigService]
        })
    ]
})
export class DatabaseModule { }