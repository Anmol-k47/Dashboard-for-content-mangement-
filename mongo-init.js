// MongoDB initialization script
db = db.getSiblingDB('streaming-platform');

// Create collections with validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["userName", "email", "password"],
      properties: {
        userName: {
          bsonType: "string",
          minLength: 3,
          maxLength: 50
        },
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"
        },
        password: {
          bsonType: "string",
          minLength: 6
        },
        role: {
          bsonType: "string",
          enum: ["admin", "user"]
        },
        isActive: {
          bsonType: "bool"
        }
      }
    }
  }
});

// Create indexes for better performance
db.users.createIndex({ "userName": 1 }, { unique: true });
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "createdAt": 1 });

print('Database initialized successfully');
