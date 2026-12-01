import { MongoClient, Db } from "mongodb";
import { configDotenv } from "dotenv";
import { error } from "node:console";

configDotenv();

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw error(" Url is not defined");
}

const dbName = process.env.DB_NAME;
if (!dbName) {
  throw new Error("DB_NAME is not defined.");
}

const client = new MongoClient(uri);
let database: Db;

export async function connectDB(): Promise<void> {
  try {
    await client.connect();

    database = client.db(dbName);
    console.log("Connection to database Successful!");
  } catch (error) {
    console.log("Mongodb connection failed: ", error);
    throw error;
  }
}

export function getDB(): Db {
  if (database) {
    return database;
  }
  throw new Error("Database is not connected.");
}
