res.status(200).json({
  status: true,
  data: {
    token: String(token || ""),
    rng: String(rng || ""),
    EXP: String(exp || "")
  }
});