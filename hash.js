const bcrtypt = require("bcryptjs");
const password1 = "admin1@giftpoint.com";
const password2 = "admin2@giftpoint.com";
exports.hashPassword1 = async (password1) => {
  return await bcrtypt.hash(password1, 10).then(console.log);
};
exports.hashPassword2 = async (password2) => {
  return await bcrtypt.hash(password2, 10).then(console.log);
};
