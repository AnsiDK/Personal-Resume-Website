import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // Example: GET /api/weatherforecast
  getWeatherForecast(): Observable<any> {
    return this.http.get(`${this.base}/api/weatherforecast`);
  }

  // Add other methods here, e.g. getResume(), postContact(form), etc.
}