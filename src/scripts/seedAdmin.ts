import { prisma } from "../lib/prisma";
import { userRole } from "../middleware/auth";

async function seedAdmin() {
  try {
    console.log("*** Admin seeding started ***");
    const AdminData = {
      name: "Admin",
      email: "admin129@admin.com",
      role: userRole.ADMIN,
      password: "admin1234",
    };

    console.log("*** checking admin exist or not ***");
    const existingUser = await prisma.user.findUnique({
      where: {
        email: AdminData.email,
      },
    });

    if (existingUser) {
      throw new Error("user already exists!!");
    }

    const AdminSignup = await fetch(
      "http://localhost:5000/api/auth/sign-up/email",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "http://localhost:4000",
        },
        body: JSON.stringify(AdminData),
      }
    );

    console.log("*** admin created ***");

    if (AdminSignup.ok) {
      await prisma.user.update({
        where: {
          email: AdminData.email,
        },
        data: {
          emailVerified: true,
        },
      });
      console.log("*** email verification status updated ***");
    }

    console.log("*** Admin created success ***");
  } catch (err) {
    console.log(err);
  }
}

seedAdmin();
