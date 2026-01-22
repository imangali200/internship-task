import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UserService } from './feature/user/user.service';
import { UserRoles } from './core/db/enum/user-roles.enum';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const userService = app.get(UserService);

    const email = 'imangali@gmail.com';
    const password = 'admin123';

    try {
        await userService.create({
            email,
            password,
            role: UserRoles.ADMIN,
        });
        console.log(`Admin user ${email} created successfully.`);
    } catch (error) {
        console.error('Error creating admin user:', error.message);
    } finally {
        await app.close();
    }
}

bootstrap();
