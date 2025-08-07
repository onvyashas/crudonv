import UserForm from "./UserForm";
import UserTable from "./UserTable";
import userContext from "./UserStore";
import { useState } from "react";

const User = () => {
    const [userInfo, setUserInfo] = useState({
        name: "",
        email: "",
        age: "",
    });
    const [list, setList] = useState([]);

    const onchangeHandler = (info) => {
        setUserInfo(info);
    }
    const addHandler = () => {
        setList((prev) => [{...userInfo, id: Date.now()}, ...prev ]); // Add user info to the list
        setUserInfo(() => {
            return {
                name: "",
                email: "",
                age: "",
            }
        }); // Reset the form
        // Add user info to the table
    }

    const deleteHandler = (id) => {
        const filteredList = list.filter((item) => item.id !== id);
        setList(()=>filteredList);
    }
  return (
    <userContext.Provider 
    value={{
        userInfo,
        list, // List of users
        onchangeHandler,
        addHandler,
        deleteHandler, // Function to delete user
    }}>
      <div>
        <h1 className="text-center font-bold text-2xl mt-10 text-blue-600">
          Hello DevStreakers !!
        </h1>
        <UserForm />
        <UserTable />
      </div>
    </userContext.Provider>
  );
};

export default User;
