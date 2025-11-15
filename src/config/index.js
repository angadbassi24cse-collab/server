const path = require('path');
const dotenv = require('dotenv');

const envFile = process.env.NODE_ENV === 'test' ? '.env.test' : '.env';
dotenv.config({ path: path.resolve(process.cwd(), envFile) });

const config = {
  port: process.env.PORT || 3000,
  mongodbUri:
    process.env.MONGODB_URI ||
    'mongodb+srv://angadbassi24cse_db_user:Aaditangad123$@fitnesstracker.d4tugxn.mongodb.net/?appName=fitnesstracker',
  env: process.env.NODE_ENV || 'development',
};

module.exports = config;
