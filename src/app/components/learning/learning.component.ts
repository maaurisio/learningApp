import { Component, OnInit } from '@angular/core';
import { Learning } from '../../models/learning.model';
import { LearningService } from '../../services/learning.service';

@Component({
  selector: 'app-learning',
  standalone: true,
  templateUrl: './learning.html'
})
export class LearningComponent implements OnInit {

  learning!: Learning;

  constructor(private service: LearningService) {}

  ngOnInit(): void {
    this.learning = this.service.getLearning();
  }
}
