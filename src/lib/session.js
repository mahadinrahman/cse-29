import { auth } from "@/lib/auth";
import { getUsersCollection } from "@/database/mongodb";
import { ROLES } from "@/utils/constants";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ObjectId } from "mongodb";

export async function getSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
}

export async function getCurrentUser() {
  const session = await getSession();
  return session?.user ?? null;
}

export async function getUserRole(userId) {
  if (!userId) return null;
  const users = await getUsersCollection();
  
  // Try querying with string first
  let user = await users.findOne({ _id: userId });
  
  // If not found and it is a valid ObjectId hex string, try querying with ObjectId
  if (!user && typeof userId === "string" && ObjectId.isValid(userId)) {
    try {
      user = await users.findOne({ _id: new ObjectId(userId) });
    } catch (e) {
      // Ignore conversion error
    }
  }

  if (!user) {
    return null;
  }

  return user.role || ROLES.USER;
}

export async function requireAuth() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}

export async function requireAdmin() {
  const session = await requireAuth();
  
  // Check role directly from session first
  let role = session.user?.role;
  
  // Fallback to database lookup
  if (!role) {
    role = await getUserRole(session.user.id);
  }

  if (role !== ROLES.ADMIN) {
    redirect("/");
  }

  return { session, role };
}

export async function isAdmin(userId) {
  const role = await getUserRole(userId);
  return role === ROLES.ADMIN;
}
