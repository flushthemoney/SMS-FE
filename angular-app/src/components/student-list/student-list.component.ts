import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { StudentService, StudentDto } from "../../services/student.service";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-student-list",
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <div class="header">
        <h1>Student Management</h1>
        <button class="btn btn-logout" (click)="logout()">Logout</button>
      </div>

      <div class="content">
        <div class="form-section">
          <h2>{{ editingId ? "Edit Student" : "Add New Student" }}</h2>
          <form [formGroup]="studentForm" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="name">Name</label>
              <input
                type="text"
                id="name"
                formControlName="name"
                class="form-control"
                placeholder="Student name"
              />
              <span
                class="error"
                *ngIf="
                  studentForm.get('name')?.invalid &&
                  studentForm.get('name')?.touched
                "
              >
                Name is required
              </span>
            </div>

            <div class="form-group">
              <label for="class">Class</label>
              <input
                type="text"
                id="class"
                formControlName="class"
                class="form-control"
                placeholder="e.g., 10-A"
              />
              <span
                class="error"
                *ngIf="
                  studentForm.get('class')?.invalid &&
                  studentForm.get('class')?.touched
                "
              >
                Class is required
              </span>
            </div>

            <div class="form-group">
              <label for="section">Section</label>
              <input
                type="text"
                id="section"
                formControlName="section"
                class="form-control"
                placeholder="e.g., A"
              />
              <span
                class="error"
                *ngIf="
                  studentForm.get('section')?.invalid &&
                  studentForm.get('section')?.touched
                "
              >
                Section is required
              </span>
            </div>

            <div class="form-buttons">
              <button
                type="submit"
                class="btn btn-primary"
                [disabled]="studentForm.invalid || loading"
              >
                {{
                  loading
                    ? "Saving..."
                    : editingId
                    ? "Update Student"
                    : "Add Student"
                }}
              </button>
              <button
                type="button"
                class="btn btn-secondary"
                *ngIf="editingId"
                (click)="cancelEdit()"
              >
                Cancel
              </button>
            </div>
          </form>

          <div class="error-message" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>
          <div class="success-message" *ngIf="successMessage">
            {{ successMessage }}
          </div>
        </div>

        <div class="list-section">
          <h2>Students ({{ students.length }})</h2>
          <div *ngIf="students.length === 0" class="no-data">
            No students found. Add a new student to get started!
          </div>
          <div class="table-responsive" *ngIf="students.length > 0">
            <table class="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Class</th>
                  <th>Section</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let student of students">
                  <td>{{ student.id }}</td>
                  <td>{{ student.name }}</td>
                  <td>{{ student.class }}</td>
                  <td>{{ student.section }}</td>
                  <td class="actions">
                    <button
                      class="btn btn-edit"
                      (click)="editStudent(student)"
                      [disabled]="loading"
                    >
                      Edit
                    </button>
                    <button
                      class="btn btn-delete"
                      (click)="deleteStudent(student.id)"
                      [disabled]="loading"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 20px;
        background: #f5f5f5;
        min-height: 100vh;
      }

      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      h1 {
        margin: 0;
        color: #333;
      }

      .content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
      }

      .form-section,
      .list-section {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      h2 {
        color: #333;
        margin-top: 0;
      }

      .form-group {
        margin-bottom: 15px;
      }

      label {
        display: block;
        margin-bottom: 5px;
        color: #555;
        font-weight: 500;
      }

      .form-control {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 5px;
        font-size: 14px;
        box-sizing: border-box;
      }

      .form-control:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 5px rgba(102, 126, 234, 0.3);
      }

      .error {
        color: #d32f2f;
        font-size: 12px;
        margin-top: 5px;
        display: block;
      }

      .form-buttons {
        display: flex;
        gap: 10px;
        margin-top: 20px;
      }

      .btn {
        padding: 10px 15px;
        border: none;
        border-radius: 5px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: 0.3s;
      }

      .btn-primary {
        background: #667eea;
        color: white;
        flex: 1;
      }

      .btn-primary:hover:not(:disabled) {
        background: #5568d3;
      }

      .btn-secondary {
        background: #999;
        color: white;
        flex: 1;
      }

      .btn-secondary:hover {
        background: #777;
      }

      .btn-logout {
        background: #d32f2f;
        color: white;
      }

      .btn-logout:hover {
        background: #b71c1c;
      }

      .btn-edit {
        background: #4caf50;
        color: white;
        padding: 6px 12px;
        font-size: 12px;
      }

      .btn-edit:hover:not(:disabled) {
        background: #388e3c;
      }

      .btn-delete {
        background: #f44336;
        color: white;
        padding: 6px 12px;
        font-size: 12px;
      }

      .btn-delete:hover:not(:disabled) {
        background: #d32f2f;
      }

      .btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      .error-message {
        color: #d32f2f;
        background: #ffebee;
        padding: 10px;
        border-radius: 5px;
        margin-top: 15px;
        font-size: 14px;
      }

      .success-message {
        color: #388e3c;
        background: #e8f5e9;
        padding: 10px;
        border-radius: 5px;
        margin-top: 15px;
        font-size: 14px;
      }

      .no-data {
        text-align: center;
        padding: 40px 20px;
        color: #999;
      }

      .table-responsive {
        overflow-x: auto;
      }

      .table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 15px;
      }

      .table th {
        background: #f5f5f5;
        padding: 12px;
        text-align: left;
        border-bottom: 2px solid #ddd;
        font-weight: 600;
        color: #333;
      }

      .table td {
        padding: 12px;
        border-bottom: 1px solid #ddd;
      }

      .table tbody tr:hover {
        background: #fafafa;
      }

      .actions {
        display: flex;
        gap: 5px;
      }

      @media (max-width: 768px) {
        .content {
          grid-template-columns: 1fr;
        }

        .header {
          flex-direction: column;
          gap: 15px;
        }

        .actions {
          flex-direction: column;
        }
      }
    `,
  ],
})
export class StudentListComponent implements OnInit {
  students: StudentDto[] = [];
  studentForm: FormGroup;
  loading = false;
  errorMessage = "";
  successMessage = "";
  editingId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private authService: AuthService,
    private router: Router
  ) {
    this.studentForm = this.fb.group({
      name: ["", Validators.required],
      class: ["", Validators.required],
      section: ["", Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (error) => {
        this.errorMessage = "Failed to load students";
        console.error(error);
      },
    });
  }

  onSubmit(): void {
    if (this.studentForm.invalid) return;

    this.loading = true;
    this.errorMessage = "";
    this.successMessage = "";

    const formValue = {
      name: this.studentForm.value.name,
      class: this.studentForm.value.class,
      section: this.studentForm.value.section,
    };

    const request = this.editingId
      ? this.studentService.updateStudent(this.editingId, formValue)
      : this.studentService.createStudent(formValue);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = this.editingId
          ? "Student updated successfully"
          : "Student created successfully";
        this.studentForm.reset();
        this.editingId = null;
        this.loadStudents();
        setTimeout(() => {
          this.successMessage = "";
        }, 3000);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message || "Operation failed";
      },
    });
  }

  editStudent(student: StudentDto): void {
    this.editingId = student.id;
    this.studentForm.patchValue({
      name: student.name,
      class: student.class,
      section: student.section,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  cancelEdit(): void {
    this.editingId = null;
    this.studentForm.reset();
  }

  deleteStudent(id: number): void {
    if (confirm("Are you sure you want to delete this student?")) {
      this.loading = true;
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loading = false;
          this.successMessage = "Student deleted successfully";
          this.loadStudents();
          setTimeout(() => {
            this.successMessage = "";
          }, 3000);
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.error?.message || "Delete failed";
        },
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(["/login"]);
  }
}
