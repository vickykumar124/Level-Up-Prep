
// // hooks -> pure js function


// // custom hook -> is a way to share logic
// // it just encapsulate the data fetching
// import { useState, useEffect } from "react";

// function useFetchData(url) {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     async function fetcher() {
//       try {
//         setLoading(true);

//         const resp = await fetch(url);

//         if (!resp.ok) {
//           throw new Error("Failed to fetch data");
//         }

//         const result = await resp.json();
//         setData(result);
//       } catch (err) {
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetcher();
//   }, [url]);

//   return { loading, data, error };
// }

// export default useFetchData;