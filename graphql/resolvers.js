const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {},
  { strict: false, collection: 'users' }
);

const User =
  mongoose.models.User || mongoose.model('User', userSchema);

module.exports = {
  Query: {
    hello: () => "Server is running!",
    users: async () => {
      // Return all users from MongoDB
      return User.find().lean();
    },
  },
};