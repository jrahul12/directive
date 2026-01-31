import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-first',
  templateUrl: './first.component.html',
  styleUrls: ['./first.component.scss']
})
export class FirstComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

    showOtpField = false;
  otpGenerated = false;

  generatedOtp: string = '';
  enteredOtp: string = '';

  generateOTP(length: number = 6): string {
    let otp = '';
    for (let i = 0; i < length; i++) {
      otp += Math.floor(Math.random() * 10);
    }
    return otp;
  }

  submitNumber() {
    this.showOtpField = true;
  }

  sendOtp() {
    this.generatedOtp = this.generateOTP();
    this.otpGenerated = true;
    console.log('Generated OTP:', this.generatedOtp);
  }

  submitOtp() {
    if (this.enteredOtp === this.generatedOtp) {
      alert(' OTP Verified Successfully');
    } else {
      alert(' Invalid OTP');
    }
  }
}
