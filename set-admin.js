import clientPromise, { getDb } from "./src/database/mongodb.js";
import bcrypt from "bcrypt";

async function run() {
  const args = process.argv.slice(2);
  const email = args[0] || "admin@gmail.com";
  const password = args[1] || "admin1234";

  console.log(`Setting up admin account for: ${email}`);

  try {
    const client = await clientPromise;
    const db = await getDb();
    const usersCol = db.collection("users");
    const accountCol = db.collection("account");

    // Check if user exists
    let user = await usersCol.findOne({ email });
    let userId;

    if (!user) {
      console.log(`User ${email} not found. Creating a new admin user...`);
      const now = new Date();
      userId = "admin_" + Math.random().toString(36).substring(2, 11);
      await usersCol.insertOne({
        _id: userId,
        name: "Admin",
        email,
        emailVerified: false,
        createdAt: now,
        updatedAt: now,
        role: "admin"
      });
      console.log(`Created user with ID: ${userId}`);
    } else {
      userId = user._id;
      // Ensure role is admin
      await usersCol.updateOne({ _id: userId }, { $set: { role: "admin" } });
      console.log(`Updated existing user ${email} role to 'admin'`);
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Update or insert password in account collection
    const account = await accountCol.findOne({ userId });
    if (account) {
      await accountCol.updateOne(
        { userId },
        { $set: { password: hashedPassword, updatedAt: new Date() } }
      );
      console.log(`Updated password for ${email} in database.`);
    } else {
      await accountCol.insertOne({
        _id: "acc_" + Math.random().toString(36).substring(2, 11),
        userId,
        accountId: userId,
        providerId: "credential",
        password: hashedPassword,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log(`Created new credential account for ${email} and set password.`);
    }

    console.log("\nSuccess! You can now log in using:");
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}\n`);

  } catch (error) {
    console.error("Error setting admin:", error);
  } finally {
    process.exit(0);
  }
}

run();
