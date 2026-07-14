import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // 1. Bu sətir mütləq birinci olmalıdır (Xətanı təmizləyən hissə):
    provideZoneChangeDetection({ eventCoalescing: true }), 
    
    // 2. Keçidlərin işləməsi üçün router provayderi:
    provideRouter(routes), 
    
  ]
};