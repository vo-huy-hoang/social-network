"use client";
import axios from "axios";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { Formik, Field, Form } from "formik";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

interface IUser {
  nickName: string;
  phoneNumber: string;
}
const EditUser: React.FC<{}> = () => {
  const router = useRouter();
  const [user, setUser] = useState<IUser>({
    nickName: "",
    phoneNumber: "",
  });
  useEffect(() => {
    axios
      .get("http://localhost:8080/users", {
        headers: {
          Authorization: `Bearer ${Cookies.get("accessToken")}`,
        },
      })
      .then((res) => {
        setUser(res.data);
      });
  }, []);
  return (
    <div>
      <h1>Edit Profile</h1>
      <Formik
        initialValues={user}
        enableReinitialize
        onSubmit={(values) => {
          axios
            .put("http://localhost:8080/users", values, {
              headers: {
                Authorization: `Bearer ${Cookies.get("accessToken")}`,
              },
            })
            .then(function (response) {
              console.log(response);
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Your work has been saved",
                showConfirmButton: false,
                timer: 1500,
              });
              router.push("/user/view");
            })
            .catch(function (error) {
              console.log(error);
            });
        }}
      >
        <Form>
          <div className="input-edit-container">
            <Field name="nickName">
              {({ field }: any) => (
                <input
                  id="nickName"
                  placeholder="Enter nickname"
                  type="text"
                  {...field} // Kết nối với Formik
                />
              )}
            </Field>
            <span></span>
          </div>

          <div className="input-edit-container">
            <Field name="phoneNumber">
              {({ field }: any) => (
                <input
                  id="phoneNumber"
                  placeholder="Enter phone number"
                  type="text"
                  {...field} // Kết nối với Formik
                />
              )}
            </Field>
          </div>
          <button type="submit" className="submit">
            Save
          </button>
        </Form>
      </Formik>
    </div>
  );
};
export default EditUser;
