import { connectdb } from './utils/db.js';
import addpro from './Models/addpro.js';
import user from './Models/userschema.js';

async function run() {
  await connectdb();
  try {
    const properties = await addpro.find().populate("agentId", "name email").sort({ createdAt: -1 });
    console.log("Success fetching properties. Length:", properties.length);
  } catch (err) {
    console.error("Error finding properties:", err);
  } finally {
    setTimeout(() => process.exit(0), 1000);
  }
}
run();
