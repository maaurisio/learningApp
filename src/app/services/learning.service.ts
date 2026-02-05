import { Injectable } from '@angular/core';
import { learningData } from '../data/learning.data';
import { Learning } from '../models/learning.model';

@Injectable({
  providedIn: 'root',
})
export class LearningService {
  //services trae la data
  private learning: Learning = learningData;
  constructor() { }

  getLearning(): Learning {
    //retorna el curso cargado desde el archivo de datos
    return this.learning;
  }
}
