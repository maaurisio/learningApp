import { Component, Input } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-view',
  standalone: true,
  imports: [],
  templateUrl: './student-view.component.html',
})
export class StudentViewComponent {
  @Input() student!: Student;
}
