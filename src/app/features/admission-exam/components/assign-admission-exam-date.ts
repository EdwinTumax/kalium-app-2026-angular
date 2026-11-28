import { Component, Inject, inject, OnInit } from '@angular/core';
import { FileRequest } from '../models/file-request.model';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import Swal from 'sweetalert2';
import { TechnicalCareer } from '../../../auth/model/technical-career.model';
import { Schedule } from '../../schedules/models/schedule.model';
import { AdmisionExam } from '../models/admision-exam.model';
import { TechnicalCareerService } from '../../../services/technical-career-service';
import { ScheduleService } from '../../../services/schedule-service';
import { AdmissionExamenService } from '../../../services/admission-examen-service';
import { ApplicantService } from '../../../services/applicant-service';
import { EntityData } from '../models/entity-data.model';
import { AuthService } from '../../../services/auth-service';

@Component({
  selector: 'app-assign-admission-exam-date',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatPaginatorModule,
    MatDialogModule,
    MatOptionModule,
    MatSelectModule
  ],
  templateUrl: './assign-admission-exam-date.html',
  styles: ``,
})
export class AssignAdmissionExamDate implements OnInit {
  entityData: EntityData = new EntityData();
  public assignAdmissionExamDateForm: FormGroup;
  title: string = 'Solicitud de examen de admisión'

  careers: TechnicalCareer[] = [];
  schedules: Schedule[] = [];
  admissionExams: AdmisionExam[] = [];

  constructor(private authService: AuthService, private applicantService: ApplicantService, private admissionExamService: AdmissionExamenService, private scheduleService: ScheduleService, private technicalCareersService: TechnicalCareerService, private formBuilder: FormBuilder, private dialogRefAssignAdmissionExamDate: MatDialogRef<AssignAdmissionExamDate>, @Inject(MAT_DIALOG_DATA) public data: any) {

    this.assignAdmissionExamDateForm = this.formBuilder.group({
      lastName: ['', Validators.required],
      firstName: ['', Validators.required],
      address: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', Validators.required],
      examId: [data != null ? data.examId : '', Validators.required],
      careerId: [data != null ? data.careerId : '', Validators.required],
      scheduleId: ['', Validators.required]
    });

  }

  ngOnInit(): void {
    try {
      this.technicalCareersService.getTechnicalCareers().subscribe((response) => {
        console.log(response);
        this.careers = response.data;
      });

      this.admissionExamService.getAdmissionExam().subscribe((response) => {
        console.log(response);
        this.admissionExams = response.data;
      });

      this.scheduleService.getSchedules().subscribe((response) => {
        console.log(response);
        this.schedules = response.data;
      });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Solicitud de examen de admisión",
        text: `${error}`,
        footer: "<a href=\"#\">Why do I have this issue?</a>"
      }
      );
    }
  }

  sendOrder(): void {
    
    this.entityData.lastName = this.assignAdmissionExamDateForm.get('lastName')?.value;
    this.entityData.firstName = this.assignAdmissionExamDateForm.get('firstName')?.value;
    this.entityData.address = this.assignAdmissionExamDateForm.get('address')?.value;
    this.entityData.phone = this.assignAdmissionExamDateForm.get('phone')?.value;
    this.entityData.email = this.assignAdmissionExamDateForm.get('email')?.value;
    this.entityData.status = 'NO_ASIGNADO',
    this.entityData.examId = this.assignAdmissionExamDateForm.get('examId')?.value;
    this.entityData.careerId = this.assignAdmissionExamDateForm.get('careerId')?.value;
    this.entityData.scheduleId = this.assignAdmissionExamDateForm.get('scheduleId')?.value;
    const fileRequest = new FileRequest();
    fileRequest.entityType = "APPLICANT";
    fileRequest.operationType = "PROVIDER";
    fileRequest.status = "PENDING";
    fileRequest.token = this.authService.token;
    fileRequest.data = this.entityData;

    this.applicantService.sendOrderCandidate(fileRequest).subscribe((response: any) => {
      if (response.success) {
        Swal.fire({
          icon: 'success',
          title: 'Solicitud de examen de admisión',
          text: 'La información fue recibida exitosamente, pronto se enviará un correo con la información necesaria.',
          footer: 'Kalum v1.0.0'
        }).then(response => {
          if (response.isConfirmed) {
            this.dialogRefAssignAdmissionExamDate.close(0);
          }
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Solicitud de examen de admisión',
          text: response?.message,
          footer: 'Kalum v1.0.0'
        });
      }
    });

  }

  onCancel(): void {
    this.dialogRefAssignAdmissionExamDate.close(0);
  }


}
