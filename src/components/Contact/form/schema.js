import * as yup from "yup";

export const schema = yup.object().shape({
    fName: yup.string().required("First name is required"),
    lName: yup.string().required("Last name is required"),
    add: yup.string()
    // createdBy: yup.string().required("Created by is required"),
    // modifiedBy: yup.string().required("Modified by is required"),
    // status: yup.number().default(1)
});