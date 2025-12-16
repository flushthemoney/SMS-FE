import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

export interface StudentDto {
  id: number;
  name: string;
  class: string;
  section: string;
}

@Injectable({
  providedIn: "root",
})
export class StudentService {
  private apiUrl = "http://localhost:5201/api/students";

  constructor(private http: HttpClient) {}

  getAllStudents(): Observable<StudentDto[]> {
    return this.http.get<StudentDto[]>(this.apiUrl);
  }

  getStudentById(id: number): Observable<StudentDto> {
    return this.http.get<StudentDto>(`${this.apiUrl}/${id}`);
  }

  createStudent(student: Omit<StudentDto, "id">): Observable<StudentDto> {
    return this.http.post<StudentDto>(this.apiUrl, student);
  }

  updateStudent(
    id: number,
    student: Omit<StudentDto, "id">
  ): Observable<StudentDto> {
    return this.http.put<StudentDto>(`${this.apiUrl}/${id}`, student);
  }

  deleteStudent(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
