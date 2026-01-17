"use client";

import React, { use, useEffect, useState } from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { userDetailContext } from "./../context/userDetailContext";

function provider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user } = useUser();
  const [userDetails, setUserDetails] = useState<any>(null);

  useEffect(() => {
    user && CreateNewUser();
  }, [user]);

  const CreateNewUser = async () => {
    const result = await axios.post("/api/users", {});
    console.log(result.data);
    setUserDetails(result.data?.user);
  };

  return (
    <div>
      <userDetailContext.Provider value={{ userDetails, setUserDetails }}>
        {children}
      </userDetailContext.Provider>
    </div>
  );
}

export default provider;
