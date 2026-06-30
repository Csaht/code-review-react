import { Input, Button } from "../../comman";
import { motion } from "framer-motion";
import styles from "./contactForm.module.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./schema";
import { ContactService } from "../../../services/moduleService/testService";
//import { useEffect } from "react";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      fName: "",
      lName: "",
      add: "",
    },
  });

  const onSubmit = async (data) => {

     const payload = {
      roleName: data.roleName,
      roleCode: data.roleCode,
      status: 8,
      modifiedBy: "Md",
      createdBy: "raja",
    };
    console.log("Form Data:", data);

    try {
    const { data: response, error } = await ContactService.createUser(payload);

    if (error) {
      console.log("Error:", error);
      return;
    }

    console.log("User created:", response);

    reset();

  } catch (error) {
    console.error("API error:", error);
  }
    // reset();
  };

  const onError = (errors) => {
  console.log("FORM INVALID ❌",errors);
  
  Object.keys(errors).forEach((field) => {
    console.log(field, errors[field]?.message);
  });
};

//  useEffect(() => console.log("errors--->",errors), [errors])
  return (
    <div>
      <h1>Contact Form</h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <form  onSubmit={handleSubmit(onSubmit, onError)} noValidate>
          <div className={styles.viewSection}>
            <div className={styles.formGrid}>
              <Input
                label="First Name"
                placeholder="Enter first name"
                {...register("fName")}
                error={errors.fName?.message}
                required
              />
            </div>

            <div className={styles.formGrid}>
              <Input
                label="Last Name"
                placeholder="Enter last name"
                {...register("lName")}
                error={errors.lName?.message}
                required
              />
            </div>

            <div className={styles.formGrid}>
              <Input
                label="Address"
                placeholder="Enter address"
                {...register("add")}
                error={errors.add?.message}
              />
            </div>
          </div>

          <div className={styles.formActions}>
            <Button
              type="button"
              variant="ghost"
              onClick={() => reset()}
            >
              Cancel
            </Button>

            {/* ✅ SUBMIT INSIDE FORM */}
            <Button type="submit" variant="gold">
              Create User
            </Button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ContactForm;