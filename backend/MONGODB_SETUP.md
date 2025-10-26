# MongoDB Setup Guide for CareerX Backend

## Quick Check

Is MongoDB already running? Test it:

```bash
# Windows
powershell -Command "Test-NetConnection -ComputerName localhost -Port 27017"

# Or try connecting
mongo --eval "db.version()"
# OR (MongoDB 5+)
mongosh --eval "db.version()"
```

If it connects, **you're ready!** Just run:
```bash
npm run dev
```

---

## MongoDB Not Installed? Choose Your Path:

### Option 1: Install MongoDB Locally (Recommended for Development)

#### Windows

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI Package
   - Download and run installer

2. **Installation**
   - Choose "Complete" installation
   - **Check** "Install MongoDB as a Service" (runs automatically)
   - **Check** "Install MongoDB Compass" (optional GUI)
   - Complete installation

3. **Verify Installation**
   ```powershell
   # Check if service is running
   Get-Service MongoDB
   
   # Should show: Status=Running
   ```

4. **Start Backend**
   ```bash
   cd backend
   npm run dev
   ```
   
   You should see:
   ```
   ✅ MongoDB Connected Successfully!
   📊 Database: careerx_suite
   ```

#### macOS

```bash
# Install with Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Verify
mongosh --eval "db.version()"
```

#### Linux (Ubuntu/Debian)

```bash
# Import MongoDB public GPG Key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify
mongosh --eval "db.version()"
```

---

### Option 2: MongoDB Atlas (Cloud - No Installation)

Perfect if you don't want to install MongoDB locally.

1. **Create Free Account**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up (free tier: 512MB storage)

2. **Create Cluster**
   - Click "Build a Database"
   - Select **FREE** shared cluster
   - Choose a cloud provider and region (closest to you)
   - Cluster Name: `careerx-cluster`
   - Click "Create"

3. **Setup Access**
   
   **Database User:**
   - Click "Database Access" (left sidebar)
   - Add Database User
   - Username: `careerx_admin`
   - Password: (generate or create strong password)
   - Database User Privileges: "Read and write to any database"
   - Add User

   **Network Access:**
   - Click "Network Access" (left sidebar)
   - Add IP Address
   - Select "Allow Access from Anywhere" (0.0.0.0/0)
   - Confirm

4. **Get Connection String**
   - Click "Database" (left sidebar)
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Driver: Node.js, Version: 4.1 or later
   - Copy connection string (looks like):
     ```
     mongodb+srv://careerx_admin:<password>@careerx-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

5. **Update Backend .env**
   ```bash
   cd backend
   # Edit .env file
   ```
   
   Replace `MONGO_URI` with your Atlas connection string:
   ```env
   MONGO_URI=mongodb+srv://careerx_admin:YOUR_PASSWORD@careerx-cluster.xxxxx.mongodb.net/careerx_suite?retryWrites=true&w=majority
   ```
   
   **Important:** Replace `<password>` with actual password!

6. **Start Backend**
   ```bash
   npm run dev
   ```

---

## Troubleshooting

### "ECONNREFUSED" Error

```
❌ MongoDB Connection Failed!
📝 Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**

**Windows:**
```powershell
# Check if MongoDB service is running
Get-Service MongoDB

# If stopped, start it
net start MongoDB

# OR start manually
mongod --dbpath C:\data\db
```

**macOS:**
```bash
# Start MongoDB
brew services start mongodb-community

# Check status
brew services list
```

**Linux:**
```bash
# Start MongoDB
sudo systemctl start mongod

# Enable auto-start
sudo systemctl enable mongod

# Check status
sudo systemctl status mongod
```

### "Port 27017 already in use"

Another process is using port 27017:

```bash
# Windows
netstat -ano | findstr :27017
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :27017
kill -9 <PID>
```

### Authentication Failed

```
❌ MongoDB error: Authentication failed
```

**Solution:**
- Check username/password in `MONGO_URI`
- For Atlas: Verify user exists in Database Access
- For local: MongoDB has no auth by default

### Connection Timeout

```
❌ Error: Server selection timed out after 5000 ms
```

**Solution:**
1. Check MongoDB is running
2. Check firewall isn't blocking port 27017
3. For Atlas: Check Network Access allows your IP

### Database Not Created

MongoDB creates databases automatically when first document is inserted. After running backend:

```bash
# Connect to MongoDB
mongosh

# List databases
show dbs

# Use your database
use careerx_suite

# Check collections
show collections
```

---

## Testing MongoDB Connection

### Manual Test Script

Create `backend/test-mongo.js`:

```javascript
const mongoose = require('mongoose');
require('dotenv').config();

const testConnection = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/careerx_suite';
    console.log('Testing MongoDB connection...');
    console.log('URI:', mongoURI.replace(/\/\/.*@/, '//***:***@'));
    
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB Connection Successful!');
    console.log('Database:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    
    await mongoose.connection.close();
    console.log('✅ Connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection Failed:', error.message);
    process.exit(1);
  }
};

testConnection();
```

Run:
```bash
node test-mongo.js
```

---

## Environment Variables

Your `backend/.env` should look like:

**Local MongoDB:**
```env
MONGO_URI=mongodb://127.0.0.1:27017/careerx_suite
JWT_SECRET=your_super_secure_jwt_secret_min_32_chars
PORT=3001
NODE_ENV=development
```

**MongoDB Atlas:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/careerx_suite?retryWrites=true&w=majority
JWT_SECRET=your_super_secure_jwt_secret_min_32_chars
PORT=3001
NODE_ENV=production
```

---

## Next Steps After MongoDB is Running

1. **Start Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Verify Connection:**
   Look for:
   ```
   🔄 Connecting to MongoDB...
   ✅ MongoDB Connected Successfully!
   📊 Database: careerx_suite
   🚀 Server running in development mode
   ```

3. **Test API:**
   ```bash
   curl http://localhost:3001/api/test
   ```

4. **Start Frontend:**
   ```bash
   # New terminal, from project root
   npm run dev
   # Open http://localhost:8080
   ```

5. **Register a User:**
   ```bash
   curl -X POST http://localhost:3001/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Test User","email":"test@test.com","password":"password123"}'
   ```

6. **Check Database:**
   ```bash
   mongosh
   use careerx_suite
   show collections
   db.users.find()
   ```

---

## Quick Reference

| Task | Command |
|------|---------|
| Check MongoDB status (Windows) | `Get-Service MongoDB` |
| Start MongoDB (Windows) | `net start MongoDB` |
| Start MongoDB (Mac) | `brew services start mongodb-community` |
| Start MongoDB (Linux) | `sudo systemctl start mongod` |
| Connect to DB | `mongosh` |
| Check databases | `show dbs` |
| Use database | `use careerx_suite` |
| Check collections | `show collections` |

---

## Support

Still having issues? Check:
- MongoDB logs: `C:\Program Files\MongoDB\Server\6.0\log\mongod.log` (Windows)
- Or: `/usr/local/var/log/mongodb/mongo.log` (Mac)
- Or: `/var/log/mongodb/mongod.log` (Linux)

MongoDB Community: https://www.mongodb.com/community/forums

