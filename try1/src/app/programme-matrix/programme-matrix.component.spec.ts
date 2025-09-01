import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ProgrammeMatrixComponent } from './programme-matrix.component';
import { ChangeDetectorRef } from '@angular/core';

describe('ProgrammeMatrixComponent', () => {
  let component: ProgrammeMatrixComponent;
  let fixture: ComponentFixture<ProgrammeMatrixComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProgrammeMatrixComponent],
      imports: [FormsModule],
      providers: [ChangeDetectorRef]
    });
    fixture = TestBed.createComponent(ProgrammeMatrixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize courses with all show<Field>Input properties as false', () => {
    const course = component.courses[0];
    expect(course.showProgrammeCodeInput).toBeFalse();
    expect(course.showCourseCodeInput).toBeFalse();
    expect(course.showCourseTitleInput).toBeFalse();
    expect(course.showTotalHoursInput).toBeFalse();
    expect(course.showHoursPerWeekInput).toBeFalse();
    expect(course.showHoursDistributionLInput).toBeFalse();
    expect(course.showHoursDistributionTInput).toBeFalse();
    expect(course.showHoursDistributionPInput).toBeFalse();
    expect(course.showCreditDistributionLInput).toBeFalse();
    expect(course.showCreditDistributionTInput).toBeFalse();
    expect(course.showCreditDistributionPInput).toBeFalse();
    expect(course.showCreditsInput).toBeFalse();
    expect(course.showPreRequisiteInput).toBeFalse();
    expect(course.showMaxMarksFAInput).toBeFalse();
    expect(course.showMaxMarksSAInput).toBeFalse();
    expect(course.showMaxMarksTotalInput).toBeFalse();
  });

  it('should toggle course dropdown and close others', () => {
    component.isDropdownOpen = true;
    component.isBatchDropdownOpen = true;
    component.courses[0].showCourseTypeDropdown = true;
    component.courses[0].showCourseCodeInput = true;
    component.toggleCourseDropdown();
    expect(component.isCourseDropdownOpen).toBeTrue();
    expect(component.isDropdownOpen).toBeFalse();
    expect(component.isBatchDropdownOpen).toBeFalse();
    expect(component.courses[0].showCourseTypeDropdown).toBeFalse();
    expect(component.courses[0].showCourseCodeInput).toBeFalse();
    component.toggleCourseDropdown();
    expect(component.isCourseDropdownOpen).toBeFalse();
    expect(component.isCourseSubDropdownOpen).toBeFalse();
  });

  it('should select a department, open course sub-dropdown, and reset course', () => {
    component.isCourseDropdownOpen = true;
    component.selectedCourse = 'MCA';
    component.selectDepartment('Department of CS (PG)', new MouseEvent('click', { bubbles: true }));
    expect(component.selectedDepartment).toBe('Department of CS (PG)');
    expect(component.selectedCourse).toBeNull();
    expect(component.isCourseSubDropdownOpen).toBeTrue();
    expect(component.isCourseDropdownOpen).toBeTrue();
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('.relative > button > span');
    expect(button.textContent.trim()).toBe('Department of CS (PG)');
    const title = fixture.nativeElement.querySelector('.w-64.h-8');
    expect(title.textContent.trim()).toBe('MATRIX TITLE');
  });

  it('should select a course, close both dropdowns, and display only course name in trigger button', () => {
    component.isCourseDropdownOpen = true;
    component.isCourseSubDropdownOpen = true;
    component.selectedDepartment = 'Department of CS (PG)';
    component.selectCourse('MCA', new MouseEvent('click', { bubbles: true }));
    expect(component.selectedCourse).toBe('MCA');
    expect(component.selectedDepartment).toBe('Department of CS (PG)');
    expect(component.isCourseDropdownOpen).toBeFalse();
    expect(component.isCourseSubDropdownOpen).toBeFalse();
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('.relative > button > span');
    expect(button.textContent.trim()).toBe('MCA');
    const title = fixture.nativeElement.querySelector('.w-64.h-8');
    expect(title.textContent.trim()).toBe('Select Batch MCA');
  });

  it('should select batch, course, and semester, and display dynamic title', () => {
    component.selectBatch('2021-2024');
    component.selectedDepartment = 'Department of CS (PG)';
    component.selectCourse('MCA', new MouseEvent('click', { bubbles: true }));
    component.selectSemester('III');
    fixture.detectChanges();
    const title = fixture.nativeElement.querySelector('.w-64.h-8');
    expect(title.textContent.trim()).toBe('2021-2024 MCA SEMESTER III');
    const button = fixture.nativeElement.querySelector('.relative > button > span');
    expect(button.textContent.trim()).toBe('MCA');
  });

  it('should display MATRIX TITLE when no selections are made', () => {
    component.selectedBatch = null;
    component.selectedCourse = null;
    component.selectedSemester = null;
    component.selectedDepartment = null;
    fixture.detectChanges();
    const title = fixture.nativeElement.querySelector('.w-64.h-8');
    expect(title.textContent.trim()).toBe('MATRIX TITLE');
    const button = fixture.nativeElement.querySelector('.relative > button > span');
    expect(button.textContent.trim()).toBe('--Select Course--');
  });

  it('should toggle course type dropdown and close others', () => {
    component.courses[0].showCourseTypeDropdown = false;
    component.courses[0].showCourseCodeInput = true;
    component.toggleCourseTypeDropdown(0, new MouseEvent('click', { bubbles: true }));
    expect(component.courses[0].showCourseTypeDropdown).toBeTrue();
    expect(component.courses[0].showCourseCodeInput).toBeFalse();
    expect(component.isDropdownOpen).toBeFalse();
    fixture.detectChanges();
    const dropdown = fixture.nativeElement.querySelectorAll('.w-32.h-32')[0];
    expect(dropdown).toBeTruthy();
  });

  it('should select course type and update course', () => {
    component.courses[0].showCourseTypeDropdown = true;
    component.selectCourseType(0, 'DSE');
    expect(component.courses[0].courseType).toBe('DSE');
    expect(component.courses[0].showCourseTypeDropdown).toBeFalse();
    fixture.detectChanges();
    const courseTypeText = fixture.nativeElement.querySelectorAll('.w-40.h-16 .w-9')[0];
    expect(courseTypeText.textContent.trim()).toBe('DSE');
  });

  it('should display empty programme code and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-40.h-16.px-6.py-3 .w-14')[0];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-40.h-16.px-6.py-3 input')[0];
    expect(input).toBeTruthy();
    expect(input.value).toBe('');
    expect(input.placeholder).toBe('');
    input.value = '24CS01';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].programmeCode).toBe('24CS01');
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-40.h-16.px-6.py-3 .w-14')[0];
    expect(updatedDiv.textContent.trim()).toBe('24CS01');
  });

  it('should display empty course code and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-40.h-16.px-6.py-3 .flex-1')[0];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-40.h-16.px-6.py-3 input')[1];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '24BCA2T441';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].courseCode).toBe('24BCA2T441');
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-40.h-16.px-6.py-3 .flex-1')[0];
    expect(updatedDiv.textContent.trim()).toBe('24BCA2T441');
  });

  it('should display empty course title and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[0];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = 'Software Engineering';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].courseTitle).toBe('Software Engineering');
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[0];
    expect(updatedDiv.textContent.trim()).toBe('Software Engineering');
  });

  it('should display empty total hours and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[1];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '60';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].totalHours).toBe(60);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[1];
    expect(updatedDiv.textContent.trim()).toBe('60');
  });

  it('should display empty hours per week and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[2];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '4';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].hoursPerWeek).toBe(4);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[2];
    expect(updatedDiv.textContent.trim()).toBe('4');
  });

  it('should display empty hours distribution L and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[3];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '3';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].hoursDistribution.l).toBe(3);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[3];
    expect(updatedDiv.textContent.trim()).toBe('3');
  });

  it('should display empty hours distribution T and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[4];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '1';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].hoursDistribution.t).toBe(1);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[4];
    expect(updatedDiv.textContent.trim()).toBe('1');
  });

  it('should display empty hours distribution P and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[5];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '0';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].hoursDistribution.p).toBe(0);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[5];
    expect(updatedDiv.textContent.trim()).toBe('0');
  });

  it('should display empty credit distribution L and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[6];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '3';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].creditDistribution.l).toBe(3);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[6];
    expect(updatedDiv.textContent.trim()).toBe('3');
  });

  it('should display empty credit distribution T and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[7];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '1';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].creditDistribution.t).toBe(1);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[7];
    expect(updatedDiv.textContent.trim()).toBe('1');
  });

  it('should display empty credit distribution P and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[8];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '0';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].creditDistribution.p).toBe('0');
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[8];
    expect(updatedDiv.textContent.trim()).toBe('0');
  });

  it('should display empty credits and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[9];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '4';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].credits).toBe(4);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[9];
    expect(updatedDiv.textContent.trim()).toBe('4');
  });

  it('should display empty pre-requisite and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[10];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = 'CS101';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].preRequisite).toBe('CS101');
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[10];
    expect(updatedDiv.textContent.trim()).toBe('CS101');
  });

  it('should display empty max marks FA and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[11];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '50';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].maxMarks.fa).toBe(50);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[11];
    expect(updatedDiv.textContent.trim()).toBe('50');
  });

  it('should display empty max marks SA and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[12];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '50';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].maxMarks.sa).toBe(50);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[12];
    expect(updatedDiv.textContent.trim()).toBe('50');
  });

  it('should display empty max marks total and toggle to input on click', () => {
    fixture.detectChanges();
    const div = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[13];
    expect(div.textContent.trim()).toBe('');
    div.click();
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelectorAll('.w-full.h-10 input')[0];
    expect(input).toBeTruthy();
    expect(input.placeholder).toBe('');
    input.value = '100';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.courses[0].maxMarks.total).toBe(100);
    const updatedDiv = fixture.nativeElement.querySelectorAll('.w-full.h-10 .w-full')[13];
    expect(updatedDiv.textContent.trim()).toBe('100');
  });

  it('should add a new row with all fields empty and show<Field>Input as false', () => {
    component.onAddRow();
    fixture.detectChanges();
    const newCourse = component.courses[1];
    expect(newCourse.programmeCode).toBe('');
    expect(newCourse.courseCode).toBe('');
    expect(newCourse.courseTitle).toBe('');
    expect(newCourse.totalHours).toBe(0);
    expect(newCourse.hoursPerWeek).toBe(0);
    expect(newCourse.hoursDistribution.l).toBe(0);
    expect(newCourse.hoursDistribution.t).toBe(0);
    expect(newCourse.hoursDistribution.p).toBe(0);
    expect(newCourse.creditDistribution.l).toBe(0);
    expect(newCourse.creditDistribution.t).toBe(0);
    expect(newCourse.creditDistribution.p).toBe('');
    expect(newCourse.credits).toBe(0);
    expect(newCourse.preRequisite).toBe('');
    expect(newCourse.maxMarks.fa).toBe(0);
    expect(newCourse.maxMarks.sa).toBe(0);
    expect(newCourse.maxMarks.total).toBe(0);
    expect(newCourse.showProgrammeCodeInput).toBeFalse();
    expect(newCourse.showCourseCodeInput).toBeFalse();
    expect(newCourse.showCourseTitleInput).toBeFalse();
    expect(newCourse.showTotalHoursInput).toBeFalse();
    expect(newCourse.showHoursPerWeekInput).toBeFalse();
    expect(newCourse.showHoursDistributionLInput).toBeFalse();
    expect(newCourse.showHoursDistributionTInput).toBeFalse();
    expect(newCourse.showHoursDistributionPInput).toBeFalse();
    expect(newCourse.showCreditDistributionLInput).toBeFalse();
    expect(newCourse.showCreditDistributionTInput).toBeFalse();
    expect(newCourse.showCreditDistributionPInput).toBeFalse();
    expect(newCourse.showCreditsInput).toBeFalse();
    expect(newCourse.showPreRequisiteInput).toBeFalse();
    expect(newCourse.showMaxMarksFAInput).toBeFalse();
    expect(newCourse.showMaxMarksSAInput).toBeFalse();
    expect(newCourse.showMaxMarksTotalInput).toBeFalse();
  });
});