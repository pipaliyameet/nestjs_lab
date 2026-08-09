import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StudentsController } from './students/students.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type:'mysql',
      host:'localhost',
      port:3306,
      password:'13971672',
      entities:[User],
      database:'schoolDB',
      username:'root',
      synchronize:true,
    }), UsersModule
  ],
  controllers: [AppController, StudentsController],
  providers: [AppService],
})
export class AppModule {}