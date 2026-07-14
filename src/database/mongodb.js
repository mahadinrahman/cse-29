import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

let client;
let clientPromise;

function createClientPromise() {
  if (!uri) {
    throw new Error("Please add MONGODB_URI to your environment variables");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }

  client = new MongoClient(uri, options);
  return client.connect();
}

clientPromise = createClientPromise();

export default clientPromise;

export async function getDb() {
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB_NAME || "card-directory");
}

export async function getUsersCollection() {
  const db = await getDb();
  return db.collection("users");
}

export async function getCardsCollection() {
  const db = await getDb();
  return db.collection("cards");
}
