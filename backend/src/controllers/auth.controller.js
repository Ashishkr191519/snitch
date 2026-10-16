import { ConfigDB } from "../config/config.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../services/gmail.service.js";

const isProduction = process.env.NODE_ENV === "production";
const getClientUrl = () => process.env.CLIENT_URL || "http://localhost:5173";
const getServerUrl = () => process.env.SERVER_URL || "http://localhost:3000";

const getCookieOptions = () => {
  const clientUrl = getClientUrl();
  const isHttps = clientUrl.startsWith("https://") || Boolean(process.env.VERCEL);
  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: isHttps ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
};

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

    if (isSeller) {
      const existingSeller = await userModel.findOne({ role: "seller" });
      if (existingSeller) {
        return res.status(403).json({
          message: "A store owner already exists. You are not authorized to register as a seller.",
          success: false,
          err: "seller_limit_reached",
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
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "No account found with this email address.",
        success: false,
      });
    }

    if (user.googleId && !user.password) {
      return res.status(400).json({
        message:
          "This account was registered using Google. Please sign in with Google.",
        success: false,
      });
    }

    const resetToken = jwt.sign(
      { id: user._id, email: user.email },
      ConfigDB.JWT_SECRET,
      { expiresIn: "15m" },
    );

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    const resetLink = `${getClientUrl()}/auth/reset-password?token=${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: "Snitch - Reset Your Password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 30px; background-color: #f8f9fa;">
          <div style="background-color: #111827; padding: 25px; text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0; letter-spacing: 3px; font-family: serif; text-transform: uppercase;">Snitch</h1>
          </div>
          <div style="background-color: white; padding: 35px 30px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb; border-top: none;">
            <h2 style="color: #111827; margin-top: 0;">Reset Your Password</h2>
            <p style="color: #4b5563; font-size: 15px; line-height: 1.6;">
              Hi <strong>${user.fullname || "there"}</strong>,
            </p>
            <p style="color: #4b5563; font-size: 15px; line-height: 1.6;">
              We received a request to reset your password for your Snitch account. Click the button below to choose a new password:
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetLink}" style="background-color: #111827; color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block; letter-spacing: 0.5px;">Reset Password</a>
            </div>
            <p style="color: #6b7280; font-size: 13px; line-height: 1.5;">
              This password reset link will expire in <strong>15 minutes</strong>. If you did not request a password reset, you can safely ignore this email.
            </p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 25px 0;" />
            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
              If the button doesn't work, copy and paste this link in your browser:<br />
              <a href="${resetLink}" style="color: #047857; word-break: break-all;">${resetLink}</a>
            </p>
          </div>
        </div>
      `,
    });

    return res.status(200).json({
      message: "Password reset link has been sent to your email.",
      success: true,
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.status(500).json({
      message: "Unable to process password reset. Please try again later.",
      success: false,
    });
  }
};
export const resetPassword = async (req, res) => {
  const { token, password } = req.body;

  try {
    let decoded;
    try {
      decoded = jwt.verify(token, ConfigDB.JWT_SECRET);
    } catch (err) {
      return res.status(400).json({
        message: "Invalid or expired reset token. Please request a new link.",
        success: false,
      });
    }

    const user = await userModel.findOne({
      _id: decoded.id,
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() },
    });

    if (!user) {
      return res.status(400).json({
        message:
          "Reset link is invalid or has already been used. Please request a new one.",
        success: false,
      });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return res.status(200).json({
      message: "Password has been successfully reset! You can now log in.",
      success: true,
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({
      message: "Failed to reset password. Please try again.",
      success: false,
    });
  }
};

export const getSellerStatus = async (req, res) => {
  try {
    const existingSeller = await userModel.findOne({ role: "seller" });
    return res.status(200).json({
      success: true,
      sellerExists: !!existingSeller,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to check seller status",
      error: error.message,
    });
  }
};



