const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const User = require('../models/User');
const jwtUtils = require('../utils/jwt');

const createTokens = async (user) => {
  const payload = { sub: user._id.toString(), role: user.role, email: user.email };
  const accessToken = jwtUtils.createAccessToken(payload);
  const refreshToken = jwtUtils.createRefreshToken({ ...payload, tokenId: crypto.randomUUID() });
  const refreshHash = await bcrypt.hash(refreshToken, 10);
  user.refreshTokens = [...(user.refreshTokens || []), refreshHash].slice(-5);
  await user.save();
  return { accessToken, refreshToken };
};

exports.register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email });
  if (existing) throw Object.assign(new Error('Email already registered'), { status: 400 });
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash, role });
  const tokens = await createTokens(user);
  return { user, tokens };
};

exports.login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw Object.assign(new Error('Invalid credentials'), { status: 401 });
  const tokens = await createTokens(user);
  return { user, tokens };
};

exports.refresh = async (token) => {
  if (!token) throw Object.assign(new Error('Refresh token required'), { status: 401 });
  const payload = jwtUtils.verifyRefreshToken(token);
  const user = await User.findById(payload.sub);
  if (!user) throw Object.assign(new Error('Invalid refresh token'), { status: 401 });
  const matches = await Promise.all(
    (user.refreshTokens || []).map((hash) => bcrypt.compare(token, hash))
  );
  const found = matches.some(Boolean);
  if (!found) {
    user.refreshTokens = [];
    await user.save();
    throw Object.assign(new Error('Refresh token expired or invalid'), { status: 401 });
  }

  const newRefreshToken = jwtUtils.createRefreshToken({ sub: user._id.toString(), role: user.role, email: user.email, tokenId: crypto.randomUUID() });
  const newRefreshHash = await bcrypt.hash(newRefreshToken, 10);
  user.refreshTokens = user.refreshTokens.filter((_, idx) => !matches[idx]);
  user.refreshTokens.push(newRefreshHash);
  user.refreshTokens = user.refreshTokens.slice(-5);
  await user.save();
  const accessToken = jwtUtils.createAccessToken({ sub: user._id.toString(), role: user.role, email: user.email });
  return { accessToken, refreshToken: newRefreshToken };
};

exports.logout = async (token) => {
  if (!token) return;
  let payload;
  try {
    payload = jwtUtils.verifyRefreshToken(token);
  } catch (error) {
    return;
  }
  const user = await User.findById(payload.sub);
  if (!user) return;
  const matchChecks = await Promise.all(user.refreshTokens.map((hash) => bcrypt.compare(token, hash)));
  user.refreshTokens = user.refreshTokens.filter((_, idx) => !matchChecks[idx]);
  await user.save();
};
