import * as Yup from "yup";

const AddCertificateValidationSchema = Yup.object({
  batchNo: Yup.string()
    .required("Batch number is required")
    .matches(
      /^(?!0)(?! )[A-Za-z0-9]+(?:[ -]+[A-Za-z0-9]+)*(?<! )$/,
      "Batch number must not start with 0 or space, must be alphanumeric, and may contain spaces or '-' in between (not at start/end)"
    )
    .max(20, "Batch number cannot be longer than 20 characters")
    .min(4, "Batch number must be atleast 4 characters"),
  serialNoStart: Yup.string()
    .required("Serial number is required")
    .matches(
      /^[A-Za-z1-9][A-Za-z0-9]*[0-9]$/,
      "Serial number cannot start with 0, must be alphanumeric, and must end with a number"
    ),
  // serialNoEnd: Yup.string().required("End serial number is required"),
  metalType: Yup.string().required("Metal type is required"),
  yearOfProduction: Yup.string().required("Year of production is required"),
  weight: Yup.string().required("Weight is required"),
  purity: Yup.string().required("Purity is required"),
  endingSerialNo: Yup.string()
    .required("Serial number is required")
    .matches(
      /^[A-Za-z1-9][A-Za-z0-9]*[0-9]$/,
      "Serial number cannot start with 0, must be alphanumeric, and must end with a number"
    ),
});
const EditCertificateValidationSchema = Yup.object({
  batchNumber: Yup.string()
    .required("Batch number is required")
    .matches(
      /^(?!0)(?! )[A-Za-z0-9]+(?:[ -]+[A-Za-z0-9]+)*(?<! )$/,
      "Batch number must not start with 0 or space, must be alphanumeric, and may contain spaces or '-' in between (not at start/end)"
    )
    .max(20, "Batch number cannot be longer than 20 characters")
    .min(4, "Batch number must be atleast 4 characters"),
  serialNumber: Yup.string().required("serialNumber is required"),
  metalType: Yup.string().required("Metal type is required"),
  year: Yup.string().required("Year of production is required"),
  weight: Yup.string().required("Weight is required"),
  purity: Yup.string().required("Purity is required"),
  // endingSerialNo: Yup.string().required("End serial number is required"),
});

const FilterValidationSchema = Yup.object({
  metalType: Yup.string(),
  yearOfProduction: Yup.number(),
  weight: Yup.string(),
  purity: Yup.string(),
});

const settingValidationSchema = Yup.object()
  .shape(
    {
      fullName: Yup.string()
        .required("Full name is required")
        .max(30, "Name length should not be greater than 30 characters"),

      oldPassword: Yup.string()
        .min(8, "Old password must be at least 8 characters")
        .notRequired(),

      newPassword: Yup.string()
        .min(8, "New password must be at least 8 characters")
        .notRequired(),
    }
    // 👇 object-level test with access to all values
  )
  .test("passwords-validation", "", function (values) {
    if (!values) return true;

    const { oldPassword, newPassword } = values as {
      oldPassword?: string;
      newPassword?: string;
    };

    // ❌ one is filled but not the other → fail
    if ((oldPassword && !newPassword) || (!oldPassword && newPassword)) {
      return this.createError({
        path: "newPassword", // attach error to newPassword field
        message: "Both old and new password are required if one is provided",
      });
    }

    if (oldPassword && newPassword && oldPassword === newPassword) {
      this.createError({
        path: "oldPassword",
        message: "New password must be different from old password",
      });
      return this.createError({
        path: "newPassword",
        message: "New password must be different from old password",
      });
    }

    return true;
  });

const loginValidationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});
const forgotPasswordSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
});

const resetPasswordSchema = Yup.object().shape({
  currentPassword: Yup.string()
    .required("Create password is required")
    .min(8, "Create password must be at least 8 characters")
    .max(32, "Create password must be less than 32 characters"),
  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("currentPassword")], "Passwords must match")
    .min(8, "Confirm password must be at least 8 characters")
    .max(32, "Confirm password must be less than 32 characters"),
});

export {
  AddCertificateValidationSchema,
  settingValidationSchema,
  loginValidationSchema,
  FilterValidationSchema,
  EditCertificateValidationSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
};
