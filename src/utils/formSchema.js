import * as yup from "yup";

export const FORM_SCHEMA = [
  {
    component: "TEXT_FIELD",
    name: "name",
    label: "Your name",
    isRequired: true,
    validate: yup.string().required("Name is required"),
    type: "text",
  },
  {
    component: "TEXT_FIELD",
    name: "email",
    label: "Your email",
    isRequired: true,
    validate: yup
      .string()
      .email("Invalid email address")
      .required("Email is required"),
    type: "email",
  },
  {
    component: "TEXT_FIELD",
    name: "password",
    label: "Your password",
    isRequired: true,
    validate: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be atleast 8 characters in length"),
    type: "password",
  },
  {
    component: "TEXT_FIELD",
    name: "confirmPassword",
    label: "Confirm your password",
    isRequired: true,
    validate: yup
      .string()
      .oneOf([yup.ref("password")], "Password must match")
      .required("Confirm password is required"),
    type: "password",
  },
  {
    component: "RADIO_BUTTON",
    name: "gender",
    label: "Gender",
    isRequired: true,
    options: ["Male", "Female", "Other"],
    validate: yup.string().required("Selecting a gender is required"),
  },
  {
    component: "DATE_PICKER",
    name: "birthdate",
    label: "Date of Birth",
    validate: yup.date(),
  },
  {
    component: "SLIDER",
    name: "rating",
    label: "Rating",
    minValue: 1,
    maxValue: 5,
    validate: yup
      .number()
      .min(1, "Rating must be atleast 1")
      .max(5, "Rating must be no more than 5"),
  },
  {
    component: "CHECKBOX",
    name: "accpet-terms",
    label: "I accept the terms and conditions",
    isRequired: true,
    validate: yup
      .bool()
      .oneOf([true], "You must accept the terms and conditions")
      .required("Please accept the terms"),
  },
];
