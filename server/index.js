require("dotenv").config();
const cors = require("cors");
const express = require("express");
const port = process.env.PORT || 5001;
const { MongoClient, ServerApiVersion } = require("mongodb");

const app = express();
app.use(express.urlencoded({ extended: true }));

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://10.13.149.230:5173"],
  })
);

const client = new MongoClient(process.env.DEV, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    console.log("db connected!");

    const db = client.db("iot");
    const usersCollection = db.collection("users");
    const paymentsCollection = db.collection("payments");
    const mobilePaymentCollection = db.collection("mobilepay");

    //get all the users data
    app.get("/all-users", async (_req, res) => {
      const result = await usersCollection.find({}).toArray();
      res.send({
        statusCode: 200,
        status: true,
        data: result,
      });
    });

    //add an user's data
    app.post("/add-user", async (req, res) => {
      const user = req.body;
      const result = await usersCollection.insertOne(user);
      res.send({
        statusCode: 200,
        status: true,
        data: result,
      });
    });

    //recharge money to user's card
    app.post("/recharge", async (req, res) => {
      const { cardNumber, amount } = req.body;

      const updateResult = await usersCollection.updateOne(
        { cardNumber },
        { $inc: { balance: amount } }
      );
      res.send({
        statusCode: 200,
        status: true,
        data: updateResult,
      });
    });

    //get all the payments data
    app.get("/all-payments", async (_req, res) => {
      // console.log("called");
      const result = await paymentsCollection
        .find({})
        .sort({
          date: -1,
        })
        .toArray();
      res.send({
        statusCode: 200,
        status: true,
        data: result,
      });
    });

    //add a payment's data
    app.post("/add-payment", async (req, res) => {
      const paymentData = req.body;
      paymentData["date"] = new Date().toLocaleString();
      console.log("payment data:", paymentData);

      const { cardNumber, price } = paymentData;
      const user = await usersCollection.findOne({ cardNumber });
      console.log("exist", user);
      if (price > user.balance) {
        return res.send({
          statusCode: 200,
          status: true,
          isEnoughBalance: false,
          data: { message: "You don't have enough balance" },
        });
      }
      const updateResult = await usersCollection.updateOne(
        { cardNumber },
        { $inc: { balance: -price } }
      );
      console.log("result", updateResult);
      if (updateResult.modifiedCount) {
        const paymentResult = await paymentsCollection.insertOne(paymentData);
        return res.send({
          statusCode: 200,
          status: true,
          isEnoughBalance: true,
          data: { message: "payment successfull", updateResult, paymentResult },
        });
      }
      res.send({
        statusCode: 200,
        status: true,
        data: { message: "Something went wrong!" },
      });
    });

    //delete all payments
    app.delete("/delete-all-payments", async (_req, res) => {
      const result = await paymentsCollection.deleteMany({});
      res.send({
        statusCode: 200,
        status: true,
        data: result,
      });
    });
    //mobile pay
    app.post("/payment", async (req, res) => {
      const response = await fetch(
        "https://sandbox.aamarpay.com/jsonpost.php",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(req.body),
        }
      );
      const result = await response.json();
      res.send(result);
    });

    app.post("/success", async (req, res) => {
      const tnxId = Math.floor(Math.random() * 900000) + 100000;
      const {
        amount,
        pay_status,
        cus_name,
        cus_email,
        cus_phone,
        pg_txnid,
        pay_time,
      } = req.body;
      await mobilePaymentCollection.insertOne({
        amount,
        pay_status,
        cus_name,
        cus_email,
        cus_phone,
        pg_txnid,
        pay_time,
        tnxId,
        isUsed: false,
      });
      res.redirect(
        `http://10.13.149.230:5173/payment/success?tnx_id=${tnxId}&amount=${amount}&&name=${cus_name}`
      );
    });

    app.post("/failure", async (req, res) => {
      console.log("called", req.body);
      res.redirect(
        `http://10.13.149.230:5173/payment/failure?name=${req?.body?.cus_name}&&reason=${req?.body?.reason}`
      );
    });

    app.post("/mobilepay", async (req, res) => {
      const { tnxId } = req.body;
      console.log("called", tnxId);
      const isFound = await mobilePaymentCollection.findOne({
        isUsed: false,
        tnxId: parseInt(tnxId),
      });
      if (isFound) {
        // const result = await mobilePaymentCollection.updateOne(
        //   { isUsed: false, tnxId: parseInt(tnxId) },
        //   {
        //     $set: {
        //       isUsed: true,
        //     },
        //   }
        // );
        res.status(200).send(isFound);
      } else {
        res.status(404).send({ message: "Invalid" });
      }
    });
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", async (_req, res) => {
  res.send("Welcome to this IOT server");
});
app.listen(port, () => {
  console.log("server is running from port:", port);
});
