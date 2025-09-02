import { Component, HostListener, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-programme-matrix',
  templateUrl: './programme-matrix.component.html',
  styleUrls: ['./programme-matrix.component.css']
})
export class ProgrammeMatrixComponent {
  // Dropdown state management
  isDropdownOpen = false;
  isBatchDropdownOpen = false;
  isCourseDropdownOpen = false;
  isCourseSubDropdownOpen = false;
  selectedSemester: string | null = null;
  selectedBatch: string | null = null;
  selectedDepartment: string | null = null;
  selectedCourse: string | null = null;
  showAddBatchModal = false;
  showDatePicker: { [key: string]: boolean } = { from: false, to: false };
  showGroupModal = false;

  // New batch data
  newBatchName = '';
  newBatchFromDate = '';
  newBatchToDate = '';

  // Group data
  groupName = '';
  groupAdditional = '';

  // Course types for dropdown
  courseTypes = ['DSC', 'DSE', 'SEC', 'VAC', 'AEC'];

  // Search functionality
  searchQuery = '';

  // Available semester options
  semesters = [
    { value: 'I', label: 'I' },
    { value: 'II', label: 'II' },
    { value: 'III', label: 'III' },
    { value: 'IV', label: 'IV' },
    { value: 'V', label: 'V' },
    { value: 'VI', label: 'VI' },
    { value: 'VII', label: 'VII' },
    { value: 'VIII', label: 'VIII' },
    { value: 'IX', label: 'IX' },
    { value: 'X', label: 'X' }
  ];

  // Batch options
  batches = [
    '2021-2024',
    '2024-2028',
    '2021-2024',
    '2021-2024',
    '2021-2024',
    '2021-2024',
    '2021-2024'
  ];

  // Department and course options
  departments = [
    { name: 'Department of Commerce (PG)', courses: ['M.Com', 'MBA'] },
    { name: 'Department of CS (PG)', courses: ['MCA', 'MSc CS'] },
    { name: 'Department of CS (UG)', courses: ['BCA', 'BSc CS'] },
    { name: 'Department of Economics (UG)', courses: ['BA Economics', 'BSc Economics'] },
    { name: 'College of Law', courses: ['LLB', 'BA LLB'] }
  ];

  // Course data
  courses = [
    {
      semester: 1,
      courseType: 'DSC',
      programmeCode: '24CS01',
      courseCode: '',
      courseTitle: 'Software Engineering',
      totalHours: 60,
      hoursPerWeek: 4,
      hoursDistribution: { l: 5, t: 5, p: 5 },
      creditDistribution: { l: 5, t: 5, p: '-' },
      credits: 4,
      preRequisite: '24BCA2T441*',
      maxMarks: { fa: 5, sa: 5, total: 10 },
      template: 'not selected',
      showCourseTypeDropdown: false,
      showCourseCodeInput: false,
      selected: false
    },
    {
      semester: 1,
      courseType: 'DSC',
      programmeCode: '24CS01',
      courseCode: '',
      courseTitle: 'Software Engineering',
      totalHours: 60,
      hoursPerWeek: 4,
      hoursDistribution: { l: 5, t: 5, p: 5 },
      creditDistribution: { l: 5, t: 5, p: 5 },
      credits: 4,
      preRequisite: 'PUC*',
      maxMarks: { fa: 5, sa: 5, total: 10 },
      template: 'not selected',
      showCourseTypeDropdown: false,
      showCourseCodeInput: false,
      selected: false
    }
  ];

  constructor(private cdr: ChangeDetectorRef) { }

  // Semester dropdown methods
  toggleSemesterDropdown(event?: MouseEvent): void {
    if (event) {
      event.stopPropagation();
    }
    this.isDropdownOpen = !this.isDropdownOpen;
    if (this.isDropdownOpen) {
      this.isCourseDropdownOpen = false;
      this.isCourseSubDropdownOpen = false;
      this.isBatchDropdownOpen = false;
      this.courses.forEach(course => {
        course.showCourseTypeDropdown = false;
        course.showCourseCodeInput = false;
      });
    }
    this.cdr.detectChanges();
  }

  selectSemester(semester: string): void {
    this.selectedSemester = semester;
    this.isDropdownOpen = false;
    this.cdr.detectChanges();
    console.log(`Selected Semester: ${semester}`);
  }

  // Batch dropdown methods
  toggleBatchDropdown(event?: MouseEvent): void {
    if (event) {
      event.stopPropagation();
    }
    this.isBatchDropdownOpen = !this.isBatchDropdownOpen;
    if (this.isBatchDropdownOpen) {
      this.isCourseDropdownOpen = false;
      this.isCourseSubDropdownOpen = false;
      this.isDropdownOpen = false;
      this.courses.forEach(course => {
        course.showCourseTypeDropdown = false;
        course.showCourseCodeInput = false;
      });
    }
    this.cdr.detectChanges();
  }

  selectBatch(batch: string): void {
    this.selectedBatch = batch;
    this.isBatchDropdownOpen = false;
    this.cdr.detectChanges();
    console.log(`Selected Batch: ${batch}`);
  }

  // Course dropdown methods
  toggleCourseDropdown(event?: MouseEvent): void {
    if (event) {
      event.stopPropagation();
    }
    this.isCourseDropdownOpen = !this.isCourseDropdownOpen;
    if (this.isCourseDropdownOpen) {
      this.isDropdownOpen = false;
      this.isBatchDropdownOpen = false;
      this.courses.forEach(course => {
        course.showCourseTypeDropdown = false;
        course.showCourseCodeInput = false;
      });
    } else {
      this.isCourseSubDropdownOpen = false;
    }
    this.cdr.detectChanges();
  }

  selectDepartment(department: string, event: MouseEvent): void {
    event.stopPropagation();
    this.selectedDepartment = department;
    this.selectedCourse = null; // Reset course when changing department
    this.isCourseSubDropdownOpen = true;
    this.isCourseDropdownOpen = true; // Keep department dropdown open
    this.cdr.detectChanges();
    console.log(`Selected Department: ${department}`);
  }

  selectCourse(course: string, event: MouseEvent): void {
    event.stopPropagation();
    this.selectedCourse = course;
    this.isCourseSubDropdownOpen = false;
    this.isCourseDropdownOpen = false;
    this.cdr.detectChanges();
    console.log(`Selected Course: ${course}`);
  }

  getCoursesForDepartment(department: string | null): string[] {
    if (!department) return [];
    const dept = this.departments.find(d => d.name === department);
    return dept ? dept.courses : [];
  }

  // Course type dropdown methods
  toggleCourseTypeDropdown(index: number, event: MouseEvent): void {
    event.stopPropagation();
    this.courses.forEach((course, i) => {
      course.showCourseTypeDropdown = i === index ? !course.showCourseTypeDropdown : false;
      course.showCourseCodeInput = false;
    });
    this.isDropdownOpen = false;
    this.isBatchDropdownOpen = false;
    this.isCourseDropdownOpen = false;
    this.isCourseSubDropdownOpen = false;
    this.cdr.detectChanges();
  }

  selectCourseType(index: number, type: string): void {
    this.courses[index].courseType = type;
    this.courses[index].showCourseTypeDropdown = false;
    this.cdr.detectChanges();
    console.log(`Selected Course Type for row ${index}: ${type}`);
  }

  // Course code input methods
  toggleCourseCodeInput(index: number): void {
    this.courses.forEach((course, i) => {
      course.showCourseCodeInput = i === index ? !course.showCourseCodeInput : false;
      course.showCourseTypeDropdown = false;
    });
    this.isDropdownOpen = false;
    this.isBatchDropdownOpen = false;
    this.isCourseDropdownOpen = false;
    this.isCourseSubDropdownOpen = false;
    this.cdr.detectChanges();
  }

  // Add Batch Modal methods
  openAddBatchModal(): void {
    this.showAddBatchModal = true;
    this.newBatchName = '';
    this.newBatchFromDate = '';
    this.newBatchToDate = '';
    this.showDatePicker = { from: false, to: false };
    this.cdr.detectChanges();
  }

  closeAddBatchModal(): void {
    this.showAddBatchModal = false;
    this.showDatePicker = { from: false, to: false };
    this.cdr.detectChanges();
  }

  saveNewBatch(): void {
    if (!this.newBatchName || !this.newBatchFromDate || !this.newBatchToDate) {
      alert('Please fill all fields before saving.');
      return;
    }
    const newBatch = `${this.newBatchFromDate} - ${this.newBatchToDate}`;
    if (!this.batches.includes(newBatch)) {
      this.batches.push(newBatch);
      this.selectedBatch = newBatch;
    }
    this.closeAddBatchModal();
    this.cdr.detectChanges();
  }

  toggleDatePicker(field: string): void {
    this.showDatePicker[field] = !this.showDatePicker[field];
    if (this.showDatePicker[field]) {
      if (field === 'from') this.showDatePicker['to'] = false;
      else this.showDatePicker['from'] = false;
    }
    this.cdr.detectChanges();
  }

  // Group Modal methods
  updateSelectedCourses(): void {
    // This method updates the selected courses array when checkboxes change
    this.cdr.detectChanges();
  }

  openGroupModal(): void {
    const selectedCourses = this.courses.filter(course => course.selected);
    if (selectedCourses.length > 0) {
      this.showGroupModal = true;
      this.groupName = '';
      this.groupAdditional = '';
      this.cdr.detectChanges();
    } else {
      alert('Please select at least one course to group.');
    }
  }

  closeGroupModal(): void {
    this.showGroupModal = false;
    this.cdr.detectChanges();
  }

  saveGroup(): void {
    if (!this.groupName) {
      alert('Please enter a group name.');
      return;
    }
    const selectedCourses = this.courses.filter(course => course.selected);
    console.log('Grouped courses:', selectedCourses, 'Group Name:', this.groupName, 'Additional:', this.groupAdditional);
    this.closeGroupModal();
    // Here you can add logic to group the selected courses
    this.cdr.detectChanges();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.relative') && !target.closest('.w-40.h-16')) {
      this.isDropdownOpen = false;
      this.isBatchDropdownOpen = false;
      this.isCourseDropdownOpen = false;
      this.isCourseSubDropdownOpen = false;
      this.courses.forEach(course => {
        course.showCourseTypeDropdown = false;
        course.showCourseCodeInput = false;
      });
      this.showDatePicker = { from: false, to: false };
      this.cdr.detectChanges();
    }
  }

  // Other existing methods
  onMenuItemClick(menuItem: string): void {
    console.log(`Menu item clicked: ${menuItem}`);
  }

  onSave(): void {
    console.log('Save clicked');
  }

  onCancel(): void {
    console.log('Cancel clicked');
  }

  onGroupClick(): void {
    console.log('Group button clicked');
  }

  onUngroupClick(): void {
    console.log('Ungroup button clicked');
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value;
    this.performSearch(this.searchQuery);
  }

  private performSearch(query: string): void {
    if (!query.trim()) return;
    const searchResults = this.courses.filter(course =>
      course.courseTitle.toLowerCase().includes(query.toLowerCase()) ||
      course.courseCode.toLowerCase().includes(query.toLowerCase()) ||
      course.programmeCode.toLowerCase().includes(query.toLowerCase())
    );
    console.log('Search results:', searchResults);
  }

  onAddRow(): void {
    const newCourse = {
      semester: 1,
      courseType: 'DSC',
      programmeCode: '',
      courseCode: '',
      courseTitle: '',
      totalHours: 0,
      hoursPerWeek: 0,
      hoursDistribution: { l: 0, t: 0, p: 0 },
      creditDistribution: { l: 0, t: 0, p: 0 },
      credits: 0,
      preRequisite: '',
      maxMarks: { fa: 0, sa: 0, total: 0 },
      template: 'not selected',
      showCourseTypeDropdown: false,
      showCourseCodeInput: false,
      selected: false
    };
    this.courses.push(newCourse);
    this.cdr.detectChanges();
  }

  onDeleteRow(index: number): void {
    if (this.courses.length > 1) {
      this.courses.splice(index, 1);
      this.cdr.detectChanges();
    }
  }

  getTotalHoursPerWeek(): number {
    return this.courses.reduce((total, course) => total + course.hoursPerWeek, 0);
  }
  

  getTotalCredits(): number {
    return this.courses.reduce((total, course) => total + course.credits, 0);
  }

  getTotalFAMarks(): number {
    return this.courses.reduce((total, course) => total + course.maxMarks.fa, 0);
  }

  getTotalSAMarks(): number {
    return this.courses.reduce((total, course) => total + course.maxMarks.sa, 0);
  }

  getTotalMarks(): number {
    return this.courses.reduce((total, course) => total + course.maxMarks.total, 0);
  }

  onCourseTypeDropdown(index: number): void {
    console.log(`Course type dropdown clicked for row ${index}`);
  }

  onAddCourseType(index: number): void {
    console.log(`Add course type clicked for row ${index}`);
  }

  onAddBatch(): void {
    console.log('Add batch button clicked');
  }
}