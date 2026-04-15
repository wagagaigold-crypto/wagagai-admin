interface CertificateFormValuesInterface {
  serialNumber?: string;
  serialNoStart?: string;
  serialNoEnd?: string;
  metalType?: string;
  weight?: string;
  purity?: string;
  year?: string;
  batchNumber?: string;
  batchNo?: string;
  yearOfProduction?: string;
  endingSerialNo?:string;
  status?: string;
}

interface SettingValuesInterface {
  avatar:any;
  fullName: string;
  email: string;
  oldPassword: string;
  newPassword:string;
}

export { CertificateFormValuesInterface, SettingValuesInterface };
