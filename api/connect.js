export default function handler(req, res) {
  const token = "valid_token";
  const rng = String(Math.floor(Date.now() / 1000));
  const exp = "2027-12-31 23:59:59";

  res.status(200).json({
    status: true,
    data: {
      token: String(token || ""),
      rng: String(rng || ""),
      EXP: String(exp || "")
    },
    reason: ""
  });
}