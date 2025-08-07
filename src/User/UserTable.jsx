import userContext from "./UserStore";
import { useContext } from "react";

const UserTable = () => {
  const { list,deleteHandler } = useContext(userContext);
  console.log("data:in table::", list);
  return (
    <div className="flex justify-center mt-8">
      <table className="min-w-[500px] border border-gray-300 rounded-lg shadow-lg bg-white">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 border-b">S.No</th>
            <th className="px-4 py-2 border-b">Name</th>
            <th className="px-4 py-2 border-b">Email</th>
            <th className="px-4 py-2 border-b">Age</th>
            <th className="px-4 py-2 border-b">Action</th>
          </tr>
        </thead>
        <tbody>
          {list?.map((item, i) => {
            return (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b text-center">{i + 1}</td>
                <td className="px-4 py-2 border-b">{item.name}</td>
                <td className="px-4 py-2 border-b">{item.email}</td>
                <td className="px-4 py-2 border-b text-center">{item.age}</td>
                <td className="px-4 py-2 border-b text-center flex gap-2 justify-center">
                  <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition" onClick={() => deleteHandler(item.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
export default UserTable;
