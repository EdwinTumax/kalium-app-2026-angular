import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.prod';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { FileRequest } from '../features/admission-exam/models/file-request.model';
import { Applicant } from '../features/applicant/models/applicant.model';
import { ApiResponse } from '../interfaces/ApiResponse.model';

@Injectable({
  providedIn: 'root',
})
export class ApplicantService {
  host = environment.BASE_URL_KMAN;
  port = environment.PORT_KMAN;
  path: string = 'kalum-management/v1'
  
  constructor( private httpClient: HttpClient){

  }

  sendOrderCandidate(order: FileRequest): Observable<any> {
    return this.httpClient.post<any>(`${this.host}:${this.port}/${this.path}/applicants`,order);
  }

  getApplicant(fileNumber: string) : Observable<ApiResponse<Applicant>> {
    return this.httpClient.get<ApiResponse<Applicant>>(`${this.host}:${this.port}/${this.path}/applicants/${fileNumber}`);
  }


}
