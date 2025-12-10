import { Button } from "@/components/ui/button";
import StudentCard from "./components/student-card";

function App() {
  return (
    <>
      <div className="min-h-dvh w-screen bg-orange-400 place-items-center">
        <div className="w-full h-screen flex justify-center items-center ">
          <StudentCard />
        </div>
      </div>
    </>
  );
}

export default App;
