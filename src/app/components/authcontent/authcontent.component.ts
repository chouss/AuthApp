import { Component } from '@angular/core';
import { AxiosService } from '../../services/axios.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-authcontent',
  imports: [CommonModule],
  templateUrl: './authcontent.component.html',
  styleUrl: './authcontent.component.css'
})
export class AuthcontentComponent {
  data: string[] = [];
  constructor(private axiosService: AxiosService) { }
  
  ngOnInit(): void{
    this.axiosService.request(
      "GET",
      "/messages",
      (true)
    ).then(
      (response) => this.data = response.data
    );
  }
}
