const { gql } = require('apollo-server-express');

module.exports = gql`
type User {
    _id: ID!
    name: String
    email: String
    phone: String
    userType: String
    verificationStatus: String
}
type Query {
    hello: String
    users: [User!]!
}
`;
