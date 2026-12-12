import { Component } from '@angular/core';
import { SafeLinkDirective } from '../safe-link.directive';

@Component({
  imports: [SafeLinkDirective],
  selector: 'app-learning-resource',
  styleUrl: './learning-resource.css',
  templateUrl: './learning-resource.html',
})
export class LearningResource { }
