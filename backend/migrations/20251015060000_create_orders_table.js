export function up(knex) {
  return knex.schema.createTable("orders", (table) => {
    table.increments("id").primary();
    table.integer("user_id").unsigned().notNullable();
    table.decimal("total_amount", 10, 2).notNullable();
    table.decimal("shipping_fee", 10, 2).notNullable();
    table.string("status").defaultTo("Pending");
    table.json("shipping_address").notNullable();
    table.timestamps(true, true);
    
    table.foreign("user_id").references("id").inTable("users").onDelete("CASCADE");
  });
}

export function down(knex) {
  return knex.schema.dropTableIfExists("orders");
}