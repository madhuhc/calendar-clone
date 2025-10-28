import { PrismaClient } from '@prisma/client';
import { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { ApiResponse } from '../types';
import {
    createEventSchema,
    queryParamsSchema,
    updateEventSchema,
} from '../validators/event.validator';

const prisma = new PrismaClient();

export const getAllEvents = async (req: Request, res: Response): Promise<void> => {
  const queryParams = queryParamsSchema.parse(req.query);

  const where: any = {};

  if (queryParams.startDate && queryParams.endDate) {
    where.startTime = {
      gte: new Date(queryParams.startDate),
      lte: new Date(queryParams.endDate),
    };
  } else if (queryParams.startDate) {
    where.startTime = {
      gte: new Date(queryParams.startDate),
    };
  } else if (queryParams.endDate) {
    where.startTime = {
      lte: new Date(queryParams.endDate),
    };
  }

  const events = await prisma.event.findMany({
    where,
    orderBy: {
      startTime: 'asc',
    },
  });

  const response: ApiResponse = {
    success: true,
    data: events,
    message: `Retrieved ${events.length} event(s)`,
  };

  res.json(response);
};

export const getEventById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const event = await prisma.event.findUnique({
    where: { id },
  });

  if (!event) {
    throw new AppError(404, 'Event not found');
  }

  const response: ApiResponse = {
    success: true,
    data: event,
  };

  res.json(response);
};

export const createEvent = async (req: Request, res: Response): Promise<void> => {
  const validatedData = createEventSchema.parse(req.body);

  // Convert string dates to Date objects if needed
  const startTime = new Date(validatedData.startTime);
  const endTime = new Date(validatedData.endTime);

  // If it's an all-day event, set times to start and end of day
  if (validatedData.isAllDay) {
    startTime.setHours(0, 0, 0, 0);
    endTime.setHours(23, 59, 59, 999);
  }

  const event = await prisma.event.create({
    data: {
      title: validatedData.title,
      description: validatedData.description,
      startTime,
      endTime,
      isAllDay: validatedData.isAllDay,
      color: validatedData.color,
    },
  });

  const response: ApiResponse = {
    success: true,
    data: event,
    message: 'Event created successfully',
  };

  res.status(201).json(response);
};

export const updateEvent = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const validatedData = updateEventSchema.parse(req.body);

  // Check if event exists
  const existingEvent = await prisma.event.findUnique({
    where: { id },
  });

  if (!existingEvent) {
    throw new AppError(404, 'Event not found');
  }

  // Prepare update data
  const updateData: any = { ...validatedData };

  // Convert string dates to Date objects if needed
  if (updateData.startTime) {
    updateData.startTime = new Date(updateData.startTime);
  }
  if (updateData.endTime) {
    updateData.endTime = new Date(updateData.endTime);
  }

  // If updating to all-day event, adjust times
  if (updateData.isAllDay && !existingEvent.isAllDay) {
    if (!updateData.startTime) {
      updateData.startTime = new Date(existingEvent.startTime);
    }
    if (!updateData.endTime) {
      updateData.endTime = new Date(existingEvent.endTime);
    }
    updateData.startTime.setHours(0, 0, 0, 0);
    updateData.endTime.setHours(23, 59, 59, 999);
  }

  const event = await prisma.event.update({
    where: { id },
    data: updateData,
  });

  const response: ApiResponse = {
    success: true,
    data: event,
    message: 'Event updated successfully',
  };

  res.json(response);
};

export const deleteEvent = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  // Check if event exists
  const existingEvent = await prisma.event.findUnique({
    where: { id },
  });

  if (!existingEvent) {
    throw new AppError(404, 'Event not found');
  }

  await prisma.event.delete({
    where: { id },
  });

  const response: ApiResponse = {
    success: true,
    message: 'Event deleted successfully',
  };

  res.json(response);
};

