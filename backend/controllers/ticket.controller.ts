import { Response, Request } from "express";
import { TicketService } from "../services/ticket.service";
import { stat } from "node:fs";
const ticketService = new TicketService();

export async function getTicket(req: Request, res: Response) {
  try {
    const status =
      typeof req.query.status === "string"
        ? req.query.status.toLowerCase()
        : undefined;

    const priority =
      typeof req.query.priority === "string"
        ? req.query.priority.toLowerCase()
        : undefined;

    if (status !== undefined) {
      if (
        status !== "open" &&
        status !== "in-progress" &&
        status !== "resolved"
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid status. Must be open, in-progress, or resolved.",
        });
      }
    }

    if (priority !== undefined) {
      if (priority !== "low" && priority !== "medium" && priority !== "high") {
        return res.status(400).json({
          success: false,
          message: "Invalid priority. Must be low, medium, or high.",
        });
      }
    }

    const tickets = await ticketService.getTicket(status, priority);
    return res.status(200).json({
      success: true,
      data: tickets,
      message: "Successfully retrieved data.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "something went wrong while getting data.",
    });
  }
}
export async function getAllTickets(req: Request, res: Response) {
  try {
    const result = await ticketService.getAllTickets();
    return res.status(200).json({
      success: true,
      data: result,
      message: "Successfully got the ticket",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating ticket.",
    });
  }
}
export async function getOneTicket(req: Request, res: Response) {
  const id = req.params.id as string;
  try {
    const result = await ticketService.getOneTicket(id);
    return res.status(200).json({
      success: true,
      data: result,
      message: `Sucessfull got one ticket with id: ${id}`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get ticket.",
    });
  }
}
export async function updateTicket(req: Request, res: Response) {
  console.log(req.body);
  const id = req.params.id as string;
  const { subject, message, priority, status } = req.body;
  const updates = {
    subject,
    message,
    priority,
    status,
  };
  const updateTicket = Object.fromEntries(
    Object.entries(updates).filter(([, value]) => value !== undefined),
  );

  try {
    const result = await ticketService.updateTicket(id, updateTicket);
    return res.status(200).json({
      success: true,
      data: result,
      message: `Sucessfull updated ticket with id: ${id}`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating ticket.",
    });
  }
}

export async function deleteTicket(req: Request, res: Response) {
  const id = req.params.id as string;
  console.log("Id delete :", id);
  if (!id) {
    return res.status(401).json({
      success: false,
      message: "ID is missing",
    });
  }
  try {
    const result = await ticketService.deleteTicket(id);
    return res.status(200).json({
      success: true,
      data: result,
      message: "Ticket has been delete successfully.",
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while saving ticket.",
    });
  }
}

export function postTicket(req: Request, res: Response) {
  const ticket = req.body;
  ticket.createdAt = new Date();
  console.log("Ticket to add", ticket);
  if (!ticket) {
    return;
  }
  try {
    const result = ticketService.postTicket(ticket);
    return res.status(200).json({
      success: true,
      data: result,
      message: "Successfully saved ticket.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Something went wrong while saving ticket.",
    });
  }
}
