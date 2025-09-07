import { Component } from '@angular/core';
import { WelcomeContentComponent } from "../welcome-content/welcome-content.component";
import { LoginFormComponent } from "../login-form/login-form.component";
import { AxiosService } from '../../services/axios.service';
import { ButtonsComponent } from "../buttons/buttons.component";
import { AuthcontentComponent } from "../authcontent/authcontent.component";
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-content',
  imports: [
    WelcomeContentComponent,
    LoginFormComponent,
    ButtonsComponent,
    CommonModule,
    AuthcontentComponent,
  ],
  templateUrl: './content.component.html',
  styleUrl: './content.component.css',
})
export class ContentComponent {
  componentToShow: string = 'welcome';
  constructor(private axiosService: AxiosService) {}

  showComponent(componentToShow: string): void {
    this.componentToShow = componentToShow;
  }

  onLogin(input: any) {
    this.axiosService.request('POST', '/login', {
      login: input.login,
      password: input.password,
    }).then(response => {
      this.axiosService.setAuthToken(response.data.token);
      this.componentToShow = "messages";
    });
  }

  onRegister(input: any): void {
    this.axiosService
      .request('POST', '/register', {
        firstName: input.firstName,
        lastName: input.lastName,
        login: input.login,
        password: input.password,
      })
      .then((response) => {
        this.axiosService.setAuthToken(response.data.token);
        this.componentToShow = 'messages';
      });;
  }
}
