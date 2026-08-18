const mongoose = require('mongoose');
const MONGODB_URI = "mongodb://abhirupkumar001_db_user:0Fv95vI2DgIVn5GI@ac-r7n07yp-shard-00-00.qsdwqwb.mongodb.net:27017,ac-r7n07yp-shard-00-01.qsdwqwb.mongodb.net:27017,ac-r7n07yp-shard-00-02.qsdwqwb.mongodb.net:27017/form_submissions?ssl=true&replicaSet=atlas-cetamk-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB via standard URI');
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
