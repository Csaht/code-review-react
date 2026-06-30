import * as yup from "yup";

export const schema = yup.object().shape({
    roleName: yup.string().required("Role name is required"),
    roleCode: yup.string().required("Role code is required"),
    // createdBy: yup.string().required("Created by is required"),
    // modifiedBy: yup.string().required("Modified by is required"),
    // status: yup.number().default(1)
});