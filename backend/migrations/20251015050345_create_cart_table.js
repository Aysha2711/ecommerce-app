// migrations/20251013120000_create_cart_table.js
export function up(knex) {
  return knex.schema.createTable("cart", (table) => {
    table.increments("id").primary();
    table.integer("user_id").unsigned().notNullable();
    table.integer("product_id").unsigned().notNullable();
    table.integer("quantity").unsigned().notNullable().defaultTo(1);

    // Optional: Store total price for quick reads
    table.decimal("total_price", 10, 2).notNullable().defaultTo(0);

    // Foreign keys (assuming you have users and products tables)
    table
      .foreign("user_id")
      .references("id")
      .inTable("users")
      .onDelete("CASCADE");

    table
      .foreign("product_id")
      .references("id")
      .inTable("products")
      .onDelete("CASCADE");

    table.timestamps(true, true);
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("cart");
}
