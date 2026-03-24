module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "product",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      // Titel är frivillig eftersom den kan sättas automatiskt i service-lagret.
      title: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      brand: { type: DataTypes.STRING(50), allowNull: false },
      model: { type: DataTypes.STRING(50), allowNull: false },
      price: { type: DataTypes.DOUBLE, allowNull: false },
      description: { type: DataTypes.TEXT },
      year: { type: DataTypes.INTEGER },
      topSpeed: { type: DataTypes.STRING, field: "mileage" },
      imageUrl: { type: DataTypes.STRING(255), field: "image_url" },
      stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
    },
    { underscored: true },
  );
};
