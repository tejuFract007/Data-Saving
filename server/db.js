import { Sequelize, DataTypes } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize SQLite database
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, 'database.sqlite'),
    logging: false
});

// Define the Record model
const Record = sequelize.define('Record', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    customId: {
        type: DataTypes.STRING
    },
    working: {
        type: DataTypes.STRING
    },
    mobile: {
        type: DataTypes.STRING
    },
    gender: {
        type: DataTypes.STRING
    },
    dob: {
        type: DataTypes.STRING
    },
    age: {
        type: DataTypes.INTEGER
    },
    education: {
        type: DataTypes.STRING
    },
    appliedDate: {
        type: DataTypes.STRING
    },
    address: {
        type: DataTypes.STRING
    },
    village: {
        type: DataTypes.STRING
    },
    district: {
        type: DataTypes.STRING
    },
    state: {
        type: DataTypes.STRING
    },
    pincode: {
        type: DataTypes.STRING
    },
    maritalStatus: {
        type: DataTypes.STRING
    },
    tehsil: {
        type: DataTypes.STRING
    }
});

// Sync database
const initDb = async () => {
    try {
        await sequelize.sync({ alter: true });
        console.log('Database synchronized successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

export { sequelize, Record, initDb };
