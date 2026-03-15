import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
@Injectable({
  providedIn: 'root',
})
export class LoggingService {
  log(message: string) {
    const timeStamp = new Date().toLocaleTimeString();
    console.log(`[${timeStamp}]: ${message}`);
  }
}
