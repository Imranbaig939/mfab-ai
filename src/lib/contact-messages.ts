import { prisma } from "@/lib/db";

export async function getContactMessages() {
  return prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getContactMessageById(id: string) {
  return prisma.contactMessage.findUnique({ where: { id } });
}

export async function getUnreadContactCount() {
  return prisma.contactMessage.count({ where: { isRead: false } });
}
