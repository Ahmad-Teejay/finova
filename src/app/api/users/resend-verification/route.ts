
import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { sendResendVerificationEmail } from "@/helpers/mailer";
import { createHash, randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    await connect();

    const body = await request.json();
    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const genericMessage =
      "If your account needs verification, a new verification email will be sent shortly.";

    const user = await User.findOne({ email });

    // Don't issue new verification links to verified users.
    if (!user || user.isVerified === true) {
      return NextResponse.json({
        success: true,
        message: genericMessage,
      });
    }

    const verificationToken = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256")
      .update(verificationToken)
      .digest("hex");

    const tokenExpires = new Date(Date.now() + 30 * 60 * 1000);

    user.emailVerificationTokenHash = tokenHash;
    user.emailVerificationTokenExpires = tokenExpires;

    await user.save();

    const appUrl = process.env.APP_URL;

    if (!appUrl) {
      throw new Error("APP_URL environment variable is missing");
    }

    const verificationUrl =
      `${appUrl.replace(/\/$/, "")}/verify-email?token=${verificationToken}`;

    try {
      await sendResendVerificationEmail(user.email, verificationUrl);
    } catch (emailError) {
      // Don't expose private account information to the requester.
      console.error("Resend verification email failed:", emailError);

      return NextResponse.json({
        success: true,
        message: genericMessage,
      });
    }

    return NextResponse.json({
      success: true,
      message: genericMessage,
    });
  } catch (error) {
    console.error("Resend verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process your request. Please try again later.",
      },
      { status: 500 }
    );
  }
}
