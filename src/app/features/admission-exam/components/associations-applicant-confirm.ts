import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Applicant } from '../../applicant/models/applicant.model';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicantService } from '../../../services/applicant-service';

@Component({
  selector: 'app-associations-applicant-confirm',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatInputModule,
    MatDialogModule,
    MatIconModule,

  ],
  templateUrl: './associations-applicant-confirm.html',
  styles: ``,
})
export class AssociationsApplicantConfirm implements OnInit {
  applicant: Applicant = new Applicant();
  public formCandidateGroup: FormGroup;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params: any) => {
      const identityUserId = params.get('identityUserId');
      if (identityUserId) {
        this.applicantService.getApplicant(identityUserId).subscribe({
          next: (response) => {
            if (response.success && response.data) {
              this.applicant = response.data;
              this.formCandidateGroup.patchValue({
                fileNumber: identityUserId,
                lastName: this.applicant.lastName,
                firstName: this.applicant.firstName
              });
            }
          }
        });

      }
    });

  }
  constructor(private formBuilder: FormBuilder, private router: Router, private activatedRoute: ActivatedRoute, private applicantService: ApplicantService) {
    this.formCandidateGroup = this.formBuilder.group({
      fileNumber: ['', Validators.required],
      lastName: ['', Validators.required],
      firstName: ['', Validators.required]
    });
  }

  onSave() {

  }

  onCancel() {

  }


}
