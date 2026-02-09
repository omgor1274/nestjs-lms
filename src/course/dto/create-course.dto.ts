import { IsString } from 'class-validator';

export class CreateCourseDto {

    @IsString()
    courseName: string;

    @IsString()
    description: string;

    @IsString()
    duration: number; // Duration in hours

    @IsString()
    courseType: string;
}
