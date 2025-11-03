const bcrypt = require("bcrypt");

const saltRounds = process.env.SALT_ROUNDS;

const hashPassword = async (password) => {
  if (password) {
    bcrypt.genSalt(saltRounds, (err, salt) => {
      bcrypt.hash(password, salt, (err, hash) => {
        if (err) {
          console.error(err);
        } else {
          console.log(hash);
        }
      });
    });
  }
};

hashPassword("@stagingAdmin123");
