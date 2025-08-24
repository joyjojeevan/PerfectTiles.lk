import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/User.js";

const googleClientID = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";

if (googleClientID && googleClientSecret) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: googleClientID,
        clientSecret: googleClientSecret,
        callbackURL: `${process.env.API_BASE_URL || "http://localhost:5000"}/api/auth/google/callback`,
      },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value?.toLowerCase();
          const providerId = profile.id;
          const name = profile.displayName;
          const avatar = profile.photos?.[0]?.value;

          let user = await User.findOne({ email });
          if (!user) {
            user = await User.create({ email, name, avatar, provider: "google", providerId });
          }
          return done(null, { id: user._id.toString(), email: user.email });
        } catch (e) {
          return done(e);
        }
      }
    )
  );
}

export default passport;


