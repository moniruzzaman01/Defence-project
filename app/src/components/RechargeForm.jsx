export default function RechargeForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const cardNumber = event.target.cardNumber.value;
    const amount = parseInt(event.target.amount.value);
    // console.log(cardNumber, amount);

    fetch("https://iotserver-zeta.vercel.app/recharge", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        cardNumber,
        amount,
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log(data));
    event.target.reset();
  };

  return (
    <div className=" ">
      <h1 className=" text-2xl uppercase mt-5 text-slate-700 pb-5 flex items-center gap-2">
        Recharge
      </h1>
      <form onSubmit={handleSubmit} action="" className=" flex gap-2">
        <input
          name="cardNumber"
          type="text"
          placeholder="Card Number"
          className="input input-bordered w-full max-w-xs"
        />
        <input
          name="amount"
          type="text"
          placeholder="Amount"
          className="input input-bordered w-full max-w-xs"
        />
        <button className=" py-1 px-3 bg-green-500 rounded-lg text-white cursor-pointer">
          Submit
        </button>
      </form>
    </div>
  );
}
