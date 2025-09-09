"use client";
import Link from "next/link";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import React from 'react';
import { IUser } from "@/model/user";
function ShowUsername() {
//   const showName = Cookies.get("username");
  const [showName, setShowName] = useState("");

  useEffect(() => {
    const email = Cookies.get("email");
    if (email) {
      setShowName(email);
    }
  }, []);
  return (
    
    <div className="show-name">
      <Link href="/user" className="name">
        {showName}
      </Link>
    </div>
  );
}
export default ShowUsername;
