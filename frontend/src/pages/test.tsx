import axios from "axios";
import { useState, useEffect } from "react";

const Home = () => {
  const [test, setTest] = useState<Boolean>(false);

  const fetchTest = async () => {
    const { data } = await axios.get("/api/test");
    if (data.res == 0) {
      setTest(true);
    }
  };

  useEffect(() => {
    fetchTest();
  }, []);

  return (
    <main className="flex flex-col gap-4">
      <h1 className="font-black text-3xl">Welcome to RamStack!</h1>
      <strong>
        RamStack is a simple boiler plate easy to use framework because I deeply
        hate all other frameworks, they are all shit and mine is just plain
        better.
      </strong>
      <span className="flex flex-row gap-2 items-center">
        Backend Connected:
        {test ? (
          <div className="rounded-full size-3 bg-green-500" />
        ) : (
          <div className="rounded-full size-3 bg-red-500" />
        )}
      </span>
    </main>
  );
};

export default Home;
