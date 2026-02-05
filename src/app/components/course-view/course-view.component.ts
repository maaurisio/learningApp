import { Component, Input } from '@angular/core';
import { Course } from '../../models/course.model';
import { StudentViewComponent } from '../student-view/student-view.component';


@Component({
  selector: 'app-course-view',
  standalone: true,
  imports: [StudentViewComponent],
  templateUrl: './course-view.component.html',
})
export class CourseViewComponent {
  @Input() course!: Course;
}
