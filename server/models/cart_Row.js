// Join-modell mellan varukorg och produkt med antal.
module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
    "cart_row",
    {
      amount: {
        type: DataTypes.DOUBLE,
        allowNull: false,
        defaultValue: 1,
      },
    },
    { underscored: true },
  );
};
