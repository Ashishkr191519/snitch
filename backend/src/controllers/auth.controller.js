import { ConfigDB } from "../config/config.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../services/gmail.service.js";

const isProduction = process.env.NODE_ENV === "production";
const getClientUrl = () => process.env.CLIENT_URL || "http://localhost:5173";
const getServerUrl = () => process.env.SERVER_URL || "http://localhost:3000";

const getCookieOptions = () => ({
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

export const registerUser = async (req, res) => {
  const { fullname, contact, password, isSeller, email } = req.body;

  try {
    const isExisitingUser = await userModel.findOne({
      $or: [{ email }, { contact }],
    });
    if (isExisitingUser) {
      if (isExisitingUser.email === email && !isExisitingUser.isVerified) {
        const emailVerificationToken = jwt.sign(
          { email: isExisitingUser.email },
          ConfigDB.JWT_SECRET,
          { expiresIn: "1h" },
        );
        const verificationLink = `${getServerUrl()}/api/auth/verify-email?token=${emailVerificationToken}`;

        await sendEmail({
          to: email,
          subject: " Snitch - Verify your email ",
          html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; background-color: #f8f9fa;">
          <div style="background-color: #111827; padding: 25px; text-align: center;">
            <h1 style="color: white; margin: 0;">Snitch</h1>
          </div>
          <div style="background-color: white; padding: 30px;">
            <h2 style="color: #111827;">Hi ${isExisitingUser.fullname || fullname},</h2>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
              Please verify your email address to activate your Snitch account.
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationLink}" style="background-color: #111827; color: white; padding: 12px 25px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">Verify Email</a>
            </div>
            <p style="color: #6b7280; font-size: 14px;">This verification link will expire in 1 hour.</p>
          </div>
        </div>`,
        });

        return res.status(200).json({
          message: "Email already registered but not verified. A new verification link has been sent.",
          success: true,
        });
      }
      if (isExisitingUser.email === email) {
        return res.status(409).json({
          message: "Email already exists",
          success: false,
          err: "email already exists",
        });
      }

      if (isExisitingUser.contact === contact) {
        return res.status(409).json({
          message: "Phone number already exists",
          success: false,
          err: "phone already exists",
        });
      }
    }

    const user = await userModel.create({
      fullname,
      email,
      password,
      contact,
      role: isSeller ? "seller" : "buyer",
    });

    const emailVerificationToken = jwt.sign(
      { email: user.email },
      ConfigDB.JWT_SECRET,
      { expiresIn: "1h" },
    );
    const verificationLink = `${getServerUrl()}/api/auth/verify-email?token=${emailVerificationToken}`;

    await sendEmail({
      to: email,
      subject: " Snitch - Verify your email ",
      html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; background-color: #f8f9fa;">
      
      <div style="background-color: #111827; padding: 25px; text-align: center;">
        <h1 style="color: white; margin: 0;">
          Snitch
        </h1>
      </div>

      <div style="background-color: white; padding: 30px;">
        
        <h2 style="color: #111827;">
          Hi ${fullname},
        </h2>

        <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
          Welcome to <strong>Snitch</strong>!
        </p>

        <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
          Thank you for creating your account with us.
          Please verify your email address to activate your Snitch account.
        </p>

        <div style="text-align: center; margin: 30px 0;">
          <a
            href="${verificationLink}"
            style="
              background-color: #111827;
              color: white;
              padding: 12px 25px;
              text-decoration: none;
              border-radius: 6px;
              font-weight: bold;
              display: inline-block;
            "
          >
            Verify Email
          </a>
        </div>

        <p style="color: #6b7280; font-size: 14px;">
          This verification link will expire in 1 hour.
        </p>

        <p style="color: #6b7280; font-size: 14px;">
          If you did not create a Snitch account, you can safely ignore this email.
        </p>

        <p style="color: #4b5563;">
          Happy Shopping!<br>
          <strong>Snitch Team</strong>
        </p>

      </div>

      <div style="text-align: center; padding: 15px; color: #9ca3af; font-size: 12px;">
        © 2026 Snitch. All rights reserved.
      </div>

    </div>
  `,
    });
    return res.status(201).json({
      message: "Registered",
      success: true,
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        contact: user.contact,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Registration Error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) {
      return res.status(400).send("Verification token is missing.");
    }
    const decoded = jwt.verify(token, ConfigDB.JWT_SECRET);
    const user = await userModel.findOne({ email: decoded.email });
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
        err: "user not found",
      });
    }
    user.isVerified = true;
    await user.save();
    const htmlContent = `
    <div style="
      font-family: Arial, sans-serif;
      max-width: 600px;
      margin: 40px auto;
      padding: 40px 30px;
      background-color: #f8f9fa;
      text-align: center;
    ">

      <div style="
        background-color: #111827;
        padding: 25px;
        border-radius: 10px 10px 0 0;
      ">
        <h1 style="
          color: white;
          margin: 0;
          font-size: 28px;
        ">
          Snitch
        </h1>
      </div>

      <div style="
        background-color: white;
        padding: 40px 30px;
        border-radius: 0 0 10px 10px;
      ">

        <div style="
          font-size: 50px;
          margin-bottom: 15px;
        ">
          ✓
        </div>

        <h2 style="
          color: #111827;
          margin-bottom: 15px;
        ">
          Email Verified Successfully!
        </h2>

        <p style="
          color: #4b5563;
          font-size: 16px;
          line-height: 1.6;
        ">
          Your email address has been successfully verified.
          Your Snitch account is now ready to use.
        </p>

        <a
          href="${getClientUrl()}/auth/login"
          style="
            display: inline-block;
            margin-top: 20px;
            padding: 13px 28px;
            background-color: #111827;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-size: 15px;
            font-weight: bold;
          "
        >
          Continue to Login
        </a>

        <p style="
          margin-top: 25px;
          color: #9ca3af;
          font-size: 13px;
        ">
          Welcome to Snitch. Happy Shopping!
        </p>

      </div>

      <p style="
        color: #9ca3af;
        font-size: 12px;
        margin-top: 20px;
      ">
        © 2026 Snitch. All rights reserved.
      </p>

    </div>
  `;
    return res.send(htmlContent);
  } catch (error) {
    console.error("Email verification error:", error);
    return res.status(400).send(`
      <div style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
        <h2>Verification Link Expired or Invalid</h2>
        <p style="color: #666;">The verification token is invalid or has expired.</p>
        <a href="${getClientUrl()}/auth/login" style="display: inline-block; margin-top: 20px; padding: 10px 20px; background-color: #111827; color: white; text-decoration: none; border-radius: 5px;">Go to Login</a>
      </div>
    `);
  }
};
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
        success: false,
        err: "Invalid email or password",
      });
    }
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password",
        success: false,
        err: "Invalid email or password",
      });
    }
    if (!user.isVerified) {
      return res.status(403).json({
        message: "Email not verified. Please verify your email.",
        success: false,
        err: "Email not verified",
      });
    }

    const token = jwt.sign({ id: user._id }, ConfigDB.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("token", token, getCookieOptions());
    return res.status(200).json({
      message: "Login successful",
      success: true,
      token,
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Login Error",
      success: false,
      err: "Login Error",
    });
  }
};
export const googleCallback = async (req, res) => {
  try {
    let { id, displayName, emails, photos } = req.user || {};

    const email = emails?.[0]?.value;
    if (!email) {
      return res.redirect(`${getClientUrl()}/auth/login?error=no_email`);
    }

    let user = await userModel.findOne({ email });

    if (!user) {
      user = await userModel.create({
        email,
        googleId: id,
        fullname: displayName || "User",
        isVerified: true,
      });
    } else if (!user.googleId) {
      user.googleId = id;
      user.isVerified = true;
      await user.save();
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      ConfigDB.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("token", token, getCookieOptions());

    const targetPath = user.role === "seller" ? "/seller/dashboard" : "/home";
    return res.redirect(`${getClientUrl()}${targetPath}?token=${token}`);
  } catch (error) {
    console.error("Google Callback Error:", error);
    return res.redirect(`${getClientUrl()}/auth/login?error=oauth_failed`);
  }
};
export const getMe = async (req, res) => {
  const userId = req.user.id;

  const user = await userModel.findById(userId).select("-password");
  if (!user) {
    return res.status(404).json({
      message: "User not found",
      success: false,
      err: "user not found",
    });
  }
  return res.status(200).json({
    message: "User found",
    success: true,
    user,
  });
};

export const logoutUser = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
  return res.status(200).json({
    message: "Logged out successfully",
    success: true,
  });
};

