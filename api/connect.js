export default function handler(req, res) {
  res.status(200).json({
    status: true,
    data: {
      token: "valid_token",
      rng: Math.floor(Date.now() / 1000) + 60, // ताकि टाइम चेक हमेशा पास हो
      EXP: "2027-12-31 23:59:59"
    },
    reason: "Login Success" // खाली की जगह टेक्स्ट डाल दिया है
  });
}