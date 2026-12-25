export default function handler(req, res) {
  res.status(200).json({
    status: true,
    data: {
      token: "valid_token",
      rng: Math.floor(Date.now() / 1000),
      EXP: "2027-12-31 23:59:59"
    },
    reason: ""
  });
}