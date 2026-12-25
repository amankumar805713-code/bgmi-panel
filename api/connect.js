import crypto from "crypto";

export default function handler(req, res) {
  const { game, user_key, serial } = req.body || req.query || {};

  const gameName = game || "PUBG";
  const key = user_key || "";
  const uuid = serial || "";
  const secret = "Vm8Lk7Uj2JmsjCPVPVjrLa7zgfx3uz9E";

  // वही MD5 हैश जो main.cpp में बन रहा है
  const token = crypto
    .createHash("md5")
    .update(`${gameName}-${key}-${uuid}-${secret}`)
    .digest("hex");

  res.status(200).json({
    status: true,
    data: {
      token: token,
      rng: Math.floor(Date.now() / 1000) + 60,
      EXP: "2027-12-31 23:59:59"
    },
    reason: ""
  });
}
