import { Body, Controller, Delete, Get, Header, Param, Post, Put } from '@nestjs/common';
import { create } from 'domain';

@Controller('students')
export class StudentsController {
    @Get()
    findAll():string{
        return 'get All students';
    }

    @Get(':id')
    findOne(@Param() params: any): string {
        console.log(params.id);
        return 'get by id : '+params.id; 
    }

    
    @Post()
    @Header('Cache-Control', 'no-store')
    create() {
    return 'This action adds a new cat';
    }

    @Put(':id')
    update(@Param('id') id: string){
        return 'update successfully';
    }

    @Delete(':id')
    remove(@Param('id') id:string){
        return 'delete successfully';
    }
}
