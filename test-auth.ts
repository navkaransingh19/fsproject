import { auth } from './src/lib/auth';
import { prisma } from './src/lib/prisma';

async function test() {
  try {
    const res = await auth.api.signUpEmail({
      body: {
        email: "test@example.com",
        password: "password123",
        name: "Test User"
      }
    });
    console.log("Success:", res);
  } catch (error) {
    console.error("Error occurred:");
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

test();
