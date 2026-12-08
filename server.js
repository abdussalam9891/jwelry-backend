import "./config/env.js";

import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

import helmet from "helmet";
import compression from "compression";

import path from "path";
import dbConnection from "./config/db.js";
import passport from "./config/passport.js";
import addressRoutes from "./routes/addressRoutes.js";
import adminAnalyticsRoutes from "./routes/admin/analytics.routes.js";
import adminContactRoutes from "./routes/admin/contact.routes.js";
import adminCouponRoutes from "./routes/admin/coupon.routes.js";
import AdminCustomersRoutes from "./routes/admin/customers.routes.js";
import adminDashboardRoutes from "./routes/admin/dashboard.routes.js";
import mediaRoutes from "./routes/admin/media.routes.js";
import notificationRoutes from "./routes/admin/notification.routes.js";
import adminOrdersRoutes from "./routes/admin/orders.routes.js";
import adminProductsRoutes from "./routes/admin/products.routes.js";
import adminReviewRoutes from "./routes/admin/review.routes.js";
import adminSearchRoutes from "./routes/admin/search.routes.js";
import authRoutes from "./routes/auth.js";

import adminHeroBannerRoutes from "./routes/admin/heroBanner.routes.js";
import heroBannerRoutes from "./routes/heroBannerRoutes.js";

import cartRoutes from "./routes/cartRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import couponRoutes from "./routes/couponRoutes.js";
import deliveryRoutes from "./routes/deliveryRoutes.js";
import newsLetterRoutes from "./routes/newsLetterRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import recentlyViewedRoutes from "./routes/recentlyViewedRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";

import announcementRoutes from "./routes/announcementRoutes.js";
import cmsRoutes from "./routes/cmsRoutes.js";
import siteSettingsRoutes from "./routes/siteSettingsRoutes.js";

import adminAnnouncementRoutes from "./routes/admin/announcement.routes.js";
import adminCmsRoutes from "./routes/admin/cms.routes.js";
import adminSiteSettingsRoutes from "./routes/admin/siteSettings.routes.js";
import navigationRoutes from "./routes/admin/navigation.routes.js";

import { errorHandler } from "./middleware/errorHandler.js";

dbConnection();

const app = express();

// cors

const allowedOrigins = [
  process.env.CLIENT_URL?.trim().replace(/\/$/, ""),
  process.env.ADMIN_URL?.trim().replace(/\/$/, ""),
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);

app.use(helmet());
app.use(compression());

app.set("trust proxy", 1);

app.use(express.json());
app.use(cookieParser());


app.get("/", (req, res) => {
  res.send("API running...");
});

// Lightweight endpoint for uptime pingers (keeps Render free instance awake)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"), {
    maxAge: "7d", // cache
  }),
);

// Customer APIs
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/wishlist", wishlistRoutes);
app.use("/api/v1/recently-viewed", recentlyViewedRoutes);
app.use("/api/v1/cart", cartRoutes);

app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/delivery", deliveryRoutes);
app.use("/api/v1/addresses", addressRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/coupons", couponRoutes);
app.use("/api/v1/contact", contactRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/newsLetter", newsLetterRoutes);
app.use("/api/v1/site-settings", siteSettingsRoutes);
app.use("/api/v1/cms", cmsRoutes);
app.use("/api/v1/announcement", announcementRoutes);
app.use("/api/v1/hero-banners", heroBannerRoutes);

// admin
app.use("/api/v1/admin/products", adminProductsRoutes);
app.use("/api/v1/admin/dashboard", adminDashboardRoutes);
app.use("/api/v1/admin/analytics", adminAnalyticsRoutes);
app.use("/api/v1/admin/orders", adminOrdersRoutes);
app.use("/api/v1/admin/media", mediaRoutes);
app.use("/api/v1/admin/customers", AdminCustomersRoutes);
app.use("/api/v1/admin/notifications", notificationRoutes);
app.use("/api/v1/admin/search", adminSearchRoutes);
app.use("/api/v1/admin/reviews", adminReviewRoutes);
app.use("/api/v1/admin/coupons", adminCouponRoutes);
app.use("/api/v1/admin/contacts", adminContactRoutes);
app.use("/api/v1/admin/site-settings", adminSiteSettingsRoutes);
app.use("/api/v1/admin/cms", adminCmsRoutes);
app.use("/api/v1/admin/announcements", adminAnnouncementRoutes);
app.use("/api/v1/admin/hero-banners", adminHeroBannerRoutes);
app.use("/api/v1/admin/navigation", navigationRoutes);

const PORT = process.env.PORT || 5000;

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`);
});
