import { Button } from "@/components/ui/button";

function App() {
  return (
    <>
      <div className="min-h-dvh w-screen bg-pink-100">
        <button className="bg-orange-400 px-4 py-2 rounded-2xl hover:scale-110 transition-all hover:rotate-180 hover:bg-linear-to-r from-red-400 via-green-300 to-blue-400 duration-500">Click me</button>
        <Button>กดแล้วรวย</Button>
      </div>
    </>
  );
}

export default App;
