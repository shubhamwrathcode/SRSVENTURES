import {AppOperation} from '../..';
import {
  ForgotPasswordProps,
  LoginProps,
  RegistrationProps,
  SendOtpRegistrationProps,
} from '../../../helper/types';
import {GUEST_TYPE} from '../../types';

export default (appOperation: AppOperation) => ({
  send_otp: (data: SendOtpRegistrationProps) =>
    appOperation.post('user/registration-otp', data, GUEST_TYPE),
  register_email: (data: RegistrationProps) =>
    appOperation.post('user/register-email', data, GUEST_TYPE),
  register_google: (data: RegistrationProps) =>
    appOperation.post('user/third-party-signup', data, GUEST_TYPE),
  register_phone: (data: RegistrationProps) =>
    appOperation.post('user/register-phone', data, GUEST_TYPE),
  login: (data: LoginProps) =>
    appOperation.post('user/login', data, GUEST_TYPE),
  google_login: (data: LoginProps) =>
    appOperation.post('user/third-party-login', data, GUEST_TYPE),
  forgot: (data: ForgotPasswordProps) =>
    appOperation.post('user/forgot_password', data, GUEST_TYPE),
  verify_otp: (data: any) =>
    appOperation.post('user/verify-registration-otp', data, GUEST_TYPE),
  forgot_otp: (data: SendOtpRegistrationProps) =>
    appOperation.post('user/send-otp', data, GUEST_TYPE),
  verify_fac_otp: (data: SendOtpRegistrationProps) =>
    appOperation.post('user/verify-otp', data, GUEST_TYPE),
  app_version: () =>
    appOperation.get('admin/getApk', undefined, undefined, GUEST_TYPE),
    
});
