
import ReactDOM from "react-dom/client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { Routes } from "./routes/Routes";
import { Toaster } from "react-hot-toast";


import './App.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});



function App() {
  if (
    process.env.NODE_ENV === "production" ||
    process.env.NODE_ENV == "development"
  ) {
    ["log", "info", "warn", "error", "debug"].forEach((method) => {
      console[method] = () => {};
    });
  }
  if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("/sw.js");

      console.log("SW registered");
    } catch (err) {
      console.log("SW failed", err);
    }
  });
}
  return (
   
    <>
        <div className="Ivftreaments">
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={Routes} />
            <Toaster
              position="bottom-right"
              reverseOrder={false}
              autoClose={5500}
            />

          </QueryClientProvider>
        </div>
    
    </>
  )
}

export default App
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
