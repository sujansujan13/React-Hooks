import React, { useEffect, useState } from "react";

const UseEffectIndex = () => {
  const [data, setData] = useState([]);
  const [showName, setShowName] = useState(false);
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // 2. Wait for the initial request
        const response = await fetch(
          " https://jsonplaceholder.typicode.com/posts?_limit=10",
        );

        // 3. Wait for the data to be converted to JSON
        const json = await response.json();

        // 4. Update your state
        setData(json);
      } catch (error) {
        // 5. Handle any errors (like no internet)
        console.error("fetch failed", error);
      }
    };
    // 6. Call the function immediately
    fetchPosts();
  }, []); //empty dependency array means this effect runs only once when the component mounts

  useEffect(() => {
    console.log("Sujan");
  }, [showName]); //shows the name multiple times as the toggle button is clicked

  return (
    <div className="p-5 flex flex-col items-center justify-center">
      <button
        className="px-5 py-2 rounded-sm shadow-xl border bg-red-400 "
        onClick={() => setShowName((prev) => !prev)}
      >
        Toggle:
      </button>
      <h1>POSTS:</h1>
      <ol>
        {data.map((item, index) => (
          <li key={index}>{item.title}</li>
        ))}
      </ol>
    </div>
  );
};

export default UseEffectIndex;
