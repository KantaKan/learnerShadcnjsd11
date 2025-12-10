import { Button } from "@/components/ui/button";
import StudentCard from "./components/student-card";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState();

  let url = "https://memory-backend-forjsd11.onrender.com/api/users";

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get(url);
        setData(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    getData();
  }, []);

  return (
    <>
      <div className="min-h-dvh w-screen bg-orange-400 place-items-center">
        <div className="w-full h-screen flex justify-center items-center ">{data && data.map((e) => <StudentCard key={e.id} {...e} />)}</div>
      </div>
    </>
  );
}

export default App;
