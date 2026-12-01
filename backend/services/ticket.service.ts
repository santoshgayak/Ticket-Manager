import { getDB } from "../config/db";
import { injectable } from "tsyringe";
import { ObjectId } from "mongodb";
interface UpdatedTicketPartials {}
interface TicketStruct {
  customerName: string;
  customerEmail: string;
  subject: string;
  message: string;
  priority: "low" | "medium" | "high";
}
interface PayLoad extends TicketStruct {
  status: "open" | "in-progress" | "resolved";
  createdAt: Date;
}

export class TicketService {
  async getTicket(status?: string, priority?: string) {
    const db = getDB();
    const collection = db.collection("ticket");

    const filter: Record<string, unknown> = {};
    if (status) {
      filter.status = status;
    }
    if (priority) {
      filter.priority = priority;
    }

    const tickets = await collection.find(filter).toArray();

    return tickets;
  }
  async getAllTickets() {
    return getDB().collection("ticket").find({}).toArray();
  }
  async getOneTicket(id: string) {
    return getDB()
      .collection("ticket")
      .findOne({ _id: new ObjectId(id) });
  }
  async postTicket(ticket: TicketStruct) {
    return getDB().collection("ticket").insertOne(ticket);
  }
  async updateTicket(id: string, updates: Partial<TicketStruct>) {
    return getDB()
      .collection("ticket")
      .updateOne(
        { _id: new ObjectId(id) },
        {
          $set: updates,
        },
      );
  }
  async deleteTicket(id: string) {
    console.log("DATABASE:", getDB().databaseName);
    console.log("COLLECTION:", getDB().collection("tickets").collectionName);

    const tickets = await getDB().collection("tickets").find({}).toArray();

    console.log("TICKETS IN SERVER DATABASE:");
    console.log(tickets);

    const objectId = new ObjectId(id);

    const ticket = await getDB().collection("tickets").findOne({
      _id: objectId,
    });

    console.log("FOUND:", ticket);

    const result = await getDB().collection("ticket").deleteOne({
      _id: objectId,
    });

    console.log("DELETE RESULT:", result);

    return result;
  }
}
