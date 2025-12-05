import { DataTypes } from "sequelize";
import sequelize from "../database/db.js";

const Customer = sequelize.define('Customer',{
  id :{
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  } ,
  name :{
    type: DataTypes.STRING,
    allowNull: false,
  },
  email :{
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
  },
  age :{
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'Customer', 
  timestamps: false,
});

export default Customer;

