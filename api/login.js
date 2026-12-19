export default function handler(req, res) {
  const body = req.body || {};
  const key = body.kami || body.user_key || req.query.kami || req.query.user_key;

  if (key) {
    return res.status(200).send("登录成功:200");
  }

  return res.status(400).send("Key missing");
}
