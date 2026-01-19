import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [user, setUser] = useState([]);

  const getData = async() => {
    try{
      const output = await fetch("http://localhost:4000/api/v1/getUser");
      const data = await output.json();
      setUser(data.data);
    }
    catch(e){
      console.log(e.message);
      console.log("Error hai data fetch karne me");
    }
  }

  useEffect(() => {
    getData();
  }, [user])

  const sendData = async() => {
    try{
        await fetch("http://localhost:4000/api/v1/createUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email
        })
      });
      setName("");
      setEmail("");
    }
    catch(e){
      console.log(e.message);
      console.log("Error hai data send karne me");
    }
  }

  const deleteData = async(id) => {
    try{
      await fetch(`http://localhost:4000/api/v1/deleteUser/${id}`, {
        method: 'DELETE',
      })
      const remainingData = user.filter(u => u._id !== id);
      setUser(remainingData);
    }
    catch(e) {
      console.log("Error in deleting item");
      console.log(e.message);
    }
  }

  function submitHandler(e) {
    e.preventDefault();
    sendData();
  }

  return (
    <div className="h-screen gap-4 w-screen bg-gray-300 flex justify-center items-center">
      <form onSubmit={submitHandler} className="border border-black bg-gray-400 rounded-md flex flex-col justify-evenly px-4 h-[340px] w-[350px] text-white">

        <input 
          type="text"
          name="name"
          value={name}
          placeholder="enter name"
          onChange={(e) => setName(e.target.value)}
          className="border border-black px-5 py-2 outline-none rounded-md text-xl"
        />

        <input
          type="email"
          name="email"
          value={email}
          placeholder="enter email"
          onChange={(e) => setEmail(e.target.value)}
          className="border border-black px-5 py-2 outline-none rounded-md text-xl"
        />

        <button className="px-5 py-2 rounded-md text-xl bg-gray-600 cursor-pointer">Submit</button>

      </form>

      <div className="border border-black bg-gray-400 rounded-md flex flex-col justify-end py-5 h-[340px] w-[500px] px-3 text-white">
        <div className="overflow-y-scroll overflow-x-hidden w-full">
          {
            user.map((item, key) => {
              return (
                <div key={key} className="flex items-center justify-between px-4 w-full px-3 py-1 m-2 h-min-1/5 bg-gray-600 text-white rounded-md">
                  <div>
                    <h1>Id: {item._id}</h1>
                    <h1>User: {item.name}</h1>
                    <h1>Email: {item.email}</h1>
                  </div>
                  <button onClick={() => deleteData(item._id)} className="py-1 px-2 bg-red-800/40 rounded-md cursor-pointer">Delete</button>
                </div>
              )
            })
          }
        </div>
        <button onClick={() => getData()} className="px-5 py-2 rounded-md text-xl bg-gray-600 cursor-pointer">Get All Users</button>
      </div>
    </div>
  );
}

export default App;
