import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing events
  await prisma.event.deleteMany();
  console.log('✅ Cleared existing events');

  // Create sample events
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  const events = [
    {
      title: 'Team Meeting',
      description: 'Weekly team sync-up',
      startTime: new Date(today.setHours(10, 0, 0, 0)),
      endTime: new Date(today.setHours(11, 0, 0, 0)),
      isAllDay: false,
      color: '#1976d2',
    },
    {
      title: 'Project Deadline',
      description: 'Submit final deliverables',
      startTime: new Date(tomorrow.setHours(0, 0, 0, 0)),
      endTime: new Date(tomorrow.setHours(23, 59, 59, 999)),
      isAllDay: true,
      color: '#d32f2f',
    },
    {
      title: 'Client Presentation',
      description: 'Q4 results review',
      startTime: new Date(tomorrow.setHours(14, 0, 0, 0)),
      endTime: new Date(tomorrow.setHours(15, 30, 0, 0)),
      isAllDay: false,
      color: '#388e3c',
    },
    {
      title: 'Lunch with Sarah',
      description: 'Discuss new project ideas',
      startTime: new Date(new Date().setDate(today.getDate() + 3)),
      endTime: new Date(new Date().setDate(today.getDate() + 3)),
      isAllDay: false,
      color: '#f57c00',
    },
    {
      title: 'Conference',
      description: 'Tech Summit 2025',
      startTime: new Date(nextWeek.setHours(0, 0, 0, 0)),
      endTime: new Date(new Date(nextWeek).setDate(nextWeek.getDate() + 2)),
      isAllDay: true,
      color: '#7b1fa2',
    },
  ];

  // Set proper times for lunch event
  events[3].startTime.setHours(12, 30, 0, 0);
  events[3].endTime.setHours(13, 30, 0, 0);

  for (const event of events) {
    await prisma.event.create({
      data: event,
    });
  }

  console.log(`✅ Created ${events.length} sample events`);
  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

