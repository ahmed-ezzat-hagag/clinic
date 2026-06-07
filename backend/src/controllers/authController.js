const authService = require('../services/authService');

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000
};

exports.register = async (req, res) => {
  const { user, tokens } = await authService.register(req.body);
  res.cookie('refreshToken', tokens.refreshToken, refreshCookieOptions);
  res.status(201).json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, accessToken: tokens.accessToken });
};

exports.login = async (req, res) => {
  const { user, tokens } = await authService.login(req.body);
  res.cookie('refreshToken', tokens.refreshToken, refreshCookieOptions);
  res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, accessToken: tokens.accessToken });
};

exports.refreshToken = async (req, res) => {
  const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
  const tokens = await authService.refresh(refreshToken);
  res.cookie('refreshToken', tokens.refreshToken, refreshCookieOptions);
  res.json({ accessToken: tokens.accessToken });
};

exports.logout = async (req, res) => {
  const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
  await authService.logout(refreshToken);
  res.clearCookie('refreshToken', { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production' });
  res.status(204).end();
};

exports.me = async (req, res) => {
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role } });
};
