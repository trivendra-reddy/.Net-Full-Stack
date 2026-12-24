import { Component } from '@angular/core';

import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { CustomValidators } from './validators/custom-validators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  applicationForm: FormGroup;

  submittedApplication: any = null;

  constructor(private fb: FormBuilder) {

    this.applicationForm = this.fb.group({

      // Personal details
      fullName: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        CustomValidators.noWhitespace
      ]),

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      phone: ['', [
        Validators.required,
        Validators.pattern(/^[6-9]\d{9}$/)
      ]],

      age: ['', [
        Validators.required,
        Validators.min(1),
        CustomValidators.minimumAge(18)
      ]],

      gender: ['', Validators.required],

      // Job details
      jobRole: ['', Validators.required],

      experienceLevel: ['', Validators.required],

      expectedSalary: ['', [
        Validators.required,
        Validators.min(10000)
      ]],

      // Education
      qualification: ['', Validators.required],

      college: ['', [
        Validators.required,
        CustomValidators.noWhitespace
      ]],

      graduationYear: ['', [
        Validators.required,
        Validators.min(2000),
        Validators.max(2035)
      ]],

      // Skills - FormArray
      skills: this.fb.array([
        this.createSkill()
      ]),

      // Previous work experience - FormArray
      experiences: this.fb.array([]),

      // Account details
      password: ['', [
        Validators.required,
        Validators.minLength(8)
      ]],

      confirmPassword: ['', Validators.required]

    }, {
      validators: CustomValidators.passwordMatch
    });

  }

  // Create one skill FormControl
  createSkill(): FormControl {
    return this.fb.control('', [
      Validators.required,
      CustomValidators.noWhitespace
    ]);
  }

  // Create one experience FormGroup
  createExperience(): FormGroup {
    return this.fb.group({
      company: ['', Validators.required],
      designation: ['', Validators.required],
      years: ['', [
        Validators.required,
        Validators.min(1)
      ]]
    });
  }

  // Get skills FormArray
  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  // Get experiences FormArray
  get experiences(): FormArray {
    return this.applicationForm.get('experiences') as FormArray;
  }

  // Add a new skill
  addSkill(): void {
    this.skills.push(this.createSkill());
  }

  // Remove a skill
  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  // Add work experience
  addExperience(): void {
    this.experiences.push(this.createExperience());
  }

  // Remove work experience
  removeExperience(index: number): void {
    this.experiences.removeAt(index);
  }

  // Submit application
  submitApplication(): void {

  if (this.applicationForm.invalid) {
    this.applicationForm.markAllAsTouched();
    return;
  }

  const {
    password,
    confirmPassword,
    ...applicationData
  } = this.applicationForm.getRawValue();

  this.submittedApplication = applicationData;

  console.log('Application Submitted:', applicationData);

  alert('Your job application was submitted successfully!');
}

  // Easy access to form controls in HTML
  get f() {
    return this.applicationForm.controls;
  }

}