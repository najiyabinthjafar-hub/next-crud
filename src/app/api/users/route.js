import { connectDB } from "../../../../lib/mongodb";
import User from "../../../../models/User";

// ✅ GET
export async function GET() {
  try {
    await connectDB();
    const users = await User.find();
    return Response.json(users);
  } catch (error) {
    console.log("GET ERROR:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// ✅ POST
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    const newUser = await User.create(body);

    return Response.json({
      message: "User saved",
      data: newUser,
    });
  } catch (error) {
    console.log("POST ERROR:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// ✅ PUT
export async function PUT(req) {
  try {
    await connectDB();
    const body = await req.json();

    const updatedUser = await User.findByIdAndUpdate(
      body.id,
      { name: body.name, email: body.email },
      { new: true }
    );

    return Response.json(updatedUser);
  } catch (error) {
    console.log("PUT ERROR:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// ✅ DELETE
export async function DELETE(req) {
  try {
    await connectDB();
    const { id } = await req.json();

    await User.findByIdAndDelete(id);

    return Response.json({ message: "User Deleted" });
  } catch (error) {
    console.log("DELETE ERROR:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}