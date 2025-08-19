import { createBrowserRouter } from "react-router";
import App from "../App";
import Payment from "../components/Payment";
import Success from "../components/Success";
import Failure from "../components/Failure";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/payment",
    element: <Payment />,
  },
  {
    path: "/payment/success",
    element: <Success />,
  },
  {
    path: "/payment/failure",
    element: <Failure />,
  },
]);
