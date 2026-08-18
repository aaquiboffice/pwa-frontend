import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment";
import { SelectOption } from "../constants/service-options";
export interface EntryPayload {
  name: string;
  contactNumber: string;
  apartmentName: string;
  service: string;
  rationAction: string;
  epicNumber: string;
  aadharNumber: string;
  status: string;
}
@Injectable({ providedIn: "root" })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly entriesUrl = `${environment.apiUrl}/entries`;
  private readonly servicesUrl = `${environment.apiUrl}/services`;
  createEntry(payload: EntryPayload): Observable<EntryPayload> {
    return this.http.post<EntryPayload>(this.entriesUrl, payload);
  }
  getEntries(): Observable<EntryPayload[]> {
    return this.http.get<EntryPayload[]>(this.entriesUrl);
  }
  getServiceOptions(): Observable<SelectOption[]> {
    return this.http.get<SelectOption[]>(this.servicesUrl);
  }
}
