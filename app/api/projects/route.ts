import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import {
  chatTable,
  frameTable,
  usersTable,
  projectsTable,
} from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: NextRequest) {
  const { projectId, frameID, messages } = await req.json();
  const user = await currentUser();

  // Create Project Logic Here
  const projectResult = await db.insert(projectsTable).values({
    projectId: projectId,
    createdBy: user?.primaryEmailAddress?.emailAddress || "anonymous",
  });

  // Create Frame Logic Here
  const frameResult = await db.insert(frameTable).values({
    frameId: frameID,
    projectId: projectId,
  });

  // Create User Message
  const chatResult = await db.insert(chatTable).values({
    chatMessage: messages,
    createdBy: user?.primaryEmailAddress?.emailAddress || "anonymous",
  });

  return NextResponse.json({
    projectId,
    frameID,
    messages,
  });
}
