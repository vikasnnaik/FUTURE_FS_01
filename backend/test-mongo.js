const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/portfolio_db';

console.log('🔍 Testing MongoDB connection...');
console.log('Connection URL:', MONGODB_URI);

// SIMPLER connection for older MongoDB
mongoose.connect(MONGODB_URI)
.then(() => {
    console.log('✅ SUCCESS: Connected to MongoDB!');
    
    // Check connection state
    console.log('📊 Connection state:', mongoose.connection.readyState);
    console.log('📊 Host:', mongoose.connection.host);
    console.log('📊 Port:', mongoose.connection.port);
    
    // Create a simple test
    const Test = mongoose.model('Test', new mongoose.Schema({ 
        message: String,
        timestamp: { type: Date, default: Date.now }
    }));
    
    const testDoc = new Test({ 
        message: 'Test from Vikas on ' + new Date().toLocaleString() 
    });
    
    return testDoc.save();
})
.then(savedDoc => {
    console.log('✅ Test document saved!');
    console.log('📄 Document ID:', savedDoc._id);
    console.log('📄 Message:', savedDoc.message);
    console.log('✅ MongoDB test completed successfully!');
    
    // Find all test documents
    return mongoose.model('Test').find({});
})
.then(allDocs => {
    console.log(`📊 Total test documents: ${allDocs.length}`);
    
    // Clean up (optional)
    return mongoose.model('Test').deleteMany({});
})
.then(() => {
    console.log('🧹 Cleaned up test documents');
    process.exit(0);
})
.catch((error) => {
    console.error('❌ FAILED:', error.message);
    
    // More specific error checking
    if (error.message.includes('ECONNREFUSED')) {
        console.log('💡 MongoDB service is not running');
        console.log('   Run: net start MongoDB');
    } else if (error.message.includes('auth')) {
        console.log('💡 Authentication error - try without auth');
    } else {
        console.log('💡 Unknown error - trying alternative approach...');
    }
    
    // Try alternative connection
    console.log('\n🔄 Trying alternative connection method...');
    
    // Try direct mongodb driver (not mongoose)
    const { MongoClient } = require('mongodb');
    const client = new MongoClient(MONGODB_URI);
    
    client.connect()
        .then(() => {
            console.log('✅ Connected with MongoClient!');
            return client.close();
        })
        .catch(err => {
            console.log('❌ MongoClient also failed:', err.message);
            console.log('\n📋 Final diagnosis:');
            console.log('1. MongoDB service might not be running');
            console.log('2. Try: net start MongoDB (as Administrator)');
            console.log('3. Or use MongoDB Atlas (cloud) instead');
        })
        .finally(() => {
            process.exit(1);
        });
});