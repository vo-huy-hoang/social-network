"use client";
import { IUser } from "@/model/user";
import axios from "axios";
import Cookies from "js-cookie";
import Link from "next/link";
import { useEffect, useState } from "react";
function ViewUser() {
  const [user, setUser] = useState<IUser>();
  const username = Cookies.get("username");
  useEffect(() => {
    axios
      .get("http://localhost:8080/users", {
        headers: {
          Authorization: `Bearer ${Cookies.get("accessToken")}`,
        },
      })
      .then((res) => {
        debugger
        setUser(res.data);
      });
  }, [username]);
  return (
    <div className="card card-style1 border-0">
      <div className="card-body p-1-9 p-sm-2-3 p-md-6 p-lg-7">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <img src={user?.avtUrl} />
          </div>
          <div className="edit-container">
          <Link className="edit" href='/user/edit'>Edit</Link>

          </div>
          <div className="col-lg-6 px-xl-10">
            <div className="bg-secondary d-lg-inline-block py-1-9 px-1-9 px-sm-6 mb-1-9 rounded">
              <h3 className="h2 text-white mb-0">{user?.username}</h3>
              <span className="text-primary">Coach</span>
            </div>
            <ul className="list-unstyled mb-1-9">
              <li className="mb-2 mb-xl-3 display-28">
                <span className="display-26 text-secondary me-2 font-weight-600">
                  Email:
                </span>{" "}
                {user?.email}
              </li>
              <li className="display-28">
                <span className="display-26 text-secondary me-2 font-weight-600">
                  Phone:
                </span>{" "}
                {user?.phoneNumber}
              </li>
              <li className="display-28">
                <span className="display-26 text-secondary me-2 font-weight-600">
                  friends:
                </span>{" "}
                {user?.quantityFriend}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ViewUser;
