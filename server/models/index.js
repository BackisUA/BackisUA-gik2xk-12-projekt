"use strict";

const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const process = require("process");
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";
const config = require(__dirname + "/../config/config.json")[env];
const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config,
  );
}

fs.readdirSync(__dirname)
  .filter((file) => {
    return (
      file.indexOf(".") !== 0 &&
      file !== basename &&
      file.slice(-3) === ".js" &&
      file.indexOf(".test.js") === -1
    );
  })
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(
      sequelize,
      Sequelize.DataTypes,
    );
    db[model.name] = model;
  });

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Definierar relationer mellan användare, varukorg, produkter och betyg.

// En användare har en aktiv varukorg.
db.user.hasOne(db.cart, { foreignKey: "user_id" });
db.cart.belongsTo(db.user, { foreignKey: "user_id" });

// Varukorg och produkt är kopplade via join-tabellen cart_row.
db.cart.belongsToMany(db.product, {
  through: db.cart_row,
  foreignKey: "cart_id",
});
db.product.belongsToMany(db.cart, {
  through: db.cart_row,
  foreignKey: "product_id",
});

// En produkt kan ha flera betyg.
db.product.hasMany(db.rating, {
  foreignKey: "product_id",
  onDelete: "CASCADE",
});
db.rating.belongsTo(db.product, { foreignKey: "product_id" });

// Ett betyg är kopplat till en användare.
db.user.hasMany(db.rating, { foreignKey: "user_id" });
db.rating.belongsTo(db.user, { foreignKey: "user_id" });

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
