import { Component, OnInit } from '@angular/core';
import { Learning } from '../../models/learning.model';
import { LearningService } from '../../services/learning.service';
import { CourseViewComponent } from '../course-view/course-view.component';

@Component({
  selector: 'app-learning',
  standalone: true,
  imports: [CourseViewComponent],
  templateUrl: './learning.html'
})
export class LearningComponent implements OnInit {

  learning!: Learning;

  constructor(private service: LearningService) { }

  ngOnInit(): void {
    this.learning = this.service.getLearning();
  }
}
