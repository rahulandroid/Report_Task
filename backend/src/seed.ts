import "dotenv/config";
import { connectMongoDB } from "./lib/mongodb";
import { Report } from "./models/Report";

async function seed(): Promise<void> {
  await connectMongoDB();

  // Clear existing data (safe for dev only)
  await Report.deleteMany({});

  const now = new Date();

  const reports = [
    {
      agentName: "Alice Johnson",
      location: "Site Alpha",
      // startedAt will be set by schema default
      status: "draft",
      attachments: [],
    },
    {
      agentName: "Bob Smith",
      location: "Site Beta",
      status: "submitted",
      // submittedAt set explicitly here to simulate previous submission
      submittedAt: new Date(now.getTime() - 1000 * 60 * 60 * 24),
      attachments: [
        {
          url: "https://example.com/photo1.jpg",
          receivedAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 + 1000),
        },
        {
          url: "https://example.com/doc.pdf",
          receivedAt: new Date(now.getTime() - 1000 * 60 * 60 * 24 + 2000),
        },
      ],
    },
    {
      agentName: "Charlie Lee",
      location: "Site Gamma",
      status: "draft",
      attachments: [
        {
          url: "https://example.com/image.png",
          receivedAt: now,
        },
      ],
    },
  ];

  const created = await Report.create(reports);
  console.log("Seed complete. Inserted reports:");
  created.forEach((r) => {
    console.log(`- ${r.agentName} (${r._id.toString()})`);
  });

  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
