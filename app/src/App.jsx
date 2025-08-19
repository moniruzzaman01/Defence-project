import PaymentTable from "./components/PaymentTable";
import UserTable from "./components/UserTable";
import reloadImage from "./assets/reload.png";
import { useState } from "react";
import RechargeForm from "./components/RechargeForm";

function App() {
  const [reload, setReload] = useState(false);

  return (
    <div>
      <h1 className=" text-3xl text-center uppercase mt-5 font-bold text-slate-700">
        welcome to the dashboard
      </h1>
      <div className=" divider"></div>
      <div className=" flex justify-around w-10/12 mx-auto gap-10">
        <div className="w-full">
          <h1 className=" text-2xl uppercase mt-5 text-slate-700 pb-5 flex items-center gap-2">
            Payment Data Table
            <img
              onClick={() => setReload(!reload)}
              src={reloadImage}
              alt="reload img"
              className=" w-5 h-5 cursor-pointer hover:rotate-180 duration-400"
            />
          </h1>
          {/* <div className=" divider"></div> */}
          <PaymentTable reload={reload} />
        </div>
        <div className="w-full flex flex-col gap-5 justify-between h-[86vh]">
          <div className=" ">
            <h1 className=" text-2xl uppercase mt-5 text-slate-700 pb-5 flex items-center gap-2">
              User Data Table
              <img
                onClick={() => setReload(!reload)}
                src={reloadImage}
                alt="reload img"
                className=" w-5 h-5 cursor-pointer hover:rotate-180 duration-400"
              />
            </h1>
            {/* <div className=" divider"></div> */}
            <UserTable reload={reload} />
          </div>
          <RechargeForm />
        </div>
      </div>
    </div>
  );
}

export default App;
