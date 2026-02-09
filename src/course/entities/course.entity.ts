import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { CourseType } from '../course.types';

export type CourseDocument = HydratedDocument<Course>;

@Schema()   
export class Course {
    @Prop({ required: true })
    courseName: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true })
    duration: number; // Duration in hours

     @Prop({ 
        type: String, 
        enum: CourseType, 
        required: true
     })
     courseType: CourseType;

}

export const CourseSchema = SchemaFactory.createForClass(Course);